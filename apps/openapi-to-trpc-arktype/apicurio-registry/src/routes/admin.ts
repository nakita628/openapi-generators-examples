import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArtifactTypeInfoSchema,
  ConfigurationPropertySchema,
  DownloadRefSchema,
  RoleMappingSchema,
  RoleTypeSchema,
  RuleSchema,
  RuleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminArtifactTypes: t.procedure.output(type(ArtifactTypeInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRules: t.procedure.output(type(RuleTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRules: t.procedure.input(RuleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRulesRule: t.procedure
    .input(type({ rule: RuleTypeSchema }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRulesRule: t.procedure
    .input(type({ rule: RuleTypeSchema, config: 'string', 'type?': RuleTypeSchema }))
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRulesRule: t.procedure.input(type({ rule: RuleTypeSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminExport: t.procedure
    .input(type({ 'forBrowser?': 'boolean' }))
    .output(DownloadRefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRoleMappingsPrincipalId: t.procedure
    .input(type({ principalId: 'string' }))
    .output(RoleMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRoleMappingsPrincipalId: t.procedure
    .input(type({ principalId: 'string', role: RoleTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRoleMappingsPrincipalId: t.procedure
    .input(type({ principalId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRoleMappings: t.procedure.output(type(RoleMappingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRoleMappings: t.procedure.input(RoleMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigProperties: t.procedure
    .output(type(ConfigurationPropertySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigPropertiesPropertyName: t.procedure
    .input(type({ propertyName: 'string' }))
    .output(ConfigurationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminConfigPropertiesPropertyName: t.procedure
    .input(type({ propertyName: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminConfigPropertiesPropertyName: t.procedure
    .input(type({ propertyName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
