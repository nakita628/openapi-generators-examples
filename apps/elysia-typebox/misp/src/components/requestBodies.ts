import { t } from 'elysia'
import {
  AnalysisLevelIdSchema,
  AnalystNoteSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  AttackGalaxyRestSearchFilterSchema,
  AttributeCategorySchema,
  AttributeCommentSchema,
  AttributeNoIdSchema,
  AttributeRestSearchFilterSchema,
  AttributeSchema,
  AttributeTypeSchema,
  AttributeValueSchema,
  AuthKeyIdSchema,
  AuthKeyRawSchema,
  BaseCollectionSchema,
  DashboardAccessUserSettingSchema,
  DashboardUserSettingSchema,
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  DefaultRestSearchParametersUserSettingSchema,
  DirectionSearchFieldSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EnforceWarninglistRestSearchFilterSchema,
  EnrichModulesListSchema,
  EventIdSchema,
  EventIndexHideColumnsUserSettingSchema,
  EventNoIdSchema,
  EventReportNoIdSchema,
  EventsRestSearchReturnFormatSchema,
  ExcludeLocalTagsRestSearchFilterSchema,
  ExtendedRestSearchFlagSchema,
  ExtendingRestSearchFlagSchema,
  FeedCachingEnabledFlagSchema,
  FeedDeleteLocalFileFlagSchema,
  FeedDeltaMergeFlagSchema,
  FeedEnabledFlagSchema,
  FeedFixedEventSchema,
  FeedForceToIDSFlagSchema,
  FeedHeadersSchema,
  FeedIdSchema,
  FeedInputSourceSchema,
  FeedLookupVisibleFlagSchema,
  FeedNameSchema,
  FeedOverrideIDSFlagSchema,
  FeedProviderSchema,
  FeedRulesSchema,
  FeedSourceFormatSchema,
  FeedUrlSchema,
  GalaxyClusterSchema,
  GalaxyValueSearchFilterSchema,
  HeaderlessRestSearchFlagSchema,
  HomepageUserSettingSchema,
  ImportGalaxyClusterItemSchema,
  IncludeContextRestSearchFlagSchema,
  IncludeSightingDbRestSearchFlagSchema,
  IncludeWarninglistHitsRestSearchFlagSchema,
  IsReadOnlySchema,
  LastRestSearchFilterSchema,
  LimitSearchFilterSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogTitleSchema,
  MetadataRestSearchFilterSchema,
  ModelIdSchema,
  ModelNameSchema,
  NullableTimestampSchema,
  ObjectRelationRestSearchFilterSchema,
  ObjectRelationSchema,
  ObjectRestSearchFilterSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  PublishAlertFilterUserSettingSchema,
  PublishedFlagSchema,
  RequestedAttributesRestSearchFilterSchema,
  SearchAllRestSearchFilterSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  SharingGroupIDRestSearchFilterSchema,
  SharingGroupIdSchema,
  SharingGroupNoIdSchema,
  SharingGroupSchema,
  SoftDeletedFlagValuesToIncludeSchema,
  SortSearchFieldSchema,
  TagIdSchema,
  TagNameSchema,
  TagNoIdSchema,
  TagNumericalValueOverrideUserSettingSchema,
  TagsRestSearchFilterSchema,
  ThreatLevelIdSchema,
  TimestampSchema,
  ToIDSSchema,
  UUIDSchema,
  UserIdSchema,
  UserNoIdSchema,
  UserSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  WithAttachmentsRestSearchFilterSchema,
} from './schemas'

export const IndexMinimalAnalystDataRequestRequestBodySchema = t.Object({
  orgc_name: t.Optional(t.Union([OrganisationNameSchema, t.Array(OrganisationNameSchema)])),
})

export const AddAttributeRequestRequestBodySchema = AttributeNoIdSchema

export const AddCollectionRequestRequestBodySchema = t.Intersect([
  t.Object({ uuid: t.Optional(UUIDSchema) }),
  BaseCollectionSchema,
])

export const EditAttributeRequestRequestBodySchema = AttributeSchema

export const RestSearchAttributesRequestRequestBodySchema = AttributeRestSearchFilterSchema

export const AddEventRequestRequestBodySchema = EventNoIdSchema

export const EditEventRequestRequestBodySchema = EventNoIdSchema

export const SearchCollectionsRequestRequestBodySchema = t.Object({
  'Collection.uuid': t.Optional(t.String({ maxLength: 36, example: 'c99506a6-%' })),
  'Collection.type': t.Optional(t.String({ example: 'campaign%' })),
  'Collection.name': t.Optional(t.String({ maxLength: 191, example: 'APT Campaign%' })),
})

export const SearchEventRequestRequestBodySchema = t.Object({
  page: t.Optional(PageSearchFilterSchema),
  limit: t.Optional(LimitSearchFilterSchema),
  sort: t.Optional(SortSearchFieldSchema),
  direction: t.Optional(DirectionSearchFieldSchema),
  minimal: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
        default: false,
      }),
      t.Null(),
    ]),
  ),
  attribute: t.Optional(
    t.Union([
      t.String({
        example: 'covert channel',
        description: 'Filter events matching the given string with attributes values',
      }),
      t.Null(),
    ]),
  ),
  eventid: t.Optional(EventIdSchema),
  datefrom: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-05', description: 'Event creation date is greater or equal' }),
      t.Null(),
    ]),
  ),
  dateuntil: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-05', description: 'Event creation date is less or equal' }),
      t.Null(),
    ]),
  ),
  org: t.Optional(
    t.Union([
      t.String({
        example: 'CIRCL',
        description: 'Filter events by matching the creator organisation name',
      }),
      t.Null(),
    ]),
  ),
  eventinfo: t.Optional(
    t.Union([
      t.String({
        example: 'Phishing campaign',
        description: 'Filter events by matching the event info text',
      }),
      t.Null(),
    ]),
  ),
  tag: t.Optional(TagNameSchema),
  tags: t.Optional(
    t.Union([
      t.Array(TagNameSchema, {
        example: ['tlp:amber', 'cycat:scope="exploit"'],
        description:
          'Filter events by matching *any* of the event tags of a given list of tag names',
      }),
      t.Null(),
    ]),
  ),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharinggroup: t.Optional(SharingGroupIdSchema),
  analysis: t.Optional(AnalysisLevelIdSchema),
  threatlevel: t.Optional(ThreatLevelIdSchema),
  extending: t.Optional(ExtendingRestSearchFlagSchema),
  extended: t.Optional(ExtendedRestSearchFlagSchema),
  email: t.Optional(
    t.Union([
      t.String({
        format: 'email',
        example: 'admin@admin.test',
        description: 'Filter events by matching the event creator user email',
      }),
      t.Null(),
    ]),
  ),
  hasproposal: t.Optional(
    t.Union([
      t.String({
        example: '1',
        description:
          'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
      }),
      t.Null(),
    ]),
  ),
  timestamp: t.Optional(
    t.Union([
      t.String({ example: '1', description: 'Event timestamp greater or equal' }),
      t.Null(),
    ]),
  ),
  publish_timestamp: t.Optional(
    t.Union([
      t.String({ example: '1', description: 'Event publish timestamp greater or equal' }),
      t.Null(),
    ]),
  ),
  searchDatefrom: t.Optional(
    t.Union([
      t.String({
        example: '2020-01-20',
        description:
          'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
      }),
      t.Null(),
    ]),
  ),
  searchDateuntil: t.Optional(
    t.Union([
      t.String({
        example: '2020-01-20',
        description:
          'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
      }),
      t.Null(),
    ]),
  ),
})

export const RestSearchEventsRequestRequestBodySchema = t.Object({
  page: t.Optional(PageSearchFilterSchema),
  limit: t.Optional(LimitSearchFilterSchema),
  value: t.Optional(AttributeValueSchema),
  type: t.Optional(AttributeTypeSchema),
  category: t.Optional(AttributeCategorySchema),
  org: t.Optional(t.Union([OrganisationIdSchema, OrganisationNameSchema])),
  tags: t.Optional(TagsRestSearchFilterSchema),
  event_tags: t.Optional(TagsRestSearchFilterSchema),
  searchall: t.Optional(SearchAllRestSearchFilterSchema),
  from: t.Optional(DateRestSearchFilterSchema),
  to: t.Optional(DateRestSearchFilterSchema),
  last: t.Optional(LastRestSearchFilterSchema),
  eventid: t.Optional(EventIdSchema),
  withAttachments: t.Optional(WithAttachmentsRestSearchFilterSchema),
  sharinggroup: t.Optional(SharingGroupIDRestSearchFilterSchema),
  metadata: t.Optional(MetadataRestSearchFilterSchema),
  uuid: t.Optional(UUIDSchema),
  publish_timestamp: t.Optional(TimestampSchema),
  timestamp: t.Optional(TimestampSchema),
  published: t.Optional(PublishedFlagSchema),
  enforceWarninglist: t.Optional(EnforceWarninglistRestSearchFilterSchema),
  sgReferenceOnly: t.Optional(t.Boolean({ description: 'Will only return the sharing group ID' })),
  requested_attributes: t.Optional(RequestedAttributesRestSearchFilterSchema),
  includeContext: t.Optional(IncludeContextRestSearchFlagSchema),
  headerless: t.Optional(HeaderlessRestSearchFlagSchema),
  includeWarninglistHits: t.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
  attackGalaxy: t.Optional(AttackGalaxyRestSearchFilterSchema),
  to_ids: t.Optional(ToIDSSchema),
  deleted: t.Optional(SoftDeletedFlagValuesToIncludeSchema),
  excludeLocalTags: t.Optional(ExcludeLocalTagsRestSearchFilterSchema),
  date: t.Optional(DateRestSearchFilterSchema),
  includeSightingdb: t.Optional(IncludeSightingDbRestSearchFlagSchema),
  tag: t.Optional(TagNameSchema),
  object_relation: t.Optional(ObjectRelationRestSearchFilterSchema),
  threat_level_id: t.Optional(ThreatLevelIdSchema),
  extending: t.Optional(ExtendingRestSearchFlagSchema),
  extended: t.Optional(ExtendedRestSearchFlagSchema),
  returnFormat: t.Optional(EventsRestSearchReturnFormatSchema),
})

export const EnrichEventRequestRequestBodySchema = EnrichModulesListSchema

export const EnrichAttributeRequestRequestBodySchema = EnrichModulesListSchema

export const SearchGalaxyRequestRequestBodySchema = t.Object({
  value: t.Optional(GalaxyValueSearchFilterSchema),
})

export const ImportGalaxyClusterRequestRequestBodySchema = t.Array(ImportGalaxyClusterItemSchema)

export const ExportGalaxyClusterRequestRequestBodySchema = t.Object({
  Galaxy: t.Optional(
    t.Object({
      default: t.Optional(
        t.Boolean({
          description:
            'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
        }),
      ),
      custom: t.Optional(
        t.Boolean({
          description:
            'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
        }),
      ),
      distribution: t.Optional(
        t.Union([DistributionLevelIdSchema, t.Array(DistributionLevelIdSchema)], {
          description:
            'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
        }),
      ),
      format: t.Optional(
        t.UnionEnum(['default', 'misp-galaxy'], {
          description:
            'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
          default: undefined,
        }),
      ),
      download: t.Optional(
        t.Boolean({
          description:
            'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
        }),
      ),
    }),
  ),
})

export const AttachGalaxyClusterRequestRequestBodySchema = t.Object({
  Galaxy: t.Optional(
    t.Object({
      target_id: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 1235,
          description: 'Target galaxy cluster to attach.',
        }),
      ),
    }),
  ),
})

export const SearchGalaxyClustersRequestRequestBodySchema = t.Object({
  context: t.Optional(t.UnionEnum(['all', 'default', 'org', 'deleted'], { default: undefined })),
  searchall: t.Optional(
    t.String({
      example: 'botnet',
      description:
        'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
    }),
  ),
})

export const AddGalaxyClusterRequestRequestBodySchema = GalaxyClusterSchema

export const EditGalaxyClusterRequestRequestBodySchema = GalaxyClusterSchema

export const AddUserRequestRequestBodySchema = UserNoIdSchema

export const EditUserRequestRequestBodySchema = UserSchema

export const AddOrganisationRequestRequestBodySchema = OrganisationNoIdSchema

export const EditOrganisationRequestRequestBodySchema = t.Object({
  name: t.Optional(OrganisationNameSchema),
  type: t.Optional(OrganisationTypeSchema),
  nationality: t.Optional(t.Union([t.String(), t.Null()])),
  sector: t.Optional(t.Union([t.String(), t.Null()])),
  contacts: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  local: t.Optional(t.Union([t.Boolean(), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  restricted_to_domain: t.Optional(t.Union([t.Array(t.String({ format: 'hostname' })), t.Null()])),
})

export const AddServerRequestRequestBodySchema = ServerNoIdSchema

export const EditServerRequestRequestBodySchema = ServerSchema

export const EditServerSettingRequestRequestBodySchema = t.Object({
  value: t.Optional(t.Union([t.String(), t.Boolean(), t.Number(), t.Object({})])),
})

export const ImportServerRequestRequestBodySchema = t.Object({
  name: t.Optional(ServerNameSchema),
  url: t.Optional(t.String({ example: 'https://misppriv.circl.lu' })),
  uuid: t.Optional(UUIDSchema),
  authkey: t.Optional(AuthKeyRawSchema),
  Organisation: t.Optional(t.Object({ name: t.Optional(OrganisationNameSchema) })),
})

export const AddSharingGroupRequestRequestBodySchema = SharingGroupNoIdSchema

export const EditSharingGroupRequestRequestBodySchema = SharingGroupSchema

export const AddSharingGroupBlueprintRequestRequestBodySchema = SharingGroupBlueprintAddSchema

export const EditSharingGroupBlueprintRequestRequestBodySchema = t.Object({
  SharingGroupBlueprint: t.Optional(SharingGroupBlueprintEditSchema),
})

export const AddFeedRequestRequestBodySchema = t.Object({
  name: t.Optional(FeedNameSchema),
  provider: t.Optional(FeedProviderSchema),
  url: t.Optional(FeedUrlSchema),
  rules: t.Optional(FeedRulesSchema),
  enabled: t.Optional(FeedEnabledFlagSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  tag_id: t.Optional(TagIdSchema),
  source_format: t.Optional(FeedSourceFormatSchema),
  fixed_event: t.Optional(FeedFixedEventSchema),
  delta_merge: t.Optional(FeedDeltaMergeFlagSchema),
  event_id: t.Optional(EventIdSchema),
  publish: t.Optional(PublishedFlagSchema),
  override_ids: t.Optional(FeedOverrideIDSFlagSchema),
  input_source: t.Optional(FeedInputSourceSchema),
  delete_local_file: t.Optional(FeedDeleteLocalFileFlagSchema),
  lookup_visible: t.Optional(FeedLookupVisibleFlagSchema),
  headers: t.Optional(FeedHeadersSchema),
  caching_enabled: t.Optional(FeedCachingEnabledFlagSchema),
  force_to_ids: t.Optional(FeedForceToIDSFlagSchema),
  orgc_id: t.Optional(OrganisationIdSchema),
})

export const EditFeedRequestRequestBodySchema = t.Object({
  id: t.Optional(FeedIdSchema),
  name: t.Optional(FeedNameSchema),
  provider: t.Optional(FeedProviderSchema),
  url: t.Optional(FeedUrlSchema),
  rules: t.Optional(FeedRulesSchema),
  enabled: t.Optional(FeedEnabledFlagSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  tag_id: t.Optional(TagIdSchema),
  source_format: t.Optional(FeedSourceFormatSchema),
  fixed_event: t.Optional(FeedFixedEventSchema),
  delta_merge: t.Optional(FeedDeltaMergeFlagSchema),
  event_id: t.Optional(EventIdSchema),
  publish: t.Optional(PublishedFlagSchema),
  override_ids: t.Optional(FeedOverrideIDSFlagSchema),
  input_source: t.Optional(FeedInputSourceSchema),
  delete_local_file: t.Optional(FeedDeleteLocalFileFlagSchema),
  lookup_visible: t.Optional(FeedLookupVisibleFlagSchema),
  headers: t.Optional(FeedHeadersSchema),
  caching_enabled: t.Optional(FeedCachingEnabledFlagSchema),
  force_to_ids: t.Optional(FeedForceToIDSFlagSchema),
  orgc_id: t.Optional(OrganisationIdSchema),
})

export const WarninglistsSearchRequestRequestBodySchema = t.Unknown()

export const WarninglistsToggleEnableRequestRequestBodySchema = t.Unknown()

export const WarninglistCheckValuesRequestRequestBodySchema = t.Array(
  t.String({ example: '10.128.0.2' }),
)

export const ToggleEnableNoticelistRequestRequestBodySchema = t.Object({
  Noticelist: t.Optional(
    t.Object({
      data: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Id of the noticelist to enable/disable.',
        }),
      ),
    }),
  ),
})

export const RestSearchObjectsRequestRequestBodySchema = ObjectRestSearchFilterSchema

export const AddObjectRequestRequestBodySchema = t.Object({
  Attribute: t.Optional(
    t.Array(
      t.Object({
        category: t.Optional(AttributeCategorySchema),
        value: t.Optional(AttributeValueSchema),
        to_ids: t.Optional(ToIDSSchema),
        disable_correlation: t.Optional(DisableCorrelationFlagSchema),
        distribution: t.Optional(DistributionLevelIdSchema),
        comment: t.Optional(AttributeCommentSchema),
        object_relation: t.Optional(ObjectRelationSchema),
      }),
    ),
  ),
})

export const AddSightingsRequestRequestBodySchema = t.Object({
  values: t.Optional(t.Array(AttributeValueSchema)),
  timestamp: t.Optional(NullableTimestampSchema),
  filters: t.Optional(AttributeRestSearchFilterSchema),
})

export const AddTagRequestRequestBodySchema = TagNoIdSchema

export const EditTagRequestRequestBodySchema = TagNoIdSchema

export const GetLogsRequestRequestBodySchema = t.Object({
  page: t.Optional(PageSearchFilterSchema),
  limit: t.Optional(LimitSearchFilterSchema),
  id: t.Optional(LogIdSchema),
  title: t.Optional(LogTitleSchema),
  created: t.Optional(t.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])),
  model: t.Optional(ModelNameSchema),
  model_id: t.Optional(ModelIdSchema),
  action: t.Optional(LogActionTypeSchema),
  user_id: t.Optional(UserIdSchema),
  change: t.Optional(
    t.String({
      example: '%name () => (ORGNAME)%',
      description: 'Text search for log change property',
    }),
  ),
  email: t.Optional(t.String({ format: 'email' })),
  org: t.Optional(
    t.String({ example: 'ORG_%', description: 'Text search for log organisation name property' }),
  ),
  description: t.Optional(
    t.String({ example: '%updated by User%', description: 'Text search for log change property' }),
  ),
  ip: t.Optional(t.String({ description: 'Text search for log ip property' })),
})

export const GetAuthKeyRequestRequestBodySchema = t.Object({
  page: t.Optional(PageSearchFilterSchema),
  limit: t.Optional(LimitSearchFilterSchema),
  id: t.Optional(AuthKeyIdSchema),
  uuid: t.Optional(UUIDSchema),
  authkey_start: t.Optional(
    t.String({ description: 'Search term matching the first 4 characters of the authkey' }),
  ),
  authkey_end: t.Optional(
    t.String({ description: 'Search term matching the last 4 characters of the authkey' }),
  ),
  created: t.Optional(DateRestSearchFilterSchema),
  expiration: t.Optional(DateRestSearchFilterSchema),
  read_only: t.Optional(IsReadOnlySchema),
  user_id: t.Optional(UserIdSchema),
  comment: t.Optional(t.String()),
  allowed_ips: t.Optional(
    t.String({
      example: '["127.0.0.1","127.0.0.2"]',
      description: 'Stringified JSON array of the IP addresses.',
    }),
  ),
  last_used: t.Optional(DateRestSearchFilterSchema),
})

export const AddAuthKeyRequestRequestBodySchema = t.Object({
  uuid: t.Optional(UUIDSchema),
  read_only: t.Optional(IsReadOnlySchema),
  user_id: t.Optional(UserIdSchema),
  comment: t.Optional(t.String()),
  allowed_ips: t.Optional(
    t.Union([t.Array(t.String({ example: '127.0.0.1', description: 'IP address' })), t.Null()]),
  ),
})

export const EditAuthKeyRequestRequestBodySchema = t.Object({
  read_only: t.Optional(IsReadOnlySchema),
  comment: t.Optional(t.String()),
  allowed_ips: t.Optional(
    t.Union([t.Array(t.String({ example: '127.0.0.1', description: 'IP address' })), t.Null()]),
  ),
})

export const GetUserSettingRequestRequestBodySchema = t.Object({
  id: t.Optional(UserSettingIdSchema),
  setting: t.Optional(UserSettingNameSchema),
  user_id: t.Optional(UserIdSchema),
})

export const SetUserSettingRequestRequestBodySchema = t.Union([
  DashboardUserSettingSchema,
  PublishAlertFilterUserSettingSchema,
  DashboardAccessUserSettingSchema,
  HomepageUserSettingSchema,
  DefaultRestSearchParametersUserSettingSchema,
  TagNumericalValueOverrideUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
])

export const AddEventReportRequestRequestBodySchema = EventReportNoIdSchema

export const ImportFromURLEventReportRequestRequestBodySchema = t.Object({
  url: t.Optional(t.String({ example: 'https://domain.example/blogpost/123.pdf' })),
})

export const AddAnalystDataRequestRequestBodySchema = t.Union([
  AnalystNoteSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
])
