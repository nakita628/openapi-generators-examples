import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceRouter = t.router({
  getActionModifyVerifiedAccessInstance: t.procedure
    .input(
      type({
        VerifiedAccessInstanceId: 'string',
        'Description?': 'string',
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'ModifyVerifiedAccessInstance'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstance: t.procedure
    .input(type({ Action: "'ModifyVerifiedAccessInstance'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
