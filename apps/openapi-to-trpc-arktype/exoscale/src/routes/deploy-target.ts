import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeployTargetSchema } from '../components'

const t = initTRPC.create()

export const deployTargetRouter = t.router({
  getDeployTarget: t.procedure
    .output(type({ 'deploy-targets?': type(DeployTargetSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployTargetId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DeployTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
