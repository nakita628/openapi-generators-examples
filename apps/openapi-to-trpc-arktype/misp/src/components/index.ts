import { type, scope } from 'arktype'

export const AnalystDataIDSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AnalystDataIDSchema = typeof AnalystDataIDSchema.infer

export const AnalystDataTypeSchema = type("'Note' | 'Opinion' | 'Relationship'")

export type AnalystDataTypeSchema = typeof AnalystDataTypeSchema.infer

export const AnalystObjectTypeSchema = type(
  "'Attribute' | 'Event' | 'EventReport' | 'GalaxyCluster' | 'Galaxy' | 'Object' | 'Note' | 'Opinion' | 'Relationship' | 'Organisation' | 'SharingGroup'",
)

export type AnalystObjectTypeSchema = typeof AnalystObjectTypeSchema.infer

export const AnalystDataAuthorsSchema = type('string')

export type AnalystDataAuthorsSchema = typeof AnalystDataAuthorsSchema.infer

export const AnalystNoteNoteSchema = type('string')

export type AnalystNoteNoteSchema = typeof AnalystNoteNoteSchema.infer

export const AnalystNoteLanguageSchema = type('string').describe('RFC5646 Language code')

export type AnalystNoteLanguageSchema = typeof AnalystNoteLanguageSchema.infer

export const AnalystNoteOpinionSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
).describe(
  'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
)

export type AnalystNoteOpinionSchema = typeof AnalystNoteOpinionSchema.infer

export const UUIDSchema = type('string.uuid')

export type UUIDSchema = typeof UUIDSchema.infer

export const DistributionLevelIdSchema = type("'0' | '1' | '2' | '3' | '4' | '5'").describe(
  'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
)

export type DistributionLevelIdSchema = typeof DistributionLevelIdSchema.infer

export const SharingGroupIntIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupIntIdSchema = typeof SharingGroupIntIdSchema.infer

export const SharingGroupUuidIdSchema = type('string.uuid | null')

export type SharingGroupUuidIdSchema = typeof SharingGroupUuidIdSchema.infer

export const SharingGroupIdSchema = type(SharingGroupIntIdSchema).or(SharingGroupUuidIdSchema)

export type SharingGroupIdSchema = typeof SharingGroupIdSchema.infer

export const IsLockedSchema = type('boolean')

export type IsLockedSchema = typeof IsLockedSchema.infer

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

export type AnalystDataSchema = typeof AnalystDataSchema.infer

export const AnalystNoteSchema = type(
  type({
    'note?': AnalystNoteNoteSchema,
    'language?': AnalystNoteLanguageSchema,
    'note_type_name?': "'Note'",
  }),
).and(AnalystDataSchema)

export type AnalystNoteSchema = typeof AnalystNoteSchema.infer

export const AnalystOpinionSchema = type(
  type({
    'comment?': AnalystNoteNoteSchema,
    'opinion?': AnalystNoteOpinionSchema,
    'note_type_name?': "'Opinion'",
  }),
).and(AnalystDataSchema)

export type AnalystOpinionSchema = typeof AnalystOpinionSchema.infer

export const AnalystRelationshipSchema = type(
  type({
    'related_object_uuid?': UUIDSchema,
    'related_object_type?': AnalystObjectTypeSchema,
    'relationship_type?': 'string',
    'note_type_name?': "'Relationship'",
  }),
).and(AnalystDataSchema)

export type AnalystRelationshipSchema = typeof AnalystRelationshipSchema.infer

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

export type MinimalAnalystDataSchema = typeof MinimalAnalystDataSchema.infer

export const MinimalAnalystDataEmptySchema = type(type(type({})).array())
  .and(type('unknown[] <= 0'))
  .describe('Minimal Analyst Data')

export type MinimalAnalystDataEmptySchema = typeof MinimalAnalystDataEmptySchema.infer

export const AttributeIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AttributeIdSchema = typeof AttributeIdSchema.infer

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

export type AttributeTypeSchema = typeof AttributeTypeSchema.infer

export const AttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'),
)

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const AttributeCategorySchema = type(
  "'Internal reference' | 'Targeting data' | 'Antivirus detection' | 'Payload delivery' | 'Artifacts dropped' | 'Payload installation' | 'Persistence mechanism' | 'Network activity' | 'Payload type' | 'Attribution' | 'External analysis' | 'Financial fraud' | 'Support Tool' | 'Social network' | 'Person' | 'Other'",
)

export type AttributeCategorySchema = typeof AttributeCategorySchema.infer

export const AttributeCommentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type AttributeCommentSchema = typeof AttributeCommentSchema.infer

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUIDSchema = typeof AttributeEventUUIDSchema.infer

export const AttributeAttachmentSchema = type('string').describe(
  'base64 representation of the attachment',
)

export type AttributeAttachmentSchema = typeof AttributeAttachmentSchema.infer

export const EventIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type EventIdSchema = typeof EventIdSchema.infer

export const ObjectIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ObjectIdSchema = typeof ObjectIdSchema.infer

export const NullableObjectRelationSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
).or('null')

export type NullableObjectRelationSchema = typeof NullableObjectRelationSchema.infer

export const ToIDSSchema = type('boolean')

export type ToIDSSchema = typeof ToIDSSchema.infer

export const NullableTimestampSchema = type(type('string').and(/^\d+$|^$/)).or('null')

export type NullableTimestampSchema = typeof NullableTimestampSchema.infer

export const SoftDeletedFlagSchema = type('boolean')

export type SoftDeletedFlagSchema = typeof SoftDeletedFlagSchema.infer

export const DisableCorrelationFlagSchema = type('boolean')

export type DisableCorrelationFlagSchema = typeof DisableCorrelationFlagSchema.infer

export const NullableMicroTimestampSchema = type(type('string').and(/^\d+$|^$/)).or('null')

export type NullableMicroTimestampSchema = typeof NullableMicroTimestampSchema.infer

export const TagIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TagIdSchema = typeof TagIdSchema.infer

export const TagNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type TagNameSchema = typeof TagNameSchema.infer

export const TagColourSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'),
)

export type TagColourSchema = typeof TagColourSchema.infer

export const IsExportableSchema = type('boolean')

export type IsExportableSchema = typeof IsExportableSchema.infer

export const OrganisationIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type OrganisationIdSchema = typeof OrganisationIdSchema.infer

export const UserIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type UserIdSchema = typeof UserIdSchema.infer

export const HideTagFlagSchema = type('boolean')

export type HideTagFlagSchema = typeof HideTagFlagSchema.infer

export const TagNumericalValueSchema = type(type('string').and(/^\d+$/)).or('null')

export type TagNumericalValueSchema = typeof TagNumericalValueSchema.infer

export const IsGalaxySchema = type('boolean')

export type IsGalaxySchema = typeof IsGalaxySchema.infer

export const IsCustomGalaxySchema = type('boolean')

export type IsCustomGalaxySchema = typeof IsCustomGalaxySchema.infer

export const IsInheritedSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type IsInheritedSchema = typeof IsInheritedSchema.infer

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

export type TagNoIdSchema = typeof TagNoIdSchema.infer

export const TagSchema = type(type({ 'id?': TagIdSchema }))
  .and(TagNoIdSchema)
  .describe(
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  )

export type TagSchema = typeof TagSchema.infer

export const GalaxyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GalaxyIdSchema = typeof GalaxyIdSchema.infer

export const GalaxyNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyNameSchema = typeof GalaxyNameSchema.infer

export const GalaxyTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyTypeSchema = typeof GalaxyTypeSchema.infer

export const GalaxyDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyDescriptionSchema = typeof GalaxyDescriptionSchema.infer

export const GalaxyVersionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyVersionSchema = typeof GalaxyVersionSchema.infer

export const IconSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type IconSchema = typeof IconSchema.infer

export const GalaxyNamespaceSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyNamespaceSchema = typeof GalaxyNamespaceSchema.infer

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

export type GalaxySchema = typeof GalaxySchema.infer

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

export type AttributeNoIdSchema = typeof AttributeNoIdSchema.infer

export const AttributeSchema = type(type({ 'id?': AttributeIdSchema })).and(AttributeNoIdSchema)

export type AttributeSchema = typeof AttributeSchema.infer

export const DecayingModelSchema = type({
  'id?': type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
})

export type DecayingModelSchema = typeof DecayingModelSchema.infer

export const DecayingModelParametersSchema = type({
  'lifetime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'decay_speed?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'threshold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'default_base_score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'base_score_config?': type({}),
})

export type DecayingModelParametersSchema = typeof DecayingModelParametersSchema.infer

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

export type FullDecayingModelSchema = typeof FullDecayingModelSchema.infer

export const DecayScoreSchema = type({
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'base_score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'decayed?': 'boolean',
  'DecayingModel?': type(DecayingModelSchema).or(FullDecayingModelSchema),
})

export type DecayScoreSchema = typeof DecayScoreSchema.infer

export const DecayScoreListSchema = type(DecayScoreSchema).array()

export type DecayScoreListSchema = typeof DecayScoreListSchema.infer

export const ExtendedAttributeSchema = type(AttributeSchema).and(
  type({
    'data?': AttributeAttachmentSchema,
    'event_uuid?': UUIDSchema,
    'decay_score?': DecayScoreListSchema,
  }),
)

export type ExtendedAttributeSchema = typeof ExtendedAttributeSchema.infer

export const AttributeListSchema = type(AttributeSchema).array()

export type AttributeListSchema = typeof AttributeListSchema.infer

export const EventInfoSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type EventInfoSchema = typeof EventInfoSchema.infer

export const PublishedFlagSchema = type('boolean')

export type PublishedFlagSchema = typeof PublishedFlagSchema.infer

export const AnalysisLevelIdSchema = type("'0' | '1' | '2'").describe(
  'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
)

export type AnalysisLevelIdSchema = typeof AnalysisLevelIdSchema.infer

export const EventAttributeCountSchema = type('string').and(/^\d+$/)

export type EventAttributeCountSchema = typeof EventAttributeCountSchema.infer

export const EventProposalEmailLockSchema = type('boolean')

export type EventProposalEmailLockSchema = typeof EventProposalEmailLockSchema.infer

export const ThreatLevelIdSchema = type("'1' | '2' | '3' | '4'").describe(
  'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
)

export type ThreatLevelIdSchema = typeof ThreatLevelIdSchema.infer

export const TimestampSchema = type('string').and(/^\d+$/)

export type TimestampSchema = typeof TimestampSchema.infer

export const ExtendsUUIDSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
).or('null')

export type ExtendsUUIDSchema = typeof ExtendsUUIDSchema.infer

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

export type EventNoIdSchema = typeof EventNoIdSchema.infer

export const EventSchema = type(type({ 'id?': EventIdSchema })).and(EventNoIdSchema)

export type EventSchema = typeof EventSchema.infer

export const ObjectNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'),
)

export type ObjectNameSchema = typeof ObjectNameSchema.infer

export const ObjectMetaCategorySchema = type('string')

export type ObjectMetaCategorySchema = typeof ObjectMetaCategorySchema.infer

export const ObjectDescriptionSchema = type('string')

export type ObjectDescriptionSchema = typeof ObjectDescriptionSchema.infer

export const ObjectTemplateVersionSchema = type('string').and(/^\d+$/)

export type ObjectTemplateVersionSchema = typeof ObjectTemplateVersionSchema.infer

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

export type ObjectSchema = typeof ObjectSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagListSchema = typeof TagListSchema.infer

export const AttributeRestSearchListItemSchema = type(ExtendedAttributeSchema).and(
  type({ 'Event?': EventSchema, 'Object?': ObjectSchema, 'Tag?': TagListSchema }),
)

export type AttributeRestSearchListItemSchema = typeof AttributeRestSearchListItemSchema.infer

export const AttributeRestSearchListSchema = type(AttributeRestSearchListItemSchema).array()

export type AttributeRestSearchListSchema = typeof AttributeRestSearchListSchema.infer

export const AttributeStatisticsResponseSchema = type({}).describe(
  'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
)

export type AttributeStatisticsResponseSchema = typeof AttributeStatisticsResponseSchema.infer

export const DescribeAttributeTypesResponseSchema = type({
  'sane_defaults?': type({}),
  'types?': type(AttributeTypeSchema).array(),
  'categories?': type(AttributeCategorySchema).array(),
  'category_type_mappings?': type({}),
}).describe('Lists available attribute types, default categories and category-type mappings.')

export type DescribeAttributeTypesResponseSchema = typeof DescribeAttributeTypesResponseSchema.infer

export const PageSearchFilterSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 | null',
)

export type PageSearchFilterSchema = typeof PageSearchFilterSchema.infer

export const LimitSearchFilterSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
).describe(
  "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
)

export type LimitSearchFilterSchema = typeof LimitSearchFilterSchema.infer

export const OrganisationNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type OrganisationNameSchema = typeof OrganisationNameSchema.infer

export const TagsRestSearchFilterSchema = type('string[] | null')

export type TagsRestSearchFilterSchema = typeof TagsRestSearchFilterSchema.infer

export const SearchAllRestSearchFilterSchema = type('string').describe(
  'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
)

export type SearchAllRestSearchFilterSchema = typeof SearchAllRestSearchFilterSchema.infer

export const DateRestSearchFilterSchema = type('string | null').describe(
  'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
)

export type DateRestSearchFilterSchema = typeof DateRestSearchFilterSchema.infer

export const LastRestSearchFilterSchema = type('number.integer | string | null').describe(
  'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
)

export type LastRestSearchFilterSchema = typeof LastRestSearchFilterSchema.infer

export const WithAttachmentsRestSearchFilterSchema = type('boolean').describe(
  'Extends the response with the base64 representation of the attachment, if there is one',
)

export type WithAttachmentsRestSearchFilterSchema =
  typeof WithAttachmentsRestSearchFilterSchema.infer

export const EnforceWarninglistRestSearchFilterSchema = type('boolean | null').describe(
  'Should the warning list be enforced. Adds blocked field for matching attributes',
)

export type EnforceWarninglistRestSearchFilterSchema =
  typeof EnforceWarninglistRestSearchFilterSchema.infer

export const ToIDSRestSearchFlagSchema = type('boolean | null')

export type ToIDSRestSearchFlagSchema = typeof ToIDSRestSearchFlagSchema.infer

export const SoftDeletedFlagValuesToIncludeSchema = type('boolean').describe(
  'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
)

export type SoftDeletedFlagValuesToIncludeSchema = typeof SoftDeletedFlagValuesToIncludeSchema.infer

export const SharingGroupIDRestSearchFilterSchema = type('unknown | null').describe(
  'Sharing group ID(s), either as single string or list of IDs',
)

export type SharingGroupIDRestSearchFilterSchema = typeof SharingGroupIDRestSearchFilterSchema.infer

export const DecayingModelRestSearchFilterSchema = type('string').describe(
  'Specify the decaying model from which the decaying score should be calculated',
)

export type DecayingModelRestSearchFilterSchema = typeof DecayingModelRestSearchFilterSchema.infer

export const DecayingModelScoreRestSearchFilterSchema = type('string').describe(
  'An alias to override on-the-fly the threshold of the decaying model',
)

export type DecayingModelScoreRestSearchFilterSchema =
  typeof DecayingModelScoreRestSearchFilterSchema.infer

export const IncludeEventUUIDRestSearchFlagSchema = type('boolean').describe(
  'Include matching eventUuids in the response',
)

export type IncludeEventUUIDRestSearchFlagSchema = typeof IncludeEventUUIDRestSearchFlagSchema.infer

export const IncludeEventTagsRestSearchFlagSchema = type('boolean').describe(
  'Include tags of matching events in the response',
)

export type IncludeEventTagsRestSearchFlagSchema = typeof IncludeEventTagsRestSearchFlagSchema.infer

export const IncludeProposalsRestSearchFlagSchema = type('boolean').describe(
  'Include proposals of matching events in the response',
)

export type IncludeProposalsRestSearchFlagSchema = typeof IncludeProposalsRestSearchFlagSchema.infer

export const RequestedAttributesRestSearchFilterSchema = type('string[]').describe(
  'List of properties that will be selected in the CSV export',
)

export type RequestedAttributesRestSearchFilterSchema =
  typeof RequestedAttributesRestSearchFilterSchema.infer

export const IncludeContextRestSearchFlagSchema = type('boolean | null').describe(
  'Adds events context fields in the CSV export',
)

export type IncludeContextRestSearchFlagSchema = typeof IncludeContextRestSearchFlagSchema.infer

export const HeaderlessRestSearchFlagSchema = type('boolean | null').describe(
  'Removes header in the CSV export',
)

export type HeaderlessRestSearchFlagSchema = typeof HeaderlessRestSearchFlagSchema.infer

export const IncludeWarninglistHitsRestSearchFlagSchema = type('boolean | null')

export type IncludeWarninglistHitsRestSearchFlagSchema =
  typeof IncludeWarninglistHitsRestSearchFlagSchema.infer

export const AttackGalaxyRestSearchFilterSchema = type('string | null')

export type AttackGalaxyRestSearchFilterSchema = typeof AttackGalaxyRestSearchFilterSchema.infer

export const ObjectRelationRestSearchFilterSchema = type('string | null').describe(
  'Filter by the attribute object relation value',
)

export type ObjectRelationRestSearchFilterSchema = typeof ObjectRelationRestSearchFilterSchema.infer

export const IncludeSightingDbRestSearchFlagSchema = type('boolean | null').describe(
  'Extend response with Sightings DB results if the module is enabled',
)

export type IncludeSightingDbRestSearchFlagSchema =
  typeof IncludeSightingDbRestSearchFlagSchema.infer

export const IncludeCorrelationsRestSearchFlagSchema = type('boolean | null')

export type IncludeCorrelationsRestSearchFlagSchema =
  typeof IncludeCorrelationsRestSearchFlagSchema.infer

export const IncludeDecayScoreRestSearchFlagSchema = type('boolean').describe(
  'Include all enabled decaying score',
)

export type IncludeDecayScoreRestSearchFlagSchema =
  typeof IncludeDecayScoreRestSearchFlagSchema.infer

export const IncludeFullModelRestSearchFlagSchema = type('boolean').describe(
  'Include all model information of matching events in the response',
)

export type IncludeFullModelRestSearchFlagSchema = typeof IncludeFullModelRestSearchFlagSchema.infer

export const ExcludeDecayedRestSearchFlagSchema = type('boolean').describe(
  'Should the decayed elements by excluded',
)

export type ExcludeDecayedRestSearchFlagSchema = typeof ExcludeDecayedRestSearchFlagSchema.infer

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

export type AttributesRestSearchReturnFormatSchema =
  typeof AttributesRestSearchReturnFormatSchema.infer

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

export type AttributeRestSearchFilterSchema = typeof AttributeRestSearchFilterSchema.infer

export const EventOrganisationSchema = type({
  'id?': OrganisationIdSchema,
  'name?': OrganisationNameSchema,
  'uuid?': UUIDSchema,
})

export type EventOrganisationSchema = typeof EventOrganisationSchema.infer

export const EventTagIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type EventTagIdSchema = typeof EventTagIdSchema.infer

export const IsLocalSchema = type('boolean')

export type IsLocalSchema = typeof IsLocalSchema.infer

export const EventTagSchema = type({
  'id?': EventTagIdSchema,
  'event_id?': EventIdSchema,
  'tag_id?': TagIdSchema,
  'local?': IsLocalSchema,
  'Tag?': TagSchema,
})

export type EventTagSchema = typeof EventTagSchema.infer

export const EventTagListSchema = type(EventTagSchema).array()

export type EventTagListSchema = typeof EventTagListSchema.infer

export const EventReportIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type EventReportIdSchema = typeof EventReportIdSchema.infer

export const EventReportNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type EventReportNameSchema = typeof EventReportNameSchema.infer

export const EventReportValueSchema = type('string')

export type EventReportValueSchema = typeof EventReportValueSchema.infer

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

export type EventReportNoIdSchema = typeof EventReportNoIdSchema.infer

export const EventReportSchema = type(type({ 'id?': EventReportIdSchema })).and(
  EventReportNoIdSchema,
)

export type EventReportSchema = typeof EventReportSchema.infer

export const FeedIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type FeedIdSchema = typeof FeedIdSchema.infer

export const FeedNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type FeedNameSchema = typeof FeedNameSchema.infer

export const FeedProviderSchema = type('string')

export type FeedProviderSchema = typeof FeedProviderSchema.infer

export const FeedUrlSchema = type('string')

export type FeedUrlSchema = typeof FeedUrlSchema.infer

export const FeedRulesSchema = type('string | null').describe('Stringified JSON filter rules.')

export type FeedRulesSchema = typeof FeedRulesSchema.infer

export const FeedEnabledFlagSchema = type('boolean')

export type FeedEnabledFlagSchema = typeof FeedEnabledFlagSchema.infer

export const IsDefaultSchema = type('boolean')

export type IsDefaultSchema = typeof IsDefaultSchema.infer

export const FeedSourceFormatSchema = type("'1' | 'csv' | 'freetext' | 'misp'")

export type FeedSourceFormatSchema = typeof FeedSourceFormatSchema.infer

export const FeedFixedEventSchema = type('boolean').describe(
  'target_event option might be considered',
)

export type FeedFixedEventSchema = typeof FeedFixedEventSchema.infer

export const FeedDeltaMergeFlagSchema = type('boolean').describe(
  'Merge attributes (only add new attribute, remove revoked attributes)',
)

export type FeedDeltaMergeFlagSchema = typeof FeedDeltaMergeFlagSchema.infer

export const FeedOverrideIDSFlagSchema = type('boolean').describe(
  'The IDS flags will be set to Off for this feed',
)

export type FeedOverrideIDSFlagSchema = typeof FeedOverrideIDSFlagSchema.infer

export const FeedSettingsSchema = type('string | null')

export type FeedSettingsSchema = typeof FeedSettingsSchema.infer

export const FeedInputSourceSchema = type("'local' | 'network'").describe(
  'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
)

export type FeedInputSourceSchema = typeof FeedInputSourceSchema.infer

export const FeedDeleteLocalFileFlagSchema = type('boolean').describe(
  'The IDS flags will be set to Off for this feed',
)

export type FeedDeleteLocalFileFlagSchema = typeof FeedDeleteLocalFileFlagSchema.infer

export const FeedLookupVisibleFlagSchema = type('boolean').describe(
  'The lookup will not be visible in the feed correlation',
)

export type FeedLookupVisibleFlagSchema = typeof FeedLookupVisibleFlagSchema.infer

export const FeedHeadersSchema = type('string | null').describe(
  'Headers to be passed with the requests. All separated by \n',
)

export type FeedHeadersSchema = typeof FeedHeadersSchema.infer

export const FeedCachingEnabledFlagSchema = type('boolean').describe('The feed is cached')

export type FeedCachingEnabledFlagSchema = typeof FeedCachingEnabledFlagSchema.infer

export const FeedForceToIDSFlagSchema = type('boolean').describe(
  'The IDS flags will be set to On for this feed',
)

export type FeedForceToIDSFlagSchema = typeof FeedForceToIDSFlagSchema.infer

export const FeedCacheTimestampSchema = type(type(TimestampSchema).or('boolean')).or('null')

export type FeedCacheTimestampSchema = typeof FeedCacheTimestampSchema.infer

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

export type FeedNoIdSchema = typeof FeedNoIdSchema.infer

export const FeedSchema = type(type({ 'id?': FeedIdSchema })).and(FeedNoIdSchema)

export type FeedSchema = typeof FeedSchema.infer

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

export type ExtendedEventSchema = typeof ExtendedEventSchema.infer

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

export type EditedEventSchema = typeof EditedEventSchema.infer

export const SlimEventSchema = type({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  'orgc_uuid?': UUIDSchema,
})

export type SlimEventSchema = typeof SlimEventSchema.infer

export const EventListSchema = type(EventSchema).array()

export type EventListSchema = typeof EventListSchema.infer

export const ExtendedEventListSchema = type(ExtendedEventSchema).array()

export type ExtendedEventListSchema = typeof ExtendedEventListSchema.infer

export const SlimEventListSchema = type(SlimEventSchema).array()

export type SlimEventListSchema = typeof SlimEventListSchema.infer

export const EventRestSearchListSchema = type(
  type({ 'Event?': type(ExtendedEventSchema).and(SlimEventSchema) }),
).array()

export type EventRestSearchListSchema = typeof EventRestSearchListSchema.infer

export const ObjectRelationSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ObjectRelationSchema = typeof ObjectRelationSchema.infer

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

export type ExtendedObjectSchema = typeof ExtendedObjectSchema.infer

export const ObjectTemplateIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ObjectTemplateIdSchema = typeof ObjectTemplateIdSchema.infer

export const ObjectRestSearchListSchema = type({ 'Object?': ObjectSchema })

export type ObjectRestSearchListSchema = typeof ObjectRestSearchListSchema.infer

export const IncludeAllTagsRestSearchFilterSchema = type('boolean').describe(
  'Include also exportable tags',
)

export type IncludeAllTagsRestSearchFilterSchema = typeof IncludeAllTagsRestSearchFilterSchema.infer

export const AllowProposalBlockingRestSearchFlagSchema = type('boolean').describe(
  'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
)

export type AllowProposalBlockingRestSearchFlagSchema =
  typeof AllowProposalBlockingRestSearchFlagSchema.infer

export const MetadataRestSearchFilterSchema = type('boolean | null').describe(
  'Will only return the metadata of the given query scope, contained data is omitted.',
)

export type MetadataRestSearchFilterSchema = typeof MetadataRestSearchFilterSchema.infer

export const ObjectsRestSearchReturnFormatSchema = type("'json'").describe(
  'Format of the response payload',
)

export type ObjectsRestSearchReturnFormatSchema = typeof ObjectsRestSearchReturnFormatSchema.infer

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

export type ObjectRestSearchFilterSchema = typeof ObjectRestSearchFilterSchema.infer

export const SightingIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type SightingIdSchema = typeof SightingIdSchema.infer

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

export type SightingSchema = typeof SightingSchema.infer

export const GalaxyClusterIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GalaxyClusterIdSchema = typeof GalaxyClusterIdSchema.infer

export const GalaxyClusterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyClusterValueSchema = typeof GalaxyClusterValueSchema.infer

export const GalaxyClusterTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyClusterTypeSchema = typeof GalaxyClusterTypeSchema.infer

export const GalaxyClusterDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyClusterDescriptionSchema = typeof GalaxyClusterDescriptionSchema.infer

export const GalaxyClusterSourceSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyClusterSourceSchema = typeof GalaxyClusterSourceSchema.infer

export const GalaxyClusterAuthorsSchema = type('string[]')

export type GalaxyClusterAuthorsSchema = typeof GalaxyClusterAuthorsSchema.infer

export const GalaxyClusterVersionSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
).or('null')

export type GalaxyClusterVersionSchema = typeof GalaxyClusterVersionSchema.infer

export const GalaxyElementIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GalaxyElementIdSchema = typeof GalaxyElementIdSchema.infer

export const GalaxyElementKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GalaxyElementKeySchema = typeof GalaxyElementKeySchema.infer

export const GalaxyElementValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type GalaxyElementValueSchema = typeof GalaxyElementValueSchema.infer

export const GalaxyElementSchema = type({
  'id?': GalaxyElementIdSchema,
  'galaxy_cluster_id?': GalaxyClusterIdSchema,
  'key?': GalaxyElementKeySchema,
  'value?': GalaxyElementValueSchema,
})

export type GalaxyElementSchema = typeof GalaxyElementSchema.infer

export const GalaxyElementListSchema = type(GalaxyElementSchema).array()

export type GalaxyElementListSchema = typeof GalaxyElementListSchema.infer

export const GalaxyClusterRelationListSchema = type(GalaxyElementSchema).array()

export type GalaxyClusterRelationListSchema = typeof GalaxyClusterRelationListSchema.infer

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

export type GalaxyClusterNoIdSchema = typeof GalaxyClusterNoIdSchema.infer

export const GalaxyClusterNoIdWithGalaxySchema = type(GalaxyClusterNoIdSchema).and(
  type({ 'Galaxy?': type({ 'uuid?': UUIDSchema }) }),
)

export type GalaxyClusterNoIdWithGalaxySchema = typeof GalaxyClusterNoIdWithGalaxySchema.infer

export const GalaxyClusterSchema = type(type({ 'id?': GalaxyClusterIdSchema }))
  .and(GalaxyClusterNoIdSchema)
  .describe(
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  )

export type GalaxyClusterSchema = typeof GalaxyClusterSchema.infer

export const OrganisationTypeSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
).or('null')

export type OrganisationTypeSchema = typeof OrganisationTypeSchema.infer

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

export type OrganisationNoIdSchema = typeof OrganisationNoIdSchema.infer

export const OrganisationSchema = type(type({ 'id?': OrganisationIdSchema })).and(
  OrganisationNoIdSchema,
)

export type OrganisationSchema = typeof OrganisationSchema.infer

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

export type ExtendedGalaxyClusterSchema = typeof ExtendedGalaxyClusterSchema.infer

export const ExtendedGalaxySchema = type({
  'Galaxy?': GalaxySchema,
  'GalaxyCluster?': type(GalaxyClusterSchema).array(),
}).describe("A galaxy with it's galaxy cluster details.")

export type ExtendedGalaxySchema = typeof ExtendedGalaxySchema.infer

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

export type GalaxyMispFormatSchema = typeof GalaxyMispFormatSchema.infer

export const GalaxyValueSearchFilterSchema = type('string').describe(
  'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
)

export type GalaxyValueSearchFilterSchema = typeof GalaxyValueSearchFilterSchema.infer

export const ImportGalaxyClusterItemSchema = type({
  'GalaxyCluster?': GalaxyClusterNoIdWithGalaxySchema,
})

export type ImportGalaxyClusterItemSchema = typeof ImportGalaxyClusterItemSchema.infer

export const TagCollectionIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TagCollectionIdSchema = typeof TagCollectionIdSchema.infer

export const TaxonomyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TaxonomyIdSchema = typeof TaxonomyIdSchema.infer

export const TaxonomyNamespaceSchema = type('string')

export type TaxonomyNamespaceSchema = typeof TaxonomyNamespaceSchema.infer

export const TaxonomyDescriptionSchema = type('string')

export type TaxonomyDescriptionSchema = typeof TaxonomyDescriptionSchema.infer

export const TaxonomyVersionSchema = type('string').and(/^\d+$/)

export type TaxonomyVersionSchema = typeof TaxonomyVersionSchema.infer

export const TaxonomySchema = type({
  'id?': TaxonomyIdSchema,
  'namespace?': TaxonomyNamespaceSchema,
  'description?': TaxonomyDescriptionSchema,
  'version?': TaxonomyVersionSchema,
  'enabled?': 'boolean',
  'exclusive?': 'boolean',
  'required?': 'boolean',
})

export type TaxonomySchema = typeof TaxonomySchema.infer

export const TaxonomyPredicateIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type TaxonomyPredicateIdSchema = typeof TaxonomyPredicateIdSchema.infer

export const TaxonomyPredicateValueSchema = type('string')

export type TaxonomyPredicateValueSchema = typeof TaxonomyPredicateValueSchema.infer

export const TaxonomyPredicateExpandedSchema = type('string')

export type TaxonomyPredicateExpandedSchema = typeof TaxonomyPredicateExpandedSchema.infer

export const TaxonomyPredicateDescriptionSchema = type('string')

export type TaxonomyPredicateDescriptionSchema = typeof TaxonomyPredicateDescriptionSchema.infer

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

export type TaxonomyPredicateSchema = typeof TaxonomyPredicateSchema.infer

export const ExtendedTagSchema = type({
  'Tag?': TagSchema,
  'Taxonomy?': TaxonomySchema,
  'TaxonomyPredicate?': TaxonomyPredicateSchema,
  'GalaxyCluster?': GalaxyClusterSchema,
})

export type ExtendedTagSchema = typeof ExtendedTagSchema.infer

export const TaxonomyPredicateExportSchema = type({
  'value?': TaxonomyPredicateValueSchema,
  'expanded?': TaxonomyPredicateExpandedSchema,
})

export type TaxonomyPredicateExportSchema = typeof TaxonomyPredicateExportSchema.infer

export const TaxonomyEntryExportSchema = type({
  'value?': 'string',
  'expanded?': 'string',
  'description?': 'string',
})

export type TaxonomyEntryExportSchema = typeof TaxonomyEntryExportSchema.infer

export const TaxonomyValueExportSchema = type({
  'predicate?': TaxonomyPredicateValueSchema,
  'entry?': type(TaxonomyEntryExportSchema).array(),
})

export type TaxonomyValueExportSchema = typeof TaxonomyValueExportSchema.infer

export const TaxonomyEntrySchema = type({
  'tag?': TagNameSchema,
  'expanded?': 'string',
  'description?': 'string',
  'exclusive_predicate?': 'boolean',
  'existing_tag?': 'boolean',
})

export type TaxonomyEntrySchema = typeof TaxonomyEntrySchema.infer

export const ServerIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ServerIdSchema = typeof ServerIdSchema.infer

export const RoleIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type RoleIdSchema = typeof RoleIdSchema.infer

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

export type UserNoIdSchema = typeof UserNoIdSchema.infer

export const ExtendedTaxonomyEntrySchema = type(UserNoIdSchema).and(
  type({ 'events?': 'number', 'attributes?': 'number' }),
)

export type ExtendedTaxonomyEntrySchema = typeof ExtendedTaxonomyEntrySchema.infer

export const DashboardUserSettingSchema = type({
  'widget?': 'string',
  'position?': type({
    'x?': type('string').and(/^\d+$/),
    'y?': type('string').and(/^\d+$/),
    'width?': type('string').and(/^\d+$/),
    'height?': type('string').and(/^\d+$/),
  }),
})

export type DashboardUserSettingSchema = typeof DashboardUserSettingSchema.infer

export const PublishAlertFilterUserSettingSchema = type({})

export type PublishAlertFilterUserSettingSchema = typeof PublishAlertFilterUserSettingSchema.infer

export const DashboardAccessUserSettingSchema = type('boolean')

export type DashboardAccessUserSettingSchema = typeof DashboardAccessUserSettingSchema.infer

export const HomepageUserSettingSchema = type({ 'path?': 'string' })

export type HomepageUserSettingSchema = typeof HomepageUserSettingSchema.infer

export const DefaultRestSearchParametersUserSettingSchema = type({})

export type DefaultRestSearchParametersUserSettingSchema =
  typeof DefaultRestSearchParametersUserSettingSchema.infer

export const TagNumericalValueOverrideUserSettingSchema = type({})

export type TagNumericalValueOverrideUserSettingSchema =
  typeof TagNumericalValueOverrideUserSettingSchema.infer

export const EventIndexHideColumnsUserSettingSchema = type('string[]')

export type EventIndexHideColumnsUserSettingSchema =
  typeof EventIndexHideColumnsUserSettingSchema.infer

export const UserSettingIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type UserSettingIdSchema = typeof UserSettingIdSchema.infer

export const UserSettingNameSchema = type(
  "'publish_alert_filter' | 'dashboard_access' | 'dashboard' | 'homepage' | 'default_restsearch_parameters' | 'tag_numerical_value_override' | 'event_index_hide_columns'",
)

export type UserSettingNameSchema = typeof UserSettingNameSchema.infer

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

export type UserSettingSchema = typeof UserSettingSchema.infer

export const ViewUserSettingsSchema = type({
  'publish_alert_filter?': PublishAlertFilterUserSettingSchema,
  'dashboard_access?': DashboardAccessUserSettingSchema,
  'dashboard?': type(DashboardUserSettingSchema).array(),
  'homepage?': HomepageUserSettingSchema,
  'default_restsearch_parameters?': DefaultRestSearchParametersUserSettingSchema,
  'tag_numerical_value_override?': TagNumericalValueOverrideUserSettingSchema,
  'event_index_hide_columns?': EventIndexHideColumnsUserSettingSchema,
})

export type ViewUserSettingsSchema = typeof ViewUserSettingsSchema.infer

export const UserSchema = type(type({ 'id?': UserIdSchema })).and(UserNoIdSchema)

export type UserSchema = typeof UserSchema.infer

export const RoleNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type RoleNameSchema = typeof RoleNameSchema.infer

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

export type RoleSchema = typeof RoleSchema.infer

export const ExtendedUserSchema = type(UserSchema).and(
  type({ 'User?': UserSchema, 'Role?': RoleSchema, 'UserSetting?': ViewUserSettingsSchema }),
)

export type ExtendedUserSchema = typeof ExtendedUserSchema.infer

export const UserListItemSchema = type({
  'User?': UserSchema,
  'Role?': RoleSchema,
  'Organisation?': type({ 'id?': OrganisationIdSchema, 'name?': OrganisationNameSchema }),
})

export type UserListItemSchema = typeof UserListItemSchema.infer

export const UserListSchema = type(UserListItemSchema).array()

export type UserListSchema = typeof UserListSchema.infer

export const OrganisationListItemSchema = type({ 'Organisation?': OrganisationSchema })

export type OrganisationListItemSchema = typeof OrganisationListItemSchema.infer

export const OrganisationListSchema = type(OrganisationListItemSchema).array()

export type OrganisationListSchema = typeof OrganisationListSchema.infer

export const ServerNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ServerNameSchema = typeof ServerNameSchema.infer

export const AuthKeyRawSchema = type('string').narrow(
  (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
)

export type AuthKeyRawSchema = typeof AuthKeyRawSchema.infer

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

export type ServerNoIdSchema = typeof ServerNoIdSchema.infer

export const ServerSchema = type(type({ 'id?': ServerIdSchema })).and(ServerNoIdSchema)

export type ServerSchema = typeof ServerSchema.infer

export const ServerListItemSchema = type({
  'Server?': ServerSchema,
  'Organisation?': OrganisationSchema,
  'RemoteOrg?': OrganisationSchema,
  'User?': type(UserSchema).array(),
})

export type ServerListItemSchema = typeof ServerListItemSchema.infer

export const ServerListSchema = type(ServerListItemSchema).array()

export type ServerListSchema = typeof ServerListSchema.infer

export const PhpServerSettingSchema = type({
  'explanation?': 'string',
  'recommended?': 'number.integer | string',
  'unit?': 'string',
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | string',
})

export type PhpServerSettingSchema = typeof PhpServerSettingSchema.infer

export const ServerPackageVersionSchema = type({
  'version?': 'string',
  'expected?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
})

export type ServerPackageVersionSchema = typeof ServerPackageVersionSchema.infer

export const DatabaseTableDiagnosticsSchema = type({
  'used?': 'string',
  'reclaimable?': 'string',
  'table?': 'string',
})

export type DatabaseTableDiagnosticsSchema = typeof DatabaseTableDiagnosticsSchema.infer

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

export type MispSettingSchema = typeof MispSettingSchema.infer

export const WorkerSchema = type({
  'pid?': 'number.integer',
  'user?': 'string',
  'alive?': 'boolean',
  'correct_user?': 'boolean',
  'ok?': 'boolean',
})

export type WorkerSchema = typeof WorkerSchema.infer

export const WorkersStatusSchema = type({
  'ok?': 'boolean',
  'workers?': type(WorkerSchema).array(),
  'jobCount?': 'number.integer | null',
})

export type WorkersStatusSchema = typeof WorkersStatusSchema.infer

export const UpdateServerResultItemSchema = type({
  'input?': 'string',
  'output?': 'string[]',
  'status?': 'number.integer',
})

export type UpdateServerResultItemSchema = typeof UpdateServerResultItemSchema.infer

export const WarninglistIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type WarninglistIdSchema = typeof WarninglistIdSchema.infer

export const WarninglistEntrySchema = type({
  'id?': type('string').and(/^\d+$/),
  'value?': 'string',
  'warninglist_id?': WarninglistIdSchema,
})

export type WarninglistEntrySchema = typeof WarninglistEntrySchema.infer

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

export type WarninglistSchema = typeof WarninglistSchema.infer

export const WarninglistsIdFilterSchema = type(WarninglistIdSchema).or(
  type(WarninglistIdSchema).array(),
)

export type WarninglistsIdFilterSchema = typeof WarninglistsIdFilterSchema.infer

export const WarninglistsNameFilterSchema = type('string | string[]')

export type WarninglistsNameFilterSchema = typeof WarninglistsNameFilterSchema.infer

export const NoticelistIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type NoticelistIdSchema = typeof NoticelistIdSchema.infer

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

export type NoticelistEntrySchema = typeof NoticelistEntrySchema.infer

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

export type NoticelistSchema = typeof NoticelistSchema.infer

export const SharingGroupServerIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupServerIdSchema = typeof SharingGroupServerIdSchema.infer

export const SharingGroupOrganisationIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupOrganisationIdSchema = typeof SharingGroupOrganisationIdSchema.infer

export const SharingGroupNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type SharingGroupNameSchema = typeof SharingGroupNameSchema.infer

export const SharingGroupDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type SharingGroupDescriptionSchema = typeof SharingGroupDescriptionSchema.infer

export const SharingGroupReleasabilitySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type SharingGroupReleasabilitySchema = typeof SharingGroupReleasabilitySchema.infer

export const SharingGroupBlueprintIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
).or('null')

export type SharingGroupBlueprintIdSchema = typeof SharingGroupBlueprintIdSchema.infer

export const SlimSharingGroupNoIdSchema = type({
  'uuid?': UUIDSchema,
  'name?': SharingGroupNameSchema,
  'description?': SharingGroupDescriptionSchema,
  'releasability?': SharingGroupReleasabilitySchema,
  'local?': 'boolean',
  'active?': 'boolean',
  'org_count?': type('string').and(/^\d+$/),
})

export type SlimSharingGroupNoIdSchema = typeof SlimSharingGroupNoIdSchema.infer

export const SlimSharingGroupSchema = type(type({ 'id?': SharingGroupIdSchema })).and(
  SlimSharingGroupNoIdSchema,
)

export type SlimSharingGroupSchema = typeof SlimSharingGroupSchema.infer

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

export type SharingGroupNoIdSchema = typeof SharingGroupNoIdSchema.infer

export const SharingGroupSchema = type(type({ 'id?': SharingGroupIdSchema })).and(
  SharingGroupNoIdSchema,
)

export type SharingGroupSchema = typeof SharingGroupSchema.infer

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

export type SharingGroupOrganisationSchema = typeof SharingGroupOrganisationSchema.infer

export const SharingGroupServerSchema = type({
  'all_orgs?': 'boolean',
  'server_id?': ServerIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'Server?': type({ 'id?': ServerIdSchema, 'name?': ServerNameSchema }),
})

export type SharingGroupServerSchema = typeof SharingGroupServerSchema.infer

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

export type SharingGroupListItemSchema = typeof SharingGroupListItemSchema.infer

export const SharingGroupBlueprintEditSchema = type({
  'name?': 'string',
  'rules?': type('string').describe(
    'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
  ),
})

export type SharingGroupBlueprintEditSchema = typeof SharingGroupBlueprintEditSchema.infer

export const SharingGroupBlueprintAddSchema = type({
  'SharingGroupBlueprint?': type(SharingGroupBlueprintEditSchema).and(
    type({ 'sharing_group_id?': SharingGroupIntIdSchema }),
  ),
})

export type SharingGroupBlueprintAddSchema = typeof SharingGroupBlueprintAddSchema.infer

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

export type FullSharingGroupBlueprintSchema = typeof FullSharingGroupBlueprintSchema.infer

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

export type LogActionTypeSchema = typeof LogActionTypeSchema.infer

export const LogIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type LogIdSchema = typeof LogIdSchema.infer

export const LogTitleSchema = type('string')

export type LogTitleSchema = typeof LogTitleSchema.infer

export const LogChangeSchema = type('string')

export type LogChangeSchema = typeof LogChangeSchema.infer

export const LogDescriptionSchema = type('string')

export type LogDescriptionSchema = typeof LogDescriptionSchema.infer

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

export type ModelNameSchema = typeof ModelNameSchema.infer

export const ModelIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ModelIdSchema = typeof ModelIdSchema.infer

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

export type LogSchema = typeof LogSchema.infer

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

export type EnrichModulesListSchema = typeof EnrichModulesListSchema.infer

export const MicroTimestampSchema = type('string').and(/^\d+$/)

export type MicroTimestampSchema = typeof MicroTimestampSchema.infer

export const ExtendingRestSearchFlagSchema = type('boolean').describe(
  'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
)

export type ExtendingRestSearchFlagSchema = typeof ExtendingRestSearchFlagSchema.infer

export const ExtendedRestSearchFlagSchema = type('boolean').describe(
  'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
)

export type ExtendedRestSearchFlagSchema = typeof ExtendedRestSearchFlagSchema.infer

export const LocalSchema = type('0 | 1')

export type LocalSchema = typeof LocalSchema.infer

export const IsReadOnlySchema = type('boolean')

export type IsReadOnlySchema = typeof IsReadOnlySchema.infer

export const SortSearchFieldSchema = type('string | null').describe(
  'Field to be used to sort the result',
)

export type SortSearchFieldSchema = typeof SortSearchFieldSchema.infer

export const DirectionSearchFieldSchema = type("'asc' | 'desc' | null").describe(
  'Sort direction of the result',
)

export type DirectionSearchFieldSchema = typeof DirectionSearchFieldSchema.infer

export const DateIntervalRestSearchFilterSchema = type(type(DateRestSearchFilterSchema).array())
  .and(type('unknown[] == 2'))
  .describe('Interval described by two dates')

export type DateIntervalRestSearchFilterSchema = typeof DateIntervalRestSearchFilterSchema.infer

export const ExcludeLocalTagsRestSearchFilterSchema = type('boolean | null').describe(
  'Exclude local tags from the export',
)

export type ExcludeLocalTagsRestSearchFilterSchema =
  typeof ExcludeLocalTagsRestSearchFilterSchema.infer

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilterSchema = typeof ModelOverridesRestSearchFilterSchema.infer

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

export type EventsRestSearchReturnFormatSchema = typeof EventsRestSearchReturnFormatSchema.infer

export const AuthKeyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AuthKeyIdSchema = typeof AuthKeyIdSchema.infer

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

export type AuthKeySchema = typeof AuthKeySchema.infer

export const ApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' })

export type ApiErrorSchema = typeof ApiErrorSchema.infer

export const UnauthorizedApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' })

export type UnauthorizedApiErrorSchema = typeof UnauthorizedApiErrorSchema.infer

export const NotFoundApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' })

export type NotFoundApiErrorSchema = typeof NotFoundApiErrorSchema.infer

export const NotFoundUserTotpDeleteErrorSchema = type({
  name: 'string',
  message: 'string',
  url: 'string',
})

export type NotFoundUserTotpDeleteErrorSchema = typeof NotFoundUserTotpDeleteErrorSchema.infer

export const CollectionIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type CollectionIdSchema = typeof CollectionIdSchema.infer

export const CollectionElementIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type CollectionElementIdSchema = typeof CollectionElementIdSchema.infer

export const CollectionTypeSchema = type(
  "'campaign' | 'intrusion_set' | 'named_threat' | 'other' | 'research'",
)

export type CollectionTypeSchema = typeof CollectionTypeSchema.infer

export const CollectionDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'),
)

export type CollectionDescriptionSchema = typeof CollectionDescriptionSchema.infer

export const BaseCollectionSchema = type({
  'type?': CollectionTypeSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
  ),
  'description?': CollectionDescriptionSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
})

export type BaseCollectionSchema = typeof BaseCollectionSchema.infer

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

export type CollectionAddEditSchema = typeof CollectionAddEditSchema.infer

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

export type CollectionFullNoElementsSchema = typeof CollectionFullNoElementsSchema.infer

export const CollectionElementDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'),
)

export type CollectionElementDescriptionSchema = typeof CollectionElementDescriptionSchema.infer

export const CollectionElementSchema = type({
  'id?': CollectionElementIdSchema,
  'uuid?': UUIDSchema,
  'collection_id?': CollectionIdSchema,
  'element_uuid?': UUIDSchema,
  'element_type?': "'Event' | 'GalaxyCluster'",
  'description?': CollectionElementDescriptionSchema,
})

export type CollectionElementSchema = typeof CollectionElementSchema.infer

export const CollectionElementListSchema = type(CollectionElementSchema).array()

export type CollectionElementListSchema = typeof CollectionElementListSchema.infer

export const CollectionFullSchema = type(
  type({ 'CollectionElement?': CollectionElementListSchema }),
).and(CollectionFullNoElementsSchema)

export type CollectionFullSchema = typeof CollectionFullSchema.infer
