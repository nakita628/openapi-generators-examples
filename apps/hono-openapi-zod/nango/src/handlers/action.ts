import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    describeRoute({
      deprecated: true,
      summary: 'Get action result (deprecated)',
      description:
        'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
      responses: {
        '200': {
          description: 'The action has completed successfully (output cannot exceed 2MB)',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    'your-properties': z
                      .string()
                      .meta({
                        description: 'The data returned by the action',
                        examples: ['The data returned by the action'],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The data returned by the action' }),
              ),
            },
          },
        },
        '404': {
          description: 'No results. The action has not completed yet',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['Action not completed yet'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'The action has completed with an error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .object({
                      message: z.string().exactOptional(),
                      code: z.string().exactOptional(),
                      payload: z.object({}).exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/trigger',
    describeRoute({
      deprecated: true,
      summary: 'Trigger an action (deprecated)',
      description:
        'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
      responses: {
        '200': {
          description: 'The result of the action.',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z
                    .object({
                      'your-properties': z
                        .object({})
                        .meta({
                          description: 'The data returned by the action',
                          examples: ['The data returned by the action'],
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
                    }),
                  z
                    .object({
                      statusUrl: z
                        .string()
                        .meta({
                          description: 'URL to poll for the action result',
                          examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'Unique identifier for the asynchronous action',
                          examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
                        }),
                    })
                    .meta({
                      description:
                        'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
                    }),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
        '424': {
          description: 'Action http error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z.object({
                    message: z.string(),
                    code: z.string(),
                    payload: z.object({}),
                    upstream: z
                      .object({
                        status: z.int().exactOptional(),
                        headers: z
                          .looseObject({ 'content-type': z.string().exactOptional() })
                          .refine((val) =>
                            Object.entries(val).every(
                              ([key, value]) =>
                                !new RegExp('^x-rate').test(key) ||
                                z.string().safeParse(value).success,
                            ),
                          )
                          .exactOptional(),
                        body: z.any().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Action error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z.object({ message: z.string(), code: z.string(), payload: z.object({}) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        'x-async': z.stringbool().exactOptional(),
        'x-max-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        action_name: z.string().meta({ description: 'The name of the action to trigger.' }),
        input: z
          .object({})
          .meta({ description: "The necessary input for your action's 'exec' function." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
