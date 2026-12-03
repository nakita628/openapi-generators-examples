import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyIdentityIdFormatRouter = t.router({
  getActionModifyIdentityIdFormat: t.procedure
    .input(
      type({
        PrincipalArn: 'string',
        Resource: 'string',
        UseLongIds: 'boolean',
        Action: "'ModifyIdentityIdFormat'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIdentityIdFormat: t.procedure
    .input(type({ Action: "'ModifyIdentityIdFormat'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
