import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegistryConfigurationListSchema } from '../components'

const t = initTRPC.create()

export const registriesRouter = t.router({
  getRegistries: t.procedure
    .output(Schema.toStandardSchemaV1(RegistryConfigurationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(Schema.Boolean),
          registry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
            }),
          ),
          registry_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'human readable name associated with registry record',
            }),
          ),
          registry_pass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password portion of credential to use for this registry',
            }),
          ),
          registry_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of registry' }),
          ),
          registry_user: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username portion of credential to use for this registry',
            }),
          ),
          registry_verify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use TLS/SSL verification for the registry URL',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistryConfigurationListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registry: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegistryConfigurationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesRegistry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registry: Schema.String,
          validate: Schema.optionalKey(Schema.Boolean),
          registry_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'human readable name associated with registry record',
            }),
          ),
          registry_pass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password portion of credential to use for this registry',
            }),
          ),
          registry_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of registry' }),
          ),
          registry_user: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username portion of credential to use for this registry',
            }),
          ),
          registry_verify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use TLS/SSL verification for the registry URL',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistryConfigurationListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registry: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
