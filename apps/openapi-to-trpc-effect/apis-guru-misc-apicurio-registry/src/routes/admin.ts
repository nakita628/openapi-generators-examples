import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ArtifactTypeInfoSchema,
  ConfigurationPropertySchema,
  DownloadRefSchema,
  LogLevelSchema,
  NamedLogConfigurationSchema,
  RoleMappingSchema,
  RoleTypeSchema,
  RuleSchema,
  RuleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminArtifactTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ArtifactTypeInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigProperties: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigurationPropertySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigPropertiesPropertyName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ propertyName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConfigurationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminConfigPropertiesPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ propertyName: Schema.String, value: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminConfigPropertiesPropertyName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ propertyName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ forBrowser: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(DownloadRefSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminLoggers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NamedLogConfigurationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminLoggersLogger: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logger: Schema.String })))
    .output(Schema.toStandardSchemaV1(NamedLogConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminLoggersLogger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logger: Schema.String,
          level: LogLevelSchema.annotate({ description: '' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NamedLogConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminLoggersLogger: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logger: Schema.String })))
    .output(Schema.toStandardSchemaV1(NamedLogConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRoleMappings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleMappingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRoleMappings: t.procedure
    .input(Schema.toStandardSchemaV1(RoleMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRoleMappingsPrincipalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String })))
    .output(Schema.toStandardSchemaV1(RoleMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRoleMappingsPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ principalId: Schema.String, role: RoleTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRoleMappingsPrincipalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RuleTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRules: t.procedure.input(Schema.toStandardSchemaV1(RuleSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRulesRule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule: RuleTypeSchema })))
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRulesRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule: RuleTypeSchema,
          config: Schema.String,
          type: Schema.optionalKey(RuleTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRulesRule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule: RuleTypeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
