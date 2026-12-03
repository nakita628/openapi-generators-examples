import { t } from 'elysia'
import {
  AnalystDataIDSchema,
  AnalystDataTypeSchema,
  AnalystObjectTypeSchema,
  AttributeIdSchema,
  AuthKeyIdSchema,
  CollectionIdSchema,
  EventIdSchema,
  EventReportIdSchema,
  FeedIdSchema,
  GalaxyClusterIdSchema,
  GalaxyIdSchema,
  IsLocalSchema,
  NoticelistIdSchema,
  ObjectIdSchema,
  ObjectTemplateIdSchema,
  OrganisationIdSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
  SharingGroupServerIdSchema,
  SightingIdSchema,
  TagCollectionIdSchema,
  TagIdSchema,
  TaxonomyIdSchema,
  UUIDSchema,
  UserIdSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  WarninglistIdSchema,
} from './schemas'

export const EventIdParameterParamsSchema = t.Union([EventIdSchema, UUIDSchema])

export const AttributeIdParameterParamsSchema = t.Union([AttributeIdSchema, UUIDSchema])

export const TagIdParameterParamsSchema = TagIdSchema

export const LocalParameterParamsSchema = IsLocalSchema

export const TagSearchTermParameterParamsSchema = t.String({ example: '%tlp%' })

export const GalaxyIdParameterParamsSchema = t.Union([GalaxyIdSchema, UUIDSchema])

export const GalaxyClusterIdParameterParamsSchema = t.Union([GalaxyClusterIdSchema, UUIDSchema])

export const UserIdParameterParamsSchema = UserIdSchema

export const FirstTimeResetParameterParamsSchema = t.UnionEnum(['0', '1'], { default: undefined })

export const OrganisationIdParameterParamsSchema = t.Union([OrganisationIdSchema, UUIDSchema])

export const ServerIdParameterParamsSchema = t.Union([ServerIdSchema, UUIDSchema])

export const PullTechniqueParameterParamsSchema = t.UnionEnum(
  ['full', 'incremental', 'pull_relevant_clusters'],
  { default: undefined },
)

export const PushTechniqueParameterParamsSchema = t.UnionEnum(['full', 'incremental'], {
  default: undefined,
})

export const WorkerTypeParameterParamsSchema = t.UnionEnum(
  ['default', 'email', 'scheduler', 'cache', 'prio', 'update'],
  { default: undefined },
)

export const WorkerPidParameterParamsSchema = t.String({ pattern: '^\\d+$' })

export const SettingNameParameterParamsSchema = t.String({ example: 'MISP.background_jobs' })

export const SharingGroupIdParameterParamsSchema = t.Union([SharingGroupIdSchema, UUIDSchema])

export const SharingGroupBlueprintIdParameterParamsSchema = t.Union([
  SharingGroupIdSchema,
  UUIDSchema,
])

export const SharingGroupServerIdParameterParamsSchema = SharingGroupServerIdSchema

export const FeedIdParameterParamsSchema = t.Union([FeedIdSchema, UUIDSchema])

export const WarninglistIdParameterParamsSchema = WarninglistIdSchema

export const NoticelistIdParameterParamsSchema = NoticelistIdSchema

export const SightingIdParameterParamsSchema = SightingIdSchema

export const CacheFeedsScopeParameterParamsSchema = t.UnionEnum(['all', 'csv', 'freetext'], {
  default: undefined,
})

export const AttachTargetIdParameterParamsSchema = t.Union([
  EventIdSchema,
  AttributeIdSchema,
  TagCollectionIdSchema,
])

export const AttachTargetTypeParameterParamsSchema = t.UnionEnum(
  ['event', 'attribute', 'tag_collection'],
  { default: undefined },
)

export const AttributeStatisticsContextParameterParamsSchema = t.UnionEnum(['type', 'category'], {
  default: 'type',
})

export const AttributeStatisticsPercentageParameterParamsSchema = t.Integer({
  maximum: 9007199254740991,
})

export const ObjectIdParameterParamsSchema = t.Union([ObjectIdSchema, UUIDSchema])

export const HardDeleteParameterParamsSchema = t.UnionEnum(['0', '1'], { default: undefined })

export const ObjectTemplateIdParameterParamsSchema = t.Union([ObjectTemplateIdSchema, UUIDSchema])

export const AuthKeyIdParameterParamsSchema = t.Union([AuthKeyIdSchema, UUIDSchema])

export const UserSettingIdParameterParamsSchema = UserSettingIdSchema

export const UserSettingNameParameterParamsSchema = UserSettingNameSchema

export const TaxonomyIdParameterParamsSchema = TaxonomyIdSchema

export const EventReportIdParameterParamsSchema = t.Union([EventReportIdSchema, UUIDSchema])

export const AnalystDataIdParameterParamsSchema = t.Union([AnalystDataIDSchema, UUIDSchema])

export const AnalystDataTypeParameterParamsSchema = AnalystDataTypeSchema

export const AnalystDataObjectUUIDParameterParamsSchema = UUIDSchema

export const AnalystDataObjectTypeParameterParamsSchema = AnalystObjectTypeSchema

export const CollectionIdParameterParamsSchema = t.Union([CollectionIdSchema, UUIDSchema])
