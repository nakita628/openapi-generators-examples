import { t } from 'elysia'

export const ArchiveKindParamsSchema = t.UnionEnum(
  ['full', 'groups', 'rules', 'directives', 'parameters'],
  { example: 'full', default: undefined },
)

export const ChangeRequestIdParamsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 37,
  description: 'Change request id',
})

export const ComplianceLevelParamsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 4,
  default: 10,
})

export const CompliancePercentPrecisionParamsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 0,
  default: 2,
})

export const DatasourceIdParamsSchema = t.String({ example: 'test-data-source' })

export const DirectiveIdParamsSchema = t.String({
  format: 'uuid',
  example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
})

export const GroupCategoryIdParamsSchema = t.String({
  format: 'uuid',
  example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
  description: 'Group category id',
})

export const GroupIdParamsSchema = t.String({
  format: 'uuid',
  example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
})

export const IncludeParamsSchema = t.String({ example: 'minimal', default: 'default' })

export const NodeCompositionParamsSchema = t.UnionEnum(['and', 'or'], {
  example: 'and',
  default: 'and',
})

export const NodeDeleteModeParamsSchema = t.UnionEnum(['move', 'erase'], {
  example: 'move',
  default: 'move',
})

export const NodeIdParamsSchema = t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' })

export const NodeIdsParamsSchema = t.String({
  example: '8403353b-42c4-46f5-a08d-bc77a1a0bad9,root',
  default: 'default',
})

export const NodeQueryParamsSchema = t.Unknown()

export const NodeSelectParamsSchema = t.String({ default: 'node' })

export const NodeWhereParamsSchema = t.Unknown()

export const ParameterIdParamsSchema = t.String({ example: 'rudder_file_edit_header' })

export const RuleCategoryIdParamsSchema = t.String({
  format: 'uuid',
  example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
  description: 'Rule category id',
})

export const RuleIdParamsSchema = t.String({
  format: 'uuid',
  example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
})

export const SecretNameParamsSchema = t.String()

export const SettingAllowedNetworksParamsSchema = t.String({
  example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
})

export const SettingIdParamsSchema = t.String({ example: 'global_policy_mode' })

export const TechniqueIdParamsSchema = t.String({
  example: 'userManagement',
  description: 'Technique ID',
})

export const TechniqueVersionParamsSchema = t.String({
  example: '6.0',
  description: 'Technique version',
})

export const UsernameParamsSchema = t.String({ example: 'JaneDoe' })
