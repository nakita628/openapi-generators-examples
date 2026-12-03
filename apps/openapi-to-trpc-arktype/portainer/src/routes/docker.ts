import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRouter = t.router({
  getDockerEnvironmentIdContainersContainerIdGpus: t.procedure
    .input(type({ environmentId: 'number.integer', containerId: 'number.integer' }))
    .output(ContainersContainerGpusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdDashboard: t.procedure
    .input(type({ environmentId: 'number.integer' }))
    .output(DockerDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdImages: t.procedure
    .input(type({ environmentId: 'number.integer', 'withUsage?': 'boolean' }))
    .output(type(ImagesImageResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
