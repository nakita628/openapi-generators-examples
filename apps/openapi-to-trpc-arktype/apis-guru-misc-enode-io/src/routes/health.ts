import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthReady: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthVendors: t.procedure
    .output(
      type(
        type({
          'displayName?': type('string').describe('Displayable name of the Vendor'),
          'status?': type("'READY' | 'ELEVATED_ERROR_RATE' | 'OUTAGE'").describe(
            'Ready-state of the Vendor',
          ),
          'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
        }).describe('Vendor status and metadata'),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
