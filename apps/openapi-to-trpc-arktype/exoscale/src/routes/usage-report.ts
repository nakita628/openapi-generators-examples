import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usageReportRouter = t.router({
  getUsageReport: t.procedure
    .input(type({ 'period?': 'string' }))
    .output(
      type({
        'usage?': type(
          type({
            'from?': type('string').describe('Period Start Date'),
            'to?': type('string').describe('Period End Date'),
            'product?': type('string').describe('Product'),
            'variable?': type('string').describe('Variable'),
            'description?': type('string').describe('Description'),
            'quantity?': type('string').describe('Quantity'),
            'unit?': type('string').describe('Unit'),
          }).describe('Usage'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
