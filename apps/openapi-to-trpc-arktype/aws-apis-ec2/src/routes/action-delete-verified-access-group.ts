import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessGroupRouter = t.router({
  getActionDeleteVerifiedAccessGroup: t.procedure
    .input(
      type({
        VerifiedAccessGroupId: 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteVerifiedAccessGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessGroup: t.procedure
    .input(type({ Action: "'DeleteVerifiedAccessGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
