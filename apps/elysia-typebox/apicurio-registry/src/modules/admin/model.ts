import { t, type UnwrapSchema } from 'elysia'
import {
  ArtifactTypeInfoSchema,
  ConfigurationPropertySchema,
  RoleMappingSchema,
  RuleTypeSchema,
} from '../../components/schemas'

export const AdminModel = {
  listArtifactTypesResponse200: t.Array(ArtifactTypeInfoSchema),
  listGlobalRulesResponse200: t.Array(RuleTypeSchema),
  getGlobalRuleConfigParams: t.Object({
    rule: t.UnionEnum(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE'], {
      example: 'VALIDITY',
      description: '',
      default: undefined,
    }),
  }),
  updateGlobalRuleConfigParams: t.Object({
    rule: t.UnionEnum(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE'], {
      example: 'VALIDITY',
      description: '',
      default: undefined,
    }),
  }),
  deleteGlobalRuleParams: t.Object({
    rule: t.UnionEnum(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE'], {
      example: 'VALIDITY',
      description: '',
      default: undefined,
    }),
  }),
  exportDataQuery: t.Object({ forBrowser: t.Optional(t.Boolean()) }),
  importDataHeaders: t.Object({
    'x-registry-preserve-globalid': t.Optional(t.Boolean()),
    'x-registry-preserve-contentid': t.Optional(t.Boolean()),
  }),
  getRoleMappingParams: t.Object({ principalId: t.String() }),
  updateRoleMappingParams: t.Object({ principalId: t.String() }),
  deleteRoleMappingParams: t.Object({ principalId: t.String() }),
  listRoleMappingsResponse200: t.Array(RoleMappingSchema),
  listConfigPropertiesResponse200: t.Array(ConfigurationPropertySchema),
  getConfigPropertyParams: t.Object({ propertyName: t.String() }),
  updateConfigPropertyParams: t.Object({ propertyName: t.String() }),
  resetConfigPropertyParams: t.Object({ propertyName: t.String() }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
