import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortainerEcrDataSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistrySchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const registriesRouter = t.router({
  getRegistries: t.procedure.output(type(PortainerRegistrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistries: t.procedure
    .input(RegistriesRegistryCreatePayloadSchema)
    .output(PortainerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerRegistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        Authentication: type('boolean').describe('Is authentication against this registry enabled'),
        'BaseURL?': type('string').describe('BaseURL is used for quay registry'),
        'Ecr?': PortainerEcrDataSchema.describe('ECR data'),
        Name: type('string').describe('Name that will be used to identify this registry'),
        'Password?': type('string').describe(
          'Password used to authenticate against this registry. required when Authentication is true',
        ),
        'Quay?': PortainerQuayRegistryDataSchema.describe('Quay data'),
        'RegistryAccesses?': PortainerRegistryAccessesSchema.describe('Registry access control'),
        URL: type('string').describe('URL or IP address of the Docker registry'),
        'Username?': type('string').describe(
          'Username used to authenticate against this registry. Required when Authentication is true',
        ),
      }),
    )
    .output(PortainerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistriesIdConfigure: t.procedure
    .input(
      type({
        id: 'number.integer',
        Authentication: type('boolean').describe('Is authentication against this registry enabled'),
        'Password?': type('string').describe(
          'Password used to authenticate against this registry. required when Authentication is true',
        ),
        'Region?': type('string').describe('ECR region'),
        'TLS?': type('boolean').describe('Use TLS'),
        'TLSCACertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('The TLS CA certificate file'),
        'TLSCertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('The TLS client certificate file'),
        'TLSKeyFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('The TLS client key file'),
        'TLSSkipVerify?': type('boolean').describe(
          'Skip the verification of the server TLS certificate',
        ),
        'Username?': type('string').describe(
          'Username used to authenticate against this registry. Required when Authentication is true',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistriesPing: t.procedure
    .input(RegistriesRegistryPingPayloadSchema)
    .output(RegistriesRegistryPingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
