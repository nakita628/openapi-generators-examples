import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  EmptySchema,
} from '../components'

const t = initTRPC.create()

export const deploymentEnvironmentsRouter = t.router({
  getDeploymentEnvironments: t.procedure
    .input(type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(DeploymentEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironments: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(type({ deploymentEnvironmentId: 'string' }))
    .output(DeploymentEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(type({ deploymentEnvironmentId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
