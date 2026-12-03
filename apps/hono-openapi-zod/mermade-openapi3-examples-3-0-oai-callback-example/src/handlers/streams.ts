import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const streamsHandler = new Hono().post(
  '/streams',
  describeRoute({
    description: 'subscribes a client to receive out-of-band data',
    responses: {
      '201': {
        description: 'subscription successfully created',
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  subscriptionId: z
                    .string()
                    .meta({
                      description: 'this unique identifier allows management of the subscription',
                      examples: ['2531329f-fb09-4ef7-887e-84e648214436'],
                    }),
                })
                .meta({ description: 'subscription information' }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ callbackUrl: z.url().meta({ examples: ['https://tonys-server.com'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
