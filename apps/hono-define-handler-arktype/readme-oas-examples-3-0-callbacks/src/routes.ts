import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postStreamsHandler = defineHandler({
  query: { '~standard': type({ callbackUrl: 'string.url' })['~standard'] },
  response: {
    '~standard': type({
      subscriptionId: type('string').describe(
        'this unique identifier allows management of the subscription',
      ),
    }).describe('subscription information')['~standard'],
  },
})
