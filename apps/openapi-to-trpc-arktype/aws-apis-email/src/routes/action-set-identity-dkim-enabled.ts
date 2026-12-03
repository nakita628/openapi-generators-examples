import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetIdentityDkimEnabledRouter = t.router({
  getActionSetIdentityDkimEnabled: t.procedure
    .input(
      type({
        Identity: 'string',
        DkimEnabled: 'boolean',
        Action: "'SetIdentityDkimEnabled'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityDkimEnabled: t.procedure
    .input(type({ Action: "'SetIdentityDkimEnabled'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
