import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateEnvironmentOperationsRoleRouter = t.router({
  getActionDisassociateEnvironmentOperationsRole: t.procedure
    .input(
      type({
        EnvironmentName: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: "'DisassociateEnvironmentOperationsRole'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnvironmentOperationsRole: t.procedure
    .input(type({ Action: "'DisassociateEnvironmentOperationsRole'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
