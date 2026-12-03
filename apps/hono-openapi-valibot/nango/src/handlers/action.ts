import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.partial(
                    v.object({
                      'your-properties': v.pipe(
                        v.string(),
                        v.description('The data returned by the action'),
                        v.metadata({ examples: ['The data returned by the action'] }),
                      ),
                    }),
                  ),
                  v.description('The data returned by the action'),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No results. The action has not completed yet',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        message: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Action not completed yet'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'The action has completed with an error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({ message: v.string(), code: v.string(), payload: v.object({}) }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ actionId: v.string() })),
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
                v.union([
                  v.pipe(
                    v.partial(
                      v.object({
                        'your-properties': v.pipe(
                          v.object({}),
                          v.description('The data returned by the action'),
                          v.metadata({ examples: ['The data returned by the action'] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
                    ),
                  ),
                  v.pipe(
                    v.object({
                      statusUrl: v.pipe(
                        v.string(),
                        v.description('URL to poll for the action result'),
                        v.metadata({ examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the asynchronous action'),
                        v.metadata({ examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'] }),
                      ),
                    }),
                    v.description(
                      'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
                    ),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
        '424': {
          description: 'Action http error',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.object({
                    message: v.string(),
                    code: v.string(),
                    payload: v.object({}),
                    upstream: v.optional(
                      v.partial(
                        v.object({
                          status: v.pipe(v.number(), v.integer()),
                          headers: v.pipe(
                            v.partial(v.looseObject({ 'content-type': v.string() })),
                            v.check((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  !new RegExp('^x-rate').test(key) ||
                                  v.safeParse(v.string(), value).success,
                              ),
                            ),
                          ),
                          body: v.any(),
                        }),
                      ),
                    ),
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
                v.object({
                  error: v.object({ message: v.string(), code: v.string(), payload: v.object({}) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        'x-async': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'x-max-retries': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(5),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        action_name: v.pipe(v.string(), v.description('The name of the action to trigger.')),
        input: v.optional(
          v.pipe(
            v.object({}),
            v.description("The necessary input for your action's 'exec' function."),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
