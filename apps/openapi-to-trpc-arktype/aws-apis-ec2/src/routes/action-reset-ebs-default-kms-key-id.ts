import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionResetEbsDefaultKmsKeyIdRouter = t.router({
  getActionResetEbsDefaultKmsKeyId: t.procedure
    .input(
      type({ 'DryRun?': 'boolean', Action: "'ResetEbsDefaultKmsKeyId'", Version: "'2016-11-15'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetEbsDefaultKmsKeyId: t.procedure
    .input(type({ Action: "'ResetEbsDefaultKmsKeyId'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
