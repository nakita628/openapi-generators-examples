import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegistryConfigurationListSchema } from '../components'

const t = initTRPC.create()

export const registriesRouter = t.router({
  getRegistries: t.procedure.output(RegistryConfigurationListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistries: t.procedure
    .input(
      type({
        'validate?': 'boolean',
        'registry?': type('string').describe(
          'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
        ),
        'registry_name?': type('string').describe(
          'human readable name associated with registry record',
        ),
        'registry_pass?': type('string').describe(
          'Password portion of credential to use for this registry',
        ),
        'registry_type?': type('string').describe('Type of registry'),
        'registry_user?': type('string').describe(
          'Username portion of credential to use for this registry',
        ),
        'registry_verify?': type('boolean').describe(
          'Use TLS/SSL verification for the registry URL',
        ),
      }),
    )
    .output(RegistryConfigurationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesRegistry: t.procedure
    .input(type({ registry: 'string' }))
    .output(RegistryConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesRegistry: t.procedure
    .input(
      type({
        registry: 'string',
        'validate?': 'boolean',
        'registry_name?': type('string').describe(
          'human readable name associated with registry record',
        ),
        'registry_pass?': type('string').describe(
          'Password portion of credential to use for this registry',
        ),
        'registry_type?': type('string').describe('Type of registry'),
        'registry_user?': type('string').describe(
          'Username portion of credential to use for this registry',
        ),
        'registry_verify?': type('boolean').describe(
          'Use TLS/SSL verification for the registry URL',
        ),
      }),
    )
    .output(RegistryConfigurationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesRegistry: t.procedure.input(type({ registry: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
