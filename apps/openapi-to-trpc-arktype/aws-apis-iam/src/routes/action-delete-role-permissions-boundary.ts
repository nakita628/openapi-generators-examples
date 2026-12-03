import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteRolePermissionsBoundaryRouter = t.router({
  getActionDeleteRolePermissionsBoundary: t.procedure
    .input(
      type({
        RoleName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Action: "'DeleteRolePermissionsBoundary'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRolePermissionsBoundary: t.procedure
    .input(type({ Action: "'DeleteRolePermissionsBoundary'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
