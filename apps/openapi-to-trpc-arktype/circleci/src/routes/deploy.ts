import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComponentSchema,
  EnvironmentSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  PaginatedEnvironmentListSchema,
} from '../components'

const t = initTRPC.create()

export const deployRouter = t.router({
  getDeployEnvironments: t.procedure
    .input(
      type({ 'org-id': 'string.uuid', 'page-size': 'number.integer', 'page-token?': 'string' }),
    )
    .output(PaginatedEnvironmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployEnvironmentsEnvironmentId: t.procedure
    .input(type({ environment_id: 'string.uuid' }))
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponents: t.procedure
    .input(
      type({
        'org-id': 'string.uuid',
        'project-id?': 'string.uuid',
        'page-size': 'number.integer',
        'page-token?': 'string',
      }),
    )
    .output(PaginatedComponentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponentsComponentId: t.procedure
    .input(type({ component_id: 'string' }))
    .output(ComponentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponentsComponentIdVersions: t.procedure
    .input(type({ component_id: 'string', 'environment-id?': 'string.uuid' }))
    .output(PaginatedComponentVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
