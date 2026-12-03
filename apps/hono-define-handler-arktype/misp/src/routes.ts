import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AnalystDataIDSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AnalystDataID = typeof AnalystDataIDSchema.infer

export const AnalystDataTypeSchema = type("'Note' | 'Opinion' | 'Relationship'")

export type AnalystDataType = typeof AnalystDataTypeSchema.infer

export const AnalystObjectTypeSchema = type(
  "'Attribute' | 'Event' | 'EventReport' | 'GalaxyCluster' | 'Galaxy' | 'Object' | 'Note' | 'Opinion' | 'Relationship' | 'Organisation' | 'SharingGroup'",
)

export type AnalystObjectType = typeof AnalystObjectTypeSchema.infer

export const AnalystDataAuthorsSchema = type('string')

export type AnalystDataAuthors = typeof AnalystDataAuthorsSchema.infer

export const AnalystNoteNoteSchema = type('string')

export type AnalystNoteNote = typeof AnalystNoteNoteSchema.infer

export const AnalystNoteLanguageSchema = type('string').describe('RFC5646 Language code')

export type AnalystNoteLanguage = typeof AnalystNoteLanguageSchema.infer

export const AnalystNoteOpinionSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
).describe(
  'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
)

export type AnalystNoteOpinion = typeof AnalystNoteOpinionSchema.infer

export const UUIDSchema = type('string.uuid')

export type UUID = typeof UUIDSchema.infer

export const DistributionLevelIdSchema = type("'0' | '1' | '2' | '3' | '4' | '5'").describe(
  'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
)

export type DistributionLevelId = typeof DistributionLevelIdSchema.infer

export const SharingGroupIntIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupIntId = typeof SharingGroupIntIdSchema.infer

export const SharingGroupUuidIdSchema = type('string.uuid | null')

export type SharingGroupUuidId = typeof SharingGroupUuidIdSchema.infer

export const SharingGroupIdSchema = type(SharingGroupIntIdSchema).or(SharingGroupUuidIdSchema)

export type SharingGroupId = typeof SharingGroupIdSchema.infer

export const IsLockedSchema = type('boolean')

export type IsLocked = typeof IsLockedSchema.infer

export const AnalystDataSchema = type({
  'uuid?': UUIDSchema,
  'object_uuid?': UUIDSchema,
  'object_type?': AnalystObjectTypeSchema,
  'authors?': AnalystDataAuthorsSchema,
  'org_uuid?': UUIDSchema,
  'orgc_uuid?': UUIDSchema,
  'created?': 'string',
  'modified?': 'string',
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'locked?': IsLockedSchema,
})

export type AnalystData = typeof AnalystDataSchema.infer

export const AnalystNoteSchema = type(
  type({
    'note?': AnalystNoteNoteSchema,
    'language?': AnalystNoteLanguageSchema,
    'note_type_name?': "'Note'",
  }),
).and(AnalystDataSchema)

export type AnalystNote = typeof AnalystNoteSchema.infer

export const AnalystOpinionSchema = type(
  type({
    'comment?': AnalystNoteNoteSchema,
    'opinion?': AnalystNoteOpinionSchema,
    'note_type_name?': "'Opinion'",
  }),
).and(AnalystDataSchema)

export type AnalystOpinion = typeof AnalystOpinionSchema.infer

export const AnalystRelationshipSchema = type(
  type({
    'related_object_uuid?': UUIDSchema,
    'related_object_type?': AnalystObjectTypeSchema,
    'relationship_type?': 'string',
    'note_type_name?': "'Relationship'",
  }),
).and(AnalystDataSchema)

export type AnalystRelationship = typeof AnalystRelationshipSchema.infer

export const MinimalAnalystDataSchema = type({
  'Note?': type({
    '[string]': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'Opinion?': type({
    '[string]': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'Relationship?': type({
    '[string]': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
}).describe('Minimal Analyst Data (notes, opinions and relationships).')

export type MinimalAnalystData = typeof MinimalAnalystDataSchema.infer

export const MinimalAnalystDataEmptySchema = type(type(type({})).array())
  .and(type('unknown[] <= 0'))
  .describe('Minimal Analyst Data')

export type MinimalAnalystDataEmpty = typeof MinimalAnalystDataEmptySchema.infer

export const AttributeIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AttributeId = typeof AttributeIdSchema.infer

export const AttributeTypeSchema = type.enumerated(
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
)

export type AttributeType = typeof AttributeTypeSchema.infer

export const AttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'),
)

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributeCategorySchema = type(
  "'Internal reference' | 'Targeting data' | 'Antivirus detection' | 'Payload delivery' | 'Artifacts dropped' | 'Payload installation' | 'Persistence mechanism' | 'Network activity' | 'Payload type' | 'Attribution' | 'External analysis' | 'Financial fraud' | 'Support Tool' | 'Social network' | 'Person' | 'Other'",
)

export type AttributeCategory = typeof AttributeCategorySchema.infer

export const AttributeCommentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type AttributeComment = typeof AttributeCommentSchema.infer

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = typeof AttributeEventUUIDSchema.infer

export const AttributeAttachmentSchema = type('string').describe(
  'base64 representation of the attachment',
)

export type AttributeAttachment = typeof AttributeAttachmentSchema.infer

export const EventIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type EventId = typeof EventIdSchema.infer

export const ObjectIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ObjectId = typeof ObjectIdSchema.infer

export const NullableObjectRelationSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
).or('null')

export type NullableObjectRelation = typeof NullableObjectRelationSchema.infer

export const ToIDSSchema = type('boolean')

export type ToIDS = typeof ToIDSSchema.infer

export const NullableTimestampSchema = type(type('string').and(/^\d+$|^$/)).or('null')

export type NullableTimestamp = typeof NullableTimestampSchema.infer

export const SoftDeletedFlagSchema = type('boolean')

export type SoftDeletedFlag = typeof SoftDeletedFlagSchema.infer

export const DisableCorrelationFlagSchema = type('boolean')

export type DisableCorrelationFlag = typeof DisableCorrelationFlagSchema.infer

export const NullableMicroTimestampSchema = type(type('string').and(/^\d+$|^$/)).or('null')

export type NullableMicroTimestamp = typeof NullableMicroTimestampSchema.infer

export const TagIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TagId = typeof TagIdSchema.infer

export const TagNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type TagName = typeof TagNameSchema.infer

export const TagColourSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'),
)

export type TagColour = typeof TagColourSchema.infer

export const IsExportableSchema = type('boolean')

export type IsExportable = typeof IsExportableSchema.infer

export const OrganisationIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type OrganisationId = typeof OrganisationIdSchema.infer

export const UserIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type UserId = typeof UserIdSchema.infer

export const HideTagFlagSchema = type('boolean')

export type HideTagFlag = typeof HideTagFlagSchema.infer

export const TagNumericalValueSchema = type(type('string').and(/^\d+$/)).or('null')

export type TagNumericalValue = typeof TagNumericalValueSchema.infer

export const IsGalaxySchema = type('boolean')

export type IsGalaxy = typeof IsGalaxySchema.infer

export const IsCustomGalaxySchema = type('boolean')

export type IsCustomGalaxy = typeof IsCustomGalaxySchema.infer

export const IsInheritedSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type IsInherited = typeof IsInheritedSchema.infer

export const TagNoIdSchema = type({
  'name?': TagNameSchema,
  'colour?': TagColourSchema,
  'exportable?': IsExportableSchema,
  'org_id?': OrganisationIdSchema,
  'user_id?': UserIdSchema,
  'hide_tag?': HideTagFlagSchema,
  'numerical_value?': TagNumericalValueSchema,
  'is_galaxy?': IsGalaxySchema,
  'is_custom_galaxy?': IsCustomGalaxySchema,
  'inherited?': IsInheritedSchema,
})

export type TagNoId = typeof TagNoIdSchema.infer

export const TagSchema = type(type({ 'id?': TagIdSchema }))
  .and(TagNoIdSchema)
  .describe(
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  )

export type Tag = typeof TagSchema.infer

export const GalaxyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GalaxyId = typeof GalaxyIdSchema.infer

export const GalaxyNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyName = typeof GalaxyNameSchema.infer

export const GalaxyTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyType = typeof GalaxyTypeSchema.infer

export const GalaxyDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyDescription = typeof GalaxyDescriptionSchema.infer

export const GalaxyVersionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyVersion = typeof GalaxyVersionSchema.infer

export const IconSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type Icon = typeof IconSchema.infer

export const GalaxyNamespaceSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyNamespace = typeof GalaxyNamespaceSchema.infer

export const GalaxySchema = type({
  'id?': GalaxyIdSchema,
  'uuid?': UUIDSchema,
  'name?': GalaxyNameSchema,
  'type?': GalaxyTypeSchema,
  'description?': GalaxyDescriptionSchema,
  'version?': GalaxyVersionSchema,
  'icon?': IconSchema,
  'namespace?': GalaxyNamespaceSchema,
  'kill_chain_order?': type(type({})).or('null'),
})

export type Galaxy = typeof GalaxySchema.infer

export const AttributeNoIdSchema = type({
  'event_id?': EventIdSchema,
  'object_id?': ObjectIdSchema,
  'object_relation?': NullableObjectRelationSchema,
  'category?': AttributeCategorySchema,
  'type?': AttributeTypeSchema,
  'value?': AttributeValueSchema,
  'to_ids?': ToIDSSchema,
  'uuid?': UUIDSchema,
  'timestamp?': NullableTimestampSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'comment?': AttributeCommentSchema,
  'deleted?': SoftDeletedFlagSchema,
  'disable_correlation?': DisableCorrelationFlagSchema,
  'first_seen?': type(NullableMicroTimestampSchema).or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  'last_seen?': type(NullableMicroTimestampSchema).or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  'Tag?': type(TagSchema).array(),
  'Galaxy?': type(GalaxySchema).array(),
})

export type AttributeNoId = typeof AttributeNoIdSchema.infer

export const AttributeSchema = type(type({ 'id?': AttributeIdSchema })).and(AttributeNoIdSchema)

export type Attribute = typeof AttributeSchema.infer

export const DecayingModelSchema = type({
  'id?': type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
})

export type DecayingModel = typeof DecayingModelSchema.infer

export const DecayingModelParametersSchema = type({
  'lifetime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'decay_speed?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'threshold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'default_base_score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'base_score_config?': type({}),
})

export type DecayingModelParameters = typeof DecayingModelParametersSchema.infer

export const FullDecayingModelSchema = type({
  'id?': type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  'uuid?': UUIDSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
  ),
  'parameters?': DecayingModelParametersSchema,
  'attribute_types?': type(AttributeTypeSchema).array(),
  'org_id?': OrganisationIdSchema,
  'enabled?': 'boolean',
  'all_orgs?': 'boolean',
  'ref?': 'string[]',
  'formula?': "'Polynomial'",
  'version?': 'string',
  'default?': 'boolean',
  'isEditable?': 'boolean',
}).describe('Present if the `includeFullModel` flag was set to *true* in the rest search request')

export type FullDecayingModel = typeof FullDecayingModelSchema.infer

export const DecayScoreSchema = type({
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'base_score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'decayed?': 'boolean',
  'DecayingModel?': type(DecayingModelSchema).or(FullDecayingModelSchema),
})

export type DecayScore = typeof DecayScoreSchema.infer

export const DecayScoreListSchema = type(DecayScoreSchema).array()

export type DecayScoreList = typeof DecayScoreListSchema.infer

export const ExtendedAttributeSchema = type(AttributeSchema).and(
  type({
    'data?': AttributeAttachmentSchema,
    'event_uuid?': UUIDSchema,
    'decay_score?': DecayScoreListSchema,
  }),
)

export type ExtendedAttribute = typeof ExtendedAttributeSchema.infer

export const AttributeListSchema = type(AttributeSchema).array()

export type AttributeList = typeof AttributeListSchema.infer

export const EventInfoSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type EventInfo = typeof EventInfoSchema.infer

export const PublishedFlagSchema = type('boolean')

export type PublishedFlag = typeof PublishedFlagSchema.infer

export const AnalysisLevelIdSchema = type("'0' | '1' | '2'").describe(
  'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
)

export type AnalysisLevelId = typeof AnalysisLevelIdSchema.infer

export const EventAttributeCountSchema = type('string').and(/^\d+$/)

export type EventAttributeCount = typeof EventAttributeCountSchema.infer

export const EventProposalEmailLockSchema = type('boolean')

export type EventProposalEmailLock = typeof EventProposalEmailLockSchema.infer

export const ThreatLevelIdSchema = type("'1' | '2' | '3' | '4'").describe(
  'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
)

export type ThreatLevelId = typeof ThreatLevelIdSchema.infer

export const TimestampSchema = type('string').and(/^\d+$/)

export type Timestamp = typeof TimestampSchema.infer

export const ExtendsUUIDSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
).or('null')

export type ExtendsUUID = typeof ExtendsUUIDSchema.infer

export const EventNoIdSchema = type({
  'org_id?': OrganisationIdSchema,
  'distribution?': DistributionLevelIdSchema,
  'info?': EventInfoSchema,
  'orgc_id?': OrganisationIdSchema,
  'uuid?': UUIDSchema,
  'date?': 'string',
  'published?': PublishedFlagSchema,
  'analysis?': AnalysisLevelIdSchema,
  'attribute_count?': EventAttributeCountSchema,
  'timestamp?': NullableTimestampSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'proposal_email_lock?': EventProposalEmailLockSchema,
  'locked?': IsLockedSchema,
  'threat_level_id?': ThreatLevelIdSchema,
  'publish_timestamp?': TimestampSchema,
  'sighting_timestamp?': TimestampSchema,
  'disable_correlation?': DisableCorrelationFlagSchema,
  'extends_uuid?': ExtendsUUIDSchema,
  'event_creator_email?': 'string.email',
})

export type EventNoId = typeof EventNoIdSchema.infer

export const EventSchema = type(type({ 'id?': EventIdSchema })).and(EventNoIdSchema)

export type Event = typeof EventSchema.infer

export const ObjectNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'),
)

export type ObjectName = typeof ObjectNameSchema.infer

export const ObjectMetaCategorySchema = type('string')

export type ObjectMetaCategory = typeof ObjectMetaCategorySchema.infer

export const ObjectDescriptionSchema = type('string')

export type ObjectDescription = typeof ObjectDescriptionSchema.infer

export const ObjectTemplateVersionSchema = type('string').and(/^\d+$/)

export type ObjectTemplateVersion = typeof ObjectTemplateVersionSchema.infer

export const ObjectSchema = type({
  'id?': ObjectIdSchema,
  'name?': ObjectNameSchema,
  'meta-category?': ObjectMetaCategorySchema,
  'description?': ObjectDescriptionSchema,
  'template_uuid?': UUIDSchema,
  'template_version?': ObjectTemplateVersionSchema,
  'event_id?': EventIdSchema,
  'uuid?': UUIDSchema,
  'timestamp?': TimestampSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'comment?': 'string',
  'deleted?': 'boolean',
  'first_seen?': type(NullableMicroTimestampSchema).or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  'last_seen?': type(NullableMicroTimestampSchema).or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  'Attribute?': type(AttributeSchema).array(),
})

export type Object = typeof ObjectSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const AttributeRestSearchListItemSchema = type(ExtendedAttributeSchema).and(
  type({ 'Event?': EventSchema, 'Object?': ObjectSchema, 'Tag?': TagListSchema }),
)

export type AttributeRestSearchListItem = typeof AttributeRestSearchListItemSchema.infer

export const AttributeRestSearchListSchema = type(AttributeRestSearchListItemSchema).array()

export type AttributeRestSearchList = typeof AttributeRestSearchListSchema.infer

export const AttributeStatisticsResponseSchema = type({}).describe(
  'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
)

export type AttributeStatisticsResponse = typeof AttributeStatisticsResponseSchema.infer

export const DescribeAttributeTypesResponseSchema = type({
  'sane_defaults?': type({}),
  'types?': type(AttributeTypeSchema).array(),
  'categories?': type(AttributeCategorySchema).array(),
  'category_type_mappings?': type({}),
}).describe('Lists available attribute types, default categories and category-type mappings.')

export type DescribeAttributeTypesResponse = typeof DescribeAttributeTypesResponseSchema.infer

export const PageSearchFilterSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 | null',
)

export type PageSearchFilter = typeof PageSearchFilterSchema.infer

export const LimitSearchFilterSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
).describe(
  "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
)

export type LimitSearchFilter = typeof LimitSearchFilterSchema.infer

export const OrganisationNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type OrganisationName = typeof OrganisationNameSchema.infer

export const TagsRestSearchFilterSchema = type('string[] | null')

export type TagsRestSearchFilter = typeof TagsRestSearchFilterSchema.infer

export const SearchAllRestSearchFilterSchema = type('string').describe(
  'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
)

export type SearchAllRestSearchFilter = typeof SearchAllRestSearchFilterSchema.infer

export const DateRestSearchFilterSchema = type('string | null').describe(
  'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
)

export type DateRestSearchFilter = typeof DateRestSearchFilterSchema.infer

export const LastRestSearchFilterSchema = type('number.integer | string | null').describe(
  'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
)

export type LastRestSearchFilter = typeof LastRestSearchFilterSchema.infer

export const WithAttachmentsRestSearchFilterSchema = type('boolean').describe(
  'Extends the response with the base64 representation of the attachment, if there is one',
)

export type WithAttachmentsRestSearchFilter = typeof WithAttachmentsRestSearchFilterSchema.infer

export const EnforceWarninglistRestSearchFilterSchema = type('boolean | null').describe(
  'Should the warning list be enforced. Adds blocked field for matching attributes',
)

export type EnforceWarninglistRestSearchFilter =
  typeof EnforceWarninglistRestSearchFilterSchema.infer

export const ToIDSRestSearchFlagSchema = type('boolean | null')

export type ToIDSRestSearchFlag = typeof ToIDSRestSearchFlagSchema.infer

export const SoftDeletedFlagValuesToIncludeSchema = type('boolean').describe(
  'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
)

export type SoftDeletedFlagValuesToInclude = typeof SoftDeletedFlagValuesToIncludeSchema.infer

export const SharingGroupIDRestSearchFilterSchema = type('unknown | null').describe(
  'Sharing group ID(s), either as single string or list of IDs',
)

export type SharingGroupIDRestSearchFilter = typeof SharingGroupIDRestSearchFilterSchema.infer

export const DecayingModelRestSearchFilterSchema = type('string').describe(
  'Specify the decaying model from which the decaying score should be calculated',
)

export type DecayingModelRestSearchFilter = typeof DecayingModelRestSearchFilterSchema.infer

export const DecayingModelScoreRestSearchFilterSchema = type('string').describe(
  'An alias to override on-the-fly the threshold of the decaying model',
)

export type DecayingModelScoreRestSearchFilter =
  typeof DecayingModelScoreRestSearchFilterSchema.infer

export const IncludeEventUUIDRestSearchFlagSchema = type('boolean').describe(
  'Include matching eventUuids in the response',
)

export type IncludeEventUUIDRestSearchFlag = typeof IncludeEventUUIDRestSearchFlagSchema.infer

export const IncludeEventTagsRestSearchFlagSchema = type('boolean').describe(
  'Include tags of matching events in the response',
)

export type IncludeEventTagsRestSearchFlag = typeof IncludeEventTagsRestSearchFlagSchema.infer

export const IncludeProposalsRestSearchFlagSchema = type('boolean').describe(
  'Include proposals of matching events in the response',
)

export type IncludeProposalsRestSearchFlag = typeof IncludeProposalsRestSearchFlagSchema.infer

export const RequestedAttributesRestSearchFilterSchema = type('string[]').describe(
  'List of properties that will be selected in the CSV export',
)

export type RequestedAttributesRestSearchFilter =
  typeof RequestedAttributesRestSearchFilterSchema.infer

export const IncludeContextRestSearchFlagSchema = type('boolean | null').describe(
  'Adds events context fields in the CSV export',
)

export type IncludeContextRestSearchFlag = typeof IncludeContextRestSearchFlagSchema.infer

export const HeaderlessRestSearchFlagSchema = type('boolean | null').describe(
  'Removes header in the CSV export',
)

export type HeaderlessRestSearchFlag = typeof HeaderlessRestSearchFlagSchema.infer

export const IncludeWarninglistHitsRestSearchFlagSchema = type('boolean | null')

export type IncludeWarninglistHitsRestSearchFlag =
  typeof IncludeWarninglistHitsRestSearchFlagSchema.infer

export const AttackGalaxyRestSearchFilterSchema = type('string | null')

export type AttackGalaxyRestSearchFilter = typeof AttackGalaxyRestSearchFilterSchema.infer

export const ObjectRelationRestSearchFilterSchema = type('string | null').describe(
  'Filter by the attribute object relation value',
)

export type ObjectRelationRestSearchFilter = typeof ObjectRelationRestSearchFilterSchema.infer

export const IncludeSightingDbRestSearchFlagSchema = type('boolean | null').describe(
  'Extend response with Sightings DB results if the module is enabled',
)

export type IncludeSightingDbRestSearchFlag = typeof IncludeSightingDbRestSearchFlagSchema.infer

export const IncludeCorrelationsRestSearchFlagSchema = type('boolean | null')

export type IncludeCorrelationsRestSearchFlag = typeof IncludeCorrelationsRestSearchFlagSchema.infer

export const IncludeDecayScoreRestSearchFlagSchema = type('boolean').describe(
  'Include all enabled decaying score',
)

export type IncludeDecayScoreRestSearchFlag = typeof IncludeDecayScoreRestSearchFlagSchema.infer

export const IncludeFullModelRestSearchFlagSchema = type('boolean').describe(
  'Include all model information of matching events in the response',
)

export type IncludeFullModelRestSearchFlag = typeof IncludeFullModelRestSearchFlagSchema.infer

export const ExcludeDecayedRestSearchFlagSchema = type('boolean').describe(
  'Should the decayed elements by excluded',
)

export type ExcludeDecayedRestSearchFlag = typeof ExcludeDecayedRestSearchFlagSchema.infer

export const AttributesRestSearchReturnFormatSchema = type
  .enumerated(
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
  )
  .describe('Format of the response payload')

export type AttributesRestSearchReturnFormat = typeof AttributesRestSearchReturnFormatSchema.infer

export const AttributeRestSearchFilterSchema = type({
  'page?': PageSearchFilterSchema,
  'limit?': LimitSearchFilterSchema,
  'value?': AttributeValueSchema,
  'value1?': AttributeValueSchema,
  'value2?': AttributeValueSchema,
  'type?': AttributeTypeSchema,
  'category?': AttributeCategorySchema,
  'org?': type(OrganisationIdSchema).or(OrganisationNameSchema),
  'tags?': TagsRestSearchFilterSchema,
  'searchall?': SearchAllRestSearchFilterSchema,
  'from?': DateRestSearchFilterSchema,
  'to?': DateRestSearchFilterSchema,
  'last?': LastRestSearchFilterSchema,
  'eventid?': EventIdSchema,
  'withAttachments?': WithAttachmentsRestSearchFilterSchema,
  'uuid?': UUIDSchema,
  'publish_timestamp?': TimestampSchema,
  'published?': PublishedFlagSchema,
  'timestamp?': TimestampSchema,
  'attribute_timestamp?': TimestampSchema,
  'enforceWarninglist?': EnforceWarninglistRestSearchFilterSchema,
  'to_ids?': ToIDSRestSearchFlagSchema,
  'deleted?': SoftDeletedFlagValuesToIncludeSchema,
  'event_timestamp?': TimestampSchema,
  'threat_level_id?': ThreatLevelIdSchema,
  'eventinfo?': type('string').describe('Quick event description'),
  'sharinggroup?': SharingGroupIDRestSearchFilterSchema,
  'decayingModel?': DecayingModelRestSearchFilterSchema,
  'score?': DecayingModelScoreRestSearchFilterSchema,
  'first_seen?': type('string').describe(
    'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
  ),
  'last_seen?': type('string').describe(
    'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
  ),
  'includeEventUuid?': IncludeEventUUIDRestSearchFlagSchema,
  'includeEventTags?': IncludeEventTagsRestSearchFlagSchema,
  'includeProposals?': IncludeProposalsRestSearchFlagSchema,
  'requested_attributes?': RequestedAttributesRestSearchFilterSchema,
  'includeContext?': IncludeContextRestSearchFlagSchema,
  'headerless?': HeaderlessRestSearchFlagSchema,
  'includeWarninglistHits?': IncludeWarninglistHitsRestSearchFlagSchema,
  'attackGalaxy?': AttackGalaxyRestSearchFilterSchema,
  'object_relation?': ObjectRelationRestSearchFilterSchema,
  'includeSightings?': IncludeSightingDbRestSearchFlagSchema,
  'includeCorrelations?': IncludeCorrelationsRestSearchFlagSchema,
  'modelOverrides?': DecayingModelParametersSchema,
  'includeDecayScore?': IncludeDecayScoreRestSearchFlagSchema,
  'includeFullModel?': IncludeFullModelRestSearchFlagSchema,
  'excludeDecayed?': ExcludeDecayedRestSearchFlagSchema,
  'returnFormat?': AttributesRestSearchReturnFormatSchema,
})

export type AttributeRestSearchFilter = typeof AttributeRestSearchFilterSchema.infer

export const EventOrganisationSchema = type({
  'id?': OrganisationIdSchema,
  'name?': OrganisationNameSchema,
  'uuid?': UUIDSchema,
})

export type EventOrganisation = typeof EventOrganisationSchema.infer

export const EventTagIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type EventTagId = typeof EventTagIdSchema.infer

export const IsLocalSchema = type('boolean')

export type IsLocal = typeof IsLocalSchema.infer

export const EventTagSchema = type({
  'id?': EventTagIdSchema,
  'event_id?': EventIdSchema,
  'tag_id?': TagIdSchema,
  'local?': IsLocalSchema,
  'Tag?': TagSchema,
})

export type EventTag = typeof EventTagSchema.infer

export const EventTagListSchema = type(EventTagSchema).array()

export type EventTagList = typeof EventTagListSchema.infer

export const EventReportIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type EventReportId = typeof EventReportIdSchema.infer

export const EventReportNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type EventReportName = typeof EventReportNameSchema.infer

export const EventReportValueSchema = type('string')

export type EventReportValue = typeof EventReportValueSchema.infer

export const EventReportNoIdSchema = type({
  'uuid?': UUIDSchema,
  'event_id?': EventIdSchema,
  'name?': EventReportNameSchema,
  'content?': EventReportValueSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'timestamp?': NullableTimestampSchema,
  'deleted?': SoftDeletedFlagSchema,
})

export type EventReportNoId = typeof EventReportNoIdSchema.infer

export const EventReportSchema = type(type({ 'id?': EventReportIdSchema })).and(
  EventReportNoIdSchema,
)

export type EventReport = typeof EventReportSchema.infer

export const FeedIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type FeedId = typeof FeedIdSchema.infer

export const FeedNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type FeedName = typeof FeedNameSchema.infer

export const FeedProviderSchema = type('string')

export type FeedProvider = typeof FeedProviderSchema.infer

export const FeedUrlSchema = type('string')

export type FeedUrl = typeof FeedUrlSchema.infer

export const FeedRulesSchema = type('string | null').describe('Stringified JSON filter rules.')

export type FeedRules = typeof FeedRulesSchema.infer

export const FeedEnabledFlagSchema = type('boolean')

export type FeedEnabledFlag = typeof FeedEnabledFlagSchema.infer

export const IsDefaultSchema = type('boolean')

export type IsDefault = typeof IsDefaultSchema.infer

export const FeedSourceFormatSchema = type("'1' | 'csv' | 'freetext' | 'misp'")

export type FeedSourceFormat = typeof FeedSourceFormatSchema.infer

export const FeedFixedEventSchema = type('boolean').describe(
  'target_event option might be considered',
)

export type FeedFixedEvent = typeof FeedFixedEventSchema.infer

export const FeedDeltaMergeFlagSchema = type('boolean').describe(
  'Merge attributes (only add new attribute, remove revoked attributes)',
)

export type FeedDeltaMergeFlag = typeof FeedDeltaMergeFlagSchema.infer

export const FeedOverrideIDSFlagSchema = type('boolean').describe(
  'The IDS flags will be set to Off for this feed',
)

export type FeedOverrideIDSFlag = typeof FeedOverrideIDSFlagSchema.infer

export const FeedSettingsSchema = type('string | null')

export type FeedSettings = typeof FeedSettingsSchema.infer

export const FeedInputSourceSchema = type("'local' | 'network'").describe(
  'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
)

export type FeedInputSource = typeof FeedInputSourceSchema.infer

export const FeedDeleteLocalFileFlagSchema = type('boolean').describe(
  'The IDS flags will be set to Off for this feed',
)

export type FeedDeleteLocalFileFlag = typeof FeedDeleteLocalFileFlagSchema.infer

export const FeedLookupVisibleFlagSchema = type('boolean').describe(
  'The lookup will not be visible in the feed correlation',
)

export type FeedLookupVisibleFlag = typeof FeedLookupVisibleFlagSchema.infer

export const FeedHeadersSchema = type('string | null').describe(
  'Headers to be passed with the requests. All separated by \n',
)

export type FeedHeaders = typeof FeedHeadersSchema.infer

export const FeedCachingEnabledFlagSchema = type('boolean').describe('The feed is cached')

export type FeedCachingEnabledFlag = typeof FeedCachingEnabledFlagSchema.infer

export const FeedForceToIDSFlagSchema = type('boolean').describe(
  'The IDS flags will be set to On for this feed',
)

export type FeedForceToIDSFlag = typeof FeedForceToIDSFlagSchema.infer

export const FeedCacheTimestampSchema = type(type(TimestampSchema).or('boolean')).or('null')

export type FeedCacheTimestamp = typeof FeedCacheTimestampSchema.infer

export const FeedNoIdSchema = type({
  'name?': FeedNameSchema,
  'provider?': FeedProviderSchema,
  'url?': FeedUrlSchema,
  'rules?': FeedRulesSchema,
  'enabled?': FeedEnabledFlagSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'tag_id?': TagIdSchema,
  'default?': IsDefaultSchema,
  'source_format?': FeedSourceFormatSchema,
  'fixed_event?': FeedFixedEventSchema,
  'delta_merge?': FeedDeltaMergeFlagSchema,
  'event_id?': EventIdSchema,
  'publish?': PublishedFlagSchema,
  'override_ids?': FeedOverrideIDSFlagSchema,
  'settings?': FeedSettingsSchema,
  'input_source?': FeedInputSourceSchema,
  'delete_local_file?': FeedDeleteLocalFileFlagSchema,
  'lookup_visible?': FeedLookupVisibleFlagSchema,
  'headers?': FeedHeadersSchema,
  'caching_enabled?': FeedCachingEnabledFlagSchema,
  'force_to_ids?': FeedForceToIDSFlagSchema,
  'orgc_id?': OrganisationIdSchema,
  'cache_timestamp?': FeedCacheTimestampSchema,
})

export type FeedNoId = typeof FeedNoIdSchema.infer

export const FeedSchema = type(type({ 'id?': FeedIdSchema })).and(FeedNoIdSchema)

export type Feed = typeof FeedSchema.infer

export const ExtendedEventSchema = scope({
  EventSchema: EventSchema,
  FeedSchema: FeedSchema,
  EventOrganisationSchema: EventOrganisationSchema,
  AttributeListSchema: AttributeListSchema,
  GalaxySchema: GalaxySchema,
  ObjectSchema: ObjectSchema,
  EventReportSchema: EventReportSchema,
  TagListSchema: TagListSchema,
  ExtendedEventSchema: [
    'EventSchema',
    '&',
    {
      'Feed?': 'FeedSchema',
      'Org?': 'EventOrganisationSchema',
      'Orgc?': 'EventOrganisationSchema',
      'Attribute?': 'AttributeListSchema',
      'ShadowAttribute?': 'AttributeListSchema',
      'RelatedEvent?': [{ 'Event?': 'ExtendedEventSchema' }, '[]'],
      'Galaxy?': 'GalaxySchema[]',
      'Object?': 'ObjectSchema[]',
      'EventReport?': 'EventReportSchema[]',
      'Tag?': 'TagListSchema',
    },
  ],
}).export().ExtendedEventSchema

export type ExtendedEvent = typeof ExtendedEventSchema.infer

export const EditedEventSchema = type({
  'Event?': type(ExtendedEventSchema).and(
    type({
      'event_creator_email?': 'string.email',
      'Galaxy?': type(GalaxySchema).array(),
      'Object?': type(ObjectSchema).array(),
      'EventReport?': type(EventReportSchema).array(),
      'Tag?': type(TagSchema).array(),
    }),
  ),
})

export type EditedEvent = typeof EditedEventSchema.infer

export const SlimEventSchema = type({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  'orgc_uuid?': UUIDSchema,
})

export type SlimEvent = typeof SlimEventSchema.infer

export const EventListSchema = type(EventSchema).array()

export type EventList = typeof EventListSchema.infer

export const ExtendedEventListSchema = type(ExtendedEventSchema).array()

export type ExtendedEventList = typeof ExtendedEventListSchema.infer

export const SlimEventListSchema = type(SlimEventSchema).array()

export type SlimEventList = typeof SlimEventListSchema.infer

export const EventRestSearchListSchema = type(
  type({ 'Event?': type(ExtendedEventSchema).and(SlimEventSchema) }),
).array()

export type EventRestSearchList = typeof EventRestSearchListSchema.infer

export const ObjectRelationSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ObjectRelation = typeof ObjectRelationSchema.infer

export const ExtendedObjectSchema = type(ObjectSchema).and(
  type({
    'Event?': type({
      'id?': EventIdSchema,
      'info?': EventInfoSchema,
      'org_id?': OrganisationIdSchema,
      'orgc_id?': OrganisationIdSchema,
    }),
  }),
)

export type ExtendedObject = typeof ExtendedObjectSchema.infer

export const ObjectTemplateIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ObjectTemplateId = typeof ObjectTemplateIdSchema.infer

export const ObjectRestSearchListSchema = type({ 'Object?': ObjectSchema })

export type ObjectRestSearchList = typeof ObjectRestSearchListSchema.infer

export const IncludeAllTagsRestSearchFilterSchema = type('boolean').describe(
  'Include also exportable tags',
)

export type IncludeAllTagsRestSearchFilter = typeof IncludeAllTagsRestSearchFilterSchema.infer

export const AllowProposalBlockingRestSearchFlagSchema = type('boolean').describe(
  'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
)

export type AllowProposalBlockingRestSearchFlag =
  typeof AllowProposalBlockingRestSearchFlagSchema.infer

export const MetadataRestSearchFilterSchema = type('boolean | null').describe(
  'Will only return the metadata of the given query scope, contained data is omitted.',
)

export type MetadataRestSearchFilter = typeof MetadataRestSearchFilterSchema.infer

export const ObjectsRestSearchReturnFormatSchema = type("'json'").describe(
  'Format of the response payload',
)

export type ObjectsRestSearchReturnFormat = typeof ObjectsRestSearchReturnFormatSchema.infer

export const ObjectRestSearchFilterSchema = type({
  'page?': PageSearchFilterSchema,
  'limit?': LimitSearchFilterSchema,
  'quickFilter?': SearchAllRestSearchFilterSchema,
  'searchall?': SearchAllRestSearchFilterSchema,
  'timestamp?': TimestampSchema,
  'object_name?': ObjectNameSchema,
  'object_template_uuid?': UUIDSchema,
  'object_template_version?': ObjectTemplateVersionSchema,
  'eventid?': EventIdSchema,
  'eventinfo?': EventInfoSchema,
  'ignore?': type('boolean').describe(
    'If true matches both true and false values for `to_ids` and `published`',
  ),
  'from?': DateRestSearchFilterSchema,
  'to?': DateRestSearchFilterSchema,
  'date?': DateRestSearchFilterSchema,
  'tags?': TagsRestSearchFilterSchema,
  'last?': LastRestSearchFilterSchema,
  'event_timestamp?': TimestampSchema,
  'publish_timestamp?': TimestampSchema,
  'org?': type(OrganisationIdSchema).or(OrganisationNameSchema),
  'uuid?': UUIDSchema,
  'value?': AttributeValueSchema,
  'type?': AttributeTypeSchema,
  'category?': AttributeCategorySchema,
  'object_relation?': ObjectRelationRestSearchFilterSchema,
  'attribute_timestamp?': TimestampSchema,
  'first_seen?': NullableMicroTimestampSchema,
  'last_seen?': NullableMicroTimestampSchema,
  'comment?': AttributeCommentSchema,
  'to_ids?': ToIDSRestSearchFlagSchema,
  'published?': PublishedFlagSchema,
  'deleted?': SoftDeletedFlagSchema,
  'withAttachments?': WithAttachmentsRestSearchFilterSchema,
  'enforceWarninglist?': EnforceWarninglistRestSearchFilterSchema,
  'includeAllTags?': IncludeAllTagsRestSearchFilterSchema,
  'includeEventUuid?': IncludeEventUUIDRestSearchFlagSchema,
  'include_event_uuid?': IncludeEventUUIDRestSearchFlagSchema,
  'includeEventTags?': IncludeEventTagsRestSearchFlagSchema,
  'includeProposals?': IncludeProposalsRestSearchFlagSchema,
  'includeWarninglistHits?': IncludeWarninglistHitsRestSearchFlagSchema,
  'includeContext?': IncludeContextRestSearchFlagSchema,
  'includeSightings?': IncludeContextRestSearchFlagSchema,
  'includeSightingdb?': IncludeSightingDbRestSearchFlagSchema,
  'includeCorrelations?': IncludeCorrelationsRestSearchFlagSchema,
  'includeDecayScore?': IncludeDecayScoreRestSearchFlagSchema,
  'includeFullModel?': IncludeFullModelRestSearchFlagSchema,
  'allow_proposal_blocking?': AllowProposalBlockingRestSearchFlagSchema,
  'metadata?': MetadataRestSearchFilterSchema,
  'attackGalaxy?': AttackGalaxyRestSearchFilterSchema,
  'excludeDecayed?': ExcludeDecayedRestSearchFlagSchema,
  'decayingModel?': DecayingModelRestSearchFilterSchema,
  'modelOverrides?': DecayingModelParametersSchema,
  'score?': DecayingModelScoreRestSearchFilterSchema,
  'returnFormat?': ObjectsRestSearchReturnFormatSchema,
})

export type ObjectRestSearchFilter = typeof ObjectRestSearchFilterSchema.infer

export const SightingIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type SightingId = typeof SightingIdSchema.infer

export const SightingSchema = type({
  'id?': SightingIdSchema,
  'attribute_id?': AttributeIdSchema,
  'event_id?': EventIdSchema,
  'org_id?': OrganisationIdSchema,
  'date_sighting?': TimestampSchema,
  'uuid?': UUIDSchema,
  'source?': 'string',
  'type?': 'string',
  'attribute_uuid?': UUIDSchema,
  'Organisation?': type({
    'id?': OrganisationIdSchema,
    'uuid?': UUIDSchema,
    'name?': OrganisationNameSchema,
  }),
})

export type Sighting = typeof SightingSchema.infer

export const GalaxyClusterIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GalaxyClusterId = typeof GalaxyClusterIdSchema.infer

export const GalaxyClusterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyClusterValue = typeof GalaxyClusterValueSchema.infer

export const GalaxyClusterTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyClusterType = typeof GalaxyClusterTypeSchema.infer

export const GalaxyClusterDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyClusterDescription = typeof GalaxyClusterDescriptionSchema.infer

export const GalaxyClusterSourceSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyClusterSource = typeof GalaxyClusterSourceSchema.infer

export const GalaxyClusterAuthorsSchema = type('string[]')

export type GalaxyClusterAuthors = typeof GalaxyClusterAuthorsSchema.infer

export const GalaxyClusterVersionSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
).or('null')

export type GalaxyClusterVersion = typeof GalaxyClusterVersionSchema.infer

export const GalaxyElementIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GalaxyElementId = typeof GalaxyElementIdSchema.infer

export const GalaxyElementKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyElementKey = typeof GalaxyElementKeySchema.infer

export const GalaxyElementValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyElementValue = typeof GalaxyElementValueSchema.infer

export const GalaxyElementSchema = type({
  'id?': GalaxyElementIdSchema,
  'galaxy_cluster_id?': GalaxyClusterIdSchema,
  'key?': GalaxyElementKeySchema,
  'value?': GalaxyElementValueSchema,
})

export type GalaxyElement = typeof GalaxyElementSchema.infer

export const GalaxyElementListSchema = type(GalaxyElementSchema).array()

export type GalaxyElementList = typeof GalaxyElementListSchema.infer

export const GalaxyClusterRelationListSchema = type(GalaxyElementSchema).array()

export type GalaxyClusterRelationList = typeof GalaxyClusterRelationListSchema.infer

export const GalaxyClusterNoIdSchema = type({
  'uuid?': UUIDSchema,
  'collection_uuid?': UUIDSchema,
  'type?': GalaxyClusterTypeSchema,
  'value?': GalaxyClusterValueSchema,
  'tag_name?': TagNameSchema,
  'description?': GalaxyClusterDescriptionSchema,
  'galaxy_id?': GalaxyIdSchema,
  'source?': GalaxyClusterSourceSchema,
  'authors?': GalaxyClusterAuthorsSchema,
  'version?': GalaxyClusterVersionSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'org_id?': OrganisationIdSchema,
  'orgc_id?': OrganisationIdSchema,
  'default?': IsDefaultSchema,
  'locked?': IsLockedSchema,
  'extends_uuid?': ExtendsUUIDSchema,
  'extends_version?': GalaxyClusterVersionSchema,
  'published?': PublishedFlagSchema,
  'deleted?': SoftDeletedFlagSchema,
  'GalaxyElement?': type(GalaxyElementSchema).array(),
})

export type GalaxyClusterNoId = typeof GalaxyClusterNoIdSchema.infer

export const GalaxyClusterNoIdWithGalaxySchema = type(GalaxyClusterNoIdSchema).and(
  type({ 'Galaxy?': type({ 'uuid?': UUIDSchema }) }),
)

export type GalaxyClusterNoIdWithGalaxy = typeof GalaxyClusterNoIdWithGalaxySchema.infer

export const GalaxyClusterSchema = type(type({ 'id?': GalaxyClusterIdSchema }))
  .and(GalaxyClusterNoIdSchema)
  .describe(
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  )

export type GalaxyCluster = typeof GalaxyClusterSchema.infer

export const OrganisationTypeSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
).or('null')

export type OrganisationType = typeof OrganisationTypeSchema.infer

export const OrganisationNoIdSchema = type({
  'name?': OrganisationNameSchema,
  'date_created?': 'string',
  'date_modified?': 'string',
  'description?': 'string',
  'type?': OrganisationTypeSchema,
  'nationality?': 'string',
  'sector?': 'string',
  'created_by?': UserIdSchema,
  'uuid?': 'string',
  'contacts?': 'string | null',
  'local?': 'boolean',
  'restricted_to_domain?': type(
    type(
      /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
    ),
  ).array(),
  'landingpage?': 'string | null',
  'user_count?': type(type('string').and(/^\d+$/)).or('null'),
  'created_by_email?': 'string | null',
})

export type OrganisationNoId = typeof OrganisationNoIdSchema.infer

export const OrganisationSchema = type(type({ 'id?': OrganisationIdSchema })).and(
  OrganisationNoIdSchema,
)

export type Organisation = typeof OrganisationSchema.infer

export const ExtendedGalaxyClusterSchema = type(GalaxyClusterSchema)
  .and(
    type({
      'Galaxy?': GalaxySchema,
      'GalaxyClusterRelation?': GalaxyClusterRelationListSchema,
      'Org?': OrganisationSchema,
      'Orgc?': OrganisationSchema,
      'tag_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'tag_id?': TagIdSchema,
    }),
  )
  .describe("A galaxy cluster with all it's details.")

export type ExtendedGalaxyCluster = typeof ExtendedGalaxyClusterSchema.infer

export const ExtendedGalaxySchema = type({
  'Galaxy?': GalaxySchema,
  'GalaxyCluster?': type(GalaxyClusterSchema).array(),
}).describe("A galaxy with it's galaxy cluster details.")

export type ExtendedGalaxy = typeof ExtendedGalaxySchema.infer

export const GalaxyMispFormatSchema = type({
  'name?': GalaxyNameSchema,
  'type?': GalaxyTypeSchema,
  'authors?': GalaxyClusterAuthorsSchema,
  'version?': type('boolean').or(GalaxyClusterVersionSchema),
  'uuid?': UUIDSchema,
  'source?': GalaxyClusterSourceSchema,
  'values?': type(
    type({
      'description?': GalaxyClusterDescriptionSchema,
      'uuid?': UUIDSchema,
      'value?': GalaxyClusterValueSchema,
      'extends_uuid?': ExtendsUUIDSchema,
      'extends_Version?': GalaxyClusterVersionSchema,
      'meta?': type({}).describe(
        'Each Galaxy element associated to this cluster represents a key-value property.',
      ),
    }),
  ).array(),
}).describe('Galaxy and clusters representation in misp-galaxy format.')

export type GalaxyMispFormat = typeof GalaxyMispFormatSchema.infer

export const GalaxyValueSearchFilterSchema = type('string').describe(
  'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
)

export type GalaxyValueSearchFilter = typeof GalaxyValueSearchFilterSchema.infer

export const ImportGalaxyClusterItemSchema = type({
  'GalaxyCluster?': GalaxyClusterNoIdWithGalaxySchema,
})

export type ImportGalaxyClusterItem = typeof ImportGalaxyClusterItemSchema.infer

export const TagCollectionIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TagCollectionId = typeof TagCollectionIdSchema.infer

export const TaxonomyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TaxonomyId = typeof TaxonomyIdSchema.infer

export const TaxonomyNamespaceSchema = type('string')

export type TaxonomyNamespace = typeof TaxonomyNamespaceSchema.infer

export const TaxonomyDescriptionSchema = type('string')

export type TaxonomyDescription = typeof TaxonomyDescriptionSchema.infer

export const TaxonomyVersionSchema = type('string').and(/^\d+$/)

export type TaxonomyVersion = typeof TaxonomyVersionSchema.infer

export const TaxonomySchema = type({
  'id?': TaxonomyIdSchema,
  'namespace?': TaxonomyNamespaceSchema,
  'description?': TaxonomyDescriptionSchema,
  'version?': TaxonomyVersionSchema,
  'enabled?': 'boolean',
  'exclusive?': 'boolean',
  'required?': 'boolean',
})

export type Taxonomy = typeof TaxonomySchema.infer

export const TaxonomyPredicateIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TaxonomyPredicateId = typeof TaxonomyPredicateIdSchema.infer

export const TaxonomyPredicateValueSchema = type('string')

export type TaxonomyPredicateValue = typeof TaxonomyPredicateValueSchema.infer

export const TaxonomyPredicateExpandedSchema = type('string')

export type TaxonomyPredicateExpanded = typeof TaxonomyPredicateExpandedSchema.infer

export const TaxonomyPredicateDescriptionSchema = type('string')

export type TaxonomyPredicateDescription = typeof TaxonomyPredicateDescriptionSchema.infer

export const TaxonomyPredicateSchema = type({
  'id?': TaxonomyPredicateIdSchema,
  'taxonomy_id?': TaxonomyIdSchema,
  'value?': TaxonomyPredicateValueSchema,
  'expanded?': TaxonomyPredicateExpandedSchema,
  'colour?': 'string',
  'description?': TaxonomyPredicateDescriptionSchema,
  'exclusive?': 'boolean',
  'numerical_value?': 'number.integer | null',
})

export type TaxonomyPredicate = typeof TaxonomyPredicateSchema.infer

export const ExtendedTagSchema = type({
  'Tag?': TagSchema,
  'Taxonomy?': TaxonomySchema,
  'TaxonomyPredicate?': TaxonomyPredicateSchema,
  'GalaxyCluster?': GalaxyClusterSchema,
})

export type ExtendedTag = typeof ExtendedTagSchema.infer

export const TaxonomyPredicateExportSchema = type({
  'value?': TaxonomyPredicateValueSchema,
  'expanded?': TaxonomyPredicateExpandedSchema,
})

export type TaxonomyPredicateExport = typeof TaxonomyPredicateExportSchema.infer

export const TaxonomyEntryExportSchema = type({
  'value?': 'string',
  'expanded?': 'string',
  'description?': 'string',
})

export type TaxonomyEntryExport = typeof TaxonomyEntryExportSchema.infer

export const TaxonomyValueExportSchema = type({
  'predicate?': TaxonomyPredicateValueSchema,
  'entry?': type(TaxonomyEntryExportSchema).array(),
})

export type TaxonomyValueExport = typeof TaxonomyValueExportSchema.infer

export const TaxonomyEntrySchema = type({
  'tag?': TagNameSchema,
  'expanded?': 'string',
  'description?': 'string',
  'exclusive_predicate?': 'boolean',
  'existing_tag?': 'boolean',
})

export type TaxonomyEntry = typeof TaxonomyEntrySchema.infer

export const ServerIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ServerId = typeof ServerIdSchema.infer

export const RoleIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type RoleId = typeof RoleIdSchema.infer

export const UserNoIdSchema = type({
  'org_id?': OrganisationIdSchema,
  'server_id?': ServerIdSchema,
  'email?': 'string.email',
  'autoalert?': 'boolean',
  'authkey?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
    ),
  )
    .or('null')
    .describe(
      'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
    ),
  'invited_by?': UserIdSchema,
  'gpgkey?': 'string | null',
  'certif_public?': 'string | null',
  'nids_sid?': type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  'termsaccepted?': 'boolean',
  'newsread?': TimestampSchema,
  'role_id?': RoleIdSchema,
  'change_pw?': type("'0' | '1'").describe('Password change required.'),
  'contactalert?': 'boolean',
  'disabled?': 'boolean',
  'expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'current_login?': TimestampSchema,
  'last_login?': TimestampSchema,
  'force_logout?': 'boolean',
  'date_created?': TimestampSchema,
  'date_modified?': TimestampSchema,
})

export type UserNoId = typeof UserNoIdSchema.infer

export const ExtendedTaxonomyEntrySchema = type(UserNoIdSchema).and(
  type({ 'events?': 'number', 'attributes?': 'number' }),
)

export type ExtendedTaxonomyEntry = typeof ExtendedTaxonomyEntrySchema.infer

export const DashboardUserSettingSchema = type({
  'widget?': 'string',
  'position?': type({
    'x?': type('string').and(/^\d+$/),
    'y?': type('string').and(/^\d+$/),
    'width?': type('string').and(/^\d+$/),
    'height?': type('string').and(/^\d+$/),
  }),
})

export type DashboardUserSetting = typeof DashboardUserSettingSchema.infer

export const PublishAlertFilterUserSettingSchema = type({})

export type PublishAlertFilterUserSetting = typeof PublishAlertFilterUserSettingSchema.infer

export const DashboardAccessUserSettingSchema = type('boolean')

export type DashboardAccessUserSetting = typeof DashboardAccessUserSettingSchema.infer

export const HomepageUserSettingSchema = type({ 'path?': 'string' })

export type HomepageUserSetting = typeof HomepageUserSettingSchema.infer

export const DefaultRestSearchParametersUserSettingSchema = type({})

export type DefaultRestSearchParametersUserSetting =
  typeof DefaultRestSearchParametersUserSettingSchema.infer

export const TagNumericalValueOverrideUserSettingSchema = type({})

export type TagNumericalValueOverrideUserSetting =
  typeof TagNumericalValueOverrideUserSettingSchema.infer

export const EventIndexHideColumnsUserSettingSchema = type('string[]')

export type EventIndexHideColumnsUserSetting = typeof EventIndexHideColumnsUserSettingSchema.infer

export const UserSettingIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type UserSettingId = typeof UserSettingIdSchema.infer

export const UserSettingNameSchema = type(
  "'publish_alert_filter' | 'dashboard_access' | 'dashboard' | 'homepage' | 'default_restsearch_parameters' | 'tag_numerical_value_override' | 'event_index_hide_columns'",
)

export type UserSettingName = typeof UserSettingNameSchema.infer

export const UserSettingSchema = type({
  'id?': UserSettingIdSchema,
  'setting?': UserSettingNameSchema,
  'value?': type(
    type(
      type(
        type(
          type(type(DashboardUserSettingSchema).or(PublishAlertFilterUserSettingSchema)).or(
            DashboardAccessUserSettingSchema,
          ),
        ).or(HomepageUserSettingSchema),
      ).or(DefaultRestSearchParametersUserSettingSchema),
    ).or(TagNumericalValueOverrideUserSettingSchema),
  ).or(EventIndexHideColumnsUserSettingSchema),
  'user_id?': UserIdSchema,
  'timestamp?': TimestampSchema,
})

export type UserSetting = typeof UserSettingSchema.infer

export const ViewUserSettingsSchema = type({
  'publish_alert_filter?': PublishAlertFilterUserSettingSchema,
  'dashboard_access?': DashboardAccessUserSettingSchema,
  'dashboard?': type(DashboardUserSettingSchema).array(),
  'homepage?': HomepageUserSettingSchema,
  'default_restsearch_parameters?': DefaultRestSearchParametersUserSettingSchema,
  'tag_numerical_value_override?': TagNumericalValueOverrideUserSettingSchema,
  'event_index_hide_columns?': EventIndexHideColumnsUserSettingSchema,
})

export type ViewUserSettings = typeof ViewUserSettingsSchema.infer

export const UserSchema = type(type({ 'id?': UserIdSchema })).and(UserNoIdSchema)

export type User = typeof UserSchema.infer

export const RoleNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type RoleName = typeof RoleNameSchema.infer

export const RoleSchema = type({
  'id?': RoleIdSchema,
  'name?': RoleNameSchema,
  'perm_add?': 'boolean',
  'perm_modify?': 'boolean',
  'perm_modify_org?': 'boolean',
  'perm_publish?': 'boolean',
  'perm_delegate?': 'boolean',
  'perm_sync?': 'boolean',
  'perm_admin?': 'boolean',
  'perm_audit?': 'boolean',
  'perm_auth?': 'boolean',
  'perm_site_admin?': 'boolean',
  'perm_regexp_access?': 'boolean',
  'perm_tagger?': 'boolean',
  'perm_template?': 'boolean',
  'perm_sharing_group?': 'boolean',
  'perm_tag_editor?': 'boolean',
  'perm_sighting?': 'boolean',
  'perm_object_template?': 'boolean',
  'perm_publish_zmq?': 'boolean',
  'perm_publish_kafka?': 'boolean',
  'perm_decaying?': 'boolean',
  'perm_galaxy_editor?': 'boolean',
  'default_role?': 'boolean',
  'memory_limit?': type(type('string').and(/^\d+$|^$/)).or('null'),
  'max_execution_time?': type(type('string').and(/^\d+$|^$/)).or('null'),
  'restricted_to_site_admin?': 'boolean',
  'enforce_rate_limit?': 'boolean',
  'rate_limit_count?': type('string').and(/^\d+$/),
  'permission?': type('string').and(/^\d+$/),
  'permission_description?': 'string',
})

export type Role = typeof RoleSchema.infer

export const ExtendedUserSchema = type(UserSchema).and(
  type({ 'User?': UserSchema, 'Role?': RoleSchema, 'UserSetting?': ViewUserSettingsSchema }),
)

export type ExtendedUser = typeof ExtendedUserSchema.infer

export const UserListItemSchema = type({
  'User?': UserSchema,
  'Role?': RoleSchema,
  'Organisation?': type({ 'id?': OrganisationIdSchema, 'name?': OrganisationNameSchema }),
})

export type UserListItem = typeof UserListItemSchema.infer

export const UserListSchema = type(UserListItemSchema).array()

export type UserList = typeof UserListSchema.infer

export const OrganisationListItemSchema = type({ 'Organisation?': OrganisationSchema })

export type OrganisationListItem = typeof OrganisationListItemSchema.infer

export const OrganisationListSchema = type(OrganisationListItemSchema).array()

export type OrganisationList = typeof OrganisationListSchema.infer

export const ServerNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ServerName = typeof ServerNameSchema.infer

export const AuthKeyRawSchema = type('string').narrow(
  (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
)

export type AuthKeyRaw = typeof AuthKeyRawSchema.infer

export const ServerNoIdSchema = type({
  'name?': ServerNameSchema,
  'url?': 'string',
  'authkey?': AuthKeyRawSchema,
  'org_id?': OrganisationIdSchema,
  'push?': 'boolean',
  'pull?': 'boolean',
  'push_sightings?': 'boolean',
  'push_galaxy_clusters?': 'boolean',
  'pull_galaxy_clusters?': 'boolean',
  'lastpulledid?': type(
    type('string')
      .and(/^\d+$/)
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  ).or('null'),
  'lastpushedid?': type(
    type('string')
      .and(/^\d+$/)
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  ).or('null'),
  'organization?': 'string | null',
  'remote_org_id?': OrganisationIdSchema,
  'publish_without_email?': 'boolean',
  'unpublish_event?': 'boolean',
  'self_signed?': 'boolean',
  'pull_rules?': type('string').describe(
    'Stringified JSON rules for pulling events from this server.',
  ),
  'push_rules?': type('string').describe(
    'Stringified JSON rules for pushing events from this server.',
  ),
  'cert_file?': type('string | null').describe('Base64 encoded certificate'),
  'client_cert_file?': type('string | null').describe('Base64 encoded client certificate'),
  'internal?': 'boolean',
  'skip_proxy?': 'boolean',
  'caching_enabled?': 'boolean',
  'priority?': type(
    type('string')
      .and(/^\d+$/)
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  ).or('null'),
  'cache_timestamp?': 'boolean',
})

export type ServerNoId = typeof ServerNoIdSchema.infer

export const ServerSchema = type(type({ 'id?': ServerIdSchema })).and(ServerNoIdSchema)

export type Server = typeof ServerSchema.infer

export const ServerListItemSchema = type({
  'Server?': ServerSchema,
  'Organisation?': OrganisationSchema,
  'RemoteOrg?': OrganisationSchema,
  'User?': type(UserSchema).array(),
})

export type ServerListItem = typeof ServerListItemSchema.infer

export const ServerListSchema = type(ServerListItemSchema).array()

export type ServerList = typeof ServerListSchema.infer

export const PhpServerSettingSchema = type({
  'explanation?': 'string',
  'recommended?': 'number.integer | string',
  'unit?': 'string',
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | string',
})

export type PhpServerSetting = typeof PhpServerSettingSchema.infer

export const ServerPackageVersionSchema = type({
  'version?': 'string',
  'expected?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
})

export type ServerPackageVersion = typeof ServerPackageVersionSchema.infer

export const DatabaseTableDiagnosticsSchema = type({
  'used?': 'string',
  'reclaimable?': 'string',
  'table?': 'string',
})

export type DatabaseTableDiagnostics = typeof DatabaseTableDiagnosticsSchema.infer

export const MispSettingSchema = type({
  'level?': 'number.integer',
  'value?': 'string | boolean | number',
  'errorMessage?': 'string | null',
  'test?': 'string | boolean | null',
  'type?': "'string' | 'boolean' | 'numeric'",
  'null?': 'boolean | null',
  'subGroup?': 'string | null',
  'cli_only?': 'number.integer | null',
  'redacted?': 'boolean | null',
  'optionsSource?': type(type({})).or('null'),
  'afterHook?': 'string | null',
  'error?': 'number.integer | null',
  'tab?': 'string',
  'setting?': 'string',
  'options?': type(
    type(type(type(type({})).or('string')).or('string[]')).or(type(type({})).array()),
  ).or('null'),
})

export type MispSetting = typeof MispSettingSchema.infer

export const WorkerSchema = type({
  'pid?': 'number.integer',
  'user?': 'string',
  'alive?': 'boolean',
  'correct_user?': 'boolean',
  'ok?': 'boolean',
})

export type Worker = typeof WorkerSchema.infer

export const WorkersStatusSchema = type({
  'ok?': 'boolean',
  'workers?': type(WorkerSchema).array(),
  'jobCount?': 'number.integer | null',
})

export type WorkersStatus = typeof WorkersStatusSchema.infer

export const UpdateServerResultItemSchema = type({
  'input?': 'string',
  'output?': 'string[]',
  'status?': 'number.integer',
})

export type UpdateServerResultItem = typeof UpdateServerResultItemSchema.infer

export const WarninglistIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type WarninglistId = typeof WarninglistIdSchema.infer

export const WarninglistEntrySchema = type({
  'id?': type('string').and(/^\d+$/),
  'value?': 'string',
  'warninglist_id?': WarninglistIdSchema,
})

export type WarninglistEntry = typeof WarninglistEntrySchema.infer

export const WarninglistSchema = type({
  'id?': WarninglistIdSchema,
  'name?': 'string',
  'type?': "'cidr' | 'hostname' | 'substring' | 'string' | 'regex'",
  'description?': 'string',
  'version?': type('string').and(/^\d+$/),
  'enabled?': 'boolean',
  'warninglist_entry_count?': type('string').and(/^\d+$/),
  'valid_attributes?': type('string').describe('List of comma separated warninglist types.'),
  'WarninglistEntry?': type(WarninglistEntrySchema).array(),
})

export type Warninglist = typeof WarninglistSchema.infer

export const WarninglistsIdFilterSchema = type(WarninglistIdSchema).or(
  type(WarninglistIdSchema).array(),
)

export type WarninglistsIdFilter = typeof WarninglistsIdFilterSchema.infer

export const WarninglistsNameFilterSchema = type('string | string[]')

export type WarninglistsNameFilter = typeof WarninglistsNameFilterSchema.infer

export const NoticelistIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type NoticelistId = typeof NoticelistIdSchema.infer

export const NoticelistEntrySchema = type({
  'id?': type('string').and(/^\d+$/),
  'noticelist_id?': NoticelistIdSchema,
  'data?': type({
    'scope?': 'string[]',
    'field?': 'string[]',
    'value?': 'string[]',
    'tags?': type(TagNameSchema).array(),
    'message?': type({ 'en?': 'string' }),
  }),
})

export type NoticelistEntry = typeof NoticelistEntrySchema.infer

export const NoticelistSchema = type({
  'id?': NoticelistIdSchema,
  'name?': 'string',
  'type?': "'cidr' | 'hostname' | 'substring' | 'string' | 'regex'",
  'description?': 'string',
  'version?': type('string').and(/^\d+$/),
  'enabled?': 'boolean',
  'warninglist_entry_count?': type('string').and(/^\d+$/),
  'valid_attributes?': type('string').describe('List of comma separated warninglist types.'),
  'NoticelistEntry?': type(NoticelistEntrySchema).array(),
})

export type Noticelist = typeof NoticelistSchema.infer

export const SharingGroupServerIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupServerId = typeof SharingGroupServerIdSchema.infer

export const SharingGroupOrganisationIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupOrganisationId = typeof SharingGroupOrganisationIdSchema.infer

export const SharingGroupNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type SharingGroupName = typeof SharingGroupNameSchema.infer

export const SharingGroupDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type SharingGroupDescription = typeof SharingGroupDescriptionSchema.infer

export const SharingGroupReleasabilitySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type SharingGroupReleasability = typeof SharingGroupReleasabilitySchema.infer

export const SharingGroupBlueprintIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupBlueprintId = typeof SharingGroupBlueprintIdSchema.infer

export const SlimSharingGroupNoIdSchema = type({
  'uuid?': UUIDSchema,
  'name?': SharingGroupNameSchema,
  'description?': SharingGroupDescriptionSchema,
  'releasability?': SharingGroupReleasabilitySchema,
  'local?': 'boolean',
  'active?': 'boolean',
  'org_count?': type('string').and(/^\d+$/),
})

export type SlimSharingGroupNoId = typeof SlimSharingGroupNoIdSchema.infer

export const SlimSharingGroupSchema = type(type({ 'id?': SharingGroupIdSchema })).and(
  SlimSharingGroupNoIdSchema,
)

export type SlimSharingGroup = typeof SlimSharingGroupSchema.infer

export const SharingGroupNoIdSchema = type(SlimSharingGroupNoIdSchema).and(
  type({
    'organisation_uuid?': UUIDSchema,
    'org_id?': OrganisationIdSchema,
    'sync_user_id?': UserIdSchema,
    'created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'roaming?': 'boolean',
  }),
)

export type SharingGroupNoId = typeof SharingGroupNoIdSchema.infer

export const SharingGroupSchema = type(type({ 'id?': SharingGroupIdSchema })).and(
  SharingGroupNoIdSchema,
)

export type SharingGroup = typeof SharingGroupSchema.infer

export const SharingGroupOrganisationSchema = type({
  'id?': SharingGroupOrganisationIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'org_id?': OrganisationIdSchema,
  'extend?': 'boolean',
  'Organisation?': type({
    'id?': OrganisationIdSchema,
    'name?': OrganisationNameSchema,
    'uuid?': UUIDSchema,
  }),
})

export type SharingGroupOrganisation = typeof SharingGroupOrganisationSchema.infer

export const SharingGroupServerSchema = type({
  'all_orgs?': 'boolean',
  'server_id?': ServerIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'Server?': type({ 'id?': ServerIdSchema, 'name?': ServerNameSchema }),
})

export type SharingGroupServer = typeof SharingGroupServerSchema.infer

export const SharingGroupListItemSchema = type({
  'SharingGroup?': SlimSharingGroupSchema,
  'Organisation?': type({
    'id?': OrganisationIdSchema,
    'name?': OrganisationNameSchema,
    'uuid?': UUIDSchema,
  }),
  'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
  'SharingGroupServer?': type(SharingGroupServerSchema).array(),
  'editable?': 'boolean',
  'deletable?': 'boolean',
})

export type SharingGroupListItem = typeof SharingGroupListItemSchema.infer

export const SharingGroupBlueprintEditSchema = type({
  'name?': 'string',
  'rules?': type('string').describe(
    'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
  ),
})

export type SharingGroupBlueprintEdit = typeof SharingGroupBlueprintEditSchema.infer

export const SharingGroupBlueprintAddSchema = type({
  'SharingGroupBlueprint?': type(SharingGroupBlueprintEditSchema).and(
    type({ 'sharing_group_id?': SharingGroupIntIdSchema }),
  ),
})

export type SharingGroupBlueprintAdd = typeof SharingGroupBlueprintAddSchema.infer

export const FullSharingGroupBlueprintSchema = type({
  'id?': SharingGroupBlueprintIdSchema,
  'uuid?': UUIDSchema,
  'name?': 'string',
  'timestamp?': TimestampSchema,
  'user_id?': UserIdSchema,
  'org_id?': OrganisationIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'rules?': 'string',
})

export type FullSharingGroupBlueprint = typeof FullSharingGroupBlueprintSchema.infer

export const LogActionTypeSchema = type.enumerated(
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
)

export type LogActionType = typeof LogActionTypeSchema.infer

export const LogIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type LogId = typeof LogIdSchema.infer

export const LogTitleSchema = type('string')

export type LogTitle = typeof LogTitleSchema.infer

export const LogChangeSchema = type('string')

export type LogChange = typeof LogChangeSchema.infer

export const LogDescriptionSchema = type('string')

export type LogDescription = typeof LogDescriptionSchema.infer

export const ModelNameSchema = type.enumerated(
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
)

export type ModelName = typeof ModelNameSchema.infer

export const ModelIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ModelId = typeof ModelIdSchema.infer

export const LogSchema = type({
  'id?': LogIdSchema,
  'title?': LogTitleSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'model?': ModelNameSchema,
  'model_id?': ModelIdSchema,
  'action?': LogActionTypeSchema,
  'user_id?': UserIdSchema,
  'change?': LogChangeSchema,
  'email?': 'string.email',
  'org?': OrganisationNameSchema,
  'description?': LogDescriptionSchema,
  'ip?': 'string',
})

export type Log = typeof LogSchema.infer

export const EnrichModulesListSchema = type({
  'reversedns?': 'boolean',
  'sigma_syntax_validator?': 'boolean',
  'ods_enrich?': 'boolean',
  'recordedfuture?': 'boolean',
  'eupi?': 'boolean',
  'docx_enrich?': 'boolean',
  'passivetotal?': 'boolean',
  'abuseipdb?': 'boolean',
  'ransomcoindb?': 'boolean',
  'domaintools?': 'boolean',
  'crowdstrike_falcon?': 'boolean',
  'google_safe_browsing?': 'boolean',
  'geoip_country?': 'boolean',
  'joesandbox_query?': 'boolean',
  'crowdsec?': 'boolean',
  'geoip_asn?': 'boolean',
  'rbl?': 'boolean',
  'yeti?': 'boolean',
  'ocr_enrich?': 'boolean',
  'onyphe?': 'boolean',
  'odt_enrich?': 'boolean',
  'socialscan?': 'boolean',
  'sophoslabs_intelix?': 'boolean',
  'mmdb_lookup?': 'boolean',
  'vmray_submit?': 'boolean',
  'trustar_enrich?': 'boolean',
  'ipinfo?': 'boolean',
  'backscatter_io?': 'boolean',
  'ipasn?': 'boolean',
  'urlscan?': 'boolean',
  'threatcrowd?': 'boolean',
  'html_to_markdown?': 'boolean',
  'yara_query?': 'boolean',
  'sigma_queries?': 'boolean',
  'xforceexchange?': 'boolean',
  'whois?': 'boolean',
  'pdf_enrich?': 'boolean',
  'threatfox?': 'boolean',
  'clamav?': 'boolean',
  'vmware_nsx?': 'boolean',
  'sigmf-expand?': 'boolean',
  'urlhaus?': 'boolean',
  'stix2_pattern_syntax_validator?': 'boolean',
  'censys_enrich?': 'boolean',
  'variotdbs?': 'boolean',
  'joesandbox_submit?': 'boolean',
  'virustotal_public?': 'boolean',
  'macaddress_io?': 'boolean',
  'mcafee_insights_enrich?': 'boolean',
  'countrycode?': 'boolean',
  'shodan?': 'boolean',
  'dnsdb_query?': 'boolean',
  'greynoise?': 'boolean',
  'xlsx_enrich?': 'boolean',
  'lastline_submit?': 'boolean',
  'assemblyline_submit?': 'boolean',
  'hashlookup?': 'boolean',
  'apivoid?': 'boolean',
  'lastline_query?': 'boolean',
  'eql?': 'boolean',
  'cuckoo_submit?': 'boolean',
  'hyasinsight?': 'boolean',
  'assemblyline_query?': 'boolean',
  'circl_passivedns?': 'boolean',
  'securitytrails?': 'boolean',
  'hashdd?': 'boolean',
  'geoip_city?': 'boolean',
  'qrcode?': 'boolean',
  'sourcecache?': 'boolean',
  'threatminer?': 'boolean',
  'cytomic_orion?': 'boolean',
  'iprep?': 'boolean',
  'qintel_qsentry?': 'boolean',
  'wiki?': 'boolean',
  'cve?': 'boolean',
  'btc_scam_check?': 'boolean',
  'whoisfreaks?': 'boolean',
  'google_search?': 'boolean',
  'malwarebazaar?': 'boolean',
  'intel471?': 'boolean',
  'btc_steroids?': 'boolean',
  'mwdb?': 'boolean',
  'dbl_spamhaus?': 'boolean',
  'onyphe_full?': 'boolean',
  'ipqs_fraud_and_risk_scoring?': 'boolean',
  'farsight_passivedns?': 'boolean',
  'cve_advanced?': 'boolean',
  'cpe?': 'boolean',
  'passive-ssh?': 'boolean',
  'vulners?': 'boolean',
  'yara_syntax_validator?': 'boolean',
  'jinja_template_rendering?': 'boolean',
  'virustotal?': 'boolean',
  'macvendors?': 'boolean',
  'vulndb?': 'boolean',
  'circl_passivessl?': 'boolean',
  'dns?': 'boolean',
  'otx?': 'boolean',
  'bgpranking?': 'boolean',
  'extract_url_components?': 'boolean',
  'intelmq_eventdb.experimental?': 'boolean',
  'apiosintds?': 'boolean',
  'pptx_enrich?': 'boolean',
  'hibp?': 'boolean',
  '+': 'reject',
})

export type EnrichModulesList = typeof EnrichModulesListSchema.infer

export const MicroTimestampSchema = type('string').and(/^\d+$/)

export type MicroTimestamp = typeof MicroTimestampSchema.infer

export const ExtendingRestSearchFlagSchema = type('boolean').describe(
  'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
)

export type ExtendingRestSearchFlag = typeof ExtendingRestSearchFlagSchema.infer

export const ExtendedRestSearchFlagSchema = type('boolean').describe(
  'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
)

export type ExtendedRestSearchFlag = typeof ExtendedRestSearchFlagSchema.infer

export const LocalSchema = type('0 | 1')

export type Local = typeof LocalSchema.infer

export const IsReadOnlySchema = type('boolean')

export type IsReadOnly = typeof IsReadOnlySchema.infer

export const SortSearchFieldSchema = type('string | null').describe(
  'Field to be used to sort the result',
)

export type SortSearchField = typeof SortSearchFieldSchema.infer

export const DirectionSearchFieldSchema = type("'asc' | 'desc' | null").describe(
  'Sort direction of the result',
)

export type DirectionSearchField = typeof DirectionSearchFieldSchema.infer

export const DateIntervalRestSearchFilterSchema = type(type(DateRestSearchFilterSchema).array())
  .and(type('unknown[] == 2'))
  .describe('Interval described by two dates')

export type DateIntervalRestSearchFilter = typeof DateIntervalRestSearchFilterSchema.infer

export const ExcludeLocalTagsRestSearchFilterSchema = type('boolean | null').describe(
  'Exclude local tags from the export',
)

export type ExcludeLocalTagsRestSearchFilter = typeof ExcludeLocalTagsRestSearchFilterSchema.infer

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilter = typeof ModelOverridesRestSearchFilterSchema.infer

export const EventsRestSearchReturnFormatSchema = type
  .enumerated(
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
  )
  .describe('Format of the response payload')

export type EventsRestSearchReturnFormat = typeof EventsRestSearchReturnFormatSchema.infer

export const AuthKeyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AuthKeyId = typeof AuthKeyIdSchema.infer

export const AuthKeySchema = type({
  'id?': AuthKeyIdSchema,
  'uuid?': UUIDSchema,
  'authkey_start?': type('string').narrow(
    (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
  ),
  'authkey_end?': type('string').narrow(
    (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
  ),
  'created?': TimestampSchema,
  'expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'read_only?': IsReadOnlySchema,
  'user_id?': UserIdSchema,
  'comment?': 'string',
  'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
  'last_used?': NullableTimestampSchema,
})

export type AuthKey = typeof AuthKeySchema.infer

export const ApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' })

export type ApiError = typeof ApiErrorSchema.infer

export const UnauthorizedApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' })

export type UnauthorizedApiError = typeof UnauthorizedApiErrorSchema.infer

export const NotFoundApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' })

export type NotFoundApiError = typeof NotFoundApiErrorSchema.infer

export const NotFoundUserTotpDeleteErrorSchema = type({
  name: 'string',
  message: 'string',
  url: 'string',
})

export type NotFoundUserTotpDeleteError = typeof NotFoundUserTotpDeleteErrorSchema.infer

export const CollectionIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type CollectionId = typeof CollectionIdSchema.infer

export const CollectionElementIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type CollectionElementId = typeof CollectionElementIdSchema.infer

export const CollectionTypeSchema = type(
  "'campaign' | 'intrusion_set' | 'named_threat' | 'other' | 'research'",
)

export type CollectionType = typeof CollectionTypeSchema.infer

export const CollectionDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'),
)

export type CollectionDescription = typeof CollectionDescriptionSchema.infer

export const BaseCollectionSchema = type({
  'type?': CollectionTypeSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
  ),
  'description?': CollectionDescriptionSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
})

export type BaseCollection = typeof BaseCollectionSchema.infer

export const CollectionAddEditSchema = type(
  type({
    'id?': CollectionIdSchema,
    'org_id?': OrganisationIdSchema,
    'orgc_id?': OrganisationIdSchema,
    'uuid?': UUIDSchema,
    'created?': 'string',
    'modified?': 'string',
    'user_id?': UserIdSchema,
  }),
).and(BaseCollectionSchema)

export type CollectionAddEdit = typeof CollectionAddEditSchema.infer

export const CollectionFullNoElementsSchema = type(
  type({
    'id?': CollectionIdSchema,
    'org_id?': OrganisationIdSchema,
    'orgc_id?': OrganisationIdSchema,
    'uuid?': UUIDSchema,
    'created?': 'string',
    'modified?': 'string',
    'Org?': EventOrganisationSchema,
    'Orgc?': EventOrganisationSchema,
  }),
).and(BaseCollectionSchema)

export type CollectionFullNoElements = typeof CollectionFullNoElementsSchema.infer

export const CollectionElementDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'),
)

export type CollectionElementDescription = typeof CollectionElementDescriptionSchema.infer

export const CollectionElementSchema = type({
  'id?': CollectionElementIdSchema,
  'uuid?': UUIDSchema,
  'collection_id?': CollectionIdSchema,
  'element_uuid?': UUIDSchema,
  'element_type?': "'Event' | 'GalaxyCluster'",
  'description?': CollectionElementDescriptionSchema,
})

export type CollectionElement = typeof CollectionElementSchema.infer

export const CollectionElementListSchema = type(CollectionElementSchema).array()

export type CollectionElementList = typeof CollectionElementListSchema.infer

export const CollectionFullSchema = type(
  type({ 'CollectionElement?': CollectionElementListSchema }),
).and(CollectionFullNoElementsSchema)

export type CollectionFull = typeof CollectionFullSchema.infer

export const EventIdParameterParamsSchema = type(EventIdSchema).or(UUIDSchema)
export const AttributeIdParameterParamsSchema = type(AttributeIdSchema).or(UUIDSchema)
export const TagIdParameterParamsSchema = TagIdSchema
export const LocalParameterParamsSchema = IsLocalSchema
export const TagSearchTermParameterParamsSchema = type('string')
export const GalaxyIdParameterParamsSchema = type(GalaxyIdSchema).or(UUIDSchema)
export const GalaxyClusterIdParameterParamsSchema = type(GalaxyClusterIdSchema).or(UUIDSchema)
export const UserIdParameterParamsSchema = UserIdSchema
export const FirstTimeResetParameterParamsSchema = type("'0' | '1'")
export const OrganisationIdParameterParamsSchema = type(OrganisationIdSchema).or(UUIDSchema)
export const ServerIdParameterParamsSchema = type(ServerIdSchema).or(UUIDSchema)
export const PullTechniqueParameterParamsSchema = type(
  "'full' | 'incremental' | 'pull_relevant_clusters'",
)
export const PushTechniqueParameterParamsSchema = type("'full' | 'incremental'")
export const WorkerTypeParameterParamsSchema = type(
  "'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'",
)
export const WorkerPidParameterParamsSchema = type('string').and(/^\d+$/)
export const SettingNameParameterParamsSchema = type('string')
export const SharingGroupIdParameterParamsSchema = type(SharingGroupIdSchema).or(UUIDSchema)
export const SharingGroupBlueprintIdParameterParamsSchema =
  type(SharingGroupIdSchema).or(UUIDSchema)
export const SharingGroupServerIdParameterParamsSchema = SharingGroupServerIdSchema
export const FeedIdParameterParamsSchema = type(FeedIdSchema).or(UUIDSchema)
export const WarninglistIdParameterParamsSchema = WarninglistIdSchema
export const NoticelistIdParameterParamsSchema = NoticelistIdSchema
export const SightingIdParameterParamsSchema = SightingIdSchema
export const CacheFeedsScopeParameterParamsSchema = type("'all' | 'csv' | 'freetext'")
export const AttachTargetIdParameterParamsSchema = type(
  type(EventIdSchema).or(AttributeIdSchema),
).or(TagCollectionIdSchema)
export const AttachTargetTypeParameterParamsSchema = type(
  "'event' | 'attribute' | 'tag_collection'",
)
export const AttributeStatisticsContextParameterParamsSchema = type("'type' | 'category'")
export const AttributeStatisticsPercentageParameterParamsSchema = type('string').pipe(
  (data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  },
)
export const ObjectIdParameterParamsSchema = type(ObjectIdSchema).or(UUIDSchema)
export const HardDeleteParameterParamsSchema = type("'0' | '1'")
export const ObjectTemplateIdParameterParamsSchema = type(ObjectTemplateIdSchema).or(UUIDSchema)
export const AuthKeyIdParameterParamsSchema = type(AuthKeyIdSchema).or(UUIDSchema)
export const UserSettingIdParameterParamsSchema = UserSettingIdSchema
export const UserSettingNameParameterParamsSchema = UserSettingNameSchema
export const TaxonomyIdParameterParamsSchema = TaxonomyIdSchema
export const EventReportIdParameterParamsSchema = type(EventReportIdSchema).or(UUIDSchema)
export const AnalystDataIdParameterParamsSchema = type(AnalystDataIDSchema).or(UUIDSchema)
export const AnalystDataTypeParameterParamsSchema = AnalystDataTypeSchema
export const AnalystDataObjectUUIDParameterParamsSchema = UUIDSchema
export const AnalystDataObjectTypeParameterParamsSchema = AnalystObjectTypeSchema
export const CollectionIdParameterParamsSchema = type(CollectionIdSchema).or(UUIDSchema)

export const XResultCountHeaderSchema = type('number.integer')
export const XExportModuleUsedHeaderSchema = type.enumerated(
  'json',
  'xml',
  'csv',
  'text',
  'download',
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
)
export const XResponseFormatHeaderSchema = type.enumerated(
  'json',
  'xml',
  'csv',
  'text',
  'download',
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
)

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description:
    'The authentication of the automation is performed via a secure key available in the MISP UI interface. \nMake sure you keep that key secret as it gives access to the entire database! The [API](https://www.circl.lu/doc/misp/GLOSSARY.html#api) \nkey is available in the event actions menu under automation.\n\nThe authorization is performed by using the following header in the API requests:\n\n    Authorization: YOUR_API_KEY\n    \n> **NOTE**: Since version 2.2 the usage of the authentication key in the URL is deprecated. \n  Instead, pass the auth key in an Authorization header in the request. The legacy option of having the auth key \n  in the URL is temporarily still supported but not recommended.\n',
}

export const IndexMinimalAnalystDataRequestRequestBody = {
  required: false,
  content: {
    'application/json': {
      schema: type({
        'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()),
      }),
    },
  },
}
export const AddAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: AttributeNoIdSchema } },
}
export const AddCollectionRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema) },
  },
}
export const EditAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: AttributeSchema } },
}
export const RestSearchAttributesRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: AttributeRestSearchFilterSchema } },
}
export const AddEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: EventNoIdSchema } },
}
export const EditEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: EventNoIdSchema } },
}
export const SearchCollectionsRequestRequestBody = {
  required: false,
  content: {
    'application/json': {
      schema: type({
        'Collection.uuid?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'Collection.type?': 'string',
        'Collection.name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
      }),
    },
  },
}
export const SearchEventRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'sort?': SortSearchFieldSchema,
        'direction?': DirectionSearchFieldSchema,
        'minimal?': type('boolean | null').describe(
          'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
        ),
        'attribute?': type('string | null').describe(
          'Filter events matching the given string with attributes values',
        ),
        'eventid?': EventIdSchema,
        'datefrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('Event creation date is greater or equal'),
        'dateuntil?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('Event creation date is less or equal'),
        'org?': type('string | null').describe(
          'Filter events by matching the creator organisation name',
        ),
        'eventinfo?': type('string | null').describe(
          'Filter events by matching the event info text',
        ),
        'tag?': TagNameSchema,
        'tags?': type(type(TagNameSchema).array())
          .or('null')
          .describe(
            'Filter events by matching *any* of the event tags of a given list of tag names',
          ),
        'distribution?': DistributionLevelIdSchema,
        'sharinggroup?': SharingGroupIdSchema,
        'analysis?': AnalysisLevelIdSchema,
        'threatlevel?': ThreatLevelIdSchema,
        'extending?': ExtendingRestSearchFlagSchema,
        'extended?': ExtendedRestSearchFlagSchema,
        'email?': type('string.email | null').describe(
          'Filter events by matching the event creator user email',
        ),
        'hasproposal?': type('string | null').describe(
          'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
        ),
        'timestamp?': type('string | null').describe('Event timestamp greater or equal'),
        'publish_timestamp?': type('string | null').describe(
          'Event publish timestamp greater or equal',
        ),
        'searchDatefrom?': type('string | null').describe(
          'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
        ),
        'searchDateuntil?': type('string | null').describe(
          'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
        ),
      }),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'value?': AttributeValueSchema,
        'type?': AttributeTypeSchema,
        'category?': AttributeCategorySchema,
        'org?': type(OrganisationIdSchema).or(OrganisationNameSchema),
        'tags?': TagsRestSearchFilterSchema,
        'event_tags?': TagsRestSearchFilterSchema,
        'searchall?': SearchAllRestSearchFilterSchema,
        'from?': DateRestSearchFilterSchema,
        'to?': DateRestSearchFilterSchema,
        'last?': LastRestSearchFilterSchema,
        'eventid?': EventIdSchema,
        'withAttachments?': WithAttachmentsRestSearchFilterSchema,
        'sharinggroup?': SharingGroupIDRestSearchFilterSchema,
        'metadata?': MetadataRestSearchFilterSchema,
        'uuid?': UUIDSchema,
        'publish_timestamp?': TimestampSchema,
        'timestamp?': TimestampSchema,
        'published?': PublishedFlagSchema,
        'enforceWarninglist?': EnforceWarninglistRestSearchFilterSchema,
        'sgReferenceOnly?': type('boolean').describe('Will only return the sharing group ID'),
        'requested_attributes?': RequestedAttributesRestSearchFilterSchema,
        'includeContext?': IncludeContextRestSearchFlagSchema,
        'headerless?': HeaderlessRestSearchFlagSchema,
        'includeWarninglistHits?': IncludeWarninglistHitsRestSearchFlagSchema,
        'attackGalaxy?': AttackGalaxyRestSearchFilterSchema,
        'to_ids?': ToIDSSchema,
        'deleted?': SoftDeletedFlagValuesToIncludeSchema,
        'excludeLocalTags?': ExcludeLocalTagsRestSearchFilterSchema,
        'date?': DateRestSearchFilterSchema,
        'includeSightingdb?': IncludeSightingDbRestSearchFlagSchema,
        'tag?': TagNameSchema,
        'object_relation?': ObjectRelationRestSearchFilterSchema,
        'threat_level_id?': ThreatLevelIdSchema,
        'extending?': ExtendingRestSearchFlagSchema,
        'extended?': ExtendedRestSearchFlagSchema,
        'returnFormat?': EventsRestSearchReturnFormatSchema,
      }),
    },
  },
}
export const EnrichEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: EnrichModulesListSchema } },
}
export const EnrichAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: EnrichModulesListSchema } },
}
export const SearchGalaxyRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: type({ 'value?': GalaxyValueSearchFilterSchema }) } },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: type(ImportGalaxyClusterItemSchema).array() } },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Galaxy?': type({
          'default?': type('boolean').describe(
            'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'custom?': type('boolean').describe(
            'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'distribution?': type(DistributionLevelIdSchema)
            .or(type(DistributionLevelIdSchema).array())
            .describe(
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
            ),
          'format?': type("'default' | 'misp-galaxy'").describe(
            'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
          ),
          'download?': type('boolean').describe(
            'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
          ),
        }),
      }),
    },
  },
}
export const AttachGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Galaxy?': type({
          'target_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Target galaxy cluster to attach.'),
        }),
      }),
    },
  },
}
export const SearchGalaxyClustersRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'context?': "'all' | 'default' | 'org' | 'deleted'",
        'searchall?': type('string').describe(
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
        ),
      }),
    },
  },
}
export const AddGalaxyClusterRequestRequestBody = {
  content: { 'application/json': { schema: GalaxyClusterSchema } },
}
export const EditGalaxyClusterRequestRequestBody = {
  content: { 'application/json': { schema: GalaxyClusterSchema } },
}
export const AddUserRequestRequestBody = {
  content: { 'application/json': { schema: UserNoIdSchema } },
}
export const EditUserRequestRequestBody = {
  content: { 'application/json': { schema: UserSchema } },
}
export const AddOrganisationRequestRequestBody = {
  content: { 'application/json': { schema: OrganisationNoIdSchema } },
}
export const EditOrganisationRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'name?': OrganisationNameSchema,
        'type?': OrganisationTypeSchema,
        'nationality?': 'string | null',
        'sector?': 'string | null',
        'contacts?': 'string | null',
        'description?': 'string | null',
        'local?': 'boolean | null',
        'uuid?': 'string.uuid | null',
        'restricted_to_domain?': type(
          type(
            type(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).array(),
        ).or('null'),
      }),
    },
  },
}
export const AddServerRequestRequestBody = {
  content: { 'application/json': { schema: ServerNoIdSchema } },
}
export const EditServerRequestRequestBody = {
  content: { 'application/json': { schema: ServerSchema } },
}
export const EditServerSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'value?': type(type(type('string').or('boolean')).or('number')).or(type({})),
      }),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'name?': ServerNameSchema,
        'url?': 'string',
        'uuid?': UUIDSchema,
        'authkey?': AuthKeyRawSchema,
        'Organisation?': type({ 'name?': OrganisationNameSchema }),
      }),
    },
  },
}
export const AddSharingGroupRequestRequestBody = {
  content: { 'application/json': { schema: SharingGroupNoIdSchema } },
}
export const EditSharingGroupRequestRequestBody = {
  content: { 'application/json': { schema: SharingGroupSchema } },
}
export const AddSharingGroupBlueprintRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: SharingGroupBlueprintAddSchema } },
}
export const EditSharingGroupBlueprintRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({ 'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema }),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'name?': FeedNameSchema,
        'provider?': FeedProviderSchema,
        'url?': FeedUrlSchema,
        'rules?': FeedRulesSchema,
        'enabled?': FeedEnabledFlagSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'tag_id?': TagIdSchema,
        'source_format?': FeedSourceFormatSchema,
        'fixed_event?': FeedFixedEventSchema,
        'delta_merge?': FeedDeltaMergeFlagSchema,
        'event_id?': EventIdSchema,
        'publish?': PublishedFlagSchema,
        'override_ids?': FeedOverrideIDSFlagSchema,
        'input_source?': FeedInputSourceSchema,
        'delete_local_file?': FeedDeleteLocalFileFlagSchema,
        'lookup_visible?': FeedLookupVisibleFlagSchema,
        'headers?': FeedHeadersSchema,
        'caching_enabled?': FeedCachingEnabledFlagSchema,
        'force_to_ids?': FeedForceToIDSFlagSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    },
  },
}
export const EditFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'id?': FeedIdSchema,
        'name?': FeedNameSchema,
        'provider?': FeedProviderSchema,
        'url?': FeedUrlSchema,
        'rules?': FeedRulesSchema,
        'enabled?': FeedEnabledFlagSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'tag_id?': TagIdSchema,
        'source_format?': FeedSourceFormatSchema,
        'fixed_event?': FeedFixedEventSchema,
        'delta_merge?': FeedDeltaMergeFlagSchema,
        'event_id?': EventIdSchema,
        'publish?': PublishedFlagSchema,
        'override_ids?': FeedOverrideIDSFlagSchema,
        'input_source?': FeedInputSourceSchema,
        'delete_local_file?': FeedDeleteLocalFileFlagSchema,
        'lookup_visible?': FeedLookupVisibleFlagSchema,
        'headers?': FeedHeadersSchema,
        'caching_enabled?': FeedCachingEnabledFlagSchema,
        'force_to_ids?': FeedForceToIDSFlagSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    },
  },
}
export const WarninglistsSearchRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: type({
        'value?': type('string | null').describe(
          'Search term to be used to match warninglists name, description or type.',
        ),
        'enabled?': 'boolean | null',
      }),
    },
  },
}
export const WarninglistsToggleEnableRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: type({
        'id?': WarninglistsIdFilterSchema,
        'name?': WarninglistsNameFilterSchema,
        'enabled?': 'boolean',
      }),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: { 'application/json': { schema: type('string[]') } },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Noticelist?': type({
          'data?': type('number.integer').describe('Id of the noticelist to enable/disable.'),
        }),
      }),
    },
  },
}
export const RestSearchObjectsRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: ObjectRestSearchFilterSchema } },
}
export const AddObjectRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Attribute?': type(
          type({
            'category?': AttributeCategorySchema,
            'value?': AttributeValueSchema,
            'to_ids?': ToIDSSchema,
            'disable_correlation?': DisableCorrelationFlagSchema,
            'distribution?': DistributionLevelIdSchema,
            'comment?': AttributeCommentSchema,
            'object_relation?': ObjectRelationSchema,
          }),
        ).array(),
      }),
    },
  },
}
export const AddSightingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'values?': type(AttributeValueSchema).array(),
        'timestamp?': NullableTimestampSchema,
        'filters?': AttributeRestSearchFilterSchema,
      }),
    },
  },
}
export const AddTagRequestRequestBody = {
  content: { 'application/json': { schema: TagNoIdSchema } },
}
export const EditTagRequestRequestBody = {
  content: { 'application/json': { schema: TagNoIdSchema } },
}
export const GetLogsRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': LogIdSchema,
        'title?': LogTitleSchema,
        'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
        'model?': ModelNameSchema,
        'model_id?': ModelIdSchema,
        'action?': LogActionTypeSchema,
        'user_id?': UserIdSchema,
        'change?': type('string').describe('Text search for log change property'),
        'email?': 'string.email',
        'org?': type('string').describe('Text search for log organisation name property'),
        'description?': type('string').describe('Text search for log change property'),
        'ip?': type('string').describe('Text search for log ip property'),
      }),
    },
  },
}
export const GetAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': AuthKeyIdSchema,
        'uuid?': UUIDSchema,
        'authkey_start?': type('string').describe(
          'Search term matching the first 4 characters of the authkey',
        ),
        'authkey_end?': type('string').describe(
          'Search term matching the last 4 characters of the authkey',
        ),
        'created?': DateRestSearchFilterSchema,
        'expiration?': DateRestSearchFilterSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type('string').describe('Stringified JSON array of the IP addresses.'),
        'last_used?': DateRestSearchFilterSchema,
      }),
    },
  },
}
export const AddAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'uuid?': UUIDSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    },
  },
}
export const EditAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'read_only?': IsReadOnlySchema,
        'comment?': 'string',
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    },
  },
}
export const GetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'id?': UserSettingIdSchema,
        'setting?': UserSettingNameSchema,
        'user_id?': UserIdSchema,
      }),
    },
  },
}
export const SetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: type(
        type(
          type(
            type(
              type(type(DashboardUserSettingSchema).or(PublishAlertFilterUserSettingSchema)).or(
                DashboardAccessUserSettingSchema,
              ),
            ).or(HomepageUserSettingSchema),
          ).or(DefaultRestSearchParametersUserSettingSchema),
        ).or(TagNumericalValueOverrideUserSettingSchema),
      ).or(EventIndexHideColumnsUserSettingSchema),
    },
  },
}
export const AddEventReportRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: EventReportNoIdSchema } },
}
export const ImportFromURLEventReportRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: type({ 'url?': 'string' }) } },
}
export const AddAnalystDataRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    },
  },
}

export const AnalystDataResponseResponse = {
  description:
    'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  content: {
    'application/json': {
      schema: type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
}
export const AnalystDataListResponseResponse = {
  description: 'A list of Analyst Data',
  content: {
    'application/json': {
      schema: type(
        type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      ).array(),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: type(MinimalAnalystDataSchema).or(MinimalAnalystDataEmptySchema),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: { 'application/json': { schema: type({ 'Attribute?': AttributeSchema }) } },
}
export const AttributeListResponseResponse = {
  description: 'A list of attributes',
  content: { 'application/json': { schema: AttributeListSchema } },
}
export const DeleteAttributeResponseResponse = {
  description: 'Delete attribute response',
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
}
export const AddAttributeTagResponseResponse = {
  description: 'Add attribute tag response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully added, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    },
  },
}
export const RemoveAttributeTagResponseResponse = {
  description: 'Remove attribute tag response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully removed, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    },
  },
}
export const AttributesRestSearchResponseResponse = {
  description: 'Rest search attributes response',
  headers: {
    'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' },
    'X-Export-Module-Used': { $ref: '#/components/headers/X-Export-Module-Used' },
    'X-Response-Format': { $ref: '#/components/headers/X-Response-Format' },
  },
  content: {
    'application/json': {
      schema: type({ 'response?': type({ 'Attribute?': AttributeRestSearchListSchema }) }),
    },
  },
}
export const AttributeStatisticsResponseResponse = {
  description: 'Attribute statistics response',
  content: { 'application/json': { schema: AttributeStatisticsResponseSchema } },
}
export const DescribeAttributeTypesResponseResponse = {
  description: 'Describe attribute categories and types response',
  content: { 'application/json': { schema: DescribeAttributeTypesResponseSchema } },
}
export const EnrichAttributeResponseResponse = {
  description: 'Enrich attribute response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          'Present and `true` if the attribute was successfully enriched.',
        ),
        'success?': type('boolean').describe('Status message of the operation.'),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const AddEventResponseResponse = {
  description: 'A freshly created event',
  content: { 'application/json': { schema: EditedEventSchema } },
}
export const EditEventResponseResponse = {
  description: 'A freshly updated event',
  content: { 'application/json': { schema: EditedEventSchema } },
}
export const DeleteEventResponseResponse = {
  description: 'Delete event response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    },
  },
}
export const DeleteEventReportResponseResponse = {
  description: 'Delete event report response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    },
  },
}
export const RestoreEventReportResponseResponse = {
  description: 'Restore Event Report response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    },
  },
}
export const EventReportImportFromUrlResponseResponse = {
  description: 'Import from URL Event Report response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the event report was successfully created, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event report was successfully created, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    },
  },
}
export const AddEventTagResponseResponse = {
  description: 'Add event tag response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully added, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    },
  },
}
export const RemoveEventTagResponseResponse = {
  description: 'Remove event tag response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully removed, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    },
  },
}
export const ExtendedEventListResponseResponse = {
  description: 'A list of events with extended properties',
  headers: { 'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' } },
  content: { 'application/json': { schema: ExtendedEventListSchema } },
}
export const ExtendedEventResponseResponse = {
  description: 'An event with extended properties',
  content: { 'application/json': { schema: type({ 'Event?': ExtendedEventSchema }) } },
}
export const EventsRestSearchResponseResponse = {
  description: 'Rest search events response',
  headers: {
    'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' },
    'X-Export-Module-Used': { $ref: '#/components/headers/X-Export-Module-Used' },
    'X-Response-Format': { $ref: '#/components/headers/X-Response-Format' },
  },
  content: { 'application/json': { schema: type({ 'response?': EventRestSearchListSchema }) } },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: type({
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': type('string').and(/^\d+$/),
      }),
    },
  },
}
export const UnpublishEventResponseResponse = {
  description: 'Unpublish event response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const EventReportResponseResponse = {
  description: 'An Event Report',
  content: { 'application/json': { schema: type({ 'EventReport?': EventReportSchema }) } },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': { schema: type(type({ 'EventReport?': EventReportSchema })).array() },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          'Present and `true` if the event was successfully enriched.',
        ),
        'success?': type('boolean').describe('Status message of the operation.'),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'data?': 'string',
        'id?': 'string',
      }),
    },
  },
}
export const GalaxyListResponseResponse = {
  description: 'A list of galaxies',
  content: { 'application/json': { schema: type(type({ 'Galaxy?': GalaxySchema })).array() } },
}
export const ExtendedGalaxyResponseResponse = {
  description: 'A extended galaxy response',
  content: { 'application/json': { schema: ExtendedGalaxySchema } },
}
export const UpdateGalaxiesResponseResponse = {
  description: 'Update galaxies response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxies were successfully updated.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxies were successfully updated.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const DeleteGalaxyResponseResponse = {
  description: 'Delete galaxy response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully removed.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully removed.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ImportGalaxyClusterResponseResponse = {
  description: 'Import galaxy cluster response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully imported.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully imported.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ExportGalaxyClustersResponseResponse = {
  description: 'Export galaxy clusters response',
  content: {
    'application/json': {
      schema: type(type(GalaxyClusterSchema).array()).or(GalaxyMispFormatSchema),
    },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: type({
        'saved?': type('boolean').describe(
          'Present and `true` if the galaxy cluster was successfully attached.',
        ),
        'success?': type('string').describe('Status message of the operation.'),
        'check_publish?': 'boolean',
      }),
    },
  },
}
export const GalaxyClusterResponseResponse = {
  description: 'Galaxy cluster by ID response',
  content: { 'application/json': { schema: type({ 'GalaxyCluster?': GalaxyClusterSchema }) } },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': { schema: type({ 'GalaxyCluster?': ExtendedGalaxyClusterSchema }) },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': { schema: type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array() },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
}
export const UnpublishGalaxyClusterResponseResponse = {
  description: 'Unpublish galaxy cluster response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const DeleteGalaxyClusterResponseResponse = {
  description: 'Delete galaxy cluster response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const RestoreGalaxyClusterResponseResponse = {
  description: 'Restore galaxy cluster response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ResetUserPasswordResponseResponse = {
  description: 'Reset user password response',
  content: { 'application/json': { schema: type({ 'saved?': 'boolean', 'success?': 'string' }) } },
}
export const UserResponseResponse = {
  description: 'User response',
  content: { 'application/json': { schema: UserSchema } },
}
export const UserListResponseResponse = {
  description: 'User list response',
  content: { 'application/json': { schema: UserListSchema } },
}
export const ExtendedUserResponseResponse = {
  description: 'Extended user response',
  content: { 'application/json': { schema: ExtendedUserSchema } },
}
export const DeleteUserResponseResponse = {
  description: 'Delete user response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const DeleteUserTotpResponseResponse = {
  description: 'Delete user TOTP response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': 'string',
      }),
    },
  },
}
export const OrganisationResponseResponse = {
  description: 'Organisation list response',
  content: { 'application/json': { schema: OrganisationSchema } },
}
export const OrganisationListResponseResponse = {
  description: 'Organisation list response',
  content: { 'application/json': { schema: OrganisationListSchema } },
}
export const DeleteOrganisationResponseResponse = {
  description: 'Delete organisation response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: { 'application/json': { schema: type({ 'Server?': ServerSchema }) } },
}
export const ServerListResponseResponse = {
  description: 'Server list response',
  content: { 'application/json': { schema: ServerListSchema } },
}
export const DeleteServerResponseResponse = {
  description: 'Delete server response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const PullServerResponseResponse = {
  description: 'Pull server response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const PushServerResponseResponse = {
  description: 'Push server response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ServerVersionResponseResponse = {
  description: 'Server version',
  content: {
    'application/json': {
      schema: type({
        'version?': 'string',
        'perm_sync?': 'boolean | null',
        'perm_sighting?': 'boolean | null',
        'perm_galaxy_editor?': 'boolean | null',
        'request_encoding?': type("'gzip' | 'br'").array(),
      }),
    },
  },
}
export const ServerPyMISPVersionResponseResponse = {
  description: 'Server PyMISP version',
  content: { 'application/json': { schema: type({ 'version?': 'string' }) } },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: type({
        'version?': type({ 'current?': 'string', 'newest?': 'string', 'upToDate?': 'string' }),
        'phpSettings?': type({
          'max_execution_time?': PhpServerSettingSchema,
          'memory_limit?': PhpServerSettingSchema,
          'upload_max_filesize?': PhpServerSettingSchema,
          'post_max_size?': PhpServerSettingSchema,
        }),
        'gpgStatus?': 'string',
        'proxyStatus?': 'string',
        'zmqStatus?': 'number.integer',
        'stix?': type({
          'operational?': 'number.integer',
          'stix?': ServerPackageVersionSchema,
          'cybox?': ServerPackageVersionSchema,
          'mixbox?': ServerPackageVersionSchema,
          'maec?': ServerPackageVersionSchema,
          'stix2?': ServerPackageVersionSchema,
          'pymisp?': ServerPackageVersionSchema,
        }),
        'moduleStatus?': type({
          'Enrichment?': 'number.integer',
          'Import?': 'number.integer',
          'Export?': 'number.integer',
          'Cortex?': 'number.integer',
        }),
        'writeableDirs?': type({}),
        'writeableFiles?': type({}),
        'readableFiles?': type({}),
        'dbDiagnostics?': type({}),
        'dbSchemaDiagnostics?': type({
          'dataSource?': 'string',
          'actual_db_version?': type('string').and(/^\d+$/),
          'checked_table_column?': 'string[]',
          'diagnostic?': type({}),
          'diagnostic_index?': type(type({})).or(type(type({})).array()),
          'expected_db_version?': type('string').and(/^\d+$/),
          'error?': 'string',
          'update_locked?': 'boolean',
          'remaining_lock_time?': 'number',
          'update_fail_number_reached?': 'boolean',
          'indexes?': type({}),
          'columnPerTable?': type({}),
        }),
        'redisInfo?': type({}),
        'finalSettings?': type(MispSettingSchema).array(),
        'extensions?': type({ 'cli?': type({ 'phpversion?': 'string' }), 'extensions?': type({}) }),
        'workers?': type({
          'cache?': WorkersStatusSchema,
          'default?': WorkersStatusSchema,
          'email?': WorkersStatusSchema,
          'prio?': WorkersStatusSchema,
          'update?': WorkersStatusSchema,
          'scheduler?': WorkersStatusSchema,
          'proc_accessible?': 'boolean',
          'controls?': 'boolean',
        }),
      }),
    },
  },
}
export const StartWorkerResponseResponse = {
  description: 'Start worker response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const StopWorkerResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const KillAllWorkersResponseResponse = {
  description: 'Kill all workers response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const RestartWorkersResponseResponse = {
  description: 'Restart workers response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const RestartDeadWorkersResponseResponse = {
  description: 'Restart dead workers response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const GetWorkersResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: type({
        'cache?': WorkersStatusSchema,
        'default?': WorkersStatusSchema,
        'email?': WorkersStatusSchema,
        'prio?': WorkersStatusSchema,
        'update?': WorkersStatusSchema,
        'scheduler?': WorkersStatusSchema,
        'proc_accessible?': 'boolean',
        'controls?': 'boolean',
      }),
    },
  },
}
export const UpdateServerResponseResponse = {
  description: 'Update server response',
  content: {
    'application/json': {
      schema: type({ 'results?': type(type(UpdateServerResultItemSchema).or('string')).array() }),
    },
  },
}
export const UpdateServerJSONResponseResponse = {
  description:
    'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
  content: {
    'application/json': {
      schema: type(
        type({
          'Galaxy?': type(type({})).or('null'),
          'Noticelist?': type(type({})).or('null'),
          'Warninglist?': type(type({})).or('null'),
          'Taxonomy?': type(type({})).or('null'),
          'ObjectTemplate?': type(type({})).or('null'),
          'ObjectRelationship?': type(type({})).or('null'),
        }),
      ).or(type({ 'message?': 'string' })),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const CreateSyncResponseResponse = {
  description: 'Create server sync',
  content: {
    'application/json': {
      schema: type({
        'Server?': type({
          'url?': 'string',
          'uuid?': UUIDSchema,
          'authkey?': AuthKeyRawSchema,
          'Organisation?': type({ 'name?': OrganisationNameSchema, 'uuid?': UUIDSchema }),
        }),
      }),
    },
  },
}
export const GetInstanceUUIDResponseResponse = {
  description: 'Get instance UUID response',
  content: { 'application/json': { schema: type({ 'uuid?': UUIDSchema }) } },
}
export const GetServerSettingResponseResponse = {
  description: 'Get setting response',
  content: { 'application/json': { schema: MispSettingSchema } },
}
export const EditServerSettingResponseResponse = {
  description: 'Edit setting response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const SharingGroupResponseResponse = {
  description: 'Get sharing group response',
  content: {
    'application/json': {
      schema: type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    },
  },
}
export const SharingGroupBlueprintResponseResponse = {
  description: 'Sharing group blueprint response',
  content: {
    'application/json': {
      schema: type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: type(
        type({
          'Organisation?': type({
            'id?': OrganisationIdSchema,
            'uuid?': UUIDSchema,
            'name?': 'string',
            'sector?': 'string',
            'type?': 'string',
            'nationality?': 'string',
          }),
        }),
      ).array(),
    },
  },
}
export const SharingGroupBlueprintIndexResponseResponse = {
  description: 'Sharing group blueprint index response',
  content: {
    'application/json': {
      schema: type(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })).array(),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }),
    },
  },
}
export const SharingGroupBlueprintDeletedResponseResponse = {
  description: 'Response when sharing group blueprint was deleted successfully',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const SharingGroupBlueprintDetachedResponseResponse = {
  description: 'Response when sharing group was detached from a blueprint successfully',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const SharingGroupBlueprintExecutedResponseResponse = {
  description: 'Response when sharing group blueprint was executed successfully',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const SharingGroupListResponseResponse = {
  description: 'Get sharing groups response',
  content: {
    'application/json': { schema: type({ 'response?': type(SharingGroupListItemSchema).array() }) },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const AddOrganisationToSharingGroupResponseResponse = {
  description: 'Add organisation to a sharing group response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const RemoveOrganisationFromSharingGroupResponseResponse = {
  description: 'Remove organisation from a sharing group response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const AddServerToSharingGroupResponseResponse = {
  description: 'Add server to a sharing group response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const RemoveServerFromSharingGroupResponseResponse = {
  description: 'Remove server from a sharing group response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: { 'application/json': { schema: type(type({ 'Feed?': FeedSchema })).array() } },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: { 'application/json': { schema: type({ 'Feed?': FeedSchema }) } },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }),
    },
  },
}
export const DisableFeedResponseResponse = {
  description: 'Disable feed response',
  content: {
    'application/json': {
      schema: type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }),
    },
  },
}
export const CacheFeedsResponseResponse = {
  description: 'Cache feeds response',
  content: {
    'application/json': {
      schema: type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }),
    },
  },
}
export const FetchFromFeedResponseResponse = {
  description: 'Fetch feed response',
  content: { 'application/json': { schema: type({ 'result?': 'string' }) } },
}
export const FetchFromAllFeedsResponseResponse = {
  description: 'Fetch all feeds response',
  content: { 'application/json': { schema: type({ 'result?': 'string' }) } },
}
export const WarninglistListResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() }),
    },
  },
}
export const WarninglistToggleEnabledResponseResponse = {
  description: 'Toggle enable warninglists response',
  content: { 'application/json': { schema: type({ 'saved?': 'boolean', 'success?': 'string' }) } },
}
export const WarninglistResponseResponse = {
  description: 'Get warninglists response',
  content: { 'application/json': { schema: type({ 'Warninglist?': WarninglistSchema }) } },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: { 'application/json': { schema: type({}) } },
}
export const UpdateWarninglistsResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean | null',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const NoticelistListResponseResponse = {
  description: 'Get noticelists response',
  content: {
    'application/json': { schema: type(type({ 'Noticelist?': NoticelistSchema })).array() },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: { 'application/json': { schema: type({ 'Noticelist?': NoticelistSchema }) } },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const UpdateNoticelistsResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: { 'application/json': { schema: type({ 'Object?': ObjectSchema }) } },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: { 'application/json': { schema: type({ 'Object?': ExtendedObjectSchema }) } },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const ObjectsRestSearchResponseResponse = {
  description: 'Rest search objects response',
  headers: {
    'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' },
    'X-Export-Module-Used': { $ref: '#/components/headers/X-Export-Module-Used' },
    'X-Response-Format': { $ref: '#/components/headers/X-Response-Format' },
  },
  content: {
    'application/json': { schema: type({ 'response?': type(ObjectRestSearchListSchema).array() }) },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: { 'application/json': { schema: type(SightingSchema).array() } },
}
export const SightingResponseResponse = {
  description: 'Add sighting response',
  content: { 'application/json': { schema: SightingSchema } },
}
export const DeleteSightingResponseResponse = {
  description: 'Delete sighting response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: { 'application/json': { schema: type({ 'Tag?': TagListSchema }) } },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: TagSchema } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: type({ 'Tag?': TagSchema }) } },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: { 'application/json': { schema: type(ExtendedTagSchema).array() } },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: { 'application/json': { schema: type(type({ 'Log?': LogSchema })).array() } },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: type(
        type({
          'AuthKey?': AuthKeySchema,
          'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
        }),
      ).array(),
    },
  },
}
export const AddAuthKeyResponseResponse = {
  description: 'Auth key response',
  content: { 'application/json': { schema: type({ 'AuthKey?': AuthKeySchema }) } },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: type({
        'AuthKey?': AuthKeySchema,
        'User?': type({
          'id?': UserIdSchema,
          'org_id?': type(OrganisationIdSchema).or('null'),
          'email?': 'string.email | null',
        }),
      }),
    },
  },
}
export const DeleteAuthKeyResponseResponse = {
  description: 'Delete auth key response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const GetUserSettingsResponseResponse = {
  description: 'Get user settings response',
  content: {
    'application/json': { schema: type(type({ 'UserSetting?': UserSettingSchema })).array() },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: { 'application/json': { schema: type({ 'UserSetting?': UserSettingSchema }) } },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const GetTaxonomiesResponseResponse = {
  description: 'Get taxonomies response',
  content: {
    'application/json': {
      schema: type(
        type({
          'Taxonomy?': TaxonomySchema,
          'total_count?': type('number.integer').describe(
            'Amount of related tags to this taxonomy.',
          ),
          'current_count?': type('number.integer').describe(
            'Amount of active related tags to this taxonomy.',
          ),
        }),
      ).array(),
    },
  },
}
export const TaxonomiesResponseResponse = {
  description: 'Get taxonomy response',
  content: {
    'application/json': {
      schema: type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(TaxonomyEntrySchema).array() }),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const DisableTaxonomyResponseResponse = {
  description: 'Disable taxonomy response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const UpdateTaxonomiesResponseResponse = {
  description: 'Update taxonomies response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    },
  },
}
export const GetTaxonomyTagsResponseResponse = {
  description: 'Get taxonomy tags response',
  content: {
    'application/json': {
      schema: type({
        'Taxonomy?': TaxonomySchema,
        'entries?': type(ExtendedTaxonomyEntrySchema).array(),
      }),
    },
  },
}
export const ExportTaxonomyTagsResponseResponse = {
  description: 'Export taxonomy response',
  content: {
    'application/json': {
      schema: type({
        'namespace?': TaxonomyNamespaceSchema,
        'description?': TaxonomyDescriptionSchema,
        'version?': 'number.integer',
        'exclusive?': 'boolean',
        'predicates?': type(TaxonomyPredicateExportSchema).array(),
        'values?': type(TaxonomyValueExportSchema).array(),
      }),
    },
  },
}
export const ApiErrorResponseResponse = {
  description: 'Unexpected API error',
  content: { 'application/json': { schema: ApiErrorSchema } },
}
export const NotFoundApiErrorResponseResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: NotFoundApiErrorSchema } },
}
export const NotFoundUserTotpDeleteResponseResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: NotFoundUserTotpDeleteErrorSchema } },
}
export const UnauthorizedApiErrorResponseResponse = {
  description:
    'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
  content: { 'application/json': { schema: UnauthorizedApiErrorSchema } },
}
export const AddCollectionResponseResponse = {
  description: 'A collection',
  content: { 'application/json': { schema: type({ 'Collection?': CollectionAddEditSchema }) } },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: { 'application/json': { schema: type({ 'Collection?': CollectionAddEditSchema }) } },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: { 'application/json': { schema: type({ 'Collection?': CollectionFullSchema }) } },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: type(type({ 'Collection?': CollectionFullNoElementsSchema })).array(),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': ModelIdSchema,
      }),
    },
  },
}

export const postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeHandler = defineHandler(
  {
    param: {
      '~standard': type({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      })['~standard'],
    },
    json: {
      '~standard': type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(
        AnalystRelationshipSchema,
      )['~standard'],
    },
    response: {
      '~standard': type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(
        AnalystRelationshipSchema,
      )['~standard'],
    },
  },
)

export const postAnalystDataEditAnalystTypeAnalystDataIDHandler = defineHandler({
  param: {
    '~standard': type({
      analystType: AnalystDataTypeSchema,
      analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
    })['~standard'],
  },
  json: {
    '~standard': type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(
      AnalystRelationshipSchema,
    )['~standard'],
  },
  response: {
    '~standard': type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(
      AnalystRelationshipSchema,
    )['~standard'],
  },
})

export const deleteAnalystDataDeleteAnalystTypeAnalystDataIDHandler = defineHandler({
  param: {
    '~standard': type({
      analystType: AnalystDataTypeSchema,
      analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getAnalystDataIndexAnalystTypeHandler = defineHandler({
  param: { '~standard': type({ analystType: AnalystDataTypeSchema })['~standard'] },
  response: {
    '~standard': type(
      type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    ).array()['~standard'],
  },
})

export const getAnalystDataViewAnalystTypeAnalystDataIDHandler = defineHandler({
  param: {
    '~standard': type({
      analystType: AnalystDataTypeSchema,
      analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
    })['~standard'],
  },
  response: {
    '~standard': type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(
      AnalystRelationshipSchema,
    )['~standard'],
  },
})

export const postAnalystDataIndexMinimalHandler = defineHandler({
  json: {
    '~standard': type({
      'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()),
    })['~standard'],
  },
  response: {
    '~standard': type(MinimalAnalystDataSchema).or(MinimalAnalystDataEmptySchema)['~standard'],
  },
})

export const postAttributesRestSearchHandler = defineHandler({
  json: { '~standard': AttributeRestSearchFilterSchema['~standard'] },
  response: {
    '~standard': type({ 'response?': type({ 'Attribute?': AttributeRestSearchListSchema }) })[
      '~standard'
    ],
  },
})

export const postAttributesAddEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': AttributeNoIdSchema['~standard'] },
  response: { '~standard': type({ 'Attribute?': AttributeSchema })['~standard'] },
})

export const putAttributesEditAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })['~standard'],
  },
  json: { '~standard': AttributeSchema['~standard'] },
  response: { '~standard': type({ 'Attribute?': AttributeSchema })['~standard'] },
})

export const deleteAttributesDeleteAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postAttributesRestoreAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'Attribute?': AttributeSchema })['~standard'] },
})

export const postAttributesAddTagAttributeIdTagIdLocalLocalHandler = defineHandler({
  param: {
    '~standard': type({
      attributeId: 'string',
      tagId: 'string',
      local: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'attribute?': type('string').describe('Attribute ID when path param id is not set'),
      'attribute_ids?': type('string').describe(
        "JSON encoded array of attribute IDs when id is 'selected'",
      ),
      'tag?': type('string').describe(
        "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the tag was successfully added, `false` if it failed',
      ),
      'success?': type('string | null').describe('Present if the tag was successfully added'),
      'check_publish?': 'boolean | null',
      'errors?': 'string | null',
    })['~standard'],
  },
})

export const postAttributesRemoveTagAttributeIdTagIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema), tagId: TagIdSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the tag was successfully removed, `false` if it failed',
      ),
      'success?': type('string | null').describe('Present if the tag was successfully added'),
      'check_publish?': 'boolean | null',
      'errors?': 'string | null',
    })['~standard'],
  },
})

export const getAttributesHandler = defineHandler({
  response: { '~standard': AttributeListSchema['~standard'] },
})

export const getAttributesViewAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'Attribute?': AttributeSchema })['~standard'] },
})

export const getAttributesGetAttributeByB64ValueBase64ValueHandler = defineHandler({
  param: { '~standard': type({ base64Value: 'string' })['~standard'] },
  response: { '~standard': type(AttributeSchema).array()['~standard'] },
})

export const getAttributesAttributeStatisticsContextPercentageHandler = defineHandler({
  param: {
    '~standard': type({
      context: "'type' | 'category'",
      percentage: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AttributeStatisticsResponseSchema['~standard'] },
})

export const getAttributesDescribeTypesHandler = defineHandler({
  response: { '~standard': DescribeAttributeTypesResponseSchema['~standard'] },
})

export const postAttributesEnrichAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })['~standard'],
  },
  json: { '~standard': EnrichModulesListSchema['~standard'] },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        'Present and `true` if the attribute was successfully enriched.',
      ),
      'success?': type('boolean').describe('Status message of the operation.'),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postCollectionsAddHandler = defineHandler({
  json: { '~standard': type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema)['~standard'] },
  response: { '~standard': type({ 'Collection?': CollectionAddEditSchema })['~standard'] },
})

export const postCollectionsEditCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })['~standard'],
  },
  json: { '~standard': BaseCollectionSchema['~standard'] },
  response: { '~standard': type({ 'Collection?': CollectionAddEditSchema })['~standard'] },
})

export const deleteCollectionsDeleteCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'id?': ModelIdSchema,
    })['~standard'],
  },
})

export const getCollectionsViewCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'Collection?': CollectionFullSchema })['~standard'] },
})

export const postCollectionsIndexFilterHandler = defineHandler({
  param: { '~standard': type({ filter: "'my_collections' | 'org_collections'" })['~standard'] },
  json: {
    '~standard': type({
      'Collection.uuid?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
      'Collection.type?': 'string',
      'Collection.name?': type('string').narrow(
        (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'Collection?': CollectionFullNoElementsSchema })).array()['~standard'],
  },
})

export const getEventReportsViewEventReportIdHandler = defineHandler({
  param: {
    '~standard': type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'EventReport?': EventReportSchema })['~standard'] },
})

export const postEventReportsAddEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': EventReportNoIdSchema['~standard'] },
  response: { '~standard': type({ 'EventReport?': EventReportSchema })['~standard'] },
})

export const postEventReportsEditEventReportIdHandler = defineHandler({
  param: {
    '~standard': type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'EventReport?': EventReportSchema })['~standard'] },
})

export const postEventReportsDeleteEventReportIdHandler = defineHandler({
  param: {
    '~standard': type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
    })['~standard'],
  },
})

export const postEventReportsDeleteEventReportIdHardDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      eventReportId: type(EventReportIdSchema).or(UUIDSchema),
      hardDelete: "'0' | '1'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
    })['~standard'],
  },
})

export const postEventReportsRestoreEventReportIdHandler = defineHandler({
  param: {
    '~standard': type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
    })['~standard'],
  },
})

export const getEventReportsIndexHandler = defineHandler({
  response: { '~standard': type(type({ 'EventReport?': EventReportSchema })).array()['~standard'] },
})

export const postEventReportsImportReportFromUrlEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': type({ 'url?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the event report was successfully created, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event report was successfully created, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
    })['~standard'],
  },
})

export const postEventsRestSearchHandler = defineHandler({
  json: {
    '~standard': type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'value?': AttributeValueSchema,
      'type?': AttributeTypeSchema,
      'category?': AttributeCategorySchema,
      'org?': type(OrganisationIdSchema).or(OrganisationNameSchema),
      'tags?': TagsRestSearchFilterSchema,
      'event_tags?': TagsRestSearchFilterSchema,
      'searchall?': SearchAllRestSearchFilterSchema,
      'from?': DateRestSearchFilterSchema,
      'to?': DateRestSearchFilterSchema,
      'last?': LastRestSearchFilterSchema,
      'eventid?': EventIdSchema,
      'withAttachments?': WithAttachmentsRestSearchFilterSchema,
      'sharinggroup?': SharingGroupIDRestSearchFilterSchema,
      'metadata?': MetadataRestSearchFilterSchema,
      'uuid?': UUIDSchema,
      'publish_timestamp?': TimestampSchema,
      'timestamp?': TimestampSchema,
      'published?': PublishedFlagSchema,
      'enforceWarninglist?': EnforceWarninglistRestSearchFilterSchema,
      'sgReferenceOnly?': type('boolean').describe('Will only return the sharing group ID'),
      'requested_attributes?': RequestedAttributesRestSearchFilterSchema,
      'includeContext?': IncludeContextRestSearchFlagSchema,
      'headerless?': HeaderlessRestSearchFlagSchema,
      'includeWarninglistHits?': IncludeWarninglistHitsRestSearchFlagSchema,
      'attackGalaxy?': AttackGalaxyRestSearchFilterSchema,
      'to_ids?': ToIDSSchema,
      'deleted?': SoftDeletedFlagValuesToIncludeSchema,
      'excludeLocalTags?': ExcludeLocalTagsRestSearchFilterSchema,
      'date?': DateRestSearchFilterSchema,
      'includeSightingdb?': IncludeSightingDbRestSearchFlagSchema,
      'tag?': TagNameSchema,
      'object_relation?': ObjectRelationRestSearchFilterSchema,
      'threat_level_id?': ThreatLevelIdSchema,
      'extending?': ExtendingRestSearchFlagSchema,
      'extended?': ExtendedRestSearchFlagSchema,
      'returnFormat?': EventsRestSearchReturnFormatSchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'response?': EventRestSearchListSchema })['~standard'] },
})

export const postEventsAddHandler = defineHandler({
  json: { '~standard': EventNoIdSchema['~standard'] },
  response: { '~standard': EditedEventSchema['~standard'] },
})

export const putEventsEditEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': EventNoIdSchema['~standard'] },
  response: { '~standard': EditedEventSchema['~standard'] },
})

export const deleteEventsDeleteEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
    })['~standard'],
  },
})

export const getEventsHandler = defineHandler({
  response: { '~standard': ExtendedEventListSchema['~standard'] },
})

export const postEventsIndexHandler = defineHandler({
  json: {
    '~standard': type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'sort?': SortSearchFieldSchema,
      'direction?': DirectionSearchFieldSchema,
      'minimal?': type('boolean | null').describe(
        'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
      ),
      'attribute?': type('string | null').describe(
        'Filter events matching the given string with attributes values',
      ),
      'eventid?': EventIdSchema,
      'datefrom?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Event creation date is greater or equal'),
      'dateuntil?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Event creation date is less or equal'),
      'org?': type('string | null').describe(
        'Filter events by matching the creator organisation name',
      ),
      'eventinfo?': type('string | null').describe('Filter events by matching the event info text'),
      'tag?': TagNameSchema,
      'tags?': type(type(TagNameSchema).array())
        .or('null')
        .describe('Filter events by matching *any* of the event tags of a given list of tag names'),
      'distribution?': DistributionLevelIdSchema,
      'sharinggroup?': SharingGroupIdSchema,
      'analysis?': AnalysisLevelIdSchema,
      'threatlevel?': ThreatLevelIdSchema,
      'extending?': ExtendingRestSearchFlagSchema,
      'extended?': ExtendedRestSearchFlagSchema,
      'email?': type('string.email | null').describe(
        'Filter events by matching the event creator user email',
      ),
      'hasproposal?': type('string | null').describe(
        'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
      ),
      'timestamp?': type('string | null').describe('Event timestamp greater or equal'),
      'publish_timestamp?': type('string | null').describe(
        'Event publish timestamp greater or equal',
      ),
      'searchDatefrom?': type('string | null').describe(
        'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
      ),
      'searchDateuntil?': type('string | null').describe(
        'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
      ),
    })['~standard'],
  },
  response: { '~standard': ExtendedEventListSchema['~standard'] },
})

export const getEventsViewEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  response: { '~standard': type({ 'Event?': ExtendedEventSchema })['~standard'] },
})

export const postEventsPublishEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'id?': type('string').and(/^\d+$/),
    })['~standard'],
  },
})

export const postEventsUnpublishEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postEventsAddTagEventIdTagIdLocalLocalHandler = defineHandler({
  param: {
    '~standard': type({
      eventId: type(EventIdSchema).or(UUIDSchema),
      tagId: TagIdSchema,
      local: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the tag was successfully added, `false` if it failed',
      ),
      'success?': type('string | null').describe('Present if the tag was successfully added'),
      'check_publish?': 'boolean | null',
      'errors?': 'string | null',
    })['~standard'],
  },
})

export const postEventsRemoveTagEventIdTagIdHandler = defineHandler({
  param: {
    '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema), tagId: TagIdSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        '`true` if the tag was successfully removed, `false` if it failed',
      ),
      'success?': type('string | null').describe('Present if the tag was successfully added'),
      'check_publish?': 'boolean | null',
      'errors?': 'string | null',
    })['~standard'],
  },
})

export const postEventsEnrichEventEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': EnrichModulesListSchema['~standard'] },
  response: {
    '~standard': type({
      'saved?': type('boolean').describe(
        'Present and `true` if the event was successfully enriched.',
      ),
      'success?': type('boolean').describe('Status message of the operation.'),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'data?': 'string',
      'id?': 'string',
    })['~standard'],
  },
})

export const getGalaxiesHandler = defineHandler({
  response: { '~standard': type(type({ 'Galaxy?': GalaxySchema })).array()['~standard'] },
})

export const postGalaxiesHandler = defineHandler({
  json: { '~standard': type({ 'value?': GalaxyValueSearchFilterSchema })['~standard'] },
  response: { '~standard': type(type({ 'Galaxy?': GalaxySchema })).array()['~standard'] },
})

export const getGalaxiesViewGalaxyIdHandler = defineHandler({
  param: { '~standard': type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })['~standard'] },
  response: { '~standard': ExtendedGalaxySchema['~standard'] },
})

export const postGalaxiesUpdateHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': type('boolean | null').describe(
        'Present and `true` if the galaxies were successfully updated.',
      ),
      'success?': type('boolean | null').describe(
        'Present and `true` if the galaxies were successfully updated.',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const deleteGalaxiesDeleteGalaxyIdHandler = defineHandler({
  param: { '~standard': type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'saved?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully removed.',
      ),
      'success?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully removed.',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postGalaxiesImportHandler = defineHandler({
  json: { '~standard': type(ImportGalaxyClusterItemSchema).array()['~standard'] },
  response: {
    '~standard': type({
      'saved?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully imported.',
      ),
      'success?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully imported.',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postGalaxiesExportGalaxyIdHandler = defineHandler({
  param: { '~standard': type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })['~standard'] },
  json: {
    '~standard': type({
      'Galaxy?': type({
        'default?': type('boolean').describe(
          'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
        ),
        'custom?': type('boolean').describe(
          'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
        ),
        'distribution?': type(DistributionLevelIdSchema)
          .or(type(DistributionLevelIdSchema).array())
          .describe(
            'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
          ),
        'format?': type("'default' | 'misp-galaxy'").describe(
          'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
        ),
        'download?': type('boolean').describe(
          'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
        ),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(type(GalaxyClusterSchema).array()).or(GalaxyMispFormatSchema)['~standard'],
  },
})

export const postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocalHandler =
  defineHandler({
    param: {
      '~standard': type({
        attachTargetId: type(type(EventIdSchema).or(AttributeIdSchema)).or(TagCollectionIdSchema),
        attachTargetType: "'event' | 'attribute' | 'tag_collection'",
        local: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'Galaxy?': type({
          'target_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Target galaxy cluster to attach.'),
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'saved?': type('boolean').describe(
          'Present and `true` if the galaxy cluster was successfully attached.',
        ),
        'success?': type('string').describe('Status message of the operation.'),
        'check_publish?': 'boolean',
      })['~standard'],
    },
  })

export const postGalaxyClustersAddGalaxyIdHandler = defineHandler({
  param: { '~standard': type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': GalaxyClusterSchema['~standard'] },
  response: { '~standard': type({ 'GalaxyCluster?': GalaxyClusterSchema })['~standard'] },
})

export const putGalaxyClustersEditGalaxyClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })['~standard'],
  },
  json: { '~standard': GalaxyClusterSchema['~standard'] },
  response: { '~standard': type({ 'GalaxyCluster?': GalaxyClusterSchema })['~standard'] },
})

export const getGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: { '~standard': type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array()['~standard'],
  },
})

export const postGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: { '~standard': type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })['~standard'] },
  json: {
    '~standard': type({
      'context?': "'all' | 'default' | 'org' | 'deleted'",
      'searchall?': type('string').describe(
        'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array()['~standard'],
  },
})

export const getGalaxyClustersViewGalaxyClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'GalaxyCluster?': ExtendedGalaxyClusterSchema })['~standard'] },
})

export const postGalaxyClustersPublishGalaxyClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postGalaxyClustersUnpublishGalaxyClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postGalaxyClustersDeleteGalaxyClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postGalaxyClustersRestoreGalaxyClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postUsersInitiatePasswordResetUserIdFirstTimeResetHandler = defineHandler({
  param: { '~standard': type({ userId: UserIdSchema, firstTimeReset: "'0' | '1'" })['~standard'] },
  response: { '~standard': type({ 'saved?': 'boolean', 'success?': 'string' })['~standard'] },
})

export const deleteUsersTotpDeleteUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: UserIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'id?': 'string',
    })['~standard'],
  },
})

export const postAdminUsersAddHandler = defineHandler({
  json: { '~standard': UserNoIdSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putAdminUsersEditUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: UserIdSchema })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteAdminUsersDeleteUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: UserIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getAdminUsersHandler = defineHandler({
  response: { '~standard': UserListSchema['~standard'] },
})

export const getAdminUsersViewUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: UserIdSchema })['~standard'] },
  response: { '~standard': ExtendedUserSchema['~standard'] },
})

export const postAdminOrganisationsAddHandler = defineHandler({
  json: { '~standard': OrganisationNoIdSchema['~standard'] },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const putAdminOrganisationsEditOrganisationIdHandler = defineHandler({
  param: {
    '~standard': type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': OrganisationNameSchema,
      'type?': OrganisationTypeSchema,
      'nationality?': 'string | null',
      'sector?': 'string | null',
      'contacts?': 'string | null',
      'description?': 'string | null',
      'local?': 'boolean | null',
      'uuid?': 'string.uuid | null',
      'restricted_to_domain?': type(
        type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ).array(),
      ).or('null'),
    })['~standard'],
  },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const deleteAdminOrganisationsDeleteOrganisationIdHandler = defineHandler({
  param: {
    '~standard': type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postAdminLogsHandler = defineHandler({
  json: {
    '~standard': type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'id?': LogIdSchema,
      'title?': LogTitleSchema,
      'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
      'model?': ModelNameSchema,
      'model_id?': ModelIdSchema,
      'action?': LogActionTypeSchema,
      'user_id?': UserIdSchema,
      'change?': type('string').describe('Text search for log change property'),
      'email?': 'string.email',
      'org?': type('string').describe('Text search for log organisation name property'),
      'description?': type('string').describe('Text search for log change property'),
      'ip?': type('string').describe('Text search for log ip property'),
    })['~standard'],
  },
  response: { '~standard': type(type({ 'Log?': LogSchema })).array()['~standard'] },
})

export const getOrganisationsHandler = defineHandler({
  response: { '~standard': OrganisationListSchema['~standard'] },
})

export const getOrganisationsViewOrganisationIdHandler = defineHandler({
  param: {
    '~standard': type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const postServersAddHandler = defineHandler({
  json: { '~standard': ServerNoIdSchema['~standard'] },
  response: { '~standard': type({ 'Server?': ServerSchema })['~standard'] },
})

export const putServersEditServerIdHandler = defineHandler({
  param: { '~standard': type({ serverId: type(ServerIdSchema).or(UUIDSchema) })['~standard'] },
  json: { '~standard': ServerSchema['~standard'] },
  response: { '~standard': type({ 'Server?': ServerSchema })['~standard'] },
})

export const postServersDeleteServerIdHandler = defineHandler({
  param: { '~standard': type({ serverId: type(ServerIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getServersHandler = defineHandler({
  response: { '~standard': ServerListSchema['~standard'] },
})

export const getServersPullServerIdPullTechniqueHandler = defineHandler({
  param: {
    '~standard': type({
      serverId: type(ServerIdSchema).or(UUIDSchema),
      pullTechnique: "'full' | 'incremental' | 'pull_relevant_clusters'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getServersPushServerIdPushTechniqueHandler = defineHandler({
  param: {
    '~standard': type({
      serverId: type(ServerIdSchema).or(UUIDSchema),
      pushTechnique: "'full' | 'incremental'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getServersGetVersionHandler = defineHandler({
  response: {
    '~standard': type({
      'version?': 'string',
      'perm_sync?': 'boolean | null',
      'perm_sighting?': 'boolean | null',
      'perm_galaxy_editor?': 'boolean | null',
      'request_encoding?': type("'gzip' | 'br'").array(),
    })['~standard'],
  },
})

export const getServersGetPyMISPVersionHandler = defineHandler({
  response: { '~standard': type({ 'version?': 'string' })['~standard'] },
})

export const getServersServerSettingsHandler = defineHandler({
  response: {
    '~standard': type({
      'version?': type({ 'current?': 'string', 'newest?': 'string', 'upToDate?': 'string' }),
      'phpSettings?': type({
        'max_execution_time?': PhpServerSettingSchema,
        'memory_limit?': PhpServerSettingSchema,
        'upload_max_filesize?': PhpServerSettingSchema,
        'post_max_size?': PhpServerSettingSchema,
      }),
      'gpgStatus?': 'string',
      'proxyStatus?': 'string',
      'zmqStatus?': 'number.integer',
      'stix?': type({
        'operational?': 'number.integer',
        'stix?': ServerPackageVersionSchema,
        'cybox?': ServerPackageVersionSchema,
        'mixbox?': ServerPackageVersionSchema,
        'maec?': ServerPackageVersionSchema,
        'stix2?': ServerPackageVersionSchema,
        'pymisp?': ServerPackageVersionSchema,
      }),
      'moduleStatus?': type({
        'Enrichment?': 'number.integer',
        'Import?': 'number.integer',
        'Export?': 'number.integer',
        'Cortex?': 'number.integer',
      }),
      'writeableDirs?': type({}),
      'writeableFiles?': type({}),
      'readableFiles?': type({}),
      'dbDiagnostics?': type({}),
      'dbSchemaDiagnostics?': type({
        'dataSource?': 'string',
        'actual_db_version?': type('string').and(/^\d+$/),
        'checked_table_column?': 'string[]',
        'diagnostic?': type({}),
        'diagnostic_index?': type(type({})).or(type(type({})).array()),
        'expected_db_version?': type('string').and(/^\d+$/),
        'error?': 'string',
        'update_locked?': 'boolean',
        'remaining_lock_time?': 'number',
        'update_fail_number_reached?': 'boolean',
        'indexes?': type({}),
        'columnPerTable?': type({}),
      }),
      'redisInfo?': type({}),
      'finalSettings?': type(MispSettingSchema).array(),
      'extensions?': type({ 'cli?': type({ 'phpversion?': 'string' }), 'extensions?': type({}) }),
      'workers?': type({
        'cache?': WorkersStatusSchema,
        'default?': WorkersStatusSchema,
        'email?': WorkersStatusSchema,
        'prio?': WorkersStatusSchema,
        'update?': WorkersStatusSchema,
        'scheduler?': WorkersStatusSchema,
        'proc_accessible?': 'boolean',
        'controls?': 'boolean',
      }),
    })['~standard'],
  },
})

export const getServersGetWorkersHandler = defineHandler({
  response: {
    '~standard': type({
      'cache?': WorkersStatusSchema,
      'default?': WorkersStatusSchema,
      'email?': WorkersStatusSchema,
      'prio?': WorkersStatusSchema,
      'update?': WorkersStatusSchema,
      'scheduler?': WorkersStatusSchema,
      'proc_accessible?': 'boolean',
      'controls?': 'boolean',
    })['~standard'],
  },
})

export const postServersStartWorkerWorkerTypeHandler = defineHandler({
  param: {
    '~standard': type({
      workerType: "'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersStopWorkerWorkerPidHandler = defineHandler({
  param: { '~standard': type({ workerPid: type('string').and(/^\d+$/) })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersKillAllWorkersHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersRestartWorkersHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersRestartDeadWorkersHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersUpdateHandler = defineHandler({
  response: {
    '~standard': type({
      'results?': type(type(UpdateServerResultItemSchema).or('string')).array(),
    })['~standard'],
  },
})

export const postServersUpdateJSONHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'Galaxy?': type(type({})).or('null'),
        'Noticelist?': type(type({})).or('null'),
        'Warninglist?': type(type({})).or('null'),
        'Taxonomy?': type(type({})).or('null'),
        'ObjectTemplate?': type(type({})).or('null'),
        'ObjectRelationship?': type(type({})).or('null'),
      }),
    ).or(type({ 'message?': 'string' }))['~standard'],
  },
})

export const postServersCacheHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersCreateSyncHandler = defineHandler({
  response: {
    '~standard': type({
      'Server?': type({
        'url?': 'string',
        'uuid?': UUIDSchema,
        'authkey?': AuthKeyRawSchema,
        'Organisation?': type({ 'name?': OrganisationNameSchema, 'uuid?': UUIDSchema }),
      }),
    })['~standard'],
  },
})

export const getServersGetInstanceUUIDHandler = defineHandler({
  response: { '~standard': type({ 'uuid?': UUIDSchema })['~standard'] },
})

export const getServersGetSettingSettingNameHandler = defineHandler({
  param: { '~standard': type({ settingName: 'string' })['~standard'] },
  response: { '~standard': MispSettingSchema['~standard'] },
})

export const postServersServerSettingsEditSettingNameHandler = defineHandler({
  param: { '~standard': type({ settingName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'value?': type(type(type('string').or('boolean')).or('number')).or(type({})),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postServersImportHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': ServerNameSchema,
      'url?': 'string',
      'uuid?': UUIDSchema,
      'authkey?': AuthKeyRawSchema,
      'Organisation?': type({ 'name?': OrganisationNameSchema }),
    })['~standard'],
  },
  response: { '~standard': type({ 'Server?': ServerSchema })['~standard'] },
})

export const postSharingGroupsAddHandler = defineHandler({
  json: { '~standard': SharingGroupNoIdSchema['~standard'] },
  response: {
    '~standard': type({
      'SharingGroup?': SharingGroupSchema,
      'Organisation?': OrganisationSchema,
      'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
      'SharingGroupServer?': type(SharingGroupServerSchema).array(),
      'editable?': 'boolean',
      'deletable?': 'boolean',
    })['~standard'],
  },
})

export const postSharingGroupsEditSharingGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) })['~standard'],
  },
  json: { '~standard': SharingGroupSchema['~standard'] },
  response: {
    '~standard': type({
      'SharingGroup?': SharingGroupSchema,
      'Organisation?': OrganisationSchema,
      'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
      'SharingGroupServer?': type(SharingGroupServerSchema).array(),
      'editable?': 'boolean',
      'deletable?': 'boolean',
    })['~standard'],
  },
})

export const deleteSharingGroupsDeleteSharingGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getSharingGroupsHandler = defineHandler({
  response: {
    '~standard': type({ 'response?': type(SharingGroupListItemSchema).array() })['~standard'],
  },
})

export const getSharingGroupsViewSharingGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: {
    '~standard': type({
      'SharingGroup?': SharingGroupSchema,
      'Organisation?': OrganisationSchema,
      'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
      'SharingGroupServer?': type(SharingGroupServerSchema).array(),
      'editable?': 'boolean',
      'deletable?': 'boolean',
    })['~standard'],
  },
})

export const postSharingGroupsAddOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: {
    '~standard': type({
      sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
      organisationId: type(OrganisationIdSchema).or(UUIDSchema),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postSharingGroupsRemoveOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: {
    '~standard': type({
      sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
      organisationId: type(OrganisationIdSchema).or(UUIDSchema),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postSharingGroupsAddServerSharingGroupIdServerIdHandler = defineHandler({
  param: {
    '~standard': type({
      sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
      serverId: type(ServerIdSchema).or(UUIDSchema),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postSharingGroupsRemoveServerSharingGroupServerIdServerIdHandler = defineHandler({
  param: {
    '~standard': type({
      sharingGroupServerId: SharingGroupServerIdSchema,
      serverId: type(ServerIdSchema).or(UUIDSchema),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postSharingGroupBlueprintsAddHandler = defineHandler({
  json: { '~standard': SharingGroupBlueprintAddSchema['~standard'] },
  response: {
    '~standard': type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })['~standard'],
  },
})

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postSharingGroupBlueprintsDetachSharingGroupBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postSharingGroupBlueprintsEditSharingGroupBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ 'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema })['~standard'],
  },
  response: {
    '~standard': type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })['~standard'],
  },
})

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getSharingGroupBlueprintsIndexHandler = defineHandler({
  response: {
    '~standard': type(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })).array()[
      '~standard'
    ],
  },
})

export const getSharingGroupBlueprintsViewSharingGroupBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })['~standard'],
  },
})

export const getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'Organisation?': type({
          'id?': OrganisationIdSchema,
          'uuid?': UUIDSchema,
          'name?': 'string',
          'sector?': 'string',
          'type?': 'string',
          'nationality?': 'string',
        }),
      }),
    ).array()['~standard'],
  },
})

export const getFeedsHandler = defineHandler({
  response: { '~standard': type(type({ 'Feed?': FeedSchema })).array()['~standard'] },
})

export const getFeedsViewFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: type(FeedIdSchema).or(UUIDSchema) })['~standard'] },
  response: { '~standard': type({ 'Feed?': FeedSchema })['~standard'] },
})

export const postFeedsAddHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': FeedNameSchema,
      'provider?': FeedProviderSchema,
      'url?': FeedUrlSchema,
      'rules?': FeedRulesSchema,
      'enabled?': FeedEnabledFlagSchema,
      'distribution?': DistributionLevelIdSchema,
      'sharing_group_id?': SharingGroupIdSchema,
      'tag_id?': TagIdSchema,
      'source_format?': FeedSourceFormatSchema,
      'fixed_event?': FeedFixedEventSchema,
      'delta_merge?': FeedDeltaMergeFlagSchema,
      'event_id?': EventIdSchema,
      'publish?': PublishedFlagSchema,
      'override_ids?': FeedOverrideIDSFlagSchema,
      'input_source?': FeedInputSourceSchema,
      'delete_local_file?': FeedDeleteLocalFileFlagSchema,
      'lookup_visible?': FeedLookupVisibleFlagSchema,
      'headers?': FeedHeadersSchema,
      'caching_enabled?': FeedCachingEnabledFlagSchema,
      'force_to_ids?': FeedForceToIDSFlagSchema,
      'orgc_id?': OrganisationIdSchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'Feed?': FeedSchema })['~standard'] },
})

export const putFeedsEditFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: type(FeedIdSchema).or(UUIDSchema) })['~standard'] },
  json: {
    '~standard': type({
      'id?': FeedIdSchema,
      'name?': FeedNameSchema,
      'provider?': FeedProviderSchema,
      'url?': FeedUrlSchema,
      'rules?': FeedRulesSchema,
      'enabled?': FeedEnabledFlagSchema,
      'distribution?': DistributionLevelIdSchema,
      'sharing_group_id?': SharingGroupIdSchema,
      'tag_id?': TagIdSchema,
      'source_format?': FeedSourceFormatSchema,
      'fixed_event?': FeedFixedEventSchema,
      'delta_merge?': FeedDeltaMergeFlagSchema,
      'event_id?': EventIdSchema,
      'publish?': PublishedFlagSchema,
      'override_ids?': FeedOverrideIDSFlagSchema,
      'input_source?': FeedInputSourceSchema,
      'delete_local_file?': FeedDeleteLocalFileFlagSchema,
      'lookup_visible?': FeedLookupVisibleFlagSchema,
      'headers?': FeedHeadersSchema,
      'caching_enabled?': FeedCachingEnabledFlagSchema,
      'force_to_ids?': FeedForceToIDSFlagSchema,
      'orgc_id?': OrganisationIdSchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'Feed?': FeedSchema })['~standard'] },
})

export const postFeedsEnableFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: type(FeedIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })['~standard'],
  },
})

export const postFeedsDisableFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: type(FeedIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })['~standard'],
  },
})

export const postFeedsCacheFeedsCacheFeedsScopeHandler = defineHandler({
  param: { '~standard': type({ cacheFeedsScope: "'all' | 'csv' | 'freetext'" })['~standard'] },
  response: {
    '~standard': type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })['~standard'],
  },
})

export const postFeedsFetchFromFeedFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: type(FeedIdSchema).or(UUIDSchema) })['~standard'] },
  response: { '~standard': type({ 'result?': 'string' })['~standard'] },
})

export const postFeedsFetchFromAllFeedsHandler = defineHandler({
  response: { '~standard': type({ 'result?': 'string' })['~standard'] },
})

export const getWarninglistsHandler = defineHandler({
  response: {
    '~standard': type({
      'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array(),
    })['~standard'],
  },
})

export const postWarninglistsHandler = defineHandler({
  form: {
    '~standard': type({
      'value?': type('string | null').describe(
        'Search term to be used to match warninglists name, description or type.',
      ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array(),
    })['~standard'],
  },
})

export const postWarninglistsToggleEnableHandler = defineHandler({
  form: {
    '~standard': type({
      'id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          WarninglistIdSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(WarninglistIdSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'name?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'saved?': 'boolean', 'success?': 'string' })['~standard'] },
})

export const getWarninglistsViewWarninglistIdHandler = defineHandler({
  param: { '~standard': type({ warninglistId: WarninglistIdSchema })['~standard'] },
  response: { '~standard': type({ 'Warninglist?': WarninglistSchema })['~standard'] },
})

export const postWarninglistsCheckValueHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postWarninglistsUpdateHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean | null',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getNoticelistsHandler = defineHandler({
  response: { '~standard': type(type({ 'Noticelist?': NoticelistSchema })).array()['~standard'] },
})

export const getNoticelistsViewNoticelistIdHandler = defineHandler({
  param: { '~standard': type({ noticelistId: NoticelistIdSchema })['~standard'] },
  response: { '~standard': type({ 'Noticelist?': NoticelistSchema })['~standard'] },
})

export const postNoticelistsToggleEnableNoticelistIdHandler = defineHandler({
  param: { '~standard': type({ noticelistId: NoticelistIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postNoticelistsUpdateHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postObjectsRestsearchHandler = defineHandler({
  json: { '~standard': ObjectRestSearchFilterSchema['~standard'] },
  response: {
    '~standard': type({ 'response?': type(ObjectRestSearchListSchema).array() })['~standard'],
  },
})

export const postObjectsAddEventIdObjectTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      eventId: type(EventIdSchema).or(UUIDSchema),
      objectTemplateId: type(ObjectTemplateIdSchema).or(UUIDSchema),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Attribute?': type(
        type({
          'category?': AttributeCategorySchema,
          'value?': AttributeValueSchema,
          'to_ids?': ToIDSSchema,
          'disable_correlation?': DisableCorrelationFlagSchema,
          'distribution?': DistributionLevelIdSchema,
          'comment?': AttributeCommentSchema,
          'object_relation?': ObjectRelationSchema,
        }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'Object?': ObjectSchema })['~standard'] },
})

export const getObjectsViewObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: type(ObjectIdSchema).or(UUIDSchema) })['~standard'] },
  response: { '~standard': type({ 'Object?': ExtendedObjectSchema })['~standard'] },
})

export const deleteObjectsDeleteObjectIdHardDeleteHandler = defineHandler({
  param: {
    '~standard': type({ objectId: type(ObjectIdSchema).or(UUIDSchema), hardDelete: "'0' | '1'" })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getSightingsIndexEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type(EventIdSchema).or(UUIDSchema) })['~standard'] },
  response: { '~standard': type(SightingSchema).array()['~standard'] },
})

export const postSightingsAddHandler = defineHandler({
  json: {
    '~standard': type({
      'values?': type(AttributeValueSchema).array(),
      'timestamp?': NullableTimestampSchema,
      'filters?': AttributeRestSearchFilterSchema,
    })['~standard'],
  },
  response: { '~standard': SightingSchema['~standard'] },
})

export const postSightingsAddAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })['~standard'],
  },
  response: { '~standard': SightingSchema['~standard'] },
})

export const postSightingsDeleteSightingIdHandler = defineHandler({
  param: { '~standard': type({ sightingId: SightingIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getTagsHandler = defineHandler({
  response: { '~standard': type({ 'Tag?': TagListSchema })['~standard'] },
})

export const getTagsViewTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postTagsAddHandler = defineHandler({
  json: { '~standard': TagNoIdSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postTagsDeleteTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  response: {
    '~standard': type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })['~standard'],
  },
})

export const postTagsEditTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  json: { '~standard': TagNoIdSchema['~standard'] },
  response: { '~standard': type({ 'Tag?': TagSchema })['~standard'] },
})

export const getTagsSearchTagSearchTermHandler = defineHandler({
  param: { '~standard': type({ tagSearchTerm: 'string' })['~standard'] },
  response: { '~standard': type(ExtendedTagSchema).array()['~standard'] },
})

export const getAuthKeysHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
      }),
    ).array()['~standard'],
  },
})

export const postAuthKeysHandler = defineHandler({
  json: {
    '~standard': type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'id?': AuthKeyIdSchema,
      'uuid?': UUIDSchema,
      'authkey_start?': type('string').describe(
        'Search term matching the first 4 characters of the authkey',
      ),
      'authkey_end?': type('string').describe(
        'Search term matching the last 4 characters of the authkey',
      ),
      'created?': DateRestSearchFilterSchema,
      'expiration?': DateRestSearchFilterSchema,
      'read_only?': IsReadOnlySchema,
      'user_id?': UserIdSchema,
      'comment?': 'string',
      'allowed_ips?': type('string').describe('Stringified JSON array of the IP addresses.'),
      'last_used?': DateRestSearchFilterSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
      }),
    ).array()['~standard'],
  },
})

export const postAuthKeysAddUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: UserIdSchema })['~standard'] },
  json: {
    '~standard': type({
      'uuid?': UUIDSchema,
      'read_only?': IsReadOnlySchema,
      'user_id?': UserIdSchema,
      'comment?': 'string',
      'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
    })['~standard'],
  },
  response: { '~standard': type({ 'AuthKey?': AuthKeySchema })['~standard'] },
})

export const getAuthKeysViewAuthKeyIdHandler = defineHandler({
  param: { '~standard': type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'AuthKey?': AuthKeySchema,
      'User?': type({
        'id?': UserIdSchema,
        'org_id?': type(OrganisationIdSchema).or('null'),
        'email?': 'string.email | null',
      }),
    })['~standard'],
  },
})

export const postAuthKeysEditAuthKeyIdHandler = defineHandler({
  param: { '~standard': type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) })['~standard'] },
  json: {
    '~standard': type({
      'read_only?': IsReadOnlySchema,
      'comment?': 'string',
      'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'AuthKey?': AuthKeySchema,
      'User?': type({
        'id?': UserIdSchema,
        'org_id?': type(OrganisationIdSchema).or('null'),
        'email?': 'string.email | null',
      }),
    })['~standard'],
  },
})

export const deleteAuthKeysDeleteAuthKeyIdHandler = defineHandler({
  param: { '~standard': type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getUserSettingsHandler = defineHandler({
  response: { '~standard': type(type({ 'UserSetting?': UserSettingSchema })).array()['~standard'] },
})

export const postUserSettingsHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': UserSettingIdSchema,
      'setting?': UserSettingNameSchema,
      'user_id?': UserIdSchema,
    })['~standard'],
  },
  response: { '~standard': type(type({ 'UserSetting?': UserSettingSchema })).array()['~standard'] },
})

export const getUserSettingsViewUserSettingIdHandler = defineHandler({
  param: { '~standard': type({ userSettingId: UserSettingIdSchema })['~standard'] },
  response: { '~standard': type({ 'UserSetting?': UserSettingSchema })['~standard'] },
})

export const postUserSettingsSetSettingUserIdUserSettingNameHandler = defineHandler({
  param: {
    '~standard': type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(type(DashboardUserSettingSchema).or(PublishAlertFilterUserSettingSchema)).or(
              DashboardAccessUserSettingSchema,
            ),
          ).or(HomepageUserSettingSchema),
        ).or(DefaultRestSearchParametersUserSettingSchema),
      ).or(TagNumericalValueOverrideUserSettingSchema),
    ).or(EventIndexHideColumnsUserSettingSchema)['~standard'],
  },
  response: { '~standard': type({ 'UserSetting?': UserSettingSchema })['~standard'] },
})

export const getUserSettingsGetSettingUserIdUserSettingNameHandler = defineHandler({
  param: {
    '~standard': type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'UserSetting?': UserSettingSchema })['~standard'] },
})

export const deleteUserSettingsDeleteUserSettingIdHandler = defineHandler({
  param: { '~standard': type({ userSettingId: UserSettingIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getTaxonomiesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'Taxonomy?': TaxonomySchema,
        'total_count?': type('number.integer').describe('Amount of related tags to this taxonomy.'),
        'current_count?': type('number.integer').describe(
          'Amount of active related tags to this taxonomy.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const getTaxonomiesViewTaxonomyIdHandler = defineHandler({
  param: { '~standard': type({ taxonomyId: TaxonomyIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'Taxonomy?': TaxonomySchema,
      'entries?': type(TaxonomyEntrySchema).array(),
    })['~standard'],
  },
})

export const postTaxonomiesEnableTaxonomyIdHandler = defineHandler({
  param: { '~standard': type({ taxonomyId: TaxonomyIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postTaxonomiesDisableTaxonomyIdHandler = defineHandler({
  param: { '~standard': type({ taxonomyId: TaxonomyIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const postTaxonomiesUpdateHandler = defineHandler({
  response: {
    '~standard': type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getTaxonomiesTaxonomyTagsTaxonomyIdHandler = defineHandler({
  param: { '~standard': type({ taxonomyId: TaxonomyIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'Taxonomy?': TaxonomySchema,
      'entries?': type(ExtendedTaxonomyEntrySchema).array(),
    })['~standard'],
  },
})

export const getTaxonomiesExportTaxonomyIdHandler = defineHandler({
  param: { '~standard': type({ taxonomyId: TaxonomyIdSchema })['~standard'] },
  response: {
    '~standard': type({
      'namespace?': TaxonomyNamespaceSchema,
      'description?': TaxonomyDescriptionSchema,
      'version?': 'number.integer',
      'exclusive?': 'boolean',
      'predicates?': type(TaxonomyPredicateExportSchema).array(),
      'values?': type(TaxonomyValueExportSchema).array(),
    })['~standard'],
  },
})
