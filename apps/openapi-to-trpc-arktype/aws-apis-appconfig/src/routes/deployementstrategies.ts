import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deployementstrategiesRouter = t.router({
  deleteDeployementstrategiesDeploymentStrategyId: t.procedure
    .input(
      type({
        DeploymentStrategyId: type('string').and(
          /(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
