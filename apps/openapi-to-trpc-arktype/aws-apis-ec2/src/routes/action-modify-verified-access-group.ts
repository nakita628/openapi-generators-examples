import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessGroupRouter = t.router({
  getActionModifyVerifiedAccessGroup: t.procedure
    .input(
      type({
        VerifiedAccessGroupId: 'string',
        'VerifiedAccessInstanceId?': 'string',
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVerifiedAccessGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessGroup: t.procedure
    .input(type({ Action: "'ModifyVerifiedAccessGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
