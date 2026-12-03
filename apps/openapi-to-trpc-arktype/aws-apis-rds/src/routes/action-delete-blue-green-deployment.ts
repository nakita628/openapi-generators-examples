import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteBlueGreenDeploymentRouter = t.router({
  getActionDeleteBlueGreenDeployment: t.procedure
    .input(
      type({
        BlueGreenDeploymentIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'DeleteTarget?': 'boolean',
        Action: "'DeleteBlueGreenDeployment'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteBlueGreenDeployment: t.procedure
    .input(type({ Action: "'DeleteBlueGreenDeployment'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
