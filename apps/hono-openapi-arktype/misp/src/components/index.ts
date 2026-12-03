import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnalystDataIDSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'AnalystDataID' })

export type AnalystDataID = typeof AnalystDataIDSchema.infer

export const AnalystDataTypeSchema = type("'Note' | 'Opinion' | 'Relationship'").configure({
  ref: 'AnalystDataType',
})

export type AnalystDataType = typeof AnalystDataTypeSchema.infer

export const AnalystObjectTypeSchema = type(
  "'Attribute' | 'Event' | 'EventReport' | 'GalaxyCluster' | 'Galaxy' | 'Object' | 'Note' | 'Opinion' | 'Relationship' | 'Organisation' | 'SharingGroup'",
).configure({ ref: 'AnalystObjectType' })

export type AnalystObjectType = typeof AnalystObjectTypeSchema.infer

export const AnalystDataAuthorsSchema = type('string').configure({ ref: 'AnalystDataAuthors' })

export type AnalystDataAuthors = typeof AnalystDataAuthorsSchema.infer

export const AnalystNoteNoteSchema = type('string').configure({ ref: 'AnalystNoteNote' })

export type AnalystNoteNote = typeof AnalystNoteNoteSchema.infer

export const AnalystNoteLanguageSchema = type('string')
  .describe('RFC5646 Language code')
  .configure({ ref: 'AnalystNoteLanguage' })

export type AnalystNoteLanguage = typeof AnalystNoteLanguageSchema.infer

export const AnalystNoteOpinionSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
)
  .describe(
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
  )
  .configure({ ref: 'AnalystNoteOpinion' })

export type AnalystNoteOpinion = typeof AnalystNoteOpinionSchema.infer

export const UUIDSchema = type('string.uuid').configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const DistributionLevelIdSchema = type("'0' | '1' | '2' | '3' | '4' | '5'")
  .describe(
    'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
  )
  .configure({ ref: 'DistributionLevelId' })

export type DistributionLevelId = typeof DistributionLevelIdSchema.infer

export const SharingGroupIntIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
)
  .or('null')
  .configure({ ref: 'SharingGroupIntId' })

export type SharingGroupIntId = typeof SharingGroupIntIdSchema.infer

export const SharingGroupUuidIdSchema = type('string.uuid | null').configure({
  ref: 'SharingGroupUuidId',
})

export type SharingGroupUuidId = typeof SharingGroupUuidIdSchema.infer

export const SharingGroupIdSchema = type(SharingGroupIntIdSchema)
  .or(SharingGroupUuidIdSchema)
  .configure({ ref: 'SharingGroupId' })

export type SharingGroupId = typeof SharingGroupIdSchema.infer

export const IsLockedSchema = type('boolean').configure({ ref: 'IsLocked' })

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
}).configure({ ref: 'AnalystData' })

export type AnalystData = typeof AnalystDataSchema.infer

export const AnalystNoteSchema = type(
  type({
    'note?': AnalystNoteNoteSchema,
    'language?': AnalystNoteLanguageSchema,
    'note_type_name?': "'Note'",
  }),
)
  .and(AnalystDataSchema)
  .configure({ ref: 'AnalystNote' })

export type AnalystNote = typeof AnalystNoteSchema.infer

export const AnalystOpinionSchema = type(
  type({
    'comment?': AnalystNoteNoteSchema,
    'opinion?': AnalystNoteOpinionSchema,
    'note_type_name?': "'Opinion'",
  }),
)
  .and(AnalystDataSchema)
  .configure({ ref: 'AnalystOpinion' })

export type AnalystOpinion = typeof AnalystOpinionSchema.infer

export const AnalystRelationshipSchema = type(
  type({
    'related_object_uuid?': UUIDSchema,
    'related_object_type?': AnalystObjectTypeSchema,
    'relationship_type?': 'string',
    'note_type_name?': "'Relationship'",
  }),
)
  .and(AnalystDataSchema)
  .configure({ ref: 'AnalystRelationship' })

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
})
  .describe('Minimal Analyst Data (notes, opinions and relationships).')
  .configure({ ref: 'MinimalAnalystData' })

export type MinimalAnalystData = typeof MinimalAnalystDataSchema.infer

export const MinimalAnalystDataEmptySchema = type(type(type({})).array())
  .and(type('unknown[] <= 0'))
  .describe('Minimal Analyst Data')
  .configure({ ref: 'MinimalAnalystDataEmpty' })

export type MinimalAnalystDataEmpty = typeof MinimalAnalystDataEmptySchema.infer

export const AttributeIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'AttributeId' })

export type AttributeId = typeof AttributeIdSchema.infer

export const AttributeTypeSchema = type
  .enumerated(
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
  .configure({ ref: 'AttributeType' })

export type AttributeType = typeof AttributeTypeSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'))
  .configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributeCategorySchema = type(
  "'Internal reference' | 'Targeting data' | 'Antivirus detection' | 'Payload delivery' | 'Artifacts dropped' | 'Payload installation' | 'Persistence mechanism' | 'Network activity' | 'Payload type' | 'Attribution' | 'External analysis' | 'Financial fraud' | 'Support Tool' | 'Social network' | 'Person' | 'Other'",
).configure({ ref: 'AttributeCategory' })

export type AttributeCategory = typeof AttributeCategorySchema.infer

export const AttributeCommentSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'AttributeComment' })

export type AttributeComment = typeof AttributeCommentSchema.infer

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = typeof AttributeEventUUIDSchema.infer

export const AttributeAttachmentSchema = type('string')
  .describe('base64 representation of the attachment')
  .configure({ ref: 'AttributeAttachment' })

export type AttributeAttachment = typeof AttributeAttachmentSchema.infer

export const EventIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'EventId' })

export type EventId = typeof EventIdSchema.infer

export const ObjectIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'ObjectId' })

export type ObjectId = typeof ObjectIdSchema.infer

export const NullableObjectRelationSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
)
  .or('null')
  .configure({ ref: 'NullableObjectRelation' })

export type NullableObjectRelation = typeof NullableObjectRelationSchema.infer

export const ToIDSSchema = type('boolean').configure({ ref: 'ToIDS' })

export type ToIDS = typeof ToIDSSchema.infer

export const NullableTimestampSchema = type(type('string').and(/^\d+$|^$/))
  .or('null')
  .configure({ ref: 'NullableTimestamp' })

export type NullableTimestamp = typeof NullableTimestampSchema.infer

export const SoftDeletedFlagSchema = type('boolean').configure({ ref: 'SoftDeletedFlag' })

export type SoftDeletedFlag = typeof SoftDeletedFlagSchema.infer

export const DisableCorrelationFlagSchema = type('boolean').configure({
  ref: 'DisableCorrelationFlag',
})

export type DisableCorrelationFlag = typeof DisableCorrelationFlagSchema.infer

export const NullableMicroTimestampSchema = type(type('string').and(/^\d+$|^$/))
  .or('null')
  .configure({ ref: 'NullableMicroTimestamp' })

export type NullableMicroTimestamp = typeof NullableMicroTimestampSchema.infer

export const TagIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'TagId' })

export type TagId = typeof TagIdSchema.infer

export const TagNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'TagName' })

export type TagName = typeof TagNameSchema.infer

export const TagColourSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
  .configure({ ref: 'TagColour' })

export type TagColour = typeof TagColourSchema.infer

export const IsExportableSchema = type('boolean').configure({ ref: 'IsExportable' })

export type IsExportable = typeof IsExportableSchema.infer

export const OrganisationIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'OrganisationId' })

export type OrganisationId = typeof OrganisationIdSchema.infer

export const UserIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'UserId' })

export type UserId = typeof UserIdSchema.infer

export const HideTagFlagSchema = type('boolean').configure({ ref: 'HideTagFlag' })

export type HideTagFlag = typeof HideTagFlagSchema.infer

export const TagNumericalValueSchema = type(type('string').and(/^\d+$/))
  .or('null')
  .configure({ ref: 'TagNumericalValue' })

export type TagNumericalValue = typeof TagNumericalValueSchema.infer

export const IsGalaxySchema = type('boolean').configure({ ref: 'IsGalaxy' })

export type IsGalaxy = typeof IsGalaxySchema.infer

export const IsCustomGalaxySchema = type('boolean').configure({ ref: 'IsCustomGalaxy' })

export type IsCustomGalaxy = typeof IsCustomGalaxySchema.infer

export const IsInheritedSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).configure({ ref: 'IsInherited' })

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
}).configure({ ref: 'TagNoId' })

export type TagNoId = typeof TagNoIdSchema.infer

export const TagSchema = type(type({ 'id?': TagIdSchema }))
  .and(TagNoIdSchema)
  .describe(
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const GalaxyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'GalaxyId' })

export type GalaxyId = typeof GalaxyIdSchema.infer

export const GalaxyNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyName' })

export type GalaxyName = typeof GalaxyNameSchema.infer

export const GalaxyTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyType' })

export type GalaxyType = typeof GalaxyTypeSchema.infer

export const GalaxyDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'GalaxyDescription' })

export type GalaxyDescription = typeof GalaxyDescriptionSchema.infer

export const GalaxyVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyVersion' })

export type GalaxyVersion = typeof GalaxyVersionSchema.infer

export const IconSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Icon' })

export type Icon = typeof IconSchema.infer

export const GalaxyNamespaceSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyNamespace' })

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
}).configure({ ref: 'Galaxy' })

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
}).configure({ ref: 'AttributeNoId' })

export type AttributeNoId = typeof AttributeNoIdSchema.infer

export const AttributeSchema = type(type({ 'id?': AttributeIdSchema }))
  .and(AttributeNoIdSchema)
  .configure({ ref: 'Attribute' })

export type Attribute = typeof AttributeSchema.infer

export const DecayingModelSchema = type({
  'id?': type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
}).configure({ ref: 'DecayingModel' })

export type DecayingModel = typeof DecayingModelSchema.infer

export const DecayingModelParametersSchema = type({
  'lifetime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'decay_speed?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'threshold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'default_base_score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'base_score_config?': type({}),
}).configure({ ref: 'DecayingModelParameters' })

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
})
  .describe('Present if the `includeFullModel` flag was set to *true* in the rest search request')
  .configure({ ref: 'FullDecayingModel' })

export type FullDecayingModel = typeof FullDecayingModelSchema.infer

export const DecayScoreSchema = type({
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'base_score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'decayed?': 'boolean',
  'DecayingModel?': type(DecayingModelSchema).or(FullDecayingModelSchema),
}).configure({ ref: 'DecayScore' })

export type DecayScore = typeof DecayScoreSchema.infer

export const DecayScoreListSchema = type(DecayScoreSchema)
  .array()
  .configure({ ref: 'DecayScoreList' })

export type DecayScoreList = typeof DecayScoreListSchema.infer

export const ExtendedAttributeSchema = type(AttributeSchema)
  .and(
    type({
      'data?': AttributeAttachmentSchema,
      'event_uuid?': UUIDSchema,
      'decay_score?': DecayScoreListSchema,
    }),
  )
  .configure({ ref: 'ExtendedAttribute' })

export type ExtendedAttribute = typeof ExtendedAttributeSchema.infer

export const AttributeListSchema = type(AttributeSchema).array().configure({ ref: 'AttributeList' })

export type AttributeList = typeof AttributeListSchema.infer

export const EventInfoSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'EventInfo' })

export type EventInfo = typeof EventInfoSchema.infer

export const PublishedFlagSchema = type('boolean').configure({ ref: 'PublishedFlag' })

export type PublishedFlag = typeof PublishedFlagSchema.infer

export const AnalysisLevelIdSchema = type("'0' | '1' | '2'")
  .describe(
    'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  )
  .configure({ ref: 'AnalysisLevelId' })

export type AnalysisLevelId = typeof AnalysisLevelIdSchema.infer

export const EventAttributeCountSchema = type('string')
  .and(/^\d+$/)
  .configure({ ref: 'EventAttributeCount' })

export type EventAttributeCount = typeof EventAttributeCountSchema.infer

export const EventProposalEmailLockSchema = type('boolean').configure({
  ref: 'EventProposalEmailLock',
})

export type EventProposalEmailLock = typeof EventProposalEmailLockSchema.infer

export const ThreatLevelIdSchema = type("'1' | '2' | '3' | '4'")
  .describe(
    'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  )
  .configure({ ref: 'ThreatLevelId' })

export type ThreatLevelId = typeof ThreatLevelIdSchema.infer

export const TimestampSchema = type('string').and(/^\d+$/).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const ExtendsUUIDSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
)
  .or('null')
  .configure({ ref: 'ExtendsUUID' })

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
}).configure({ ref: 'EventNoId' })

export type EventNoId = typeof EventNoIdSchema.infer

export const EventSchema = type(type({ 'id?': EventIdSchema }))
  .and(EventNoIdSchema)
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const ObjectNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'))
  .configure({ ref: 'ObjectName' })

export type ObjectName = typeof ObjectNameSchema.infer

export const ObjectMetaCategorySchema = type('string').configure({ ref: 'ObjectMetaCategory' })

export type ObjectMetaCategory = typeof ObjectMetaCategorySchema.infer

export const ObjectDescriptionSchema = type('string').configure({ ref: 'ObjectDescription' })

export type ObjectDescription = typeof ObjectDescriptionSchema.infer

export const ObjectTemplateVersionSchema = type('string')
  .and(/^\d+$/)
  .configure({ ref: 'ObjectTemplateVersion' })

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
}).configure({ ref: 'Object' })

export type Object = typeof ObjectSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const AttributeRestSearchListItemSchema = type(ExtendedAttributeSchema)
  .and(type({ 'Event?': EventSchema, 'Object?': ObjectSchema, 'Tag?': TagListSchema }))
  .configure({ ref: 'AttributeRestSearchListItem' })

export type AttributeRestSearchListItem = typeof AttributeRestSearchListItemSchema.infer

export const AttributeRestSearchListSchema = type(AttributeRestSearchListItemSchema)
  .array()
  .configure({ ref: 'AttributeRestSearchList' })

export type AttributeRestSearchList = typeof AttributeRestSearchListSchema.infer

export const AttributeStatisticsResponseSchema = type({})
  .describe(
    'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
  )
  .configure({ ref: 'AttributeStatisticsResponse' })

export type AttributeStatisticsResponse = typeof AttributeStatisticsResponseSchema.infer

export const DescribeAttributeTypesResponseSchema = type({
  'sane_defaults?': type({}),
  'types?': type(AttributeTypeSchema).array(),
  'categories?': type(AttributeCategorySchema).array(),
  'category_type_mappings?': type({}),
})
  .describe('Lists available attribute types, default categories and category-type mappings.')
  .configure({ ref: 'DescribeAttributeTypesResponse' })

export type DescribeAttributeTypesResponse = typeof DescribeAttributeTypesResponseSchema.infer

export const PageSearchFilterSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 | null',
).configure({ ref: 'PageSearchFilter' })

export type PageSearchFilter = typeof PageSearchFilterSchema.infer

export const LimitSearchFilterSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
)
  .describe(
    "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  )
  .configure({ ref: 'LimitSearchFilter' })

export type LimitSearchFilter = typeof LimitSearchFilterSchema.infer

export const OrganisationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'OrganisationName' })

export type OrganisationName = typeof OrganisationNameSchema.infer

export const TagsRestSearchFilterSchema = type('string[] | null').configure({
  ref: 'TagsRestSearchFilter',
})

export type TagsRestSearchFilter = typeof TagsRestSearchFilterSchema.infer

export const SearchAllRestSearchFilterSchema = type('string')
  .describe(
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
  )
  .configure({ ref: 'SearchAllRestSearchFilter' })

export type SearchAllRestSearchFilter = typeof SearchAllRestSearchFilterSchema.infer

export const DateRestSearchFilterSchema = type('string | null')
  .describe(
    'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  )
  .configure({ ref: 'DateRestSearchFilter' })

export type DateRestSearchFilter = typeof DateRestSearchFilterSchema.infer

export const LastRestSearchFilterSchema = type('number.integer | string | null')
  .describe(
    'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  )
  .configure({ ref: 'LastRestSearchFilter' })

export type LastRestSearchFilter = typeof LastRestSearchFilterSchema.infer

export const WithAttachmentsRestSearchFilterSchema = type('boolean')
  .describe(
    'Extends the response with the base64 representation of the attachment, if there is one',
  )
  .configure({ ref: 'WithAttachmentsRestSearchFilter' })

export type WithAttachmentsRestSearchFilter = typeof WithAttachmentsRestSearchFilterSchema.infer

export const EnforceWarninglistRestSearchFilterSchema = type('boolean | null')
  .describe('Should the warning list be enforced. Adds blocked field for matching attributes')
  .configure({ ref: 'EnforceWarninglistRestSearchFilter' })

export type EnforceWarninglistRestSearchFilter =
  typeof EnforceWarninglistRestSearchFilterSchema.infer

export const ToIDSRestSearchFlagSchema = type('boolean | null').configure({
  ref: 'ToIDSRestSearchFlag',
})

export type ToIDSRestSearchFlag = typeof ToIDSRestSearchFlagSchema.infer

export const SoftDeletedFlagValuesToIncludeSchema = type('boolean')
  .describe(
    'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
  )
  .configure({ ref: 'SoftDeletedFlagValuesToInclude' })

export type SoftDeletedFlagValuesToInclude = typeof SoftDeletedFlagValuesToIncludeSchema.infer

export const SharingGroupIDRestSearchFilterSchema = type('unknown | null')
  .describe('Sharing group ID(s), either as single string or list of IDs')
  .configure({ ref: 'SharingGroupIDRestSearchFilter' })

export type SharingGroupIDRestSearchFilter = typeof SharingGroupIDRestSearchFilterSchema.infer

export const DecayingModelRestSearchFilterSchema = type('string')
  .describe('Specify the decaying model from which the decaying score should be calculated')
  .configure({ ref: 'DecayingModelRestSearchFilter' })

export type DecayingModelRestSearchFilter = typeof DecayingModelRestSearchFilterSchema.infer

export const DecayingModelScoreRestSearchFilterSchema = type('string')
  .describe('An alias to override on-the-fly the threshold of the decaying model')
  .configure({ ref: 'DecayingModelScoreRestSearchFilter' })

export type DecayingModelScoreRestSearchFilter =
  typeof DecayingModelScoreRestSearchFilterSchema.infer

export const IncludeEventUUIDRestSearchFlagSchema = type('boolean')
  .describe('Include matching eventUuids in the response')
  .configure({ ref: 'IncludeEventUUIDRestSearchFlag' })

export type IncludeEventUUIDRestSearchFlag = typeof IncludeEventUUIDRestSearchFlagSchema.infer

export const IncludeEventTagsRestSearchFlagSchema = type('boolean')
  .describe('Include tags of matching events in the response')
  .configure({ ref: 'IncludeEventTagsRestSearchFlag' })

export type IncludeEventTagsRestSearchFlag = typeof IncludeEventTagsRestSearchFlagSchema.infer

export const IncludeProposalsRestSearchFlagSchema = type('boolean')
  .describe('Include proposals of matching events in the response')
  .configure({ ref: 'IncludeProposalsRestSearchFlag' })

export type IncludeProposalsRestSearchFlag = typeof IncludeProposalsRestSearchFlagSchema.infer

export const RequestedAttributesRestSearchFilterSchema = type('string[]')
  .describe('List of properties that will be selected in the CSV export')
  .configure({ ref: 'RequestedAttributesRestSearchFilter' })

export type RequestedAttributesRestSearchFilter =
  typeof RequestedAttributesRestSearchFilterSchema.infer

export const IncludeContextRestSearchFlagSchema = type('boolean | null')
  .describe('Adds events context fields in the CSV export')
  .configure({ ref: 'IncludeContextRestSearchFlag' })

export type IncludeContextRestSearchFlag = typeof IncludeContextRestSearchFlagSchema.infer

export const HeaderlessRestSearchFlagSchema = type('boolean | null')
  .describe('Removes header in the CSV export')
  .configure({ ref: 'HeaderlessRestSearchFlag' })

export type HeaderlessRestSearchFlag = typeof HeaderlessRestSearchFlagSchema.infer

export const IncludeWarninglistHitsRestSearchFlagSchema = type('boolean | null').configure({
  ref: 'IncludeWarninglistHitsRestSearchFlag',
})

export type IncludeWarninglistHitsRestSearchFlag =
  typeof IncludeWarninglistHitsRestSearchFlagSchema.infer

export const AttackGalaxyRestSearchFilterSchema = type('string | null').configure({
  ref: 'AttackGalaxyRestSearchFilter',
})

export type AttackGalaxyRestSearchFilter = typeof AttackGalaxyRestSearchFilterSchema.infer

export const ObjectRelationRestSearchFilterSchema = type('string | null')
  .describe('Filter by the attribute object relation value')
  .configure({ ref: 'ObjectRelationRestSearchFilter' })

export type ObjectRelationRestSearchFilter = typeof ObjectRelationRestSearchFilterSchema.infer

export const IncludeSightingDbRestSearchFlagSchema = type('boolean | null')
  .describe('Extend response with Sightings DB results if the module is enabled')
  .configure({ ref: 'IncludeSightingDbRestSearchFlag' })

export type IncludeSightingDbRestSearchFlag = typeof IncludeSightingDbRestSearchFlagSchema.infer

export const IncludeCorrelationsRestSearchFlagSchema = type('boolean | null').configure({
  ref: 'IncludeCorrelationsRestSearchFlag',
})

export type IncludeCorrelationsRestSearchFlag = typeof IncludeCorrelationsRestSearchFlagSchema.infer

export const IncludeDecayScoreRestSearchFlagSchema = type('boolean')
  .describe('Include all enabled decaying score')
  .configure({ ref: 'IncludeDecayScoreRestSearchFlag' })

export type IncludeDecayScoreRestSearchFlag = typeof IncludeDecayScoreRestSearchFlagSchema.infer

export const IncludeFullModelRestSearchFlagSchema = type('boolean')
  .describe('Include all model information of matching events in the response')
  .configure({ ref: 'IncludeFullModelRestSearchFlag' })

export type IncludeFullModelRestSearchFlag = typeof IncludeFullModelRestSearchFlagSchema.infer

export const ExcludeDecayedRestSearchFlagSchema = type('boolean')
  .describe('Should the decayed elements by excluded')
  .configure({ ref: 'ExcludeDecayedRestSearchFlag' })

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
  .configure({ ref: 'AttributesRestSearchReturnFormat' })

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
}).configure({ ref: 'AttributeRestSearchFilter' })

export type AttributeRestSearchFilter = typeof AttributeRestSearchFilterSchema.infer

export const EventOrganisationSchema = type({
  'id?': OrganisationIdSchema,
  'name?': OrganisationNameSchema,
  'uuid?': UUIDSchema,
}).configure({ ref: 'EventOrganisation' })

export type EventOrganisation = typeof EventOrganisationSchema.infer

export const EventTagIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'EventTagId' })

export type EventTagId = typeof EventTagIdSchema.infer

export const IsLocalSchema = type('boolean').configure({ ref: 'IsLocal' })

export type IsLocal = typeof IsLocalSchema.infer

export const EventTagSchema = type({
  'id?': EventTagIdSchema,
  'event_id?': EventIdSchema,
  'tag_id?': TagIdSchema,
  'local?': IsLocalSchema,
  'Tag?': TagSchema,
}).configure({ ref: 'EventTag' })

export type EventTag = typeof EventTagSchema.infer

export const EventTagListSchema = type(EventTagSchema).array().configure({ ref: 'EventTagList' })

export type EventTagList = typeof EventTagListSchema.infer

export const EventReportIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'EventReportId' })

export type EventReportId = typeof EventReportIdSchema.infer

export const EventReportNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'EventReportName' })

export type EventReportName = typeof EventReportNameSchema.infer

export const EventReportValueSchema = type('string').configure({ ref: 'EventReportValue' })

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
}).configure({ ref: 'EventReportNoId' })

export type EventReportNoId = typeof EventReportNoIdSchema.infer

export const EventReportSchema = type(type({ 'id?': EventReportIdSchema }))
  .and(EventReportNoIdSchema)
  .configure({ ref: 'EventReport' })

export type EventReport = typeof EventReportSchema.infer

export const FeedIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'FeedId' })

export type FeedId = typeof FeedIdSchema.infer

export const FeedNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'FeedName' })

export type FeedName = typeof FeedNameSchema.infer

export const FeedProviderSchema = type('string').configure({ ref: 'FeedProvider' })

export type FeedProvider = typeof FeedProviderSchema.infer

export const FeedUrlSchema = type('string').configure({ ref: 'FeedUrl' })

export type FeedUrl = typeof FeedUrlSchema.infer

export const FeedRulesSchema = type('string | null')
  .describe('Stringified JSON filter rules.')
  .configure({ ref: 'FeedRules' })

export type FeedRules = typeof FeedRulesSchema.infer

export const FeedEnabledFlagSchema = type('boolean').configure({ ref: 'FeedEnabledFlag' })

export type FeedEnabledFlag = typeof FeedEnabledFlagSchema.infer

export const IsDefaultSchema = type('boolean').configure({ ref: 'IsDefault' })

export type IsDefault = typeof IsDefaultSchema.infer

export const FeedSourceFormatSchema = type("'1' | 'csv' | 'freetext' | 'misp'").configure({
  ref: 'FeedSourceFormat',
})

export type FeedSourceFormat = typeof FeedSourceFormatSchema.infer

export const FeedFixedEventSchema = type('boolean')
  .describe('target_event option might be considered')
  .configure({ ref: 'FeedFixedEvent' })

export type FeedFixedEvent = typeof FeedFixedEventSchema.infer

export const FeedDeltaMergeFlagSchema = type('boolean')
  .describe('Merge attributes (only add new attribute, remove revoked attributes)')
  .configure({ ref: 'FeedDeltaMergeFlag' })

export type FeedDeltaMergeFlag = typeof FeedDeltaMergeFlagSchema.infer

export const FeedOverrideIDSFlagSchema = type('boolean')
  .describe('The IDS flags will be set to Off for this feed')
  .configure({ ref: 'FeedOverrideIDSFlag' })

export type FeedOverrideIDSFlag = typeof FeedOverrideIDSFlagSchema.infer

export const FeedSettingsSchema = type('string | null').configure({ ref: 'FeedSettings' })

export type FeedSettings = typeof FeedSettingsSchema.infer

export const FeedInputSourceSchema = type("'local' | 'network'")
  .describe(
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
  )
  .configure({ ref: 'FeedInputSource' })

export type FeedInputSource = typeof FeedInputSourceSchema.infer

export const FeedDeleteLocalFileFlagSchema = type('boolean')
  .describe('The IDS flags will be set to Off for this feed')
  .configure({ ref: 'FeedDeleteLocalFileFlag' })

export type FeedDeleteLocalFileFlag = typeof FeedDeleteLocalFileFlagSchema.infer

export const FeedLookupVisibleFlagSchema = type('boolean')
  .describe('The lookup will not be visible in the feed correlation')
  .configure({ ref: 'FeedLookupVisibleFlag' })

export type FeedLookupVisibleFlag = typeof FeedLookupVisibleFlagSchema.infer

export const FeedHeadersSchema = type('string | null')
  .describe('Headers to be passed with the requests. All separated by \n')
  .configure({ ref: 'FeedHeaders' })

export type FeedHeaders = typeof FeedHeadersSchema.infer

export const FeedCachingEnabledFlagSchema = type('boolean')
  .describe('The feed is cached')
  .configure({ ref: 'FeedCachingEnabledFlag' })

export type FeedCachingEnabledFlag = typeof FeedCachingEnabledFlagSchema.infer

export const FeedForceToIDSFlagSchema = type('boolean')
  .describe('The IDS flags will be set to On for this feed')
  .configure({ ref: 'FeedForceToIDSFlag' })

export type FeedForceToIDSFlag = typeof FeedForceToIDSFlagSchema.infer

export const FeedCacheTimestampSchema = type(type(TimestampSchema).or('boolean'))
  .or('null')
  .configure({ ref: 'FeedCacheTimestamp' })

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
}).configure({ ref: 'FeedNoId' })

export type FeedNoId = typeof FeedNoIdSchema.infer

export const FeedSchema = type(type({ 'id?': FeedIdSchema }))
  .and(FeedNoIdSchema)
  .configure({ ref: 'Feed' })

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
})
  .export()
  .ExtendedEventSchema.configure({ ref: 'ExtendedEvent' })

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
}).configure({ ref: 'EditedEvent' })

export type EditedEvent = typeof EditedEventSchema.infer

export const SlimEventSchema = type({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  'orgc_uuid?': UUIDSchema,
}).configure({ ref: 'SlimEvent' })

export type SlimEvent = typeof SlimEventSchema.infer

export const EventListSchema = type(EventSchema).array().configure({ ref: 'EventList' })

export type EventList = typeof EventListSchema.infer

export const ExtendedEventListSchema = type(ExtendedEventSchema)
  .array()
  .configure({ ref: 'ExtendedEventList' })

export type ExtendedEventList = typeof ExtendedEventListSchema.infer

export const SlimEventListSchema = type(SlimEventSchema).array().configure({ ref: 'SlimEventList' })

export type SlimEventList = typeof SlimEventListSchema.infer

export const EventRestSearchListSchema = type(
  type({ 'Event?': type(ExtendedEventSchema).and(SlimEventSchema) }),
)
  .array()
  .configure({ ref: 'EventRestSearchList' })

export type EventRestSearchList = typeof EventRestSearchListSchema.infer

export const ObjectRelationSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ObjectRelation' })

export type ObjectRelation = typeof ObjectRelationSchema.infer

export const ExtendedObjectSchema = type(ObjectSchema)
  .and(
    type({
      'Event?': type({
        'id?': EventIdSchema,
        'info?': EventInfoSchema,
        'org_id?': OrganisationIdSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    }),
  )
  .configure({ ref: 'ExtendedObject' })

export type ExtendedObject = typeof ExtendedObjectSchema.infer

export const ObjectTemplateIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'ObjectTemplateId' })

export type ObjectTemplateId = typeof ObjectTemplateIdSchema.infer

export const ObjectRestSearchListSchema = type({ 'Object?': ObjectSchema }).configure({
  ref: 'ObjectRestSearchList',
})

export type ObjectRestSearchList = typeof ObjectRestSearchListSchema.infer

export const IncludeAllTagsRestSearchFilterSchema = type('boolean')
  .describe('Include also exportable tags')
  .configure({ ref: 'IncludeAllTagsRestSearchFilter' })

export type IncludeAllTagsRestSearchFilter = typeof IncludeAllTagsRestSearchFilterSchema.infer

export const AllowProposalBlockingRestSearchFlagSchema = type('boolean')
  .describe(
    'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
  )
  .configure({ ref: 'AllowProposalBlockingRestSearchFlag' })

export type AllowProposalBlockingRestSearchFlag =
  typeof AllowProposalBlockingRestSearchFlagSchema.infer

export const MetadataRestSearchFilterSchema = type('boolean | null')
  .describe('Will only return the metadata of the given query scope, contained data is omitted.')
  .configure({ ref: 'MetadataRestSearchFilter' })

export type MetadataRestSearchFilter = typeof MetadataRestSearchFilterSchema.infer

export const ObjectsRestSearchReturnFormatSchema = type("'json'")
  .describe('Format of the response payload')
  .configure({ ref: 'ObjectsRestSearchReturnFormat' })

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
}).configure({ ref: 'ObjectRestSearchFilter' })

export type ObjectRestSearchFilter = typeof ObjectRestSearchFilterSchema.infer

export const SightingIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'SightingId' })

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
}).configure({ ref: 'Sighting' })

export type Sighting = typeof SightingSchema.infer

export const GalaxyClusterIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'GalaxyClusterId' })

export type GalaxyClusterId = typeof GalaxyClusterIdSchema.infer

export const GalaxyClusterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'GalaxyClusterValue' })

export type GalaxyClusterValue = typeof GalaxyClusterValueSchema.infer

export const GalaxyClusterTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyClusterType' })

export type GalaxyClusterType = typeof GalaxyClusterTypeSchema.infer

export const GalaxyClusterDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'GalaxyClusterDescription' })

export type GalaxyClusterDescription = typeof GalaxyClusterDescriptionSchema.infer

export const GalaxyClusterSourceSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyClusterSource' })

export type GalaxyClusterSource = typeof GalaxyClusterSourceSchema.infer

export const GalaxyClusterAuthorsSchema = type('string[]').configure({
  ref: 'GalaxyClusterAuthors',
})

export type GalaxyClusterAuthors = typeof GalaxyClusterAuthorsSchema.infer

export const GalaxyClusterVersionSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
)
  .or('null')
  .configure({ ref: 'GalaxyClusterVersion' })

export type GalaxyClusterVersion = typeof GalaxyClusterVersionSchema.infer

export const GalaxyElementIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'GalaxyElementId' })

export type GalaxyElementId = typeof GalaxyElementIdSchema.infer

export const GalaxyElementKeySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GalaxyElementKey' })

export type GalaxyElementKey = typeof GalaxyElementKeySchema.infer

export const GalaxyElementValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'GalaxyElementValue' })

export type GalaxyElementValue = typeof GalaxyElementValueSchema.infer

export const GalaxyElementSchema = type({
  'id?': GalaxyElementIdSchema,
  'galaxy_cluster_id?': GalaxyClusterIdSchema,
  'key?': GalaxyElementKeySchema,
  'value?': GalaxyElementValueSchema,
}).configure({ ref: 'GalaxyElement' })

export type GalaxyElement = typeof GalaxyElementSchema.infer

export const GalaxyElementListSchema = type(GalaxyElementSchema)
  .array()
  .configure({ ref: 'GalaxyElementList' })

export type GalaxyElementList = typeof GalaxyElementListSchema.infer

export const GalaxyClusterRelationListSchema = type(GalaxyElementSchema)
  .array()
  .configure({ ref: 'GalaxyClusterRelationList' })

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
}).configure({ ref: 'GalaxyClusterNoId' })

export type GalaxyClusterNoId = typeof GalaxyClusterNoIdSchema.infer

export const GalaxyClusterNoIdWithGalaxySchema = type(GalaxyClusterNoIdSchema)
  .and(type({ 'Galaxy?': type({ 'uuid?': UUIDSchema }) }))
  .configure({ ref: 'GalaxyClusterNoIdWithGalaxy' })

export type GalaxyClusterNoIdWithGalaxy = typeof GalaxyClusterNoIdWithGalaxySchema.infer

export const GalaxyClusterSchema = type(type({ 'id?': GalaxyClusterIdSchema }))
  .and(GalaxyClusterNoIdSchema)
  .describe(
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  )
  .configure({ ref: 'GalaxyCluster' })

export type GalaxyCluster = typeof GalaxyClusterSchema.infer

export const OrganisationTypeSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
)
  .or('null')
  .configure({ ref: 'OrganisationType' })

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
}).configure({ ref: 'OrganisationNoId' })

export type OrganisationNoId = typeof OrganisationNoIdSchema.infer

export const OrganisationSchema = type(type({ 'id?': OrganisationIdSchema }))
  .and(OrganisationNoIdSchema)
  .configure({ ref: 'Organisation' })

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
  .configure({ ref: 'ExtendedGalaxyCluster' })

export type ExtendedGalaxyCluster = typeof ExtendedGalaxyClusterSchema.infer

export const ExtendedGalaxySchema = type({
  'Galaxy?': GalaxySchema,
  'GalaxyCluster?': type(GalaxyClusterSchema).array(),
})
  .describe("A galaxy with it's galaxy cluster details.")
  .configure({ ref: 'ExtendedGalaxy' })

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
})
  .describe('Galaxy and clusters representation in misp-galaxy format.')
  .configure({ ref: 'GalaxyMispFormat' })

export type GalaxyMispFormat = typeof GalaxyMispFormatSchema.infer

export const GalaxyValueSearchFilterSchema = type('string')
  .describe(
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
  )
  .configure({ ref: 'GalaxyValueSearchFilter' })

export type GalaxyValueSearchFilter = typeof GalaxyValueSearchFilterSchema.infer

export const ImportGalaxyClusterItemSchema = type({
  'GalaxyCluster?': GalaxyClusterNoIdWithGalaxySchema,
}).configure({ ref: 'ImportGalaxyClusterItem' })

export type ImportGalaxyClusterItem = typeof ImportGalaxyClusterItemSchema.infer

export const TagCollectionIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'TagCollectionId' })

export type TagCollectionId = typeof TagCollectionIdSchema.infer

export const TaxonomyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'TaxonomyId' })

export type TaxonomyId = typeof TaxonomyIdSchema.infer

export const TaxonomyNamespaceSchema = type('string').configure({ ref: 'TaxonomyNamespace' })

export type TaxonomyNamespace = typeof TaxonomyNamespaceSchema.infer

export const TaxonomyDescriptionSchema = type('string').configure({ ref: 'TaxonomyDescription' })

export type TaxonomyDescription = typeof TaxonomyDescriptionSchema.infer

export const TaxonomyVersionSchema = type('string')
  .and(/^\d+$/)
  .configure({ ref: 'TaxonomyVersion' })

export type TaxonomyVersion = typeof TaxonomyVersionSchema.infer

export const TaxonomySchema = type({
  'id?': TaxonomyIdSchema,
  'namespace?': TaxonomyNamespaceSchema,
  'description?': TaxonomyDescriptionSchema,
  'version?': TaxonomyVersionSchema,
  'enabled?': 'boolean',
  'exclusive?': 'boolean',
  'required?': 'boolean',
}).configure({ ref: 'Taxonomy' })

export type Taxonomy = typeof TaxonomySchema.infer

export const TaxonomyPredicateIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'TaxonomyPredicateId' })

export type TaxonomyPredicateId = typeof TaxonomyPredicateIdSchema.infer

export const TaxonomyPredicateValueSchema = type('string').configure({
  ref: 'TaxonomyPredicateValue',
})

export type TaxonomyPredicateValue = typeof TaxonomyPredicateValueSchema.infer

export const TaxonomyPredicateExpandedSchema = type('string').configure({
  ref: 'TaxonomyPredicateExpanded',
})

export type TaxonomyPredicateExpanded = typeof TaxonomyPredicateExpandedSchema.infer

export const TaxonomyPredicateDescriptionSchema = type('string').configure({
  ref: 'TaxonomyPredicateDescription',
})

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
}).configure({ ref: 'TaxonomyPredicate' })

export type TaxonomyPredicate = typeof TaxonomyPredicateSchema.infer

export const ExtendedTagSchema = type({
  'Tag?': TagSchema,
  'Taxonomy?': TaxonomySchema,
  'TaxonomyPredicate?': TaxonomyPredicateSchema,
  'GalaxyCluster?': GalaxyClusterSchema,
}).configure({ ref: 'ExtendedTag' })

export type ExtendedTag = typeof ExtendedTagSchema.infer

export const TaxonomyPredicateExportSchema = type({
  'value?': TaxonomyPredicateValueSchema,
  'expanded?': TaxonomyPredicateExpandedSchema,
}).configure({ ref: 'TaxonomyPredicateExport' })

export type TaxonomyPredicateExport = typeof TaxonomyPredicateExportSchema.infer

export const TaxonomyEntryExportSchema = type({
  'value?': 'string',
  'expanded?': 'string',
  'description?': 'string',
}).configure({ ref: 'TaxonomyEntryExport' })

export type TaxonomyEntryExport = typeof TaxonomyEntryExportSchema.infer

export const TaxonomyValueExportSchema = type({
  'predicate?': TaxonomyPredicateValueSchema,
  'entry?': type(TaxonomyEntryExportSchema).array(),
}).configure({ ref: 'TaxonomyValueExport' })

export type TaxonomyValueExport = typeof TaxonomyValueExportSchema.infer

export const TaxonomyEntrySchema = type({
  'tag?': TagNameSchema,
  'expanded?': 'string',
  'description?': 'string',
  'exclusive_predicate?': 'boolean',
  'existing_tag?': 'boolean',
}).configure({ ref: 'TaxonomyEntry' })

export type TaxonomyEntry = typeof TaxonomyEntrySchema.infer

export const ServerIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'ServerId' })

export type ServerId = typeof ServerIdSchema.infer

export const RoleIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'RoleId' })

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
}).configure({ ref: 'UserNoId' })

export type UserNoId = typeof UserNoIdSchema.infer

export const ExtendedTaxonomyEntrySchema = type(UserNoIdSchema)
  .and(type({ 'events?': 'number', 'attributes?': 'number' }))
  .configure({ ref: 'ExtendedTaxonomyEntry' })

export type ExtendedTaxonomyEntry = typeof ExtendedTaxonomyEntrySchema.infer

export const DashboardUserSettingSchema = type({
  'widget?': 'string',
  'position?': type({
    'x?': type('string').and(/^\d+$/),
    'y?': type('string').and(/^\d+$/),
    'width?': type('string').and(/^\d+$/),
    'height?': type('string').and(/^\d+$/),
  }),
}).configure({ ref: 'DashboardUserSetting' })

export type DashboardUserSetting = typeof DashboardUserSettingSchema.infer

export const PublishAlertFilterUserSettingSchema = type({}).configure({
  ref: 'PublishAlertFilterUserSetting',
})

export type PublishAlertFilterUserSetting = typeof PublishAlertFilterUserSettingSchema.infer

export const DashboardAccessUserSettingSchema = type('boolean').configure({
  ref: 'DashboardAccessUserSetting',
})

export type DashboardAccessUserSetting = typeof DashboardAccessUserSettingSchema.infer

export const HomepageUserSettingSchema = type({ 'path?': 'string' }).configure({
  ref: 'HomepageUserSetting',
})

export type HomepageUserSetting = typeof HomepageUserSettingSchema.infer

export const DefaultRestSearchParametersUserSettingSchema = type({}).configure({
  ref: 'DefaultRestSearchParametersUserSetting',
})

export type DefaultRestSearchParametersUserSetting =
  typeof DefaultRestSearchParametersUserSettingSchema.infer

export const TagNumericalValueOverrideUserSettingSchema = type({}).configure({
  ref: 'TagNumericalValueOverrideUserSetting',
})

export type TagNumericalValueOverrideUserSetting =
  typeof TagNumericalValueOverrideUserSettingSchema.infer

export const EventIndexHideColumnsUserSettingSchema = type('string[]').configure({
  ref: 'EventIndexHideColumnsUserSetting',
})

export type EventIndexHideColumnsUserSetting = typeof EventIndexHideColumnsUserSettingSchema.infer

export const UserSettingIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'UserSettingId' })

export type UserSettingId = typeof UserSettingIdSchema.infer

export const UserSettingNameSchema = type(
  "'publish_alert_filter' | 'dashboard_access' | 'dashboard' | 'homepage' | 'default_restsearch_parameters' | 'tag_numerical_value_override' | 'event_index_hide_columns'",
).configure({ ref: 'UserSettingName' })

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
}).configure({ ref: 'UserSetting' })

export type UserSetting = typeof UserSettingSchema.infer

export const ViewUserSettingsSchema = type({
  'publish_alert_filter?': PublishAlertFilterUserSettingSchema,
  'dashboard_access?': DashboardAccessUserSettingSchema,
  'dashboard?': type(DashboardUserSettingSchema).array(),
  'homepage?': HomepageUserSettingSchema,
  'default_restsearch_parameters?': DefaultRestSearchParametersUserSettingSchema,
  'tag_numerical_value_override?': TagNumericalValueOverrideUserSettingSchema,
  'event_index_hide_columns?': EventIndexHideColumnsUserSettingSchema,
}).configure({ ref: 'ViewUserSettings' })

export type ViewUserSettings = typeof ViewUserSettingsSchema.infer

export const UserSchema = type(type({ 'id?': UserIdSchema }))
  .and(UserNoIdSchema)
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const RoleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'RoleName' })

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
}).configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const ExtendedUserSchema = type(UserSchema)
  .and(type({ 'User?': UserSchema, 'Role?': RoleSchema, 'UserSetting?': ViewUserSettingsSchema }))
  .configure({ ref: 'ExtendedUser' })

export type ExtendedUser = typeof ExtendedUserSchema.infer

export const UserListItemSchema = type({
  'User?': UserSchema,
  'Role?': RoleSchema,
  'Organisation?': type({ 'id?': OrganisationIdSchema, 'name?': OrganisationNameSchema }),
}).configure({ ref: 'UserListItem' })

export type UserListItem = typeof UserListItemSchema.infer

export const UserListSchema = type(UserListItemSchema).array().configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const OrganisationListItemSchema = type({ 'Organisation?': OrganisationSchema }).configure({
  ref: 'OrganisationListItem',
})

export type OrganisationListItem = typeof OrganisationListItemSchema.infer

export const OrganisationListSchema = type(OrganisationListItemSchema)
  .array()
  .configure({ ref: 'OrganisationList' })

export type OrganisationList = typeof OrganisationListSchema.infer

export const ServerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ServerName' })

export type ServerName = typeof ServerNameSchema.infer

export const AuthKeyRawSchema = type('string')
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
  .configure({ ref: 'AuthKeyRaw' })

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
}).configure({ ref: 'ServerNoId' })

export type ServerNoId = typeof ServerNoIdSchema.infer

export const ServerSchema = type(type({ 'id?': ServerIdSchema }))
  .and(ServerNoIdSchema)
  .configure({ ref: 'Server' })

export type Server = typeof ServerSchema.infer

export const ServerListItemSchema = type({
  'Server?': ServerSchema,
  'Organisation?': OrganisationSchema,
  'RemoteOrg?': OrganisationSchema,
  'User?': type(UserSchema).array(),
}).configure({ ref: 'ServerListItem' })

export type ServerListItem = typeof ServerListItemSchema.infer

export const ServerListSchema = type(ServerListItemSchema).array().configure({ ref: 'ServerList' })

export type ServerList = typeof ServerListSchema.infer

export const PhpServerSettingSchema = type({
  'explanation?': 'string',
  'recommended?': 'number.integer | string',
  'unit?': 'string',
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | string',
}).configure({ ref: 'PhpServerSetting' })

export type PhpServerSetting = typeof PhpServerSettingSchema.infer

export const ServerPackageVersionSchema = type({
  'version?': 'string',
  'expected?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
}).configure({ ref: 'ServerPackageVersion' })

export type ServerPackageVersion = typeof ServerPackageVersionSchema.infer

export const DatabaseTableDiagnosticsSchema = type({
  'used?': 'string',
  'reclaimable?': 'string',
  'table?': 'string',
}).configure({ ref: 'DatabaseTableDiagnostics' })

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
}).configure({ ref: 'MispSetting' })

export type MispSetting = typeof MispSettingSchema.infer

export const WorkerSchema = type({
  'pid?': 'number.integer',
  'user?': 'string',
  'alive?': 'boolean',
  'correct_user?': 'boolean',
  'ok?': 'boolean',
}).configure({ ref: 'Worker' })

export type Worker = typeof WorkerSchema.infer

export const WorkersStatusSchema = type({
  'ok?': 'boolean',
  'workers?': type(WorkerSchema).array(),
  'jobCount?': 'number.integer | null',
}).configure({ ref: 'WorkersStatus' })

export type WorkersStatus = typeof WorkersStatusSchema.infer

export const UpdateServerResultItemSchema = type({
  'input?': 'string',
  'output?': 'string[]',
  'status?': 'number.integer',
}).configure({ ref: 'UpdateServerResultItem' })

export type UpdateServerResultItem = typeof UpdateServerResultItemSchema.infer

export const WarninglistIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'WarninglistId' })

export type WarninglistId = typeof WarninglistIdSchema.infer

export const WarninglistEntrySchema = type({
  'id?': type('string').and(/^\d+$/),
  'value?': 'string',
  'warninglist_id?': WarninglistIdSchema,
}).configure({ ref: 'WarninglistEntry' })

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
}).configure({ ref: 'Warninglist' })

export type Warninglist = typeof WarninglistSchema.infer

export const WarninglistsIdFilterSchema = type(WarninglistIdSchema)
  .or(type(WarninglistIdSchema).array())
  .configure({ ref: 'WarninglistsIdFilter' })

export type WarninglistsIdFilter = typeof WarninglistsIdFilterSchema.infer

export const WarninglistsNameFilterSchema = type('string | string[]').configure({
  ref: 'WarninglistsNameFilter',
})

export type WarninglistsNameFilter = typeof WarninglistsNameFilterSchema.infer

export const NoticelistIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'NoticelistId' })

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
}).configure({ ref: 'NoticelistEntry' })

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
}).configure({ ref: 'Noticelist' })

export type Noticelist = typeof NoticelistSchema.infer

export const SharingGroupServerIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
)
  .or('null')
  .configure({ ref: 'SharingGroupServerId' })

export type SharingGroupServerId = typeof SharingGroupServerIdSchema.infer

export const SharingGroupOrganisationIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
)
  .or('null')
  .configure({ ref: 'SharingGroupOrganisationId' })

export type SharingGroupOrganisationId = typeof SharingGroupOrganisationIdSchema.infer

export const SharingGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SharingGroupName' })

export type SharingGroupName = typeof SharingGroupNameSchema.infer

export const SharingGroupDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'SharingGroupDescription' })

export type SharingGroupDescription = typeof SharingGroupDescriptionSchema.infer

export const SharingGroupReleasabilitySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'SharingGroupReleasability' })

export type SharingGroupReleasability = typeof SharingGroupReleasabilitySchema.infer

export const SharingGroupBlueprintIdSchema = type(
  type('string')
    .and(/^\d+$|^$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
)
  .or('null')
  .configure({ ref: 'SharingGroupBlueprintId' })

export type SharingGroupBlueprintId = typeof SharingGroupBlueprintIdSchema.infer

export const SlimSharingGroupNoIdSchema = type({
  'uuid?': UUIDSchema,
  'name?': SharingGroupNameSchema,
  'description?': SharingGroupDescriptionSchema,
  'releasability?': SharingGroupReleasabilitySchema,
  'local?': 'boolean',
  'active?': 'boolean',
  'org_count?': type('string').and(/^\d+$/),
}).configure({ ref: 'SlimSharingGroupNoId' })

export type SlimSharingGroupNoId = typeof SlimSharingGroupNoIdSchema.infer

export const SlimSharingGroupSchema = type(type({ 'id?': SharingGroupIdSchema }))
  .and(SlimSharingGroupNoIdSchema)
  .configure({ ref: 'SlimSharingGroup' })

export type SlimSharingGroup = typeof SlimSharingGroupSchema.infer

export const SharingGroupNoIdSchema = type(SlimSharingGroupNoIdSchema)
  .and(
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
  .configure({ ref: 'SharingGroupNoId' })

export type SharingGroupNoId = typeof SharingGroupNoIdSchema.infer

export const SharingGroupSchema = type(type({ 'id?': SharingGroupIdSchema }))
  .and(SharingGroupNoIdSchema)
  .configure({ ref: 'SharingGroup' })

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
}).configure({ ref: 'SharingGroupOrganisation' })

export type SharingGroupOrganisation = typeof SharingGroupOrganisationSchema.infer

export const SharingGroupServerSchema = type({
  'all_orgs?': 'boolean',
  'server_id?': ServerIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
  'Server?': type({ 'id?': ServerIdSchema, 'name?': ServerNameSchema }),
}).configure({ ref: 'SharingGroupServer' })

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
}).configure({ ref: 'SharingGroupListItem' })

export type SharingGroupListItem = typeof SharingGroupListItemSchema.infer

export const SharingGroupBlueprintEditSchema = type({
  'name?': 'string',
  'rules?': type('string').describe(
    'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
  ),
}).configure({ ref: 'SharingGroupBlueprintEdit' })

export type SharingGroupBlueprintEdit = typeof SharingGroupBlueprintEditSchema.infer

export const SharingGroupBlueprintAddSchema = type({
  'SharingGroupBlueprint?': type(SharingGroupBlueprintEditSchema).and(
    type({ 'sharing_group_id?': SharingGroupIntIdSchema }),
  ),
}).configure({ ref: 'SharingGroupBlueprintAdd' })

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
}).configure({ ref: 'FullSharingGroupBlueprint' })

export type FullSharingGroupBlueprint = typeof FullSharingGroupBlueprintSchema.infer

export const LogActionTypeSchema = type
  .enumerated(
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
  .configure({ ref: 'LogActionType' })

export type LogActionType = typeof LogActionTypeSchema.infer

export const LogIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'LogId' })

export type LogId = typeof LogIdSchema.infer

export const LogTitleSchema = type('string').configure({ ref: 'LogTitle' })

export type LogTitle = typeof LogTitleSchema.infer

export const LogChangeSchema = type('string').configure({ ref: 'LogChange' })

export type LogChange = typeof LogChangeSchema.infer

export const LogDescriptionSchema = type('string').configure({ ref: 'LogDescription' })

export type LogDescription = typeof LogDescriptionSchema.infer

export const ModelNameSchema = type
  .enumerated(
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
  .configure({ ref: 'ModelName' })

export type ModelName = typeof ModelNameSchema.infer

export const ModelIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'ModelId' })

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
}).configure({ ref: 'Log' })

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
}).configure({ ref: 'EnrichModulesList' })

export type EnrichModulesList = typeof EnrichModulesListSchema.infer

export const MicroTimestampSchema = type('string').and(/^\d+$/).configure({ ref: 'MicroTimestamp' })

export type MicroTimestamp = typeof MicroTimestampSchema.infer

export const ExtendingRestSearchFlagSchema = type('boolean')
  .describe(
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
  )
  .configure({ ref: 'ExtendingRestSearchFlag' })

export type ExtendingRestSearchFlag = typeof ExtendingRestSearchFlagSchema.infer

export const ExtendedRestSearchFlagSchema = type('boolean')
  .describe(
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
  )
  .configure({ ref: 'ExtendedRestSearchFlag' })

export type ExtendedRestSearchFlag = typeof ExtendedRestSearchFlagSchema.infer

export const LocalSchema = type('0 | 1').configure({ ref: 'Local' })

export type Local = typeof LocalSchema.infer

export const IsReadOnlySchema = type('boolean').configure({ ref: 'IsReadOnly' })

export type IsReadOnly = typeof IsReadOnlySchema.infer

export const SortSearchFieldSchema = type('string | null')
  .describe('Field to be used to sort the result')
  .configure({ ref: 'SortSearchField' })

export type SortSearchField = typeof SortSearchFieldSchema.infer

export const DirectionSearchFieldSchema = type("'asc' | 'desc' | null")
  .describe('Sort direction of the result')
  .configure({ ref: 'DirectionSearchField' })

export type DirectionSearchField = typeof DirectionSearchFieldSchema.infer

export const DateIntervalRestSearchFilterSchema = type(type(DateRestSearchFilterSchema).array())
  .and(type('unknown[] == 2'))
  .describe('Interval described by two dates')
  .configure({ ref: 'DateIntervalRestSearchFilter' })

export type DateIntervalRestSearchFilter = typeof DateIntervalRestSearchFilterSchema.infer

export const ExcludeLocalTagsRestSearchFilterSchema = type('boolean | null')
  .describe('Exclude local tags from the export')
  .configure({ ref: 'ExcludeLocalTagsRestSearchFilter' })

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
  .configure({ ref: 'EventsRestSearchReturnFormat' })

export type EventsRestSearchReturnFormat = typeof EventsRestSearchReturnFormatSchema.infer

export const AuthKeyIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'AuthKeyId' })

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
}).configure({ ref: 'AuthKey' })

export type AuthKey = typeof AuthKeySchema.infer

export const ApiErrorSchema = type({ name: 'string', message: 'string', url: 'string' }).configure({
  ref: 'ApiError',
})

export type ApiError = typeof ApiErrorSchema.infer

export const UnauthorizedApiErrorSchema = type({
  name: 'string',
  message: 'string',
  url: 'string',
}).configure({ ref: 'UnauthorizedApiError' })

export type UnauthorizedApiError = typeof UnauthorizedApiErrorSchema.infer

export const NotFoundApiErrorSchema = type({
  name: 'string',
  message: 'string',
  url: 'string',
}).configure({ ref: 'NotFoundApiError' })

export type NotFoundApiError = typeof NotFoundApiErrorSchema.infer

export const NotFoundUserTotpDeleteErrorSchema = type({
  name: 'string',
  message: 'string',
  url: 'string',
}).configure({ ref: 'NotFoundUserTotpDeleteError' })

export type NotFoundUserTotpDeleteError = typeof NotFoundUserTotpDeleteErrorSchema.infer

export const CollectionIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'CollectionId' })

export type CollectionId = typeof CollectionIdSchema.infer

export const CollectionElementIdSchema = type('string')
  .and(/^\d+$/)
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'CollectionElementId' })

export type CollectionElementId = typeof CollectionElementIdSchema.infer

export const CollectionTypeSchema = type(
  "'campaign' | 'intrusion_set' | 'named_threat' | 'other' | 'research'",
).configure({ ref: 'CollectionType' })

export type CollectionType = typeof CollectionTypeSchema.infer

export const CollectionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'))
  .configure({ ref: 'CollectionDescription' })

export type CollectionDescription = typeof CollectionDescriptionSchema.infer

export const BaseCollectionSchema = type({
  'type?': CollectionTypeSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
  ),
  'description?': CollectionDescriptionSchema,
  'distribution?': DistributionLevelIdSchema,
  'sharing_group_id?': SharingGroupIdSchema,
}).configure({ ref: 'BaseCollection' })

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
)
  .and(BaseCollectionSchema)
  .configure({ ref: 'CollectionAddEdit' })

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
)
  .and(BaseCollectionSchema)
  .configure({ ref: 'CollectionFullNoElements' })

export type CollectionFullNoElements = typeof CollectionFullNoElementsSchema.infer

export const CollectionElementDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'))
  .configure({ ref: 'CollectionElementDescription' })

export type CollectionElementDescription = typeof CollectionElementDescriptionSchema.infer

export const CollectionElementSchema = type({
  'id?': CollectionElementIdSchema,
  'uuid?': UUIDSchema,
  'collection_id?': CollectionIdSchema,
  'element_uuid?': UUIDSchema,
  'element_type?': "'Event' | 'GalaxyCluster'",
  'description?': CollectionElementDescriptionSchema,
}).configure({ ref: 'CollectionElement' })

export type CollectionElement = typeof CollectionElementSchema.infer

export const CollectionElementListSchema = type(CollectionElementSchema)
  .array()
  .configure({ ref: 'CollectionElementList' })

export type CollectionElementList = typeof CollectionElementListSchema.infer

export const CollectionFullSchema = type(
  type({ 'CollectionElement?': CollectionElementListSchema }),
)
  .and(CollectionFullNoElementsSchema)
  .configure({ ref: 'CollectionFull' })

export type CollectionFull = typeof CollectionFullSchema.infer

export const EventIdParameterParamsSchema = resolver(type(EventIdSchema).or(UUIDSchema))
export const AttributeIdParameterParamsSchema = resolver(type(AttributeIdSchema).or(UUIDSchema))
export const TagIdParameterParamsSchema = resolver(TagIdSchema)
export const LocalParameterParamsSchema = resolver(IsLocalSchema)
export const TagSearchTermParameterParamsSchema = resolver(type('string'))
export const GalaxyIdParameterParamsSchema = resolver(type(GalaxyIdSchema).or(UUIDSchema))
export const GalaxyClusterIdParameterParamsSchema = resolver(
  type(GalaxyClusterIdSchema).or(UUIDSchema),
)
export const UserIdParameterParamsSchema = resolver(UserIdSchema)
export const FirstTimeResetParameterParamsSchema = resolver(type("'0' | '1'"))
export const OrganisationIdParameterParamsSchema = resolver(
  type(OrganisationIdSchema).or(UUIDSchema),
)
export const ServerIdParameterParamsSchema = resolver(type(ServerIdSchema).or(UUIDSchema))
export const PullTechniqueParameterParamsSchema = resolver(
  type("'full' | 'incremental' | 'pull_relevant_clusters'"),
)
export const PushTechniqueParameterParamsSchema = resolver(type("'full' | 'incremental'"))
export const WorkerTypeParameterParamsSchema = resolver(
  type("'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'"),
)
export const WorkerPidParameterParamsSchema = resolver(type('string').and(/^\d+$/))
export const SettingNameParameterParamsSchema = resolver(type('string'))
export const SharingGroupIdParameterParamsSchema = resolver(
  type(SharingGroupIdSchema).or(UUIDSchema),
)
export const SharingGroupBlueprintIdParameterParamsSchema = resolver(
  type(SharingGroupIdSchema).or(UUIDSchema),
)
export const SharingGroupServerIdParameterParamsSchema = resolver(SharingGroupServerIdSchema)
export const FeedIdParameterParamsSchema = resolver(type(FeedIdSchema).or(UUIDSchema))
export const WarninglistIdParameterParamsSchema = resolver(WarninglistIdSchema)
export const NoticelistIdParameterParamsSchema = resolver(NoticelistIdSchema)
export const SightingIdParameterParamsSchema = resolver(SightingIdSchema)
export const CacheFeedsScopeParameterParamsSchema = resolver(type("'all' | 'csv' | 'freetext'"))
export const AttachTargetIdParameterParamsSchema = resolver(
  type(type(EventIdSchema).or(AttributeIdSchema)).or(TagCollectionIdSchema),
)
export const AttachTargetTypeParameterParamsSchema = resolver(
  type("'event' | 'attribute' | 'tag_collection'"),
)
export const AttributeStatisticsContextParameterParamsSchema = resolver(type("'type' | 'category'"))
export const AttributeStatisticsPercentageParameterParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const ObjectIdParameterParamsSchema = resolver(type(ObjectIdSchema).or(UUIDSchema))
export const HardDeleteParameterParamsSchema = resolver(type("'0' | '1'"))
export const ObjectTemplateIdParameterParamsSchema = resolver(
  type(ObjectTemplateIdSchema).or(UUIDSchema),
)
export const AuthKeyIdParameterParamsSchema = resolver(type(AuthKeyIdSchema).or(UUIDSchema))
export const UserSettingIdParameterParamsSchema = resolver(UserSettingIdSchema)
export const UserSettingNameParameterParamsSchema = resolver(UserSettingNameSchema)
export const TaxonomyIdParameterParamsSchema = resolver(TaxonomyIdSchema)
export const EventReportIdParameterParamsSchema = resolver(type(EventReportIdSchema).or(UUIDSchema))
export const AnalystDataIdParameterParamsSchema = resolver(type(AnalystDataIDSchema).or(UUIDSchema))
export const AnalystDataTypeParameterParamsSchema = resolver(AnalystDataTypeSchema)
export const AnalystDataObjectUUIDParameterParamsSchema = resolver(UUIDSchema)
export const AnalystDataObjectTypeParameterParamsSchema = resolver(AnalystObjectTypeSchema)
export const CollectionIdParameterParamsSchema = resolver(type(CollectionIdSchema).or(UUIDSchema))

export const XResultCountHeaderSchema = resolver(type('number.integer'))
export const XExportModuleUsedHeaderSchema = resolver(
  type.enumerated(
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
  ),
)
export const XResponseFormatHeaderSchema = resolver(
  type.enumerated(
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
  ),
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
      schema: resolver(
        type({
          'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()),
        }),
      ),
    },
  },
}
export const AddAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(AttributeNoIdSchema) } },
}
export const AddCollectionRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema)),
    },
  },
}
export const EditAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(AttributeSchema) } },
}
export const RestSearchAttributesRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(AttributeRestSearchFilterSchema) } },
}
export const AddEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(EventNoIdSchema) } },
}
export const EditEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(EventNoIdSchema) } },
}
export const SearchCollectionsRequestRequestBody = {
  required: false,
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Collection.uuid?': type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
          'Collection.type?': 'string',
          'Collection.name?': type('string').narrow(
            (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
          ),
        }),
      ),
    },
  },
}
export const SearchEventRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const EnrichEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(EnrichModulesListSchema) } },
}
export const EnrichAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(EnrichModulesListSchema) } },
}
export const SearchGalaxyRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(type({ 'value?': GalaxyValueSearchFilterSchema })) },
  },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(type(ImportGalaxyClusterItemSchema).array()) },
  },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const AttachGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Galaxy?': type({
            'target_id?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Target galaxy cluster to attach.'),
          }),
        }),
      ),
    },
  },
}
export const SearchGalaxyClustersRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'context?': "'all' | 'default' | 'org' | 'deleted'",
          'searchall?': type('string').describe(
            'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
          ),
        }),
      ),
    },
  },
}
export const AddGalaxyClusterRequestRequestBody = {
  content: { 'application/json': { schema: resolver(GalaxyClusterSchema) } },
}
export const EditGalaxyClusterRequestRequestBody = {
  content: { 'application/json': { schema: resolver(GalaxyClusterSchema) } },
}
export const AddUserRequestRequestBody = {
  content: { 'application/json': { schema: resolver(UserNoIdSchema) } },
}
export const EditUserRequestRequestBody = {
  content: { 'application/json': { schema: resolver(UserSchema) } },
}
export const AddOrganisationRequestRequestBody = {
  content: { 'application/json': { schema: resolver(OrganisationNoIdSchema) } },
}
export const EditOrganisationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const AddServerRequestRequestBody = {
  content: { 'application/json': { schema: resolver(ServerNoIdSchema) } },
}
export const EditServerRequestRequestBody = {
  content: { 'application/json': { schema: resolver(ServerSchema) } },
}
export const EditServerSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'value?': type(type(type('string').or('boolean')).or('number')).or(type({})) }),
      ),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'name?': ServerNameSchema,
          'url?': 'string',
          'uuid?': UUIDSchema,
          'authkey?': AuthKeyRawSchema,
          'Organisation?': type({ 'name?': OrganisationNameSchema }),
        }),
      ),
    },
  },
}
export const AddSharingGroupRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SharingGroupNoIdSchema) } },
}
export const EditSharingGroupRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SharingGroupSchema) } },
}
export const AddSharingGroupBlueprintRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(SharingGroupBlueprintAddSchema) } },
}
export const EditSharingGroupBlueprintRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(type({ 'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema })),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const EditFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const WarninglistsSearchRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        type({
          'value?': type('string | null').describe(
            'Search term to be used to match warninglists name, description or type.',
          ),
          'enabled?': 'boolean | null',
        }),
      ),
    },
  },
}
export const WarninglistsToggleEnableRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        type({
          'id?': WarninglistsIdFilterSchema,
          'name?': WarninglistsNameFilterSchema,
          'enabled?': 'boolean',
        }),
      ),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: { 'application/json': { schema: resolver(type('string[]')) } },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Noticelist?': type({
            'data?': type('number.integer').describe('Id of the noticelist to enable/disable.'),
          }),
        }),
      ),
    },
  },
}
export const RestSearchObjectsRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(ObjectRestSearchFilterSchema) } },
}
export const AddObjectRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const AddSightingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'values?': type(AttributeValueSchema).array(),
          'timestamp?': NullableTimestampSchema,
          'filters?': AttributeRestSearchFilterSchema,
        }),
      ),
    },
  },
}
export const AddTagRequestRequestBody = {
  content: { 'application/json': { schema: resolver(TagNoIdSchema) } },
}
export const EditTagRequestRequestBody = {
  content: { 'application/json': { schema: resolver(TagNoIdSchema) } },
}
export const GetLogsRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const GetAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const AddAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'uuid?': UUIDSchema,
          'read_only?': IsReadOnlySchema,
          'user_id?': UserIdSchema,
          'comment?': 'string',
          'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
        }),
      ),
    },
  },
}
export const EditAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'read_only?': IsReadOnlySchema,
          'comment?': 'string',
          'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
        }),
      ),
    },
  },
}
export const GetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'id?': UserSettingIdSchema,
          'setting?': UserSettingNameSchema,
          'user_id?': UserIdSchema,
        }),
      ),
    },
  },
}
export const SetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(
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
      ),
    },
  },
}
export const AddEventReportRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(EventReportNoIdSchema) } },
}
export const ImportFromURLEventReportRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(type({ 'url?': 'string' })) } },
}
export const AddAnalystDataRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      ),
    },
  },
}

export const AnalystDataResponseResponse = {
  description:
    'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  content: {
    'application/json': {
      schema: resolver(
        type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      ),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
}
export const AnalystDataListResponseResponse = {
  description: 'A list of Analyst Data',
  content: {
    'application/json': {
      schema: resolver(
        type(
          type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
        ).array(),
      ),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: resolver(type(MinimalAnalystDataSchema).or(MinimalAnalystDataEmptySchema)),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: { 'application/json': { schema: resolver(type({ 'Attribute?': AttributeSchema })) } },
}
export const AttributeListResponseResponse = {
  description: 'A list of attributes',
  content: { 'application/json': { schema: resolver(AttributeListSchema) } },
}
export const DeleteAttributeResponseResponse = {
  description: 'Delete attribute response',
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
}
export const AddAttributeTagResponseResponse = {
  description: 'Add attribute tag response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': type('boolean').describe(
            '`true` if the tag was successfully added, `false` if it failed',
          ),
          'success?': type('string | null').describe('Present if the tag was successfully added'),
          'check_publish?': 'boolean | null',
          'errors?': 'string | null',
        }),
      ),
    },
  },
}
export const RemoveAttributeTagResponseResponse = {
  description: 'Remove attribute tag response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': type('boolean').describe(
            '`true` if the tag was successfully removed, `false` if it failed',
          ),
          'success?': type('string | null').describe('Present if the tag was successfully added'),
          'check_publish?': 'boolean | null',
          'errors?': 'string | null',
        }),
      ),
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
      schema: resolver(
        type({ 'response?': type({ 'Attribute?': AttributeRestSearchListSchema }) }),
      ),
    },
  },
}
export const AttributeStatisticsResponseResponse = {
  description: 'Attribute statistics response',
  content: { 'application/json': { schema: resolver(AttributeStatisticsResponseSchema) } },
}
export const DescribeAttributeTypesResponseResponse = {
  description: 'Describe attribute categories and types response',
  content: { 'application/json': { schema: resolver(DescribeAttributeTypesResponseSchema) } },
}
export const EnrichAttributeResponseResponse = {
  description: 'Enrich attribute response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': type('boolean').describe(
            'Present and `true` if the attribute was successfully enriched.',
          ),
          'success?': type('boolean').describe('Status message of the operation.'),
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const AddEventResponseResponse = {
  description: 'A freshly created event',
  content: { 'application/json': { schema: resolver(EditedEventSchema) } },
}
export const EditEventResponseResponse = {
  description: 'A freshly updated event',
  content: { 'application/json': { schema: resolver(EditedEventSchema) } },
}
export const DeleteEventResponseResponse = {
  description: 'Delete event response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const DeleteEventReportResponseResponse = {
  description: 'Delete event report response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const RestoreEventReportResponseResponse = {
  description: 'Restore Event Report response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const EventReportImportFromUrlResponseResponse = {
  description: 'Import from URL Event Report response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const AddEventTagResponseResponse = {
  description: 'Add event tag response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': type('boolean').describe(
            '`true` if the tag was successfully added, `false` if it failed',
          ),
          'success?': type('string | null').describe('Present if the tag was successfully added'),
          'check_publish?': 'boolean | null',
          'errors?': 'string | null',
        }),
      ),
    },
  },
}
export const RemoveEventTagResponseResponse = {
  description: 'Remove event tag response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': type('boolean').describe(
            '`true` if the tag was successfully removed, `false` if it failed',
          ),
          'success?': type('string | null').describe('Present if the tag was successfully added'),
          'check_publish?': 'boolean | null',
          'errors?': 'string | null',
        }),
      ),
    },
  },
}
export const ExtendedEventListResponseResponse = {
  description: 'A list of events with extended properties',
  headers: { 'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' } },
  content: { 'application/json': { schema: resolver(ExtendedEventListSchema) } },
}
export const ExtendedEventResponseResponse = {
  description: 'An event with extended properties',
  content: { 'application/json': { schema: resolver(type({ 'Event?': ExtendedEventSchema })) } },
}
export const EventsRestSearchResponseResponse = {
  description: 'Rest search events response',
  headers: {
    'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' },
    'X-Export-Module-Used': { $ref: '#/components/headers/X-Export-Module-Used' },
    'X-Response-Format': { $ref: '#/components/headers/X-Response-Format' },
  },
  content: {
    'application/json': { schema: resolver(type({ 'response?': EventRestSearchListSchema })) },
  },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
          'id?': type('string').and(/^\d+$/),
        }),
      ),
    },
  },
}
export const UnpublishEventResponseResponse = {
  description: 'Unpublish event response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const EventReportResponseResponse = {
  description: 'An Event Report',
  content: {
    'application/json': { schema: resolver(type({ 'EventReport?': EventReportSchema })) },
  },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': {
      schema: resolver(type(type({ 'EventReport?': EventReportSchema })).array()),
    },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const GalaxyListResponseResponse = {
  description: 'A list of galaxies',
  content: {
    'application/json': { schema: resolver(type(type({ 'Galaxy?': GalaxySchema })).array()) },
  },
}
export const ExtendedGalaxyResponseResponse = {
  description: 'A extended galaxy response',
  content: { 'application/json': { schema: resolver(ExtendedGalaxySchema) } },
}
export const UpdateGalaxiesResponseResponse = {
  description: 'Update galaxies response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const DeleteGalaxyResponseResponse = {
  description: 'Delete galaxy response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const ImportGalaxyClusterResponseResponse = {
  description: 'Import galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const ExportGalaxyClustersResponseResponse = {
  description: 'Export galaxy clusters response',
  content: {
    'application/json': {
      schema: resolver(type(type(GalaxyClusterSchema).array()).or(GalaxyMispFormatSchema)),
    },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': type('boolean').describe(
            'Present and `true` if the galaxy cluster was successfully attached.',
          ),
          'success?': type('string').describe('Status message of the operation.'),
          'check_publish?': 'boolean',
        }),
      ),
    },
  },
}
export const GalaxyClusterResponseResponse = {
  description: 'Galaxy cluster by ID response',
  content: {
    'application/json': { schema: resolver(type({ 'GalaxyCluster?': GalaxyClusterSchema })) },
  },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: resolver(type({ 'GalaxyCluster?': ExtendedGalaxyClusterSchema })),
    },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': {
      schema: resolver(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array()),
    },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
}
export const UnpublishGalaxyClusterResponseResponse = {
  description: 'Unpublish galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const DeleteGalaxyClusterResponseResponse = {
  description: 'Delete galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const RestoreGalaxyClusterResponseResponse = {
  description: 'Restore galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const ResetUserPasswordResponseResponse = {
  description: 'Reset user password response',
  content: {
    'application/json': { schema: resolver(type({ 'saved?': 'boolean', 'success?': 'string' })) },
  },
}
export const UserResponseResponse = {
  description: 'User response',
  content: { 'application/json': { schema: resolver(UserSchema) } },
}
export const UserListResponseResponse = {
  description: 'User list response',
  content: { 'application/json': { schema: resolver(UserListSchema) } },
}
export const ExtendedUserResponseResponse = {
  description: 'Extended user response',
  content: { 'application/json': { schema: resolver(ExtendedUserSchema) } },
}
export const DeleteUserResponseResponse = {
  description: 'Delete user response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const DeleteUserTotpResponseResponse = {
  description: 'Delete user TOTP response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
          'id?': 'string',
        }),
      ),
    },
  },
}
export const OrganisationResponseResponse = {
  description: 'Organisation list response',
  content: { 'application/json': { schema: resolver(OrganisationSchema) } },
}
export const OrganisationListResponseResponse = {
  description: 'Organisation list response',
  content: { 'application/json': { schema: resolver(OrganisationListSchema) } },
}
export const DeleteOrganisationResponseResponse = {
  description: 'Delete organisation response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: { 'application/json': { schema: resolver(type({ 'Server?': ServerSchema })) } },
}
export const ServerListResponseResponse = {
  description: 'Server list response',
  content: { 'application/json': { schema: resolver(ServerListSchema) } },
}
export const DeleteServerResponseResponse = {
  description: 'Delete server response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const PullServerResponseResponse = {
  description: 'Pull server response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const PushServerResponseResponse = {
  description: 'Push server response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const ServerVersionResponseResponse = {
  description: 'Server version',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'version?': 'string',
          'perm_sync?': 'boolean | null',
          'perm_sighting?': 'boolean | null',
          'perm_galaxy_editor?': 'boolean | null',
          'request_encoding?': type("'gzip' | 'br'").array(),
        }),
      ),
    },
  },
}
export const ServerPyMISPVersionResponseResponse = {
  description: 'Server PyMISP version',
  content: { 'application/json': { schema: resolver(type({ 'version?': 'string' })) } },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: resolver(
        type({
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
          'extensions?': type({
            'cli?': type({ 'phpversion?': 'string' }),
            'extensions?': type({}),
          }),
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
      ),
    },
  },
}
export const StartWorkerResponseResponse = {
  description: 'Start worker response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const StopWorkerResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const KillAllWorkersResponseResponse = {
  description: 'Kill all workers response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const RestartWorkersResponseResponse = {
  description: 'Restart workers response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const RestartDeadWorkersResponseResponse = {
  description: 'Restart dead workers response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const GetWorkersResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'cache?': WorkersStatusSchema,
          'default?': WorkersStatusSchema,
          'email?': WorkersStatusSchema,
          'prio?': WorkersStatusSchema,
          'update?': WorkersStatusSchema,
          'scheduler?': WorkersStatusSchema,
          'proc_accessible?': 'boolean',
          'controls?': 'boolean',
        }),
      ),
    },
  },
}
export const UpdateServerResponseResponse = {
  description: 'Update server response',
  content: {
    'application/json': {
      schema: resolver(
        type({ 'results?': type(type(UpdateServerResultItemSchema).or('string')).array() }),
      ),
    },
  },
}
export const UpdateServerJSONResponseResponse = {
  description:
    'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Galaxy?': type(type({})).or('null'),
            'Noticelist?': type(type({})).or('null'),
            'Warninglist?': type(type({})).or('null'),
            'Taxonomy?': type(type({})).or('null'),
            'ObjectTemplate?': type(type({})).or('null'),
            'ObjectRelationship?': type(type({})).or('null'),
          }),
        ).or(type({ 'message?': 'string' })),
      ),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const CreateSyncResponseResponse = {
  description: 'Create server sync',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Server?': type({
            'url?': 'string',
            'uuid?': UUIDSchema,
            'authkey?': AuthKeyRawSchema,
            'Organisation?': type({ 'name?': OrganisationNameSchema, 'uuid?': UUIDSchema }),
          }),
        }),
      ),
    },
  },
}
export const GetInstanceUUIDResponseResponse = {
  description: 'Get instance UUID response',
  content: { 'application/json': { schema: resolver(type({ 'uuid?': UUIDSchema })) } },
}
export const GetServerSettingResponseResponse = {
  description: 'Get setting response',
  content: { 'application/json': { schema: resolver(MispSettingSchema) } },
}
export const EditServerSettingResponseResponse = {
  description: 'Edit setting response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const SharingGroupResponseResponse = {
  description: 'Get sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'SharingGroup?': SharingGroupSchema,
          'Organisation?': OrganisationSchema,
          'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
          'SharingGroupServer?': type(SharingGroupServerSchema).array(),
          'editable?': 'boolean',
          'deletable?': 'boolean',
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintResponseResponse = {
  description: 'Sharing group blueprint response',
  content: {
    'application/json': {
      schema: resolver(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: resolver(
        type(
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
      ),
    },
  },
}
export const SharingGroupBlueprintIndexResponseResponse = {
  description: 'Sharing group blueprint index response',
  content: {
    'application/json': {
      schema: resolver(
        type(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })).array(),
      ),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: resolver(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
    },
  },
}
export const SharingGroupBlueprintDeletedResponseResponse = {
  description: 'Response when sharing group blueprint was deleted successfully',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintDetachedResponseResponse = {
  description: 'Response when sharing group was detached from a blueprint successfully',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintExecutedResponseResponse = {
  description: 'Response when sharing group blueprint was executed successfully',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const SharingGroupListResponseResponse = {
  description: 'Get sharing groups response',
  content: {
    'application/json': {
      schema: resolver(type({ 'response?': type(SharingGroupListItemSchema).array() })),
    },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const AddOrganisationToSharingGroupResponseResponse = {
  description: 'Add organisation to a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const RemoveOrganisationFromSharingGroupResponseResponse = {
  description: 'Remove organisation from a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const AddServerToSharingGroupResponseResponse = {
  description: 'Add server to a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const RemoveServerFromSharingGroupResponseResponse = {
  description: 'Remove server from a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: {
    'application/json': { schema: resolver(type(type({ 'Feed?': FeedSchema })).array()) },
  },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: { 'application/json': { schema: resolver(type({ 'Feed?': FeedSchema })) } },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: resolver(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
    },
  },
}
export const DisableFeedResponseResponse = {
  description: 'Disable feed response',
  content: {
    'application/json': {
      schema: resolver(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
    },
  },
}
export const CacheFeedsResponseResponse = {
  description: 'Cache feeds response',
  content: {
    'application/json': {
      schema: resolver(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
    },
  },
}
export const FetchFromFeedResponseResponse = {
  description: 'Fetch feed response',
  content: { 'application/json': { schema: resolver(type({ 'result?': 'string' })) } },
}
export const FetchFromAllFeedsResponseResponse = {
  description: 'Fetch all feeds response',
  content: { 'application/json': { schema: resolver(type({ 'result?': 'string' })) } },
}
export const WarninglistListResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() }),
      ),
    },
  },
}
export const WarninglistToggleEnabledResponseResponse = {
  description: 'Toggle enable warninglists response',
  content: {
    'application/json': { schema: resolver(type({ 'saved?': 'boolean', 'success?': 'string' })) },
  },
}
export const WarninglistResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': { schema: resolver(type({ 'Warninglist?': WarninglistSchema })) },
  },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: { 'application/json': { schema: resolver(type({})) } },
}
export const UpdateWarninglistsResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean | null',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const NoticelistListResponseResponse = {
  description: 'Get noticelists response',
  content: {
    'application/json': {
      schema: resolver(type(type({ 'Noticelist?': NoticelistSchema })).array()),
    },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: { 'application/json': { schema: resolver(type({ 'Noticelist?': NoticelistSchema })) } },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const UpdateNoticelistsResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: { 'application/json': { schema: resolver(type({ 'Object?': ObjectSchema })) } },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: { 'application/json': { schema: resolver(type({ 'Object?': ExtendedObjectSchema })) } },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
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
    'application/json': {
      schema: resolver(type({ 'response?': type(ObjectRestSearchListSchema).array() })),
    },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: { 'application/json': { schema: resolver(type(SightingSchema).array()) } },
}
export const SightingResponseResponse = {
  description: 'Add sighting response',
  content: { 'application/json': { schema: resolver(SightingSchema) } },
}
export const DeleteSightingResponseResponse = {
  description: 'Delete sighting response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: { 'application/json': { schema: resolver(type({ 'Tag?': TagListSchema })) } },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: resolver(TagSchema) } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: resolver(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: resolver(type({ 'Tag?': TagSchema })) } },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: { 'application/json': { schema: resolver(type(ExtendedTagSchema).array()) } },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: { 'application/json': { schema: resolver(type(type({ 'Log?': LogSchema })).array()) } },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'AuthKey?': AuthKeySchema,
            'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
          }),
        ).array(),
      ),
    },
  },
}
export const AddAuthKeyResponseResponse = {
  description: 'Auth key response',
  content: { 'application/json': { schema: resolver(type({ 'AuthKey?': AuthKeySchema })) } },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'AuthKey?': AuthKeySchema,
          'User?': type({
            'id?': UserIdSchema,
            'org_id?': type(OrganisationIdSchema).or('null'),
            'email?': 'string.email | null',
          }),
        }),
      ),
    },
  },
}
export const DeleteAuthKeyResponseResponse = {
  description: 'Delete auth key response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const GetUserSettingsResponseResponse = {
  description: 'Get user settings response',
  content: {
    'application/json': {
      schema: resolver(type(type({ 'UserSetting?': UserSettingSchema })).array()),
    },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: {
    'application/json': { schema: resolver(type({ 'UserSetting?': UserSettingSchema })) },
  },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const GetTaxonomiesResponseResponse = {
  description: 'Get taxonomies response',
  content: {
    'application/json': {
      schema: resolver(
        type(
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
      ),
    },
  },
}
export const TaxonomiesResponseResponse = {
  description: 'Get taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(TaxonomyEntrySchema).array() }),
      ),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const DisableTaxonomyResponseResponse = {
  description: 'Disable taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const UpdateTaxonomiesResponseResponse = {
  description: 'Update taxonomies response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
}
export const GetTaxonomyTagsResponseResponse = {
  description: 'Get taxonomy tags response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Taxonomy?': TaxonomySchema,
          'entries?': type(ExtendedTaxonomyEntrySchema).array(),
        }),
      ),
    },
  },
}
export const ExportTaxonomyTagsResponseResponse = {
  description: 'Export taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'namespace?': TaxonomyNamespaceSchema,
          'description?': TaxonomyDescriptionSchema,
          'version?': 'number.integer',
          'exclusive?': 'boolean',
          'predicates?': type(TaxonomyPredicateExportSchema).array(),
          'values?': type(TaxonomyValueExportSchema).array(),
        }),
      ),
    },
  },
}
export const ApiErrorResponseResponse = {
  description: 'Unexpected API error',
  content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
}
export const NotFoundApiErrorResponseResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: resolver(NotFoundApiErrorSchema) } },
}
export const NotFoundUserTotpDeleteResponseResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: resolver(NotFoundUserTotpDeleteErrorSchema) } },
}
export const UnauthorizedApiErrorResponseResponse = {
  description:
    'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
  content: { 'application/json': { schema: resolver(UnauthorizedApiErrorSchema) } },
}
export const AddCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': { schema: resolver(type({ 'Collection?': CollectionAddEditSchema })) },
  },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': { schema: resolver(type({ 'Collection?': CollectionAddEditSchema })) },
  },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': { schema: resolver(type({ 'Collection?': CollectionFullSchema })) },
  },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: resolver(type(type({ 'Collection?': CollectionFullNoElementsSchema })).array()),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'saved?': 'boolean',
          'success?': 'boolean',
          'name?': 'string',
          'message?': 'string',
          'url?': 'string',
          'id?': ModelIdSchema,
        }),
      ),
    },
  },
}
