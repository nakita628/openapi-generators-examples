import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DateFilterSchema } from '../components'

const t = initTRPC.create()

export const qrCodeAnalyticsRouter = t.router({
  getQrCodeAnalytics: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer',
        'include?': 'string[]',
        'date_created?': DateFilterSchema,
        'scanned?': 'boolean',
        'resource_ids?': type('unknown[]').and(type('unknown[] <= 100')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
