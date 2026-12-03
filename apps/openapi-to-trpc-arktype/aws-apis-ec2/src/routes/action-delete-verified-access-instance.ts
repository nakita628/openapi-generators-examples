import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessInstanceRouter = t.router({
  getActionDeleteVerifiedAccessInstance: t.procedure
    .input(
      type({
        VerifiedAccessInstanceId: 'string',
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'DeleteVerifiedAccessInstance'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessInstance: t.procedure
    .input(type({ Action: "'DeleteVerifiedAccessInstance'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
