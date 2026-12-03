import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'HooksGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  hooks: z
                    .array(
                      z.object({
                        created: z.string().exactOptional(),
                        event_type: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        request_method: z.string().exactOptional(),
                        target_url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  success: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['hooks'],
    }),
    validator('query', z.object({ action: z.literal('read') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'HooksPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ id: z.int().exactOptional(), success: z.boolean().exactOptional() }),
              ),
            },
          },
          description: 'Hook subscribed',
        },
      },
      tags: ['hooks'],
    }),
    validator(
      'query',
      z.object({
        action: z.enum(['subscribe', 'unsubscribe']),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        target_url: z.string().exactOptional(),
        event_type: z.enum(['all', 'sms_mo', 'dlr', 'voice_status']).exactOptional(),
        request_method: z.enum(['POST', 'JSON', 'GET']).default('POST').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
