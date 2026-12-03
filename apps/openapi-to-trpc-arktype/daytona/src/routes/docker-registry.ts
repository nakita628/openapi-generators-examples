import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRegistryRouter = t.router({
  getDockerRegistry: t.procedure.output(type(DockerRegistrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDockerRegistry: t.procedure
    .input(CreateDockerRegistrySchema)
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryRegistryPushAccess: t.procedure
    .input(type({ 'regionId?': 'string' }))
    .output(RegistryPushAccessDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryId: t.procedure
    .input(type({ id: 'string' }))
    .output(DockerRegistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDockerRegistryId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDockerRegistryId: t.procedure
    .input(
      type({
        id: 'string',
        name: type('string').describe('Registry name'),
        url: type('string').describe('Registry URL'),
        username: type('string').describe('Registry username'),
        'password?': type('string').describe('Registry password'),
        'project?': type('string').describe('Registry project'),
      }),
    )
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
