import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postStreamsHandler = defineHandler({
  query: v.object({
    callbackUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://tonys-server.com'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      subscriptionId: v.pipe(
        v.string(),
        v.description('this unique identifier allows management of the subscription'),
        v.metadata({ examples: ['2531329f-fb09-4ef7-887e-84e648214436'] }),
      ),
    }),
    v.description('subscription information'),
  ),
})
