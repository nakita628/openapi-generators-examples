import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSwitchoverBlueGreenDeploymentRouter = t.router({
  getActionSwitchoverBlueGreenDeployment: t.procedure
    .input(
      type({
        BlueGreenDeploymentIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'SwitchoverTimeout?': 'number.integer >= 30',
        Action: "'SwitchoverBlueGreenDeployment'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverBlueGreenDeployment: t.procedure
    .input(type({ Action: "'SwitchoverBlueGreenDeployment'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
