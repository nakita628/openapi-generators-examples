import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.object({
                  subscriptionId: v.pipe(
                    v.string(),
                    v.description('this unique identifier allows management of the subscription'),
                    v.metadata({ examples: ['2531329f-fb09-4ef7-887e-84e648214436'] }),
                  ),
                }),
                v.description('subscription information'),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://tonys-server.com'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
