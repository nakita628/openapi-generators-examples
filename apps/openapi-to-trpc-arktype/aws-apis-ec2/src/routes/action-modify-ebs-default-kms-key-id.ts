import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyEbsDefaultKmsKeyIdRouter = t.router({
  getActionModifyEbsDefaultKmsKeyId: t.procedure
    .input(
      type({
        KmsKeyId: 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyEbsDefaultKmsKeyId'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEbsDefaultKmsKeyId: t.procedure
    .input(type({ Action: "'ModifyEbsDefaultKmsKeyId'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
