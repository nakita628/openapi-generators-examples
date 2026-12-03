import { t } from 'elysia'

export const AnalystDataIDSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const AnalystDataTypeSchema = t.UnionEnum(['Note', 'Opinion', 'Relationship'], {
  default: undefined,
})

export const AnalystObjectTypeSchema = t.UnionEnum(
  [
    'Attribute',
    'Event',
    'EventReport',
    'GalaxyCluster',
    'Galaxy',
    'Object',
    'Note',
    'Opinion',
    'Relationship',
    'Organisation',
    'SharingGroup',
  ],
  { default: undefined },
)

export const AnalystDataAuthorsSchema = t.String({ example: 'john.doe@admin.test' })

export const AnalystNoteNoteSchema = t.String({ example: 'Provide more context' })

export const AnalystNoteLanguageSchema = t.String({
  example: 'fr-BE',
  description: 'RFC5646 Language code',
})

export const AnalystNoteOpinionSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 100,
  example: 70,
  description:
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
})

export const UUIDSchema = t.String({
  format: 'uuid',
  example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b',
})

export const DistributionLevelIdSchema = t.UnionEnum(['0', '1', '2', '3', '4', '5'], {
  example: '4',
  description:
    'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
  default: undefined,
})

export const SharingGroupIntIdSchema = t.Union([
  t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }),
  t.Null(),
])

export const SharingGroupUuidIdSchema = t.Union([t.String({ format: 'uuid' }), t.Null()])

export const SharingGroupIdSchema = t.Union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema])

export const IsLockedSchema = t.Boolean()

export const AnalystDataSchema = t.Object({
  uuid: t.Optional(UUIDSchema),
  object_uuid: t.Optional(UUIDSchema),
  object_type: t.Optional(AnalystObjectTypeSchema),
  authors: t.Optional(AnalystDataAuthorsSchema),
  org_uuid: t.Optional(UUIDSchema),
  orgc_uuid: t.Optional(UUIDSchema),
  created: t.Optional(t.String({ example: '2024-03-19 11:10:24' })),
  modified: t.Optional(t.String({ example: '2024-03-19 11:10:24' })),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  locked: t.Optional(IsLockedSchema),
})

export const AnalystNoteSchema = t.Intersect([
  t.Object({
    note: t.Optional(AnalystNoteNoteSchema),
    language: t.Optional(AnalystNoteLanguageSchema),
    note_type_name: t.Optional(t.Literal('Note')),
  }),
  AnalystDataSchema,
])

export const AnalystOpinionSchema = t.Intersect([
  t.Object({
    comment: t.Optional(AnalystNoteNoteSchema),
    opinion: t.Optional(AnalystNoteOpinionSchema),
    note_type_name: t.Optional(t.Literal('Opinion')),
  }),
  AnalystDataSchema,
])

export const AnalystRelationshipSchema = t.Intersect([
  t.Object({
    related_object_uuid: t.Optional(UUIDSchema),
    related_object_type: t.Optional(AnalystObjectTypeSchema),
    relationship_type: t.Optional(t.String({ example: 'related-to' })),
    note_type_name: t.Optional(t.Literal('Relationship')),
  }),
  AnalystDataSchema,
])

export const MinimalAnalystDataSchema = t.Object(
  {
    Note: t.Optional(t.Record(t.String(), t.Date())),
    Opinion: t.Optional(t.Record(t.String(), t.Date())),
    Relationship: t.Optional(t.Record(t.String(), t.Date())),
  },
  { description: 'Minimal Analyst Data (notes, opinions and relationships).' },
)

export const MinimalAnalystDataEmptySchema = t.Array(t.Object({}), {
  maxItems: 0,
  description: 'Minimal Analyst Data',
})

export const AttributeIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const AttributeTypeSchema = t.UnionEnum(
  [
    'md5',
    'sha1',
    'sha256',
    'filename',
    'pdb',
    'filename|md5',
    'filename|sha1',
    'filename|sha256',
    'ip-src',
    'ip-dst',
    'hostname',
    'domain',
    'domain|ip',
    'email',
    'email-src',
    'eppn',
    'email-dst',
    'email-subject',
    'email-attachment',
    'email-body',
    'float',
    'git-commit-id',
    'url',
    'http-method',
    'user-agent',
    'ja3-fingerprint-md5',
    'jarm-fingerprint',
    'favicon-mmh3',
    'hassh-md5',
    'hasshserver-md5',
    'regkey',
    'regkey|value',
    'AS',
    'snort',
    'suricata',
    'bro',
    'zeek',
    'community-id',
    'pattern-in-file',
    'pattern-in-traffic',
    'pattern-in-memory',
    'pattern-filename',
    'pgp-public-key',
    'pgp-private-key',
    'yara',
    'stix2-pattern',
    'sigma',
    'gene',
    'kusto-query',
    'mime-type',
    'identity-card-number',
    'cookie',
    'vulnerability',
    'cpe',
    'weakness',
    'attachment',
    'malware-sample',
    'link',
    'comment',
    'text',
    'hex',
    'other',
    'named pipe',
    'mutex',
    'process-state',
    'target-user',
    'target-email',
    'target-machine',
    'target-org',
    'target-location',
    'target-external',
    'btc',
    'dash',
    'xmr',
    'iban',
    'bic',
    'bank-account-nr',
    'aba-rtn',
    'bin',
    'cc-number',
    'prtn',
    'phone-number',
    'threat-actor',
    'campaign-name',
    'campaign-id',
    'malware-type',
    'uri',
    'authentihash',
    'vhash',
    'ssdeep',
    'imphash',
    'telfhash',
    'pehash',
    'impfuzzy',
    'sha224',
    'sha384',
    'sha512',
    'sha512/224',
    'sha512/256',
    'sha3-224',
    'sha3-256',
    'sha3-384',
    'sha3-512',
    'tlsh',
    'cdhash',
    'filename|authentihash',
    'filename|vhash',
    'filename|ssdeep',
    'filename|imphash',
    'filename|impfuzzy',
    'filename|pehash',
    'filename|sha224',
    'filename|sha384',
    'filename|sha512',
    'filename|sha512/224',
    'filename|sha512/256',
    'filename|sha3-224',
    'filename|sha3-256',
    'filename|sha3-384',
    'filename|sha3-512',
    'filename|tlsh',
    'windows-scheduled-task',
    'windows-service-name',
    'windows-service-displayname',
    'whois-registrant-email',
    'whois-registrant-phone',
    'whois-registrant-name',
    'whois-registrant-org',
    'whois-registrar',
    'whois-creation-date',
    'x509-fingerprint-sha1',
    'x509-fingerprint-md5',
    'x509-fingerprint-sha256',
    'dns-soa-email',
    'size-in-bytes',
    'counter',
    'datetime',
    'port',
    'ip-dst|port',
    'ip-src|port',
    'hostname|port',
    'mac-address',
    'mac-eui-64',
    'email-dst-display-name',
    'email-src-display-name',
    'email-header',
    'email-reply-to',
    'email-x-mailer',
    'email-mime-boundary',
    'email-thread-index',
    'email-message-id',
    'github-username',
    'github-repository',
    'github-organisation',
    'jabber-id',
    'twitter-id',
    'dkim',
    'dkim-signature',
    'first-name',
    'middle-name',
    'last-name',
    'full-name',
    'date-of-birth',
    'place-of-birth',
    'gender',
    'passport-number',
    'passport-country',
    'passport-expiration',
    'redress-number',
    'nationality',
    'visa-number',
    'issue-date-of-the-visa',
    'primary-residence',
    'country-of-residence',
    'special-service-request',
    'frequent-flyer-number',
    'travel-details',
    'payment-details',
    'place-port-of-original-embarkation',
    'place-port-of-clearance',
    'place-port-of-onward-foreign-destination',
    'passenger-name-record-locator-number',
    'mobile-application-id',
    'chrome-extension-id',
    'edge-extension-id',
    'cortex',
    'boolean',
    'anonymised',
  ],
  { default: undefined },
)

export const AttributeValueSchema = t.String({ maxLength: 131071, example: '127.0.0.1' })

export const AttributeCategorySchema = t.UnionEnum(
  [
    'Internal reference',
    'Targeting data',
    'Antivirus detection',
    'Payload delivery',
    'Artifacts dropped',
    'Payload installation',
    'Persistence mechanism',
    'Network activity',
    'Payload type',
    'Attribution',
    'External analysis',
    'Financial fraud',
    'Support Tool',
    'Social network',
    'Person',
    'Other',
  ],
  { default: undefined },
)

export const AttributeCommentSchema = t.String({ maxLength: 65535, example: 'logged source ip' })

export const AttributeEventUUIDSchema = UUIDSchema

export const AttributeAttachmentSchema = t.String({
  format: 'byte',
  description: 'base64 representation of the attachment',
})

export const EventIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const ObjectIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const NullableObjectRelationSchema = t.Union([
  t.String({ maxLength: 255, example: 'sensor' }),
  t.Null(),
])

export const ToIDSSchema = t.Boolean({ default: true })

export const NullableTimestampSchema = t.Union([
  t.String({ pattern: '^\\d+$|^$', example: '1617875568', default: '0' }),
  t.Null(),
])

export const SoftDeletedFlagSchema = t.Boolean({ default: false })

export const DisableCorrelationFlagSchema = t.Boolean({ default: false })

export const NullableMicroTimestampSchema = t.Union([
  t.String({ pattern: '^\\d+$|^$', example: '1581984000000000', default: null }),
  t.Null(),
])

export const TagIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const TagNameSchema = t.String({ maxLength: 255, example: 'tlp:white' })

export const TagColourSchema = t.String({ maxLength: 7, example: '#ffffff' })

export const IsExportableSchema = t.Boolean({ default: true })

export const OrganisationIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const UserIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const HideTagFlagSchema = t.Boolean({ default: false })

export const TagNumericalValueSchema = t.Union([
  t.String({ pattern: '^\\d+$', example: '12345' }),
  t.Null(),
])

export const IsGalaxySchema = t.Boolean({ default: true })

export const IsCustomGalaxySchema = t.Boolean({ default: true })

export const IsInheritedSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 1,
})

export const TagNoIdSchema = t.Object({
  name: t.Optional(TagNameSchema),
  colour: t.Optional(TagColourSchema),
  exportable: t.Optional(IsExportableSchema),
  org_id: t.Optional(OrganisationIdSchema),
  user_id: t.Optional(UserIdSchema),
  hide_tag: t.Optional(HideTagFlagSchema),
  numerical_value: t.Optional(TagNumericalValueSchema),
  is_galaxy: t.Optional(IsGalaxySchema),
  is_custom_galaxy: t.Optional(IsCustomGalaxySchema),
  inherited: t.Optional(IsInheritedSchema),
})

export const TagSchema = t.Intersect([t.Object({ id: t.Optional(TagIdSchema) }), TagNoIdSchema], {
  description:
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
})

export const GalaxyIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const GalaxyNameSchema = t.String({ maxLength: 255, example: 'Ransomware' })

export const GalaxyTypeSchema = t.String({ maxLength: 255, example: 'ransomware' })

export const GalaxyDescriptionSchema = t.String({
  maxLength: 65535,
  example: 'Ransomware galaxy based on ...',
})

export const GalaxyVersionSchema = t.String({ maxLength: 255, example: '1' })

export const IconSchema = t.String({ maxLength: 255, example: 'globe' })

export const GalaxyNamespaceSchema = t.String({ maxLength: 255, example: 'misp' })

export const GalaxySchema = t.Object({
  id: t.Optional(GalaxyIdSchema),
  uuid: t.Optional(UUIDSchema),
  name: t.Optional(GalaxyNameSchema),
  type: t.Optional(GalaxyTypeSchema),
  description: t.Optional(GalaxyDescriptionSchema),
  version: t.Optional(GalaxyVersionSchema),
  icon: t.Optional(IconSchema),
  namespace: t.Optional(GalaxyNamespaceSchema),
  kill_chain_order: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: {
            'fraud-tactics': [
              'Initiation',
              'Target Compromise',
              'Perform Fraud',
              'Obtain Fraudulent Assets',
              'Assets Transfer',
              'Monetisation',
            ],
          },
        },
      ),
      t.Null(),
    ]),
  ),
})

export const AttributeNoIdSchema = t.Object({
  event_id: t.Optional(EventIdSchema),
  object_id: t.Optional(ObjectIdSchema),
  object_relation: t.Optional(NullableObjectRelationSchema),
  category: t.Optional(AttributeCategorySchema),
  type: t.Optional(AttributeTypeSchema),
  value: t.Optional(AttributeValueSchema),
  to_ids: t.Optional(ToIDSSchema),
  uuid: t.Optional(UUIDSchema),
  timestamp: t.Optional(NullableTimestampSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  comment: t.Optional(AttributeCommentSchema),
  deleted: t.Optional(SoftDeletedFlagSchema),
  disable_correlation: t.Optional(DisableCorrelationFlagSchema),
  first_seen: t.Optional(t.Union([NullableMicroTimestampSchema, t.Date()])),
  last_seen: t.Optional(t.Union([NullableMicroTimestampSchema, t.Date()])),
  Tag: t.Optional(t.Array(TagSchema)),
  Galaxy: t.Optional(t.Array(GalaxySchema)),
})

export const AttributeSchema = t.Intersect([
  t.Object({ id: t.Optional(AttributeIdSchema) }),
  AttributeNoIdSchema,
])

export const DecayingModelSchema = t.Object({
  id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })),
  name: t.Optional(t.String({ maxLength: 255, example: 'Phishing model' })),
})

export const DecayingModelParametersSchema = t.Object({
  lifetime: t.Optional(t.Number({ format: 'float', example: 3 })),
  decay_speed: t.Optional(t.Number({ format: 'float', example: 2.3 })),
  threshold: t.Optional(t.Number({ format: 'float', example: 30 })),
  default_base_score: t.Optional(t.Number({ format: 'float', example: 80 })),
  base_score_config: t.Optional(
    t.Object(
      {},
      {
        example: {
          'estimative-language:confidence-in-analytic-judgment': 0.25,
          'estimative-language:likelihood-probability': 0.25,
          'phishing:psychological-acceptability': 0.25,
          'phishing:state': 0.2,
        },
      },
    ),
  ),
})

export const FullDecayingModelSchema = t.Object(
  {
    id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })),
    uuid: t.Optional(UUIDSchema),
    name: t.Optional(t.String({ maxLength: 255, example: 'Phishing model' })),
    description: t.Optional(
      t.String({ maxLength: 65535, example: 'Simple model to rapidly decay phishing website.' }),
    ),
    parameters: t.Optional(DecayingModelParametersSchema),
    attribute_types: t.Optional(t.Array(AttributeTypeSchema)),
    org_id: t.Optional(OrganisationIdSchema),
    enabled: t.Optional(t.Boolean()),
    all_orgs: t.Optional(t.Boolean()),
    ref: t.Optional(t.Array(t.String({ example: 'https://arxiv.org/abs/1902.03914' }))),
    formula: t.Optional(t.Literal('Polynomial')),
    version: t.Optional(t.String({ example: '2' })),
    default: t.Optional(t.Boolean()),
    isEditable: t.Optional(t.Boolean()),
  },
  {
    description:
      'Present if the `includeFullModel` flag was set to *true* in the rest search request',
  },
)

export const DecayScoreSchema = t.Object({
  score: t.Optional(t.Number({ format: 'float', example: 10.5 })),
  base_score: t.Optional(t.Number({ format: 'float', example: 80 })),
  decayed: t.Optional(t.Boolean()),
  DecayingModel: t.Optional(t.Union([DecayingModelSchema, FullDecayingModelSchema])),
})

export const DecayScoreListSchema = t.Array(DecayScoreSchema)

export const ExtendedAttributeSchema = t.Intersect([
  AttributeSchema,
  t.Object({
    data: t.Optional(AttributeAttachmentSchema),
    event_uuid: t.Optional(UUIDSchema),
    decay_score: t.Optional(DecayScoreListSchema),
  }),
])

export const AttributeListSchema = t.Array(AttributeSchema)

export const EventInfoSchema = t.String({ maxLength: 65535, example: 'logged source ip' })

export const PublishedFlagSchema = t.Boolean({ default: false })

export const AnalysisLevelIdSchema = t.UnionEnum(['0', '1', '2'], {
  description:
    'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  default: undefined,
})

export const EventAttributeCountSchema = t.String({ pattern: '^\\d+$', example: '321' })

export const EventProposalEmailLockSchema = t.Boolean()

export const ThreatLevelIdSchema = t.UnionEnum(['1', '2', '3', '4'], {
  description:
    'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  default: undefined,
})

export const TimestampSchema = t.String({ pattern: '^\\d+$', example: '1617875568', default: '0' })

export const ExtendsUUIDSchema = t.Union([
  t.String({ maxLength: 36, example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
  t.Null(),
])

export const EventNoIdSchema = t.Object({
  org_id: t.Optional(OrganisationIdSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  info: t.Optional(EventInfoSchema),
  orgc_id: t.Optional(OrganisationIdSchema),
  uuid: t.Optional(UUIDSchema),
  date: t.Optional(t.String({ example: '1991-01-15' })),
  published: t.Optional(PublishedFlagSchema),
  analysis: t.Optional(AnalysisLevelIdSchema),
  attribute_count: t.Optional(EventAttributeCountSchema),
  timestamp: t.Optional(NullableTimestampSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  proposal_email_lock: t.Optional(EventProposalEmailLockSchema),
  locked: t.Optional(IsLockedSchema),
  threat_level_id: t.Optional(ThreatLevelIdSchema),
  publish_timestamp: t.Optional(TimestampSchema),
  sighting_timestamp: t.Optional(TimestampSchema),
  disable_correlation: t.Optional(DisableCorrelationFlagSchema),
  extends_uuid: t.Optional(ExtendsUUIDSchema),
  event_creator_email: t.Optional(t.String({ format: 'email' })),
})

export const EventSchema = t.Intersect([
  t.Object({ id: t.Optional(EventIdSchema) }),
  EventNoIdSchema,
])

export const ObjectNameSchema = t.String({ maxLength: 131071, example: 'ail-leak' })

export const ObjectMetaCategorySchema = t.String()

export const ObjectDescriptionSchema = t.String()

export const ObjectTemplateVersionSchema = t.String({ pattern: '^\\d+$', example: '1' })

export const ObjectSchema = t.Object({
  id: t.Optional(ObjectIdSchema),
  name: t.Optional(ObjectNameSchema),
  'meta-category': t.Optional(ObjectMetaCategorySchema),
  description: t.Optional(ObjectDescriptionSchema),
  template_uuid: t.Optional(UUIDSchema),
  template_version: t.Optional(ObjectTemplateVersionSchema),
  event_id: t.Optional(EventIdSchema),
  uuid: t.Optional(UUIDSchema),
  timestamp: t.Optional(TimestampSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  comment: t.Optional(t.String()),
  deleted: t.Optional(t.Boolean()),
  first_seen: t.Optional(t.Union([NullableMicroTimestampSchema, t.Date()])),
  last_seen: t.Optional(t.Union([NullableMicroTimestampSchema, t.Date()])),
  Attribute: t.Optional(t.Array(AttributeSchema)),
})

export const TagListSchema = t.Array(TagSchema)

export const AttributeRestSearchListItemSchema = t.Intersect([
  ExtendedAttributeSchema,
  t.Object({
    Event: t.Optional(EventSchema),
    Object: t.Optional(ObjectSchema),
    Tag: t.Optional(TagListSchema),
  }),
])

export const AttributeRestSearchListSchema = t.Array(AttributeRestSearchListItemSchema)

export const AttributeStatisticsResponseSchema = t.Object(
  {},
  {
    example: [{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }],
    description:
      'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
  },
)

export const DescribeAttributeTypesResponseSchema = t.Object(
  {
    sane_defaults: t.Optional(
      t.Object(
        {},
        {
          example: {
            md5: { default_category: 'Payload delivery', to_ids: 1 },
            pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
          },
        },
      ),
    ),
    types: t.Optional(t.Array(AttributeTypeSchema)),
    categories: t.Optional(t.Array(AttributeCategorySchema)),
    category_type_mappings: t.Optional(
      t.Object(
        {},
        {
          example: {
            'Internal reference': ['text', 'link', 'comment', 'other'],
            'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
          },
        },
      ),
    ),
  },
  {
    description: 'Lists available attribute types, default categories and category-type mappings.',
  },
)

export const PageSearchFilterSchema = t.Union([
  t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  t.Null(),
])

export const LimitSearchFilterSchema = t.Union([
  t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    description:
      "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  }),
  t.Null(),
])

export const OrganisationNameSchema = t.String({ maxLength: 255, example: 'ORGNAME' })

export const TagsRestSearchFilterSchema = t.Union([
  t.Array(t.String({ example: 'tlp:amber' })),
  t.Null(),
])

export const SearchAllRestSearchFilterSchema = t.String({
  example: 'malware',
  description:
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
})

export const DateRestSearchFilterSchema = t.Union([
  t.String({
    description:
      'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  }),
  t.Null(),
])

export const LastRestSearchFilterSchema = t.Union([
  t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
    description:
      'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  }),
  t.Null(),
])

export const WithAttachmentsRestSearchFilterSchema = t.Boolean({
  description:
    'Extends the response with the base64 representation of the attachment, if there is one',
  default: false,
})

export const EnforceWarninglistRestSearchFilterSchema = t.Union([
  t.Boolean({
    description: 'Should the warning list be enforced. Adds blocked field for matching attributes',
  }),
  t.Null(),
])

export const ToIDSRestSearchFlagSchema = t.Union([t.Boolean(), t.Null()])

export const SoftDeletedFlagValuesToIncludeSchema = t.Boolean({
  description:
    'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
  default: false,
})

export const SharingGroupIDRestSearchFilterSchema = t.Union([
  t.Array(t.String({ example: '1' }), {
    description: 'Sharing group ID(s), either as single string or list of IDs',
  }),
  t.Null(),
])

export const DecayingModelRestSearchFilterSchema = t.String({
  description: 'Specify the decaying model from which the decaying score should be calculated',
})

export const DecayingModelScoreRestSearchFilterSchema = t.String({
  description: 'An alias to override on-the-fly the threshold of the decaying model',
})

export const IncludeEventUUIDRestSearchFlagSchema = t.Boolean({
  description: 'Include matching eventUuids in the response',
  default: false,
})

export const IncludeEventTagsRestSearchFlagSchema = t.Boolean({
  description: 'Include tags of matching events in the response',
  default: false,
})

export const IncludeProposalsRestSearchFlagSchema = t.Boolean({
  description: 'Include proposals of matching events in the response',
  default: false,
})

export const RequestedAttributesRestSearchFilterSchema = t.Array(t.String({ example: 'id' }), {
  description: 'List of properties that will be selected in the CSV export',
})

export const IncludeContextRestSearchFlagSchema = t.Union([
  t.Boolean({ description: 'Adds events context fields in the CSV export' }),
  t.Null(),
])

export const HeaderlessRestSearchFlagSchema = t.Union([
  t.Boolean({ description: 'Removes header in the CSV export' }),
  t.Null(),
])

export const IncludeWarninglistHitsRestSearchFlagSchema = t.Union([t.Boolean(), t.Null()])

export const AttackGalaxyRestSearchFilterSchema = t.Union([
  t.String({ example: 'mitre-attack' }),
  t.Null(),
])

export const ObjectRelationRestSearchFilterSchema = t.Union([
  t.String({ example: 'filepath', description: 'Filter by the attribute object relation value' }),
  t.Null(),
])

export const IncludeSightingDbRestSearchFlagSchema = t.Union([
  t.Boolean({ description: 'Extend response with Sightings DB results if the module is enabled' }),
  t.Null(),
])

export const IncludeCorrelationsRestSearchFlagSchema = t.Union([t.Boolean(), t.Null()])

export const IncludeDecayScoreRestSearchFlagSchema = t.Boolean({
  description: 'Include all enabled decaying score',
  default: false,
})

export const IncludeFullModelRestSearchFlagSchema = t.Boolean({
  description: 'Include all model information of matching events in the response',
  default: false,
})

export const ExcludeDecayedRestSearchFlagSchema = t.Boolean({
  description: 'Should the decayed elements by excluded',
  default: false,
})

export const AttributesRestSearchReturnFormatSchema = t.UnionEnum(
  [
    'json',
    'xml',
    'csv',
    'text',
    'stix',
    'stix2',
    'stix-json',
    'hashes',
    'cache',
    'count',
    'netfilter',
    'opendata',
    'openioc',
    'rpz',
    'snort',
    'suricata',
    'text',
    'yara',
    'yara-json',
  ],
  { description: 'Format of the response payload', default: undefined },
)

export const AttributeRestSearchFilterSchema = t.Object({
  page: t.Optional(PageSearchFilterSchema),
  limit: t.Optional(LimitSearchFilterSchema),
  value: t.Optional(AttributeValueSchema),
  value1: t.Optional(AttributeValueSchema),
  value2: t.Optional(AttributeValueSchema),
  type: t.Optional(AttributeTypeSchema),
  category: t.Optional(AttributeCategorySchema),
  org: t.Optional(t.Union([OrganisationIdSchema, OrganisationNameSchema])),
  tags: t.Optional(TagsRestSearchFilterSchema),
  searchall: t.Optional(SearchAllRestSearchFilterSchema),
  from: t.Optional(DateRestSearchFilterSchema),
  to: t.Optional(DateRestSearchFilterSchema),
  last: t.Optional(LastRestSearchFilterSchema),
  eventid: t.Optional(EventIdSchema),
  withAttachments: t.Optional(WithAttachmentsRestSearchFilterSchema),
  uuid: t.Optional(UUIDSchema),
  publish_timestamp: t.Optional(TimestampSchema),
  published: t.Optional(PublishedFlagSchema),
  timestamp: t.Optional(TimestampSchema),
  attribute_timestamp: t.Optional(TimestampSchema),
  enforceWarninglist: t.Optional(EnforceWarninglistRestSearchFilterSchema),
  to_ids: t.Optional(ToIDSRestSearchFlagSchema),
  deleted: t.Optional(SoftDeletedFlagValuesToIncludeSchema),
  event_timestamp: t.Optional(TimestampSchema),
  threat_level_id: t.Optional(ThreatLevelIdSchema),
  eventinfo: t.Optional(t.String({ description: 'Quick event description' })),
  sharinggroup: t.Optional(SharingGroupIDRestSearchFilterSchema),
  decayingModel: t.Optional(DecayingModelRestSearchFilterSchema),
  score: t.Optional(DecayingModelScoreRestSearchFilterSchema),
  first_seen: t.Optional(
    t.String({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    }),
  ),
  last_seen: t.Optional(
    t.String({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    }),
  ),
  includeEventUuid: t.Optional(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: t.Optional(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: t.Optional(IncludeProposalsRestSearchFlagSchema),
  requested_attributes: t.Optional(RequestedAttributesRestSearchFilterSchema),
  includeContext: t.Optional(IncludeContextRestSearchFlagSchema),
  headerless: t.Optional(HeaderlessRestSearchFlagSchema),
  includeWarninglistHits: t.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
  attackGalaxy: t.Optional(AttackGalaxyRestSearchFilterSchema),
  object_relation: t.Optional(ObjectRelationRestSearchFilterSchema),
  includeSightings: t.Optional(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: t.Optional(IncludeCorrelationsRestSearchFlagSchema),
  modelOverrides: t.Optional(DecayingModelParametersSchema),
  includeDecayScore: t.Optional(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: t.Optional(IncludeFullModelRestSearchFlagSchema),
  excludeDecayed: t.Optional(ExcludeDecayedRestSearchFlagSchema),
  returnFormat: t.Optional(AttributesRestSearchReturnFormatSchema),
})

export const EventOrganisationSchema = t.Object({
  id: t.Optional(OrganisationIdSchema),
  name: t.Optional(OrganisationNameSchema),
  uuid: t.Optional(UUIDSchema),
})

export const EventTagIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const IsLocalSchema = t.Boolean()

export const EventTagSchema = t.Object({
  id: t.Optional(EventTagIdSchema),
  event_id: t.Optional(EventIdSchema),
  tag_id: t.Optional(TagIdSchema),
  local: t.Optional(IsLocalSchema),
  Tag: t.Optional(TagSchema),
})

export const EventTagListSchema = t.Array(EventTagSchema)

export const EventReportIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const EventReportNameSchema = t.String({
  maxLength: 65535,
  example: 'Report of the incident',
})

export const EventReportValueSchema = t.String()

export const EventReportNoIdSchema = t.Object({
  uuid: t.Optional(UUIDSchema),
  event_id: t.Optional(EventIdSchema),
  name: t.Optional(EventReportNameSchema),
  content: t.Optional(EventReportValueSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  timestamp: t.Optional(NullableTimestampSchema),
  deleted: t.Optional(SoftDeletedFlagSchema),
})

export const EventReportSchema = t.Intersect([
  t.Object({ id: t.Optional(EventReportIdSchema) }),
  EventReportNoIdSchema,
])

export const FeedIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' })

export const FeedNameSchema = t.String({ maxLength: 255, example: 'CIRCL OSINT Feed' })

export const FeedProviderSchema = t.String({ example: 'CIRCL' })

export const FeedUrlSchema = t.String({ example: 'https://www.circl.lu/doc/misp/feed-osint' })

export const FeedRulesSchema = t.Union([
  t.String({
    example: '{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}',
    description: 'Stringified JSON filter rules.',
  }),
  t.Null(),
])

export const FeedEnabledFlagSchema = t.Boolean()

export const IsDefaultSchema = t.Boolean()

export const FeedSourceFormatSchema = t.UnionEnum(['1', 'csv', 'freetext', 'misp'], {
  default: undefined,
})

export const FeedFixedEventSchema = t.Boolean({
  description: 'target_event option might be considered',
})

export const FeedDeltaMergeFlagSchema = t.Boolean({
  description: 'Merge attributes (only add new attribute, remove revoked attributes)',
})

export const FeedOverrideIDSFlagSchema = t.Boolean({
  description: 'The IDS flags will be set to Off for this feed',
})

export const FeedSettingsSchema = t.Union([
  t.String({
    example:
      '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
  }),
  t.Null(),
])

export const FeedInputSourceSchema = t.UnionEnum(['local', 'network'], {
  description:
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
  default: undefined,
})

export const FeedDeleteLocalFileFlagSchema = t.Boolean({
  description: 'The IDS flags will be set to Off for this feed',
})

export const FeedLookupVisibleFlagSchema = t.Boolean({
  description: 'The lookup will not be visible in the feed correlation',
})

export const FeedHeadersSchema = t.Union([
  t.String({
    example: 'X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n',
    description: 'Headers to be passed with the requests. All separated by \n',
  }),
  t.Null(),
])

export const FeedCachingEnabledFlagSchema = t.Boolean({ description: 'The feed is cached' })

export const FeedForceToIDSFlagSchema = t.Boolean({
  description: 'The IDS flags will be set to On for this feed',
})

export const FeedCacheTimestampSchema = t.Union([t.Union([TimestampSchema, t.Boolean()]), t.Null()])

export const FeedNoIdSchema = t.Object({
  name: t.Optional(FeedNameSchema),
  provider: t.Optional(FeedProviderSchema),
  url: t.Optional(FeedUrlSchema),
  rules: t.Optional(FeedRulesSchema),
  enabled: t.Optional(FeedEnabledFlagSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  tag_id: t.Optional(TagIdSchema),
  default: t.Optional(IsDefaultSchema),
  source_format: t.Optional(FeedSourceFormatSchema),
  fixed_event: t.Optional(FeedFixedEventSchema),
  delta_merge: t.Optional(FeedDeltaMergeFlagSchema),
  event_id: t.Optional(EventIdSchema),
  publish: t.Optional(PublishedFlagSchema),
  override_ids: t.Optional(FeedOverrideIDSFlagSchema),
  settings: t.Optional(FeedSettingsSchema),
  input_source: t.Optional(FeedInputSourceSchema),
  delete_local_file: t.Optional(FeedDeleteLocalFileFlagSchema),
  lookup_visible: t.Optional(FeedLookupVisibleFlagSchema),
  headers: t.Optional(FeedHeadersSchema),
  caching_enabled: t.Optional(FeedCachingEnabledFlagSchema),
  force_to_ids: t.Optional(FeedForceToIDSFlagSchema),
  orgc_id: t.Optional(OrganisationIdSchema),
  cache_timestamp: t.Optional(FeedCacheTimestampSchema),
})

export const FeedSchema = t.Intersect([t.Object({ id: t.Optional(FeedIdSchema) }), FeedNoIdSchema])

export const ExtendedEventSchema = t.Recursive((Self) =>
  t.Intersect([
    EventSchema,
    t.Object({
      Feed: t.Optional(FeedSchema),
      Org: t.Optional(EventOrganisationSchema),
      Orgc: t.Optional(EventOrganisationSchema),
      Attribute: t.Optional(AttributeListSchema),
      ShadowAttribute: t.Optional(AttributeListSchema),
      RelatedEvent: t.Optional(t.Array(t.Object({ Event: t.Optional(Self) }))),
      Galaxy: t.Optional(t.Array(GalaxySchema)),
      Object: t.Optional(t.Array(ObjectSchema)),
      EventReport: t.Optional(t.Array(EventReportSchema)),
      Tag: t.Optional(TagListSchema),
    }),
  ]),
)

export const EditedEventSchema = t.Object({
  Event: t.Optional(
    t.Intersect([
      ExtendedEventSchema,
      t.Object({
        event_creator_email: t.Optional(t.String({ format: 'email' })),
        Galaxy: t.Optional(t.Array(GalaxySchema)),
        Object: t.Optional(t.Array(ObjectSchema)),
        EventReport: t.Optional(t.Array(EventReportSchema)),
        Tag: t.Optional(t.Array(TagSchema)),
      }),
    ]),
  ),
})

export const SlimEventSchema = t.Object({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: t.Optional(UUIDSchema),
})

export const EventListSchema = t.Array(EventSchema)

export const ExtendedEventListSchema = t.Array(ExtendedEventSchema)

export const SlimEventListSchema = t.Array(SlimEventSchema)

export const EventRestSearchListSchema = t.Array(
  t.Object({ Event: t.Optional(t.Intersect([ExtendedEventSchema, SlimEventSchema])) }),
)

export const ObjectRelationSchema = t.String({ maxLength: 255, example: 'sensor' })

export const ExtendedObjectSchema = t.Intersect([
  ObjectSchema,
  t.Object({
    Event: t.Optional(
      t.Object({
        id: t.Optional(EventIdSchema),
        info: t.Optional(EventInfoSchema),
        org_id: t.Optional(OrganisationIdSchema),
        orgc_id: t.Optional(OrganisationIdSchema),
      }),
    ),
  }),
])

export const ObjectTemplateIdSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 10,
  example: '12345',
})

export const ObjectRestSearchListSchema = t.Object({ Object: t.Optional(ObjectSchema) })

export const IncludeAllTagsRestSearchFilterSchema = t.Boolean({
  description: 'Include also exportable tags',
  default: false,
})

export const AllowProposalBlockingRestSearchFlagSchema = t.Boolean({
  description:
    'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
  default: false,
})

export const MetadataRestSearchFilterSchema = t.Union([
  t.Boolean({
    description:
      'Will only return the metadata of the given query scope, contained data is omitted.',
  }),
  t.Null(),
])

export const ObjectsRestSearchReturnFormatSchema = t.Literal('json', {
  description: 'Format of the response payload',
})

export const ObjectRestSearchFilterSchema = t.Object({
  page: t.Optional(PageSearchFilterSchema),
  limit: t.Optional(LimitSearchFilterSchema),
  quickFilter: t.Optional(SearchAllRestSearchFilterSchema),
  searchall: t.Optional(SearchAllRestSearchFilterSchema),
  timestamp: t.Optional(TimestampSchema),
  object_name: t.Optional(ObjectNameSchema),
  object_template_uuid: t.Optional(UUIDSchema),
  object_template_version: t.Optional(ObjectTemplateVersionSchema),
  eventid: t.Optional(EventIdSchema),
  eventinfo: t.Optional(EventInfoSchema),
  ignore: t.Optional(
    t.Boolean({
      description: 'If true matches both true and false values for `to_ids` and `published`',
      default: false,
    }),
  ),
  from: t.Optional(DateRestSearchFilterSchema),
  to: t.Optional(DateRestSearchFilterSchema),
  date: t.Optional(DateRestSearchFilterSchema),
  tags: t.Optional(TagsRestSearchFilterSchema),
  last: t.Optional(LastRestSearchFilterSchema),
  event_timestamp: t.Optional(TimestampSchema),
  publish_timestamp: t.Optional(TimestampSchema),
  org: t.Optional(t.Union([OrganisationIdSchema, OrganisationNameSchema])),
  uuid: t.Optional(UUIDSchema),
  value: t.Optional(AttributeValueSchema),
  type: t.Optional(AttributeTypeSchema),
  category: t.Optional(AttributeCategorySchema),
  object_relation: t.Optional(ObjectRelationRestSearchFilterSchema),
  attribute_timestamp: t.Optional(TimestampSchema),
  first_seen: t.Optional(NullableMicroTimestampSchema),
  last_seen: t.Optional(NullableMicroTimestampSchema),
  comment: t.Optional(AttributeCommentSchema),
  to_ids: t.Optional(ToIDSRestSearchFlagSchema),
  published: t.Optional(PublishedFlagSchema),
  deleted: t.Optional(SoftDeletedFlagSchema),
  withAttachments: t.Optional(WithAttachmentsRestSearchFilterSchema),
  enforceWarninglist: t.Optional(EnforceWarninglistRestSearchFilterSchema),
  includeAllTags: t.Optional(IncludeAllTagsRestSearchFilterSchema),
  includeEventUuid: t.Optional(IncludeEventUUIDRestSearchFlagSchema),
  include_event_uuid: t.Optional(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: t.Optional(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: t.Optional(IncludeProposalsRestSearchFlagSchema),
  includeWarninglistHits: t.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
  includeContext: t.Optional(IncludeContextRestSearchFlagSchema),
  includeSightings: t.Optional(IncludeContextRestSearchFlagSchema),
  includeSightingdb: t.Optional(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: t.Optional(IncludeCorrelationsRestSearchFlagSchema),
  includeDecayScore: t.Optional(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: t.Optional(IncludeFullModelRestSearchFlagSchema),
  allow_proposal_blocking: t.Optional(AllowProposalBlockingRestSearchFlagSchema),
  metadata: t.Optional(MetadataRestSearchFilterSchema),
  attackGalaxy: t.Optional(AttackGalaxyRestSearchFilterSchema),
  excludeDecayed: t.Optional(ExcludeDecayedRestSearchFlagSchema),
  decayingModel: t.Optional(DecayingModelRestSearchFilterSchema),
  modelOverrides: t.Optional(DecayingModelParametersSchema),
  score: t.Optional(DecayingModelScoreRestSearchFilterSchema),
  returnFormat: t.Optional(ObjectsRestSearchReturnFormatSchema),
})

export const SightingIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const SightingSchema = t.Object({
  id: t.Optional(SightingIdSchema),
  attribute_id: t.Optional(AttributeIdSchema),
  event_id: t.Optional(EventIdSchema),
  org_id: t.Optional(OrganisationIdSchema),
  date_sighting: t.Optional(TimestampSchema),
  uuid: t.Optional(UUIDSchema),
  source: t.Optional(t.String()),
  type: t.Optional(t.String()),
  attribute_uuid: t.Optional(UUIDSchema),
  Organisation: t.Optional(
    t.Object({
      id: t.Optional(OrganisationIdSchema),
      uuid: t.Optional(UUIDSchema),
      name: t.Optional(OrganisationNameSchema),
    }),
  ),
})

export const GalaxyClusterIdSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 10,
  example: '12345',
})

export const GalaxyClusterValueSchema = t.String({
  maxLength: 65535,
  example: 'Brute Force - T1110',
})

export const GalaxyClusterTypeSchema = t.String({
  maxLength: 255,
  example: 'mitre-enterprise-attack-attack-pattern',
})

export const GalaxyClusterDescriptionSchema = t.String({
  maxLength: 65535,
  example:
    'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
})

export const GalaxyClusterSourceSchema = t.String({
  maxLength: 255,
  example: 'https://github.com/mitre/cti',
})

export const GalaxyClusterAuthorsSchema = t.Array(t.String({ example: 'MITRE' }))

export const GalaxyClusterVersionSchema = t.Union([
  t.String({ maxLength: 255, example: '1' }),
  t.Null(),
])

export const GalaxyElementIdSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 10,
  example: '12345',
})

export const GalaxyElementKeySchema = t.String({ maxLength: 255, example: 'categories' })

export const GalaxyElementValueSchema = t.String({ maxLength: 65535, example: 'Military' })

export const GalaxyElementSchema = t.Object({
  id: t.Optional(GalaxyElementIdSchema),
  galaxy_cluster_id: t.Optional(GalaxyClusterIdSchema),
  key: t.Optional(GalaxyElementKeySchema),
  value: t.Optional(GalaxyElementValueSchema),
})

export const GalaxyElementListSchema = t.Array(GalaxyElementSchema)

export const GalaxyClusterRelationListSchema = t.Array(GalaxyElementSchema)

export const GalaxyClusterNoIdSchema = t.Object({
  uuid: t.Optional(UUIDSchema),
  collection_uuid: t.Optional(UUIDSchema),
  type: t.Optional(GalaxyClusterTypeSchema),
  value: t.Optional(GalaxyClusterValueSchema),
  tag_name: t.Optional(TagNameSchema),
  description: t.Optional(GalaxyClusterDescriptionSchema),
  galaxy_id: t.Optional(GalaxyIdSchema),
  source: t.Optional(GalaxyClusterSourceSchema),
  authors: t.Optional(GalaxyClusterAuthorsSchema),
  version: t.Optional(GalaxyClusterVersionSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  org_id: t.Optional(OrganisationIdSchema),
  orgc_id: t.Optional(OrganisationIdSchema),
  default: t.Optional(IsDefaultSchema),
  locked: t.Optional(IsLockedSchema),
  extends_uuid: t.Optional(ExtendsUUIDSchema),
  extends_version: t.Optional(GalaxyClusterVersionSchema),
  published: t.Optional(PublishedFlagSchema),
  deleted: t.Optional(SoftDeletedFlagSchema),
  GalaxyElement: t.Optional(t.Array(GalaxyElementSchema)),
})

export const GalaxyClusterNoIdWithGalaxySchema = t.Intersect([
  GalaxyClusterNoIdSchema,
  t.Object({ Galaxy: t.Optional(t.Object({ uuid: t.Optional(UUIDSchema) })) }),
])

export const GalaxyClusterSchema = t.Intersect(
  [t.Object({ id: t.Optional(GalaxyClusterIdSchema) }), GalaxyClusterNoIdSchema],
  {
    description:
      'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  },
)

export const OrganisationTypeSchema = t.Union([
  t.String({ maxLength: 255, example: 'ADMIN' }),
  t.Null(),
])

export const OrganisationNoIdSchema = t.Object({
  name: t.Optional(OrganisationNameSchema),
  date_created: t.Optional(t.String({ example: '2021-06-14 14:29:19' })),
  date_modified: t.Optional(t.String({ example: '2021-06-14 14:29:19' })),
  description: t.Optional(t.String()),
  type: t.Optional(OrganisationTypeSchema),
  nationality: t.Optional(t.String()),
  sector: t.Optional(t.String()),
  created_by: t.Optional(UserIdSchema),
  uuid: t.Optional(t.String()),
  contacts: t.Optional(t.Union([t.String(), t.Null()])),
  local: t.Optional(t.Boolean()),
  restricted_to_domain: t.Optional(t.Array(t.String({ format: 'hostname' }))),
  landingpage: t.Optional(t.Union([t.String(), t.Null()])),
  user_count: t.Optional(t.Union([t.String({ pattern: '^\\d+$', example: '3' }), t.Null()])),
  created_by_email: t.Optional(t.Union([t.String(), t.Null()])),
})

export const OrganisationSchema = t.Intersect([
  t.Object({ id: t.Optional(OrganisationIdSchema) }),
  OrganisationNoIdSchema,
])

export const ExtendedGalaxyClusterSchema = t.Intersect(
  [
    GalaxyClusterSchema,
    t.Object({
      Galaxy: t.Optional(GalaxySchema),
      GalaxyClusterRelation: t.Optional(GalaxyClusterRelationListSchema),
      Org: t.Optional(OrganisationSchema),
      Orgc: t.Optional(OrganisationSchema),
      tag_count: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      tag_id: t.Optional(TagIdSchema),
    }),
  ],
  { description: "A galaxy cluster with all it's details." },
)

export const ExtendedGalaxySchema = t.Object({
  Galaxy: t.Optional(GalaxySchema),
  GalaxyCluster: t.Optional(t.Array(GalaxyClusterSchema)),
})

export const GalaxyMispFormatSchema = t.Object(
  {
    name: t.Optional(GalaxyNameSchema),
    type: t.Optional(GalaxyTypeSchema),
    authors: t.Optional(GalaxyClusterAuthorsSchema),
    version: t.Optional(t.Union([t.Boolean(), GalaxyClusterVersionSchema])),
    uuid: t.Optional(UUIDSchema),
    source: t.Optional(GalaxyClusterSourceSchema),
    values: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(GalaxyClusterDescriptionSchema),
          uuid: t.Optional(UUIDSchema),
          value: t.Optional(GalaxyClusterValueSchema),
          extends_uuid: t.Optional(ExtendsUUIDSchema),
          extends_Version: t.Optional(GalaxyClusterVersionSchema),
          meta: t.Optional(
            t.Object(
              {},
              {
                example: [
                  { categories: 'botnet' },
                  { refs: 'http://example.com' },
                  { aliases: ['malware', 'win32', 'windows'] },
                  { topics: ['Windows', 'Malware'] },
                ],
                description:
                  'Each Galaxy element associated to this cluster represents a key-value property.',
              },
            ),
          ),
        }),
      ),
    ),
  },
  { description: 'Galaxy and clusters representation in misp-galaxy format.' },
)

export const GalaxyValueSearchFilterSchema = t.String({
  example: 'botnet',
  description:
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
})

export const ImportGalaxyClusterItemSchema = t.Object({
  GalaxyCluster: t.Optional(GalaxyClusterNoIdWithGalaxySchema),
})

export const TagCollectionIdSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 10,
  example: '12345',
})

export const TaxonomyIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const TaxonomyNamespaceSchema = t.String({ example: 'tlp' })

export const TaxonomyDescriptionSchema = t.String({
  example:
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
})

export const TaxonomyVersionSchema = t.String({ pattern: '^\\d+$', example: '5' })

export const TaxonomySchema = t.Object({
  id: t.Optional(TaxonomyIdSchema),
  namespace: t.Optional(TaxonomyNamespaceSchema),
  description: t.Optional(TaxonomyDescriptionSchema),
  version: t.Optional(TaxonomyVersionSchema),
  enabled: t.Optional(t.Boolean()),
  exclusive: t.Optional(t.Boolean()),
  required: t.Optional(t.Boolean()),
})

export const TaxonomyPredicateIdSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 10,
  example: '12345',
})

export const TaxonomyPredicateValueSchema = t.String({ example: 'white' })

export const TaxonomyPredicateExpandedSchema = t.String({
  example: '(TLP:WHITE) Information can be shared publicly in accordance with the law.',
})

export const TaxonomyPredicateDescriptionSchema = t.String({
  example:
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
})

export const TaxonomyPredicateSchema = t.Object({
  id: t.Optional(TaxonomyPredicateIdSchema),
  taxonomy_id: t.Optional(TaxonomyIdSchema),
  value: t.Optional(TaxonomyPredicateValueSchema),
  expanded: t.Optional(TaxonomyPredicateExpandedSchema),
  colour: t.Optional(t.String({ example: '#ffffff' })),
  description: t.Optional(TaxonomyPredicateDescriptionSchema),
  exclusive: t.Optional(t.Boolean()),
  numerical_value: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const ExtendedTagSchema = t.Object({
  Tag: t.Optional(TagSchema),
  Taxonomy: t.Optional(TaxonomySchema),
  TaxonomyPredicate: t.Optional(TaxonomyPredicateSchema),
  GalaxyCluster: t.Optional(GalaxyClusterSchema),
})

export const TaxonomyPredicateExportSchema = t.Object({
  value: t.Optional(TaxonomyPredicateValueSchema),
  expanded: t.Optional(TaxonomyPredicateExpandedSchema),
})

export const TaxonomyEntryExportSchema = t.Object({
  value: t.Optional(t.String({ example: 'spam' })),
  expanded: t.Optional(t.String({ example: 'spam' })),
  description: t.Optional(
    t.String({
      example:
        'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
    }),
  ),
})

export const TaxonomyValueExportSchema = t.Object({
  predicate: t.Optional(TaxonomyPredicateValueSchema),
  entry: t.Optional(t.Array(TaxonomyEntryExportSchema)),
})

export const TaxonomyEntrySchema = t.Object({
  tag: t.Optional(TagNameSchema),
  expanded: t.Optional(t.String()),
  description: t.Optional(t.String()),
  exclusive_predicate: t.Optional(t.Boolean()),
  existing_tag: t.Optional(t.Boolean()),
})

export const ServerIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const RoleIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' })

export const UserNoIdSchema = t.Object({
  org_id: t.Optional(OrganisationIdSchema),
  server_id: t.Optional(ServerIdSchema),
  email: t.Optional(t.String({ format: 'email' })),
  autoalert: t.Optional(t.Boolean()),
  authkey: t.Optional(
    t.Union([
      t.String({
        minLength: 40,
        maxLength: 40,
        example: '894c8d095180c7ea28789092e96ca6424199aa4f',
        description:
          'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      }),
      t.Null(),
    ]),
  ),
  invited_by: t.Optional(UserIdSchema),
  gpgkey: t.Optional(t.Union([t.String(), t.Null()])),
  certif_public: t.Optional(t.Union([t.String(), t.Null()])),
  nids_sid: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 10, example: '4000000' })),
  termsaccepted: t.Optional(t.Boolean()),
  newsread: t.Optional(TimestampSchema),
  role_id: t.Optional(RoleIdSchema),
  change_pw: t.Optional(
    t.UnionEnum(['0', '1'], { description: 'Password change required.', default: undefined }),
  ),
  contactalert: t.Optional(t.Boolean()),
  disabled: t.Optional(t.Boolean()),
  expiration: t.Optional(t.Union([t.Date(), t.Null()])),
  current_login: t.Optional(TimestampSchema),
  last_login: t.Optional(TimestampSchema),
  force_logout: t.Optional(t.Boolean()),
  date_created: t.Optional(TimestampSchema),
  date_modified: t.Optional(TimestampSchema),
})

export const ExtendedTaxonomyEntrySchema = t.Intersect([
  UserNoIdSchema,
  t.Object({ events: t.Optional(t.Number()), attributes: t.Optional(t.Number()) }),
])

export const DashboardUserSettingSchema = t.Object({
  widget: t.Optional(t.String({ example: 'MispStatusWidget' })),
  position: t.Optional(
    t.Object({
      x: t.Optional(t.String({ pattern: '^\\d+$', example: '0' })),
      y: t.Optional(t.String({ pattern: '^\\d+$', example: '0' })),
      width: t.Optional(t.String({ pattern: '^\\d+$', example: '2' })),
      height: t.Optional(t.String({ pattern: '^\\d+$', example: '2' })),
    }),
  ),
})

export const PublishAlertFilterUserSettingSchema = t.Object(
  {},
  {
    example: [
      {
        AND: [
          { NOT: [{ 'EventTag.name': ['%osint%'] }] },
          { OR: [{ 'Tag.name': ['tlp:green', 'tlp:amber', 'tlp:red', '%privint%'] }] },
        ],
      },
    ],
  },
)

export const DashboardAccessUserSettingSchema = t.Boolean()

export const HomepageUserSettingSchema = t.Object({
  path: t.Optional(t.String({ example: '/events/index' })),
})

export const DefaultRestSearchParametersUserSettingSchema = t.Object(
  {},
  {
    example: [
      {
        AND: [
          { NOT: [{ 'EventTag.name': ['%osint%'] }] },
          { OR: [{ 'Tag.name': ['tlp:green', 'tlp:amber', 'tlp:red', '%privint%'] }] },
        ],
      },
    ],
  },
)

export const TagNumericalValueOverrideUserSettingSchema = t.Object(
  {},
  { example: [{ "false-positive:risk='medium'": 99 }] },
)

export const EventIndexHideColumnsUserSettingSchema = t.Array(t.String({ example: 'clusters' }))

export const UserSettingIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const UserSettingNameSchema = t.UnionEnum(
  [
    'publish_alert_filter',
    'dashboard_access',
    'dashboard',
    'homepage',
    'default_restsearch_parameters',
    'tag_numerical_value_override',
    'event_index_hide_columns',
  ],
  { default: undefined },
)

export const UserSettingSchema = t.Object({
  id: t.Optional(UserSettingIdSchema),
  setting: t.Optional(UserSettingNameSchema),
  value: t.Optional(
    t.Union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ]),
  ),
  user_id: t.Optional(UserIdSchema),
  timestamp: t.Optional(TimestampSchema),
})

export const ViewUserSettingsSchema = t.Object({
  publish_alert_filter: t.Optional(PublishAlertFilterUserSettingSchema),
  dashboard_access: t.Optional(DashboardAccessUserSettingSchema),
  dashboard: t.Optional(t.Array(DashboardUserSettingSchema)),
  homepage: t.Optional(HomepageUserSettingSchema),
  default_restsearch_parameters: t.Optional(DefaultRestSearchParametersUserSettingSchema),
  tag_numerical_value_override: t.Optional(TagNumericalValueOverrideUserSettingSchema),
  event_index_hide_columns: t.Optional(EventIndexHideColumnsUserSettingSchema),
})

export const UserSchema = t.Intersect([t.Object({ id: t.Optional(UserIdSchema) }), UserNoIdSchema])

export const RoleNameSchema = t.String({ maxLength: 255, example: 'ORGNAME' })

export const RoleSchema = t.Object({
  id: t.Optional(RoleIdSchema),
  name: t.Optional(RoleNameSchema),
  perm_add: t.Optional(t.Boolean()),
  perm_modify: t.Optional(t.Boolean()),
  perm_modify_org: t.Optional(t.Boolean()),
  perm_publish: t.Optional(t.Boolean()),
  perm_delegate: t.Optional(t.Boolean()),
  perm_sync: t.Optional(t.Boolean()),
  perm_admin: t.Optional(t.Boolean()),
  perm_audit: t.Optional(t.Boolean()),
  perm_auth: t.Optional(t.Boolean()),
  perm_site_admin: t.Optional(t.Boolean()),
  perm_regexp_access: t.Optional(t.Boolean()),
  perm_tagger: t.Optional(t.Boolean()),
  perm_template: t.Optional(t.Boolean()),
  perm_sharing_group: t.Optional(t.Boolean()),
  perm_tag_editor: t.Optional(t.Boolean()),
  perm_sighting: t.Optional(t.Boolean()),
  perm_object_template: t.Optional(t.Boolean()),
  perm_publish_zmq: t.Optional(t.Boolean()),
  perm_publish_kafka: t.Optional(t.Boolean()),
  perm_decaying: t.Optional(t.Boolean()),
  perm_galaxy_editor: t.Optional(t.Boolean()),
  default_role: t.Optional(t.Boolean()),
  memory_limit: t.Optional(t.Union([t.String({ pattern: '^\\d+$|^$' }), t.Null()])),
  max_execution_time: t.Optional(t.Union([t.String({ pattern: '^\\d+$|^$' }), t.Null()])),
  restricted_to_site_admin: t.Optional(t.Boolean()),
  enforce_rate_limit: t.Optional(t.Boolean()),
  rate_limit_count: t.Optional(t.String({ pattern: '^\\d+$' })),
  permission: t.Optional(t.String({ pattern: '^\\d+$', example: '3' })),
  permission_description: t.Optional(t.String({ example: 'publish' })),
})

export const ExtendedUserSchema = t.Intersect([
  UserSchema,
  t.Object({
    User: t.Optional(UserSchema),
    Role: t.Optional(RoleSchema),
    UserSetting: t.Optional(ViewUserSettingsSchema),
  }),
])

export const UserListItemSchema = t.Object({
  User: t.Optional(UserSchema),
  Role: t.Optional(RoleSchema),
  Organisation: t.Optional(
    t.Object({ id: t.Optional(OrganisationIdSchema), name: t.Optional(OrganisationNameSchema) }),
  ),
})

export const UserListSchema = t.Array(UserListItemSchema)

export const OrganisationListItemSchema = t.Object({ Organisation: t.Optional(OrganisationSchema) })

export const OrganisationListSchema = t.Array(OrganisationListItemSchema)

export const ServerNameSchema = t.String({ maxLength: 255, example: 'Phishing Server' })

export const AuthKeyRawSchema = t.String({
  minLength: 40,
  maxLength: 40,
  example: '894c8d095180c7ea28789092e96ca6424199aa4f',
})

export const ServerNoIdSchema = t.Object({
  name: t.Optional(ServerNameSchema),
  url: t.Optional(t.String({ example: 'https://misppriv.circl.lu' })),
  authkey: t.Optional(AuthKeyRawSchema),
  org_id: t.Optional(OrganisationIdSchema),
  push: t.Optional(t.Boolean()),
  pull: t.Optional(t.Boolean()),
  push_sightings: t.Optional(t.Boolean()),
  push_galaxy_clusters: t.Optional(t.Boolean()),
  pull_galaxy_clusters: t.Optional(t.Boolean()),
  lastpulledid: t.Optional(
    t.Union([t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }), t.Null()]),
  ),
  lastpushedid: t.Optional(
    t.Union([t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }), t.Null()]),
  ),
  organization: t.Optional(t.Union([t.String(), t.Null()])),
  remote_org_id: t.Optional(OrganisationIdSchema),
  publish_without_email: t.Optional(t.Boolean()),
  unpublish_event: t.Optional(t.Boolean()),
  self_signed: t.Optional(t.Boolean()),
  pull_rules: t.Optional(
    t.String({
      example: '{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}',
      description: 'Stringified JSON rules for pulling events from this server.',
    }),
  ),
  push_rules: t.Optional(
    t.String({
      example: '{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}',
      description: 'Stringified JSON rules for pushing events from this server.',
    }),
  ),
  cert_file: t.Optional(
    t.Union([t.String({ format: 'byte', description: 'Base64 encoded certificate' }), t.Null()]),
  ),
  client_cert_file: t.Optional(
    t.Union([
      t.String({ format: 'byte', description: 'Base64 encoded client certificate' }),
      t.Null(),
    ]),
  ),
  internal: t.Optional(t.Boolean()),
  skip_proxy: t.Optional(t.Boolean()),
  caching_enabled: t.Optional(t.Boolean()),
  priority: t.Optional(
    t.Union([t.String({ pattern: '^\\d+$', maxLength: 10, example: '1' }), t.Null()]),
  ),
  cache_timestamp: t.Optional(t.Boolean()),
})

export const ServerSchema = t.Intersect([
  t.Object({ id: t.Optional(ServerIdSchema) }),
  ServerNoIdSchema,
])

export const ServerListItemSchema = t.Object({
  Server: t.Optional(ServerSchema),
  Organisation: t.Optional(OrganisationSchema),
  RemoteOrg: t.Optional(OrganisationSchema),
  User: t.Optional(t.Array(UserSchema)),
})

export const ServerListSchema = t.Array(ServerListItemSchema)

export const PhpServerSettingSchema = t.Object({
  explanation: t.Optional(
    t.String({
      example:
        'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
    }),
  ),
  recommended: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, example: 300 }), t.String()]),
  ),
  unit: t.Optional(t.String({ example: 'seconds' })),
  value: t.Optional(
    t.Union([
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 300 }),
      t.String(),
    ]),
  ),
})

export const ServerPackageVersionSchema = t.Object({
  version: t.Optional(t.String({ example: '1.2.0.11' })),
  expected: t.Optional(t.String({ example: '>1.2.0.9' })),
  status: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1 })),
})

export const DatabaseTableDiagnosticsSchema = t.Object({
  used: t.Optional(t.String({ example: '207.63MB' })),
  reclaimable: t.Optional(t.String({ example: '5MB' })),
  table: t.Optional(t.String({ example: 'attributes' })),
})

export const MispSettingSchema = t.Object({
  level: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  value: t.Optional(t.Union([t.String(), t.Boolean(), t.Number()])),
  errorMessage: t.Optional(
    t.Union([
      t.String({
        example:
          'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
      }),
      t.Null(),
    ]),
  ),
  test: t.Optional(
    t.Union([t.Union([t.String({ example: 'testBaseURL' }), t.Boolean()]), t.Null()]),
  ),
  type: t.Optional(
    t.UnionEnum(['string', 'boolean', 'numeric'], { example: 'string', default: undefined }),
  ),
  null: t.Optional(t.Union([t.Boolean(), t.Null()])),
  subGroup: t.Optional(t.Union([t.String({ example: 'Enrichment' }), t.Null()])),
  cli_only: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, example: 1 }), t.Null()])),
  redacted: t.Optional(t.Union([t.Boolean(), t.Null()])),
  optionsSource: t.Optional(t.Union([t.Object({}), t.Null()])),
  afterHook: t.Optional(t.Union([t.String({ example: 'cleanCacheFiles' }), t.Null()])),
  error: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, example: 1 }), t.Null()])),
  tab: t.Optional(t.String({ example: 'MISP' })),
  setting: t.Optional(t.String({ example: 'MISP.baseurl' })),
  options: t.Optional(
    t.Union([
      t.Union([t.Object({}), t.String(), t.Array(t.String()), t.Array(t.Object({}))]),
      t.Null(),
    ]),
  ),
})

export const WorkerSchema = t.Object({
  pid: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1233 })),
  user: t.Optional(t.String({ example: 'www-data' })),
  alive: t.Optional(t.Boolean()),
  correct_user: t.Optional(t.Boolean()),
  ok: t.Optional(t.Boolean()),
})

export const WorkersStatusSchema = t.Object({
  ok: t.Optional(t.Boolean()),
  workers: t.Optional(t.Array(WorkerSchema)),
  jobCount: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, example: 0 }), t.Null()])),
})

export const UpdateServerResultItemSchema = t.Object({
  input: t.Optional(
    t.String({
      example: 'cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1',
    }),
  ),
  output: t.Optional(t.Array(t.String({ example: 'Updated 1 path from the index' }))),
  status: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
})

export const WarninglistIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' })

export const WarninglistEntrySchema = t.Object({
  id: t.Optional(t.String({ pattern: '^\\d+$', example: '1234' })),
  value: t.Optional(t.String({ example: '10.128.0.0/24' })),
  warninglist_id: t.Optional(WarninglistIdSchema),
})

export const WarninglistSchema = t.Object({
  id: t.Optional(WarninglistIdSchema),
  name: t.Optional(t.String({ example: 'List of known domains to know external IP' })),
  type: t.Optional(
    t.UnionEnum(['cidr', 'hostname', 'substring', 'string', 'regex'], {
      example: 'cidr',
      default: undefined,
    }),
  ),
  description: t.Optional(t.String()),
  version: t.Optional(t.String({ pattern: '^\\d+$', example: '10' })),
  enabled: t.Optional(t.Boolean()),
  warninglist_entry_count: t.Optional(t.String({ pattern: '^\\d+$', example: '1234' })),
  valid_attributes: t.Optional(
    t.String({
      example: 'domain, hostname, domain|ip, uri, url',
      description: 'List of comma separated warninglist types.',
    }),
  ),
  WarninglistEntry: t.Optional(t.Array(WarninglistEntrySchema)),
})

export const WarninglistsIdFilterSchema = t.Union([
  WarninglistIdSchema,
  t.Array(WarninglistIdSchema),
])

export const WarninglistsNameFilterSchema = t.Union([
  t.String({ example: '%search term%' }),
  t.Array(t.String({ example: '%search term%' })),
])

export const NoticelistIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' })

export const NoticelistEntrySchema = t.Object({
  id: t.Optional(t.String({ pattern: '^\\d+$', example: '1234' })),
  noticelist_id: t.Optional(NoticelistIdSchema),
  data: t.Optional(
    t.Object({
      scope: t.Optional(t.Array(t.String({ example: 'attribute' }))),
      field: t.Optional(t.Array(t.String({ example: 'category' }))),
      value: t.Optional(t.Array(t.String({ example: 'Person' }))),
      tags: t.Optional(t.Array(TagNameSchema)),
      message: t.Optional(
        t.Object({
          en: t.Optional(
            t.String({
              example:
                'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
            }),
          ),
        }),
      ),
    }),
  ),
})

export const NoticelistSchema = t.Object({
  id: t.Optional(NoticelistIdSchema),
  name: t.Optional(t.String({ example: 'List of known domains to know external IP' })),
  type: t.Optional(
    t.UnionEnum(['cidr', 'hostname', 'substring', 'string', 'regex'], {
      example: 'cidr',
      default: undefined,
    }),
  ),
  description: t.Optional(t.String()),
  version: t.Optional(t.String({ pattern: '^\\d+$', example: '10' })),
  enabled: t.Optional(t.Boolean()),
  warninglist_entry_count: t.Optional(t.String({ pattern: '^\\d+$', example: '1234' })),
  valid_attributes: t.Optional(
    t.String({
      example: 'domain, hostname, domain|ip, uri, url',
      description: 'List of comma separated warninglist types.',
    }),
  ),
  NoticelistEntry: t.Optional(t.Array(NoticelistEntrySchema)),
})

export const SharingGroupServerIdSchema = t.Union([
  t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }),
  t.Null(),
])

export const SharingGroupOrganisationIdSchema = t.Union([
  t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }),
  t.Null(),
])

export const SharingGroupNameSchema = t.String({ maxLength: 255, example: 'Banking Sharing Group' })

export const SharingGroupDescriptionSchema = t.String({
  maxLength: 65535,
  example: 'Banking Institutions of X Sharing Group',
})

export const SharingGroupReleasabilitySchema = t.String({ maxLength: 65535 })

export const SharingGroupBlueprintIdSchema = t.Union([
  t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }),
  t.Null(),
])

export const SlimSharingGroupNoIdSchema = t.Object({
  uuid: t.Optional(UUIDSchema),
  name: t.Optional(SharingGroupNameSchema),
  description: t.Optional(SharingGroupDescriptionSchema),
  releasability: t.Optional(SharingGroupReleasabilitySchema),
  local: t.Optional(t.Boolean()),
  active: t.Optional(t.Boolean()),
  org_count: t.Optional(t.String({ pattern: '^\\d+$', example: '6' })),
})

export const SlimSharingGroupSchema = t.Intersect([
  t.Object({ id: t.Optional(SharingGroupIdSchema) }),
  SlimSharingGroupNoIdSchema,
])

export const SharingGroupNoIdSchema = t.Intersect([
  SlimSharingGroupNoIdSchema,
  t.Object({
    organisation_uuid: t.Optional(UUIDSchema),
    org_id: t.Optional(OrganisationIdSchema),
    sync_user_id: t.Optional(UserIdSchema),
    created: t.Optional(t.Date()),
    modified: t.Optional(t.Date()),
    roaming: t.Optional(t.Boolean()),
  }),
])

export const SharingGroupSchema = t.Intersect([
  t.Object({ id: t.Optional(SharingGroupIdSchema) }),
  SharingGroupNoIdSchema,
])

export const SharingGroupOrganisationSchema = t.Object({
  id: t.Optional(SharingGroupOrganisationIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  org_id: t.Optional(OrganisationIdSchema),
  extend: t.Optional(t.Boolean()),
  Organisation: t.Optional(
    t.Object({
      id: t.Optional(OrganisationIdSchema),
      name: t.Optional(OrganisationNameSchema),
      uuid: t.Optional(UUIDSchema),
    }),
  ),
})

export const SharingGroupServerSchema = t.Object({
  all_orgs: t.Optional(t.Boolean()),
  server_id: t.Optional(ServerIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  Server: t.Optional(
    t.Object({ id: t.Optional(ServerIdSchema), name: t.Optional(ServerNameSchema) }),
  ),
})

export const SharingGroupListItemSchema = t.Object({
  SharingGroup: t.Optional(SlimSharingGroupSchema),
  Organisation: t.Optional(
    t.Object({
      id: t.Optional(OrganisationIdSchema),
      name: t.Optional(OrganisationNameSchema),
      uuid: t.Optional(UUIDSchema),
    }),
  ),
  SharingGroupOrg: t.Optional(t.Array(SharingGroupOrganisationSchema)),
  SharingGroupServer: t.Optional(t.Array(SharingGroupServerSchema)),
  editable: t.Optional(t.Boolean()),
  deletable: t.Optional(t.Boolean()),
})

export const SharingGroupBlueprintEditSchema = t.Object({
  name: t.Optional(t.String()),
  rules: t.Optional(
    t.String({
      example:
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      description:
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
    }),
  ),
})

export const SharingGroupBlueprintAddSchema = t.Object({
  SharingGroupBlueprint: t.Optional(
    t.Intersect([
      SharingGroupBlueprintEditSchema,
      t.Object({ sharing_group_id: t.Optional(SharingGroupIntIdSchema) }),
    ]),
  ),
})

export const FullSharingGroupBlueprintSchema = t.Object({
  id: t.Optional(SharingGroupBlueprintIdSchema),
  uuid: t.Optional(UUIDSchema),
  name: t.Optional(t.String()),
  timestamp: t.Optional(TimestampSchema),
  user_id: t.Optional(UserIdSchema),
  org_id: t.Optional(OrganisationIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
  rules: t.Optional(
    t.String({
      example:
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
    }),
  ),
})

export const LogActionTypeSchema = t.UnionEnum(
  [
    'accept',
    'accept_delegation',
    'acceptRegistrations',
    'add',
    'admin_email',
    'attachTags',
    'auth',
    'auth_fail',
    'blocklisted',
    'captureRelations',
    'change_pw',
    'delete',
    'disable',
    'discard',
    'discardRegistrations',
    'edit',
    'email',
    'enable',
    'enrichment',
    'error',
    'export',
    'fetchEvent',
    'file_upload',
    'galaxy',
    'include_formula',
    'login',
    'login_fail',
    'logout',
    'merge',
    'pruneUpdateLogs',
    'publish',
    'publish_sightings',
    'publish alert',
    'pull',
    'purge_events',
    'push',
    'registration',
    'registration_error',
    'remove_dead_workers',
    'request',
    'request_delegation',
    'reset_auth_key',
    'send_mail',
    'security',
    'serverSettingsEdit',
    'tag',
    'undelete',
    'update',
    'update_database',
    'update_db_worker',
    'upgrade_24',
    'upload_sample',
    'version_warning',
    'warning',
    'wipe_default',
  ],
  { default: undefined },
)

export const LogIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const LogTitleSchema = t.String({
  example: 'Attribute (448272) from Event (1): Other/text foo',
})

export const LogChangeSchema = t.String({ example: 'name () => (ORGNAME)' })

export const LogDescriptionSchema = t.String({
  example: 'Organisation "ORGNAME" (1) added by User "SYSTEM" (0).',
})

export const ModelNameSchema = t.UnionEnum(
  [
    'AdminSetting',
    'Allowedlist',
    'AttachmentScan',
    'Attribute',
    'AttributeTag',
    'AuditLog',
    'AuthKey',
    'Bruteforce',
    'Cerebrate',
    'Community',
    'CorrelationExclusion',
    'Correlation',
    'Dashboard',
    'DecayingModelMapping',
    'DecayingModel',
    'EventBlocklist',
    'EventDelegation',
    'EventGraph',
    'EventLock',
    'Event',
    'EventReport',
    'EventTag',
    'FavouriteTag',
    'Feed',
    'FuzzyCorrelateSsdeep',
    'GalaxyClusterBlocklist',
    'GalaxyCluster',
    'GalaxyClusterRelation',
    'GalaxyClusterRelationTag',
    'GalaxyElement',
    'Galaxy',
    'Inbox',
    'Job',
    'Log',
    'MispObject',
    'Module',
    'News',
    'NoticelistEntry',
    'Noticelist',
    'NotificationLog',
    'ObjectReference',
    'ObjectRelationship',
    'ObjectTemplateElement',
    'ObjectTemplate',
    'Organisation',
    'OrgBlocklist',
    'Post',
    'Regexp',
    'RestClientHistory',
    'Role',
    'Server',
    'ShadowAttribute',
    'SharingGroupOrg',
    'SharingGroup',
    'SharingGroupServer',
    'SightingdbOrg',
    'Sightingdb',
    'Sighting',
    'TagCollection',
    'TagCollectionTag',
    'Tag',
    'Task',
    'TaxonomyEntry',
    'Taxonomy',
    'TaxonomyPredicate',
    'TemplateElementAttribute',
    'TemplateElementFile',
    'TemplateElement',
    'TemplateElementText',
    'Template',
    'TemplateTag',
    'Thread',
    'ThreatLevel',
    'User',
    'UserSetting',
    'WarninglistEntry',
    'Warninglist',
    'WarninglistType',
  ],
  { default: undefined },
)

export const ModelIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const LogSchema = t.Object({
  id: t.Optional(LogIdSchema),
  title: t.Optional(LogTitleSchema),
  created: t.Optional(t.Date()),
  model: t.Optional(ModelNameSchema),
  model_id: t.Optional(ModelIdSchema),
  action: t.Optional(LogActionTypeSchema),
  user_id: t.Optional(UserIdSchema),
  change: t.Optional(LogChangeSchema),
  email: t.Optional(t.String({ format: 'email' })),
  org: t.Optional(OrganisationNameSchema),
  description: t.Optional(LogDescriptionSchema),
  ip: t.Optional(t.String({ example: '10.0.0.10' })),
})

export const EnrichModulesListSchema = t.Object(
  {
    reversedns: t.Optional(t.Boolean()),
    sigma_syntax_validator: t.Optional(t.Boolean()),
    ods_enrich: t.Optional(t.Boolean()),
    recordedfuture: t.Optional(t.Boolean()),
    eupi: t.Optional(t.Boolean()),
    docx_enrich: t.Optional(t.Boolean()),
    passivetotal: t.Optional(t.Boolean()),
    abuseipdb: t.Optional(t.Boolean()),
    ransomcoindb: t.Optional(t.Boolean()),
    domaintools: t.Optional(t.Boolean()),
    crowdstrike_falcon: t.Optional(t.Boolean()),
    google_safe_browsing: t.Optional(t.Boolean()),
    geoip_country: t.Optional(t.Boolean()),
    joesandbox_query: t.Optional(t.Boolean()),
    crowdsec: t.Optional(t.Boolean()),
    geoip_asn: t.Optional(t.Boolean()),
    rbl: t.Optional(t.Boolean()),
    yeti: t.Optional(t.Boolean()),
    ocr_enrich: t.Optional(t.Boolean()),
    onyphe: t.Optional(t.Boolean()),
    odt_enrich: t.Optional(t.Boolean()),
    socialscan: t.Optional(t.Boolean()),
    sophoslabs_intelix: t.Optional(t.Boolean()),
    mmdb_lookup: t.Optional(t.Boolean()),
    vmray_submit: t.Optional(t.Boolean()),
    trustar_enrich: t.Optional(t.Boolean()),
    ipinfo: t.Optional(t.Boolean()),
    backscatter_io: t.Optional(t.Boolean()),
    ipasn: t.Optional(t.Boolean()),
    urlscan: t.Optional(t.Boolean()),
    threatcrowd: t.Optional(t.Boolean()),
    html_to_markdown: t.Optional(t.Boolean()),
    yara_query: t.Optional(t.Boolean()),
    sigma_queries: t.Optional(t.Boolean()),
    xforceexchange: t.Optional(t.Boolean()),
    whois: t.Optional(t.Boolean()),
    pdf_enrich: t.Optional(t.Boolean()),
    threatfox: t.Optional(t.Boolean()),
    clamav: t.Optional(t.Boolean()),
    vmware_nsx: t.Optional(t.Boolean()),
    'sigmf-expand': t.Optional(t.Boolean()),
    urlhaus: t.Optional(t.Boolean()),
    stix2_pattern_syntax_validator: t.Optional(t.Boolean()),
    censys_enrich: t.Optional(t.Boolean()),
    variotdbs: t.Optional(t.Boolean()),
    joesandbox_submit: t.Optional(t.Boolean()),
    virustotal_public: t.Optional(t.Boolean()),
    macaddress_io: t.Optional(t.Boolean()),
    mcafee_insights_enrich: t.Optional(t.Boolean()),
    countrycode: t.Optional(t.Boolean()),
    shodan: t.Optional(t.Boolean()),
    dnsdb_query: t.Optional(t.Boolean()),
    greynoise: t.Optional(t.Boolean()),
    xlsx_enrich: t.Optional(t.Boolean()),
    lastline_submit: t.Optional(t.Boolean()),
    assemblyline_submit: t.Optional(t.Boolean()),
    hashlookup: t.Optional(t.Boolean()),
    apivoid: t.Optional(t.Boolean()),
    lastline_query: t.Optional(t.Boolean()),
    eql: t.Optional(t.Boolean()),
    cuckoo_submit: t.Optional(t.Boolean()),
    hyasinsight: t.Optional(t.Boolean()),
    assemblyline_query: t.Optional(t.Boolean()),
    circl_passivedns: t.Optional(t.Boolean()),
    securitytrails: t.Optional(t.Boolean()),
    hashdd: t.Optional(t.Boolean()),
    geoip_city: t.Optional(t.Boolean()),
    qrcode: t.Optional(t.Boolean()),
    sourcecache: t.Optional(t.Boolean()),
    threatminer: t.Optional(t.Boolean()),
    cytomic_orion: t.Optional(t.Boolean()),
    iprep: t.Optional(t.Boolean()),
    qintel_qsentry: t.Optional(t.Boolean()),
    wiki: t.Optional(t.Boolean()),
    cve: t.Optional(t.Boolean()),
    btc_scam_check: t.Optional(t.Boolean()),
    whoisfreaks: t.Optional(t.Boolean()),
    google_search: t.Optional(t.Boolean()),
    malwarebazaar: t.Optional(t.Boolean()),
    intel471: t.Optional(t.Boolean()),
    btc_steroids: t.Optional(t.Boolean()),
    mwdb: t.Optional(t.Boolean()),
    dbl_spamhaus: t.Optional(t.Boolean()),
    onyphe_full: t.Optional(t.Boolean()),
    ipqs_fraud_and_risk_scoring: t.Optional(t.Boolean()),
    farsight_passivedns: t.Optional(t.Boolean()),
    cve_advanced: t.Optional(t.Boolean()),
    cpe: t.Optional(t.Boolean()),
    'passive-ssh': t.Optional(t.Boolean()),
    vulners: t.Optional(t.Boolean()),
    yara_syntax_validator: t.Optional(t.Boolean()),
    jinja_template_rendering: t.Optional(t.Boolean()),
    virustotal: t.Optional(t.Boolean()),
    macvendors: t.Optional(t.Boolean()),
    vulndb: t.Optional(t.Boolean()),
    circl_passivessl: t.Optional(t.Boolean()),
    dns: t.Optional(t.Boolean()),
    otx: t.Optional(t.Boolean()),
    bgpranking: t.Optional(t.Boolean()),
    extract_url_components: t.Optional(t.Boolean()),
    'intelmq_eventdb.experimental': t.Optional(t.Boolean()),
    apiosintds: t.Optional(t.Boolean()),
    pptx_enrich: t.Optional(t.Boolean()),
    hibp: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MicroTimestampSchema = t.String({ pattern: '^\\d+$', example: '1581984000000000' })

export const ExtendingRestSearchFlagSchema = t.Boolean({
  description:
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
})

export const ExtendedRestSearchFlagSchema = t.Boolean({
  description:
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
})

export const LocalSchema = t.UnionEnum([0, 1], { default: 0 })

export const IsReadOnlySchema = t.Boolean()

export const SortSearchFieldSchema = t.Union([
  t.String({ example: 'timestamp', description: 'Field to be used to sort the result' }),
  t.Null(),
])

export const DirectionSearchFieldSchema = t.Union([
  t.UnionEnum(['asc', 'desc'], { description: 'Sort direction of the result', default: 'asc' }),
  t.Null(),
])

export const DateIntervalRestSearchFilterSchema = t.Array(DateRestSearchFilterSchema, {
  minItems: 2,
  maxItems: 2,
  description: 'Interval described by two dates',
})

export const ExcludeLocalTagsRestSearchFilterSchema = t.Union([
  t.Boolean({ description: 'Exclude local tags from the export' }),
  t.Null(),
])

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export const EventsRestSearchReturnFormatSchema = t.UnionEnum(
  [
    'json',
    'xml',
    'csv',
    'text',
    'stix',
    'stix2',
    'stix-json',
    'attack',
    'attack-sightings',
    'cache',
    'count',
    'hashes',
    'netfilter',
    'opendata',
    'openioc',
    'rpz',
    'snort',
    'suricata',
    'yara',
    'yara-json',
  ],
  { description: 'Format of the response payload', default: undefined },
)

export const AuthKeyIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const AuthKeySchema = t.Object({
  id: t.Optional(AuthKeyIdSchema),
  uuid: t.Optional(UUIDSchema),
  authkey_start: t.Optional(t.String({ maxLength: 4 })),
  authkey_end: t.Optional(t.String({ maxLength: 4 })),
  created: t.Optional(TimestampSchema),
  expiration: t.Optional(t.Union([t.Date({ example: '1970-01-01 00:00:00' }), t.Null()])),
  read_only: t.Optional(IsReadOnlySchema),
  user_id: t.Optional(UserIdSchema),
  comment: t.Optional(t.String()),
  allowed_ips: t.Optional(
    t.Union([t.Array(t.String({ example: '127.0.0.1', description: 'IP address' })), t.Null()]),
  ),
  last_used: t.Optional(NullableTimestampSchema),
})

export const ApiErrorSchema = t.Object({
  name: t.String(),
  message: t.String(),
  url: t.String({ example: '/attributes' }),
})

export const UnauthorizedApiErrorSchema = t.Object({
  name: t.String({
    example:
      'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
  }),
  message: t.String({
    example:
      'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
  }),
  url: t.String({ example: '/attributes' }),
})

export const NotFoundApiErrorSchema = t.Object({
  name: t.String({ example: 'Invalid attribute' }),
  message: t.String({ example: 'Invalid attribute' }),
  url: t.String({ example: '/attributes/1234' }),
})

export const NotFoundUserTotpDeleteErrorSchema = t.Object({
  name: t.String({ example: 'Invalid user' }),
  message: t.String({ example: 'Invalid user' }),
  url: t.String({ example: '/users/totp_delete/1' }),
})

export const CollectionIdSchema = t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' })

export const CollectionElementIdSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 10,
  example: '12345',
})

export const CollectionTypeSchema = t.UnionEnum(
  ['campaign', 'intrusion_set', 'named_threat', 'other', 'research'],
  { default: undefined },
)

export const CollectionDescriptionSchema = t.String({
  maxLength: 16777215,
  example: 'This is a dummy description, for a collection about Aiur.',
})

export const BaseCollectionSchema = t.Object({
  type: t.Optional(CollectionTypeSchema),
  name: t.Optional(t.String({ maxLength: 191, example: 'APT Campaign Collection' })),
  description: t.Optional(CollectionDescriptionSchema),
  distribution: t.Optional(DistributionLevelIdSchema),
  sharing_group_id: t.Optional(SharingGroupIdSchema),
})

export const CollectionAddEditSchema = t.Intersect([
  t.Object({
    id: t.Optional(CollectionIdSchema),
    org_id: t.Optional(OrganisationIdSchema),
    orgc_id: t.Optional(OrganisationIdSchema),
    uuid: t.Optional(UUIDSchema),
    created: t.Optional(t.String({ example: '2024-03-19 11:10:24' })),
    modified: t.Optional(t.String({ example: '2024-03-19 11:10:24' })),
    user_id: t.Optional(UserIdSchema),
  }),
  BaseCollectionSchema,
])

export const CollectionFullNoElementsSchema = t.Intersect([
  t.Object({
    id: t.Optional(CollectionIdSchema),
    org_id: t.Optional(OrganisationIdSchema),
    orgc_id: t.Optional(OrganisationIdSchema),
    uuid: t.Optional(UUIDSchema),
    created: t.Optional(t.String({ example: '2024-03-19 11:10:24' })),
    modified: t.Optional(t.String({ example: '2024-03-19 11:10:24' })),
    Org: t.Optional(EventOrganisationSchema),
    Orgc: t.Optional(EventOrganisationSchema),
  }),
  BaseCollectionSchema,
])

export const CollectionElementDescriptionSchema = t.String({
  maxLength: 16777215,
  example: 'This is a dummy description, for a collection element.',
})

export const CollectionElementSchema = t.Object({
  id: t.Optional(CollectionElementIdSchema),
  uuid: t.Optional(UUIDSchema),
  collection_id: t.Optional(CollectionIdSchema),
  element_uuid: t.Optional(UUIDSchema),
  element_type: t.Optional(t.UnionEnum(['Event', 'GalaxyCluster'], { default: undefined })),
  description: t.Optional(CollectionElementDescriptionSchema),
})

export const CollectionElementListSchema = t.Array(CollectionElementSchema)

export const CollectionFullSchema = t.Intersect([
  t.Object({ CollectionElement: t.Optional(CollectionElementListSchema) }),
  CollectionFullNoElementsSchema,
])
