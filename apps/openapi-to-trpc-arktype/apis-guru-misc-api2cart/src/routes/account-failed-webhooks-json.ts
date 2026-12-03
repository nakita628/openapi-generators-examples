import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { A2CDateTimeSchema } from '../components'

const t = initTRPC.create()

export const accountFailedWebhooksJsonRouter = t.router({
  getAccountFailedWebhooksJson: t.procedure
    .input(type({ 'count?': 'number.integer', 'start?': 'number.integer', 'ids?': 'string' }))
    .output(
      type({
        'result?': type({
          'all_failed_webhook?': 'string',
          'webhook?': type(
            type({
              'entity_id?': 'string',
              'time?': A2CDateTimeSchema,
              'webhook_id?': 'number.integer',
            }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
