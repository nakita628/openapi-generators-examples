import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnalystDataIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type AnalystDataID = v.InferOutput<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = v.picklist(['Note', 'Opinion', 'Relationship'])

export type AnalystDataType = v.InferOutput<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = v.picklist([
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
])

export type AnalystObjectType = v.InferOutput<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['john.doe@admin.test'] }),
)

export type AnalystDataAuthors = v.InferOutput<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Provide more context'] }),
)

export type AnalystNoteNote = v.InferOutput<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = v.pipe(
  v.string(),
  v.description('RFC5646 Language code'),
  v.metadata({ examples: ['fr-BE'] }),
)

export type AnalystNoteLanguage = v.InferOutput<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(100),
  ),
  v.description(
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
  ),
  v.metadata({ examples: [70] }),
)

export type AnalystNoteOpinion = v.InferOutput<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const DistributionLevelIdSchema = v.pipe(
  v.picklist(['0', '1', '2', '3', '4', '5']),
  v.description(
    'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
  ),
  v.metadata({ examples: ['4'] }),
)

export type DistributionLevelId = v.InferOutput<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupIntId = v.InferOutput<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = v.nullable(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)

export type SharingGroupUuidId = v.InferOutput<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = v.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema])

export type SharingGroupId = v.InferOutput<typeof SharingGroupIdSchema>

export const IsLockedSchema = v.boolean()

export type IsLocked = v.InferOutput<typeof IsLockedSchema>

export const AnalystDataSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    object_uuid: UUIDSchema,
    object_type: AnalystObjectTypeSchema,
    authors: AnalystDataAuthorsSchema,
    org_uuid: UUIDSchema,
    orgc_uuid: UUIDSchema,
    created: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
    modified: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    locked: IsLockedSchema,
  }),
)

export type AnalystData = v.InferOutput<typeof AnalystDataSchema>

export const AnalystNoteSchema = v.intersect([
  v.partial(
    v.object({
      note: AnalystNoteNoteSchema,
      language: AnalystNoteLanguageSchema,
      note_type_name: v.literal('Note'),
    }),
  ),
  AnalystDataSchema,
])

export type AnalystNote = v.InferOutput<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = v.intersect([
  v.partial(
    v.object({
      comment: AnalystNoteNoteSchema,
      opinion: AnalystNoteOpinionSchema,
      note_type_name: v.literal('Opinion'),
    }),
  ),
  AnalystDataSchema,
])

export type AnalystOpinion = v.InferOutput<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = v.intersect([
  v.partial(
    v.object({
      related_object_uuid: UUIDSchema,
      related_object_type: AnalystObjectTypeSchema,
      relationship_type: v.pipe(v.string(), v.metadata({ examples: ['related-to'] })),
      note_type_name: v.literal('Relationship'),
    }),
  ),
  AnalystDataSchema,
])

export type AnalystRelationship = v.InferOutput<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = v.pipe(
  v.partial(
    v.object({
      Note: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Opinion: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Relationship: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.description('Minimal Analyst Data (notes, opinions and relationships).'),
)

export type MinimalAnalystData = v.InferOutput<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = v.pipe(
  v.pipe(v.array(v.object({})), v.maxLength(0)),
  v.description('Minimal Analyst Data'),
)

export type MinimalAnalystDataEmpty = v.InferOutput<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type AttributeId = v.InferOutput<typeof AttributeIdSchema>

export const AttributeTypeSchema = v.picklist([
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
])

export type AttributeType = v.InferOutput<typeof AttributeTypeSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131071)),
  v.metadata({ examples: ['127.0.0.1'] }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeCategorySchema = v.picklist([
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
])

export type AttributeCategory = v.InferOutput<typeof AttributeCategorySchema>

export const AttributeCommentSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['logged source ip'] }),
)

export type AttributeComment = v.InferOutput<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = v.InferOutput<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = v.pipe(
  v.string(),
  v.description('base64 representation of the attachment'),
)

export type AttributeAttachment = v.InferOutput<typeof AttributeAttachmentSchema>

export const EventIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type EventId = v.InferOutput<typeof EventIdSchema>

export const ObjectIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ObjectId = v.InferOutput<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.metadata({ examples: ['sensor'] }),
)

export type NullableObjectRelation = v.InferOutput<typeof NullableObjectRelationSchema>

export const ToIDSSchema = v.optional(v.boolean(), true)

export type ToIDS = v.InferOutput<typeof ToIDSSchema>

export const NullableTimestampSchema = v.pipe(
  v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))), '0'),
  v.metadata({ examples: ['1617875568'] }),
)

export type NullableTimestamp = v.InferOutput<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = v.optional(v.boolean(), false)

export type SoftDeletedFlag = v.InferOutput<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = v.optional(v.boolean(), false)

export type DisableCorrelationFlag = v.InferOutput<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = v.pipe(
  v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))), null),
  v.metadata({ examples: ['1581984000000000'] }),
)

export type NullableMicroTimestamp = v.InferOutput<typeof NullableMicroTimestampSchema>

export const TagIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TagId = v.InferOutput<typeof TagIdSchema>

export const TagNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['tlp:white'] }),
)

export type TagName = v.InferOutput<typeof TagNameSchema>

export const TagColourSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(7)),
  v.metadata({ examples: ['#ffffff'] }),
)

export type TagColour = v.InferOutput<typeof TagColourSchema>

export const IsExportableSchema = v.optional(v.boolean(), true)

export type IsExportable = v.InferOutput<typeof IsExportableSchema>

export const OrganisationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type OrganisationId = v.InferOutput<typeof OrganisationIdSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const HideTagFlagSchema = v.optional(v.boolean(), false)

export type HideTagFlag = v.InferOutput<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
  v.metadata({ examples: ['12345'] }),
)

export type TagNumericalValue = v.InferOutput<typeof TagNumericalValueSchema>

export const IsGalaxySchema = v.optional(v.boolean(), true)

export type IsGalaxy = v.InferOutput<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = v.optional(v.boolean(), true)

export type IsCustomGalaxy = v.InferOutput<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = v.optional(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  1,
)

export type IsInherited = v.InferOutput<typeof IsInheritedSchema>

export const TagNoIdSchema = v.partial(
  v.object({
    name: TagNameSchema,
    colour: TagColourSchema,
    exportable: IsExportableSchema,
    org_id: OrganisationIdSchema,
    user_id: UserIdSchema,
    hide_tag: HideTagFlagSchema,
    numerical_value: TagNumericalValueSchema,
    is_galaxy: IsGalaxySchema,
    is_custom_galaxy: IsCustomGalaxySchema,
    inherited: IsInheritedSchema,
  }),
)

export type TagNoId = v.InferOutput<typeof TagNoIdSchema>

export const TagSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: TagIdSchema })), TagNoIdSchema]),
  v.description(
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const GalaxyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type GalaxyId = v.InferOutput<typeof GalaxyIdSchema>

export const GalaxyNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['Ransomware'] }),
)

export type GalaxyName = v.InferOutput<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['ransomware'] }),
)

export type GalaxyType = v.InferOutput<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Ransomware galaxy based on ...'] }),
)

export type GalaxyDescription = v.InferOutput<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['1'] }),
)

export type GalaxyVersion = v.InferOutput<typeof GalaxyVersionSchema>

export const IconSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['globe'] }),
)

export type Icon = v.InferOutput<typeof IconSchema>

export const GalaxyNamespaceSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['misp'] }),
)

export type GalaxyNamespace = v.InferOutput<typeof GalaxyNamespaceSchema>

export const GalaxySchema = v.partial(
  v.object({
    id: GalaxyIdSchema,
    uuid: UUIDSchema,
    name: GalaxyNameSchema,
    type: GalaxyTypeSchema,
    description: GalaxyDescriptionSchema,
    version: GalaxyVersionSchema,
    icon: IconSchema,
    namespace: GalaxyNamespaceSchema,
    kill_chain_order: v.pipe(
      v.nullable(v.object({})),
      v.metadata({
        examples: [
          {
            'fraud-tactics': [
              'Initiation',
              'Target Compromise',
              'Perform Fraud',
              'Obtain Fraudulent Assets',
              'Assets Transfer',
              'Monetisation',
            ],
          },
        ],
      }),
    ),
  }),
)

export type Galaxy = v.InferOutput<typeof GalaxySchema>

export const AttributeNoIdSchema = v.partial(
  v.object({
    event_id: EventIdSchema,
    object_id: ObjectIdSchema,
    object_relation: NullableObjectRelationSchema,
    category: AttributeCategorySchema,
    type: AttributeTypeSchema,
    value: AttributeValueSchema,
    to_ids: ToIDSSchema,
    uuid: UUIDSchema,
    timestamp: NullableTimestampSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    comment: AttributeCommentSchema,
    deleted: SoftDeletedFlagSchema,
    disable_correlation: DisableCorrelationFlagSchema,
    first_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    last_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    Tag: v.array(TagSchema),
    Galaxy: v.array(GalaxySchema),
  }),
)

export type AttributeNoId = v.InferOutput<typeof AttributeNoIdSchema>

export const AttributeSchema = v.intersect([
  v.partial(v.object({ id: AttributeIdSchema })),
  AttributeNoIdSchema,
])

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const DecayingModelSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
      v.metadata({ examples: ['12345'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.metadata({ examples: ['Phishing model'] }),
    ),
  }),
)

export type DecayingModel = v.InferOutput<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = v.partial(
  v.object({
    lifetime: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [3] }),
    ),
    decay_speed: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [2.3] }),
    ),
    threshold: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [30] }),
    ),
    default_base_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [80] }),
    ),
    base_score_config: v.pipe(
      v.object({}),
      v.metadata({
        examples: [
          {
            'estimative-language:confidence-in-analytic-judgment': 0.25,
            'estimative-language:likelihood-probability': 0.25,
            'phishing:psychological-acceptability': 0.25,
            'phishing:state': 0.2,
          },
        ],
      }),
    ),
  }),
)

export type DecayingModelParameters = v.InferOutput<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
        v.metadata({ examples: ['12345'] }),
      ),
      uuid: UUIDSchema,
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['Phishing model'] }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(65535)),
        v.metadata({ examples: ['Simple model to rapidly decay phishing website.'] }),
      ),
      parameters: DecayingModelParametersSchema,
      attribute_types: v.array(AttributeTypeSchema),
      org_id: OrganisationIdSchema,
      enabled: v.boolean(),
      all_orgs: v.boolean(),
      ref: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['https://arxiv.org/abs/1902.03914'] })),
      ),
      formula: v.literal('Polynomial'),
      version: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      default: v.boolean(),
      isEditable: v.boolean(),
    }),
  ),
  v.description(
    'Present if the `includeFullModel` flag was set to *true* in the rest search request',
  ),
)

export type FullDecayingModel = v.InferOutput<typeof FullDecayingModelSchema>

export const DecayScoreSchema = v.partial(
  v.object({
    score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [10.5] }),
    ),
    base_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [80] }),
    ),
    decayed: v.boolean(),
    DecayingModel: v.union([DecayingModelSchema, FullDecayingModelSchema]),
  }),
)

export type DecayScore = v.InferOutput<typeof DecayScoreSchema>

export const DecayScoreListSchema = v.array(DecayScoreSchema)

export type DecayScoreList = v.InferOutput<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = v.intersect([
  AttributeSchema,
  v.partial(
    v.object({
      data: AttributeAttachmentSchema,
      event_uuid: UUIDSchema,
      decay_score: DecayScoreListSchema,
    }),
  ),
])

export type ExtendedAttribute = v.InferOutput<typeof ExtendedAttributeSchema>

export const AttributeListSchema = v.array(AttributeSchema)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const EventInfoSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['logged source ip'] }),
)

export type EventInfo = v.InferOutput<typeof EventInfoSchema>

export const PublishedFlagSchema = v.optional(v.boolean(), false)

export type PublishedFlag = v.InferOutput<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = v.pipe(
  v.picklist(['0', '1', '2']),
  v.description(
    'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  ),
)

export type AnalysisLevelId = v.InferOutput<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['321'] }),
)

export type EventAttributeCount = v.InferOutput<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = v.boolean()

export type EventProposalEmailLock = v.InferOutput<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = v.pipe(
  v.picklist(['1', '2', '3', '4']),
  v.description(
    'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  ),
)

export type ThreatLevelId = v.InferOutput<typeof ThreatLevelIdSchema>

export const TimestampSchema = v.pipe(
  v.optional(v.pipe(v.string(), v.regex(/^\d+$/)), '0'),
  v.metadata({ examples: ['1617875568'] }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ExtendsUUIDSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(36))),
  v.metadata({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] }),
)

export type ExtendsUUID = v.InferOutput<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = v.partial(
  v.object({
    org_id: OrganisationIdSchema,
    distribution: DistributionLevelIdSchema,
    info: EventInfoSchema,
    orgc_id: OrganisationIdSchema,
    uuid: UUIDSchema,
    date: v.pipe(v.string(), v.metadata({ examples: ['1991-01-15'] })),
    published: PublishedFlagSchema,
    analysis: AnalysisLevelIdSchema,
    attribute_count: EventAttributeCountSchema,
    timestamp: NullableTimestampSchema,
    sharing_group_id: SharingGroupIdSchema,
    proposal_email_lock: EventProposalEmailLockSchema,
    locked: IsLockedSchema,
    threat_level_id: ThreatLevelIdSchema,
    publish_timestamp: TimestampSchema,
    sighting_timestamp: TimestampSchema,
    disable_correlation: DisableCorrelationFlagSchema,
    extends_uuid: ExtendsUUIDSchema,
    event_creator_email: v.pipe(v.string(), v.email()),
  }),
)

export type EventNoId = v.InferOutput<typeof EventNoIdSchema>

export const EventSchema = v.intersect([
  v.partial(v.object({ id: EventIdSchema })),
  EventNoIdSchema,
])

export type Event = v.InferOutput<typeof EventSchema>

export const ObjectNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131071)),
  v.metadata({ examples: ['ail-leak'] }),
)

export type ObjectName = v.InferOutput<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = v.string()

export type ObjectMetaCategory = v.InferOutput<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = v.string()

export type ObjectDescription = v.InferOutput<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['1'] }),
)

export type ObjectTemplateVersion = v.InferOutput<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = v.partial(
  v.object({
    id: ObjectIdSchema,
    name: ObjectNameSchema,
    'meta-category': ObjectMetaCategorySchema,
    description: ObjectDescriptionSchema,
    template_uuid: UUIDSchema,
    template_version: ObjectTemplateVersionSchema,
    event_id: EventIdSchema,
    uuid: UUIDSchema,
    timestamp: TimestampSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    comment: v.string(),
    deleted: v.boolean(),
    first_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    last_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    Attribute: v.array(AttributeSchema),
  }),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = v.intersect([
  ExtendedAttributeSchema,
  v.partial(v.object({ Event: EventSchema, Object: ObjectSchema, Tag: TagListSchema })),
])

export type AttributeRestSearchListItem = v.InferOutput<typeof AttributeRestSearchListItemSchema>

export const AttributeRestSearchListSchema = v.array(AttributeRestSearchListItemSchema)

export type AttributeRestSearchList = v.InferOutput<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = v.pipe(
  v.object({}),
  v.description(
    'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
  ),
  v.metadata({ examples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]] }),
)

export type AttributeStatisticsResponse = v.InferOutput<typeof AttributeStatisticsResponseSchema>

export const DescribeAttributeTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      sane_defaults: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              md5: { default_category: 'Payload delivery', to_ids: 1 },
              pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
            },
          ],
        }),
      ),
      types: v.array(AttributeTypeSchema),
      categories: v.array(AttributeCategorySchema),
      category_type_mappings: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              'Internal reference': ['text', 'link', 'comment', 'other'],
              'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
            },
          ],
        }),
      ),
    }),
  ),
  v.description('Lists available attribute types, default categories and category-type mappings.'),
)

export type DescribeAttributeTypesResponse = v.InferOutput<
  typeof DescribeAttributeTypesResponseSchema
>

export const PageSearchFilterSchema = v.nullable(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
)

export type PageSearchFilter = v.InferOutput<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = v.pipe(
  v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  ),
  v.description(
    "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  ),
)

export type LimitSearchFilter = v.InferOutput<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['ORGNAME'] }),
)

export type OrganisationName = v.InferOutput<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = v.nullable(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['tlp:amber'] }))),
)

export type TagsRestSearchFilter = v.InferOutput<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = v.pipe(
  v.string(),
  v.description(
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
  ),
  v.metadata({ examples: ['malware'] }),
)

export type SearchAllRestSearchFilter = v.InferOutput<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  ),
)

export type DateRestSearchFilter = v.InferOutput<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = v.pipe(
  v.nullable(v.union([v.pipe(v.number(), v.integer()), v.string()])),
  v.description(
    'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  ),
)

export type LastRestSearchFilter = v.InferOutput<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Extends the response with the base64 representation of the attachment, if there is one',
  ),
)

export type WithAttachmentsRestSearchFilter = v.InferOutput<
  typeof WithAttachmentsRestSearchFilterSchema
>

export const EnforceWarninglistRestSearchFilterSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Should the warning list be enforced. Adds blocked field for matching attributes'),
)

export type EnforceWarninglistRestSearchFilter = v.InferOutput<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = v.nullable(v.boolean())

export type ToIDSRestSearchFlag = v.InferOutput<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
  ),
)

export type SoftDeletedFlagValuesToInclude = v.InferOutput<
  typeof SoftDeletedFlagValuesToIncludeSchema
>

export const SharingGroupIDRestSearchFilterSchema = v.pipe(
  v.nullable(v.any()),
  v.description('Sharing group ID(s), either as single string or list of IDs'),
)

export type SharingGroupIDRestSearchFilter = v.InferOutput<
  typeof SharingGroupIDRestSearchFilterSchema
>

export const DecayingModelRestSearchFilterSchema = v.pipe(
  v.string(),
  v.description('Specify the decaying model from which the decaying score should be calculated'),
)

export type DecayingModelRestSearchFilter = v.InferOutput<
  typeof DecayingModelRestSearchFilterSchema
>

export const DecayingModelScoreRestSearchFilterSchema = v.pipe(
  v.string(),
  v.description('An alias to override on-the-fly the threshold of the decaying model'),
)

export type DecayingModelScoreRestSearchFilter = v.InferOutput<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include matching eventUuids in the response'),
)

export type IncludeEventUUIDRestSearchFlag = v.InferOutput<
  typeof IncludeEventUUIDRestSearchFlagSchema
>

export const IncludeEventTagsRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include tags of matching events in the response'),
)

export type IncludeEventTagsRestSearchFlag = v.InferOutput<
  typeof IncludeEventTagsRestSearchFlagSchema
>

export const IncludeProposalsRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include proposals of matching events in the response'),
)

export type IncludeProposalsRestSearchFlag = v.InferOutput<
  typeof IncludeProposalsRestSearchFlagSchema
>

export const RequestedAttributesRestSearchFilterSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
  v.description('List of properties that will be selected in the CSV export'),
)

export type RequestedAttributesRestSearchFilter = v.InferOutput<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Adds events context fields in the CSV export'),
)

export type IncludeContextRestSearchFlag = v.InferOutput<typeof IncludeContextRestSearchFlagSchema>

export const HeaderlessRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Removes header in the CSV export'),
)

export type HeaderlessRestSearchFlag = v.InferOutput<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = v.nullable(v.boolean())

export type IncludeWarninglistHitsRestSearchFlag = v.InferOutput<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ examples: ['mitre-attack'] }),
)

export type AttackGalaxyRestSearchFilter = v.InferOutput<typeof AttackGalaxyRestSearchFilterSchema>

export const ObjectRelationRestSearchFilterSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Filter by the attribute object relation value'),
  v.metadata({ examples: ['filepath'] }),
)

export type ObjectRelationRestSearchFilter = v.InferOutput<
  typeof ObjectRelationRestSearchFilterSchema
>

export const IncludeSightingDbRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Extend response with Sightings DB results if the module is enabled'),
)

export type IncludeSightingDbRestSearchFlag = v.InferOutput<
  typeof IncludeSightingDbRestSearchFlagSchema
>

export const IncludeCorrelationsRestSearchFlagSchema = v.nullable(v.boolean())

export type IncludeCorrelationsRestSearchFlag = v.InferOutput<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include all enabled decaying score'),
)

export type IncludeDecayScoreRestSearchFlag = v.InferOutput<
  typeof IncludeDecayScoreRestSearchFlagSchema
>

export const IncludeFullModelRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include all model information of matching events in the response'),
)

export type IncludeFullModelRestSearchFlag = v.InferOutput<
  typeof IncludeFullModelRestSearchFlagSchema
>

export const ExcludeDecayedRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Should the decayed elements by excluded'),
)

export type ExcludeDecayedRestSearchFlag = v.InferOutput<typeof ExcludeDecayedRestSearchFlagSchema>

export const AttributesRestSearchReturnFormatSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Format of the response payload'),
)

export type AttributesRestSearchReturnFormat = v.InferOutput<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = v.partial(
  v.object({
    page: PageSearchFilterSchema,
    limit: LimitSearchFilterSchema,
    value: AttributeValueSchema,
    value1: AttributeValueSchema,
    value2: AttributeValueSchema,
    type: AttributeTypeSchema,
    category: AttributeCategorySchema,
    org: v.union([OrganisationIdSchema, OrganisationNameSchema]),
    tags: TagsRestSearchFilterSchema,
    searchall: SearchAllRestSearchFilterSchema,
    from: DateRestSearchFilterSchema,
    to: DateRestSearchFilterSchema,
    last: LastRestSearchFilterSchema,
    eventid: EventIdSchema,
    withAttachments: WithAttachmentsRestSearchFilterSchema,
    uuid: UUIDSchema,
    publish_timestamp: TimestampSchema,
    published: PublishedFlagSchema,
    timestamp: TimestampSchema,
    attribute_timestamp: TimestampSchema,
    enforceWarninglist: EnforceWarninglistRestSearchFilterSchema,
    to_ids: ToIDSRestSearchFlagSchema,
    deleted: SoftDeletedFlagValuesToIncludeSchema,
    event_timestamp: TimestampSchema,
    threat_level_id: ThreatLevelIdSchema,
    eventinfo: v.pipe(v.string(), v.description('Quick event description')),
    sharinggroup: SharingGroupIDRestSearchFilterSchema,
    decayingModel: DecayingModelRestSearchFilterSchema,
    score: DecayingModelScoreRestSearchFilterSchema,
    first_seen: v.pipe(
      v.string(),
      v.description(
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
      ),
    ),
    last_seen: v.pipe(
      v.string(),
      v.description(
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
      ),
    ),
    includeEventUuid: IncludeEventUUIDRestSearchFlagSchema,
    includeEventTags: IncludeEventTagsRestSearchFlagSchema,
    includeProposals: IncludeProposalsRestSearchFlagSchema,
    requested_attributes: RequestedAttributesRestSearchFilterSchema,
    includeContext: IncludeContextRestSearchFlagSchema,
    headerless: HeaderlessRestSearchFlagSchema,
    includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema,
    attackGalaxy: AttackGalaxyRestSearchFilterSchema,
    object_relation: ObjectRelationRestSearchFilterSchema,
    includeSightings: IncludeSightingDbRestSearchFlagSchema,
    includeCorrelations: IncludeCorrelationsRestSearchFlagSchema,
    modelOverrides: DecayingModelParametersSchema,
    includeDecayScore: IncludeDecayScoreRestSearchFlagSchema,
    includeFullModel: IncludeFullModelRestSearchFlagSchema,
    excludeDecayed: ExcludeDecayedRestSearchFlagSchema,
    returnFormat: AttributesRestSearchReturnFormatSchema,
  }),
)

export type AttributeRestSearchFilter = v.InferOutput<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = v.partial(
  v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
)

export type EventOrganisation = v.InferOutput<typeof EventOrganisationSchema>

export const EventTagIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type EventTagId = v.InferOutput<typeof EventTagIdSchema>

export const IsLocalSchema = v.boolean()

export type IsLocal = v.InferOutput<typeof IsLocalSchema>

export const EventTagSchema = v.partial(
  v.object({
    id: EventTagIdSchema,
    event_id: EventIdSchema,
    tag_id: TagIdSchema,
    local: IsLocalSchema,
    Tag: TagSchema,
  }),
)

export type EventTag = v.InferOutput<typeof EventTagSchema>

export const EventTagListSchema = v.array(EventTagSchema)

export type EventTagList = v.InferOutput<typeof EventTagListSchema>

export const EventReportIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type EventReportId = v.InferOutput<typeof EventReportIdSchema>

export const EventReportNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Report of the incident'] }),
)

export type EventReportName = v.InferOutput<typeof EventReportNameSchema>

export const EventReportValueSchema = v.string()

export type EventReportValue = v.InferOutput<typeof EventReportValueSchema>

export const EventReportNoIdSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    event_id: EventIdSchema,
    name: EventReportNameSchema,
    content: EventReportValueSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    timestamp: NullableTimestampSchema,
    deleted: SoftDeletedFlagSchema,
  }),
)

export type EventReportNoId = v.InferOutput<typeof EventReportNoIdSchema>

export const EventReportSchema = v.intersect([
  v.partial(v.object({ id: EventReportIdSchema })),
  EventReportNoIdSchema,
])

export type EventReport = v.InferOutput<typeof EventReportSchema>

export const FeedIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type FeedId = v.InferOutput<typeof FeedIdSchema>

export const FeedNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['CIRCL OSINT Feed'] }),
)

export type FeedName = v.InferOutput<typeof FeedNameSchema>

export const FeedProviderSchema = v.pipe(v.string(), v.metadata({ examples: ['CIRCL'] }))

export type FeedProvider = v.InferOutput<typeof FeedProviderSchema>

export const FeedUrlSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['https://www.circl.lu/doc/misp/feed-osint'] }),
)

export type FeedUrl = v.InferOutput<typeof FeedUrlSchema>

export const FeedRulesSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Stringified JSON filter rules.'),
  v.metadata({
    examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
  }),
)

export type FeedRules = v.InferOutput<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = v.boolean()

export type FeedEnabledFlag = v.InferOutput<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = v.boolean()

export type IsDefault = v.InferOutput<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = v.picklist(['1', 'csv', 'freetext', 'misp'])

export type FeedSourceFormat = v.InferOutput<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = v.pipe(
  v.boolean(),
  v.description('target_event option might be considered'),
)

export type FeedFixedEvent = v.InferOutput<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = v.pipe(
  v.boolean(),
  v.description('Merge attributes (only add new attribute, remove revoked attributes)'),
)

export type FeedDeltaMergeFlag = v.InferOutput<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = v.pipe(
  v.boolean(),
  v.description('The IDS flags will be set to Off for this feed'),
)

export type FeedOverrideIDSFlag = v.InferOutput<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({
    examples: [
      '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
    ],
  }),
)

export type FeedSettings = v.InferOutput<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = v.pipe(
  v.picklist(['local', 'network']),
  v.description(
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
  ),
)

export type FeedInputSource = v.InferOutput<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = v.pipe(
  v.boolean(),
  v.description('The IDS flags will be set to Off for this feed'),
)

export type FeedDeleteLocalFileFlag = v.InferOutput<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = v.pipe(
  v.boolean(),
  v.description('The lookup will not be visible in the feed correlation'),
)

export type FeedLookupVisibleFlag = v.InferOutput<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Headers to be passed with the requests. All separated by \n'),
  v.metadata({ examples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'] }),
)

export type FeedHeaders = v.InferOutput<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = v.pipe(v.boolean(), v.description('The feed is cached'))

export type FeedCachingEnabledFlag = v.InferOutput<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = v.pipe(
  v.boolean(),
  v.description('The IDS flags will be set to On for this feed'),
)

export type FeedForceToIDSFlag = v.InferOutput<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = v.nullable(v.union([TimestampSchema, v.boolean()]))

export type FeedCacheTimestamp = v.InferOutput<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = v.partial(
  v.object({
    name: FeedNameSchema,
    provider: FeedProviderSchema,
    url: FeedUrlSchema,
    rules: FeedRulesSchema,
    enabled: FeedEnabledFlagSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    tag_id: TagIdSchema,
    default: IsDefaultSchema,
    source_format: FeedSourceFormatSchema,
    fixed_event: FeedFixedEventSchema,
    delta_merge: FeedDeltaMergeFlagSchema,
    event_id: EventIdSchema,
    publish: PublishedFlagSchema,
    override_ids: FeedOverrideIDSFlagSchema,
    settings: FeedSettingsSchema,
    input_source: FeedInputSourceSchema,
    delete_local_file: FeedDeleteLocalFileFlagSchema,
    lookup_visible: FeedLookupVisibleFlagSchema,
    headers: FeedHeadersSchema,
    caching_enabled: FeedCachingEnabledFlagSchema,
    force_to_ids: FeedForceToIDSFlagSchema,
    orgc_id: OrganisationIdSchema,
    cache_timestamp: FeedCacheTimestampSchema,
  }),
)

export type FeedNoId = v.InferOutput<typeof FeedNoIdSchema>

export const FeedSchema = v.intersect([v.partial(v.object({ id: FeedIdSchema })), FeedNoIdSchema])

export type Feed = v.InferOutput<typeof FeedSchema>

type ExtendedEventType = v.InferOutput<typeof EventSchema> & {
  Feed?: v.InferOutput<typeof FeedSchema> | undefined
  Org?: v.InferOutput<typeof EventOrganisationSchema> | undefined
  Orgc?: v.InferOutput<typeof EventOrganisationSchema> | undefined
  Attribute?: v.InferOutput<typeof AttributeListSchema> | undefined
  ShadowAttribute?: v.InferOutput<typeof AttributeListSchema> | undefined
  RelatedEvent?: { Event?: ExtendedEventType | undefined }[] | undefined
  Galaxy?: v.InferOutput<typeof GalaxySchema>[] | undefined
  Object?: v.InferOutput<typeof ObjectSchema>[] | undefined
  EventReport?: v.InferOutput<typeof EventReportSchema>[] | undefined
  Tag?: v.InferOutput<typeof TagListSchema> | undefined
}

export const ExtendedEventSchema: v.GenericSchema<ExtendedEventType> = v.intersect([
  EventSchema,
  v.partial(
    v.object({
      Feed: FeedSchema,
      Org: EventOrganisationSchema,
      Orgc: EventOrganisationSchema,
      Attribute: AttributeListSchema,
      ShadowAttribute: AttributeListSchema,
      RelatedEvent: v.array(v.partial(v.object({ Event: v.lazy(() => ExtendedEventSchema) }))),
      Galaxy: v.array(GalaxySchema),
      Object: v.array(ObjectSchema),
      EventReport: v.array(EventReportSchema),
      Tag: TagListSchema,
    }),
  ),
])

export type ExtendedEvent = v.InferOutput<typeof ExtendedEventSchema>

export const EditedEventSchema = v.partial(
  v.object({
    Event: v.intersect([
      ExtendedEventSchema,
      v.partial(
        v.object({
          event_creator_email: v.pipe(v.string(), v.email()),
          Galaxy: v.array(GalaxySchema),
          Object: v.array(ObjectSchema),
          EventReport: v.array(EventReportSchema),
          Tag: v.array(TagSchema),
        }),
      ),
    ]),
  }),
)

export type EditedEvent = v.InferOutput<typeof EditedEventSchema>

export const SlimEventSchema = v.object({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: v.optional(UUIDSchema),
})

export type SlimEvent = v.InferOutput<typeof SlimEventSchema>

export const EventListSchema = v.array(EventSchema)

export type EventList = v.InferOutput<typeof EventListSchema>

export const ExtendedEventListSchema = v.array(ExtendedEventSchema)

export type ExtendedEventList = v.InferOutput<typeof ExtendedEventListSchema>

export const SlimEventListSchema = v.array(SlimEventSchema)

export type SlimEventList = v.InferOutput<typeof SlimEventListSchema>

export const EventRestSearchListSchema = v.array(
  v.partial(v.object({ Event: v.intersect([ExtendedEventSchema, SlimEventSchema]) })),
)

export type EventRestSearchList = v.InferOutput<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['sensor'] }),
)

export type ObjectRelation = v.InferOutput<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = v.intersect([
  ObjectSchema,
  v.partial(
    v.object({
      Event: v.partial(
        v.object({
          id: EventIdSchema,
          info: EventInfoSchema,
          org_id: OrganisationIdSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    }),
  ),
])

export type ExtendedObject = v.InferOutput<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ObjectTemplateId = v.InferOutput<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = v.partial(v.object({ Object: ObjectSchema }))

export type ObjectRestSearchList = v.InferOutput<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include also exportable tags'),
)

export type IncludeAllTagsRestSearchFilter = v.InferOutput<
  typeof IncludeAllTagsRestSearchFilterSchema
>

export const AllowProposalBlockingRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
  ),
)

export type AllowProposalBlockingRestSearchFlag = v.InferOutput<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description(
    'Will only return the metadata of the given query scope, contained data is omitted.',
  ),
)

export type MetadataRestSearchFilter = v.InferOutput<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = v.pipe(
  v.literal('json'),
  v.description('Format of the response payload'),
)

export type ObjectsRestSearchReturnFormat = v.InferOutput<
  typeof ObjectsRestSearchReturnFormatSchema
>

export const ObjectRestSearchFilterSchema = v.object({
  page: v.optional(PageSearchFilterSchema),
  limit: v.optional(LimitSearchFilterSchema),
  quickFilter: v.optional(SearchAllRestSearchFilterSchema),
  searchall: v.optional(SearchAllRestSearchFilterSchema),
  timestamp: v.optional(TimestampSchema),
  object_name: v.optional(ObjectNameSchema),
  object_template_uuid: v.optional(UUIDSchema),
  object_template_version: v.optional(ObjectTemplateVersionSchema),
  eventid: v.optional(EventIdSchema),
  eventinfo: v.optional(EventInfoSchema),
  ignore: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true matches both true and false values for `to_ids` and `published`'),
  ),
  from: v.optional(DateRestSearchFilterSchema),
  to: v.optional(DateRestSearchFilterSchema),
  date: v.optional(DateRestSearchFilterSchema),
  tags: v.optional(TagsRestSearchFilterSchema),
  last: v.optional(LastRestSearchFilterSchema),
  event_timestamp: v.optional(TimestampSchema),
  publish_timestamp: v.optional(TimestampSchema),
  org: v.optional(v.union([OrganisationIdSchema, OrganisationNameSchema])),
  uuid: v.optional(UUIDSchema),
  value: v.optional(AttributeValueSchema),
  type: v.optional(AttributeTypeSchema),
  category: v.optional(AttributeCategorySchema),
  object_relation: v.optional(ObjectRelationRestSearchFilterSchema),
  attribute_timestamp: v.optional(TimestampSchema),
  first_seen: v.optional(NullableMicroTimestampSchema),
  last_seen: v.optional(NullableMicroTimestampSchema),
  comment: v.optional(AttributeCommentSchema),
  to_ids: v.optional(ToIDSRestSearchFlagSchema),
  published: v.optional(PublishedFlagSchema),
  deleted: v.optional(SoftDeletedFlagSchema),
  withAttachments: v.optional(WithAttachmentsRestSearchFilterSchema),
  enforceWarninglist: v.optional(EnforceWarninglistRestSearchFilterSchema),
  includeAllTags: v.optional(IncludeAllTagsRestSearchFilterSchema),
  includeEventUuid: v.optional(IncludeEventUUIDRestSearchFlagSchema),
  include_event_uuid: v.optional(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: v.optional(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: v.optional(IncludeProposalsRestSearchFlagSchema),
  includeWarninglistHits: v.optional(IncludeWarninglistHitsRestSearchFlagSchema),
  includeContext: v.optional(IncludeContextRestSearchFlagSchema),
  includeSightings: v.optional(IncludeContextRestSearchFlagSchema),
  includeSightingdb: v.optional(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: v.optional(IncludeCorrelationsRestSearchFlagSchema),
  includeDecayScore: v.optional(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: v.optional(IncludeFullModelRestSearchFlagSchema),
  allow_proposal_blocking: v.optional(AllowProposalBlockingRestSearchFlagSchema),
  metadata: v.optional(MetadataRestSearchFilterSchema),
  attackGalaxy: v.optional(AttackGalaxyRestSearchFilterSchema),
  excludeDecayed: v.optional(ExcludeDecayedRestSearchFlagSchema),
  decayingModel: v.optional(DecayingModelRestSearchFilterSchema),
  modelOverrides: v.optional(DecayingModelParametersSchema),
  score: v.optional(DecayingModelScoreRestSearchFilterSchema),
  returnFormat: v.optional(ObjectsRestSearchReturnFormatSchema),
})

export type ObjectRestSearchFilter = v.InferOutput<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type SightingId = v.InferOutput<typeof SightingIdSchema>

export const SightingSchema = v.partial(
  v.object({
    id: SightingIdSchema,
    attribute_id: AttributeIdSchema,
    event_id: EventIdSchema,
    org_id: OrganisationIdSchema,
    date_sighting: TimestampSchema,
    uuid: UUIDSchema,
    source: v.string(),
    type: v.string(),
    attribute_uuid: UUIDSchema,
    Organisation: v.partial(
      v.object({ id: OrganisationIdSchema, uuid: UUIDSchema, name: OrganisationNameSchema }),
    ),
  }),
)

export type Sighting = v.InferOutput<typeof SightingSchema>

export const GalaxyClusterIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type GalaxyClusterId = v.InferOutput<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Brute Force - T1110'] }),
)

export type GalaxyClusterValue = v.InferOutput<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['mitre-enterprise-attack-attack-pattern'] }),
)

export type GalaxyClusterType = v.InferOutput<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({
    examples: [
      'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
    ],
  }),
)

export type GalaxyClusterDescription = v.InferOutput<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['https://github.com/mitre/cti'] }),
)

export type GalaxyClusterSource = v.InferOutput<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = v.array(
  v.pipe(v.string(), v.metadata({ examples: ['MITRE'] })),
)

export type GalaxyClusterAuthors = v.InferOutput<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.metadata({ examples: ['1'] }),
)

export type GalaxyClusterVersion = v.InferOutput<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type GalaxyElementId = v.InferOutput<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['categories'] }),
)

export type GalaxyElementKey = v.InferOutput<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Military'] }),
)

export type GalaxyElementValue = v.InferOutput<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = v.partial(
  v.object({
    id: GalaxyElementIdSchema,
    galaxy_cluster_id: GalaxyClusterIdSchema,
    key: GalaxyElementKeySchema,
    value: GalaxyElementValueSchema,
  }),
)

export type GalaxyElement = v.InferOutput<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = v.array(GalaxyElementSchema)

export type GalaxyElementList = v.InferOutput<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = v.array(GalaxyElementSchema)

export type GalaxyClusterRelationList = v.InferOutput<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    collection_uuid: UUIDSchema,
    type: GalaxyClusterTypeSchema,
    value: GalaxyClusterValueSchema,
    tag_name: TagNameSchema,
    description: GalaxyClusterDescriptionSchema,
    galaxy_id: GalaxyIdSchema,
    source: GalaxyClusterSourceSchema,
    authors: GalaxyClusterAuthorsSchema,
    version: GalaxyClusterVersionSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    org_id: OrganisationIdSchema,
    orgc_id: OrganisationIdSchema,
    default: IsDefaultSchema,
    locked: IsLockedSchema,
    extends_uuid: ExtendsUUIDSchema,
    extends_version: GalaxyClusterVersionSchema,
    published: PublishedFlagSchema,
    deleted: SoftDeletedFlagSchema,
    GalaxyElement: v.array(GalaxyElementSchema),
  }),
)

export type GalaxyClusterNoId = v.InferOutput<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = v.intersect([
  GalaxyClusterNoIdSchema,
  v.partial(v.object({ Galaxy: v.partial(v.object({ uuid: UUIDSchema })) })),
])

export type GalaxyClusterNoIdWithGalaxy = v.InferOutput<typeof GalaxyClusterNoIdWithGalaxySchema>

export const GalaxyClusterSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: GalaxyClusterIdSchema })), GalaxyClusterNoIdSchema]),
  v.description(
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  ),
)

export type GalaxyCluster = v.InferOutput<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.metadata({ examples: ['ADMIN'] }),
)

export type OrganisationType = v.InferOutput<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = v.partial(
  v.object({
    name: OrganisationNameSchema,
    date_created: v.pipe(v.string(), v.metadata({ examples: ['2021-06-14 14:29:19'] })),
    date_modified: v.pipe(v.string(), v.metadata({ examples: ['2021-06-14 14:29:19'] })),
    description: v.string(),
    type: OrganisationTypeSchema,
    nationality: v.string(),
    sector: v.string(),
    created_by: UserIdSchema,
    uuid: v.string(),
    contacts: v.nullable(v.string()),
    local: v.boolean(),
    restricted_to_domain: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    ),
    landingpage: v.nullable(v.string()),
    user_count: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
      v.metadata({ examples: ['3'] }),
    ),
    created_by_email: v.nullable(v.string()),
  }),
)

export type OrganisationNoId = v.InferOutput<typeof OrganisationNoIdSchema>

export const OrganisationSchema = v.intersect([
  v.partial(v.object({ id: OrganisationIdSchema })),
  OrganisationNoIdSchema,
])

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = v.pipe(
  v.intersect([
    GalaxyClusterSchema,
    v.partial(
      v.object({
        Galaxy: GalaxySchema,
        GalaxyClusterRelation: GalaxyClusterRelationListSchema,
        Org: OrganisationSchema,
        Orgc: OrganisationSchema,
        tag_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        tag_id: TagIdSchema,
      }),
    ),
  ]),
  v.description("A galaxy cluster with all it's details."),
)

export type ExtendedGalaxyCluster = v.InferOutput<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = v.pipe(
  v.partial(v.object({ Galaxy: GalaxySchema, GalaxyCluster: v.array(GalaxyClusterSchema) })),
  v.description("A galaxy with it's galaxy cluster details."),
)

export type ExtendedGalaxy = v.InferOutput<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = v.pipe(
  v.partial(
    v.object({
      name: GalaxyNameSchema,
      type: GalaxyTypeSchema,
      authors: GalaxyClusterAuthorsSchema,
      version: v.union([v.boolean(), GalaxyClusterVersionSchema]),
      uuid: UUIDSchema,
      source: GalaxyClusterSourceSchema,
      values: v.array(
        v.partial(
          v.object({
            description: GalaxyClusterDescriptionSchema,
            uuid: UUIDSchema,
            value: GalaxyClusterValueSchema,
            extends_uuid: ExtendsUUIDSchema,
            extends_Version: GalaxyClusterVersionSchema,
            meta: v.pipe(
              v.object({}),
              v.description(
                'Each Galaxy element associated to this cluster represents a key-value property.',
              ),
              v.metadata({
                examples: [
                  [
                    { categories: 'botnet' },
                    { refs: 'http://example.com' },
                    { aliases: ['malware', 'win32', 'windows'] },
                    { topics: ['Windows', 'Malware'] },
                  ],
                ],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  v.description('Galaxy and clusters representation in misp-galaxy format.'),
)

export type GalaxyMispFormat = v.InferOutput<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = v.pipe(
  v.string(),
  v.description(
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
  ),
  v.metadata({ examples: ['botnet'] }),
)

export type GalaxyValueSearchFilter = v.InferOutput<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = v.partial(
  v.object({ GalaxyCluster: GalaxyClusterNoIdWithGalaxySchema }),
)

export type ImportGalaxyClusterItem = v.InferOutput<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TagCollectionId = v.InferOutput<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TaxonomyId = v.InferOutput<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = v.pipe(v.string(), v.metadata({ examples: ['tlp'] }))

export type TaxonomyNamespace = v.InferOutput<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  }),
)

export type TaxonomyDescription = v.InferOutput<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['5'] }),
)

export type TaxonomyVersion = v.InferOutput<typeof TaxonomyVersionSchema>

export const TaxonomySchema = v.partial(
  v.object({
    id: TaxonomyIdSchema,
    namespace: TaxonomyNamespaceSchema,
    description: TaxonomyDescriptionSchema,
    version: TaxonomyVersionSchema,
    enabled: v.boolean(),
    exclusive: v.boolean(),
    required: v.boolean(),
  }),
)

export type Taxonomy = v.InferOutput<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TaxonomyPredicateId = v.InferOutput<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = v.pipe(v.string(), v.metadata({ examples: ['white'] }))

export type TaxonomyPredicateValue = v.InferOutput<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: ['(TLP:WHITE) Information can be shared publicly in accordance with the law.'],
  }),
)

export type TaxonomyPredicateExpanded = v.InferOutput<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  }),
)

export type TaxonomyPredicateDescription = v.InferOutput<typeof TaxonomyPredicateDescriptionSchema>

export const TaxonomyPredicateSchema = v.partial(
  v.object({
    id: TaxonomyPredicateIdSchema,
    taxonomy_id: TaxonomyIdSchema,
    value: TaxonomyPredicateValueSchema,
    expanded: TaxonomyPredicateExpandedSchema,
    colour: v.pipe(v.string(), v.metadata({ examples: ['#ffffff'] })),
    description: TaxonomyPredicateDescriptionSchema,
    exclusive: v.boolean(),
    numerical_value: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TaxonomyPredicate = v.InferOutput<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = v.partial(
  v.object({
    Tag: TagSchema,
    Taxonomy: TaxonomySchema,
    TaxonomyPredicate: TaxonomyPredicateSchema,
    GalaxyCluster: GalaxyClusterSchema,
  }),
)

export type ExtendedTag = v.InferOutput<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = v.partial(
  v.object({ value: TaxonomyPredicateValueSchema, expanded: TaxonomyPredicateExpandedSchema }),
)

export type TaxonomyPredicateExport = v.InferOutput<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.metadata({ examples: ['spam'] })),
    expanded: v.pipe(v.string(), v.metadata({ examples: ['spam'] })),
    description: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
        ],
      }),
    ),
  }),
)

export type TaxonomyEntryExport = v.InferOutput<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = v.partial(
  v.object({ predicate: TaxonomyPredicateValueSchema, entry: v.array(TaxonomyEntryExportSchema) }),
)

export type TaxonomyValueExport = v.InferOutput<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = v.partial(
  v.object({
    tag: TagNameSchema,
    expanded: v.string(),
    description: v.string(),
    exclusive_predicate: v.boolean(),
    existing_tag: v.boolean(),
  }),
)

export type TaxonomyEntry = v.InferOutput<typeof TaxonomyEntrySchema>

export const ServerIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ServerId = v.InferOutput<typeof ServerIdSchema>

export const RoleIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type RoleId = v.InferOutput<typeof RoleIdSchema>

export const UserNoIdSchema = v.partial(
  v.object({
    org_id: OrganisationIdSchema,
    server_id: ServerIdSchema,
    email: v.pipe(v.string(), v.email()),
    autoalert: v.boolean(),
    authkey: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(40))),
      v.description(
        'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      ),
      v.metadata({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] }),
    ),
    invited_by: UserIdSchema,
    gpgkey: v.nullable(v.string()),
    certif_public: v.nullable(v.string()),
    nids_sid: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
      v.metadata({ examples: ['4000000'] }),
    ),
    termsaccepted: v.boolean(),
    newsread: TimestampSchema,
    role_id: RoleIdSchema,
    change_pw: v.pipe(v.picklist(['0', '1']), v.description('Password change required.')),
    contactalert: v.boolean(),
    disabled: v.boolean(),
    expiration: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    current_login: TimestampSchema,
    last_login: TimestampSchema,
    force_logout: v.boolean(),
    date_created: TimestampSchema,
    date_modified: TimestampSchema,
  }),
)

export type UserNoId = v.InferOutput<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = v.intersect([
  UserNoIdSchema,
  v.partial(v.object({ events: v.number(), attributes: v.number() })),
])

export type ExtendedTaxonomyEntry = v.InferOutput<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = v.partial(
  v.object({
    widget: v.pipe(v.string(), v.metadata({ examples: ['MispStatusWidget'] })),
    position: v.partial(
      v.object({
        x: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['0'] })),
        y: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['0'] })),
        width: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['2'] })),
        height: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['2'] })),
      }),
    ),
  }),
)

export type DashboardUserSetting = v.InferOutput<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = v.pipe(
  v.object({}),
  v.metadata({
    examples: [
      [
        {
          AND: [
            { NOT: [{ 'EventTag.name': ['%osint%'] }] },
            { OR: [{ 'Tag.name': ['tlp:green', 'tlp:amber', 'tlp:red', '%privint%'] }] },
          ],
        },
      ],
    ],
  }),
)

export type PublishAlertFilterUserSetting = v.InferOutput<
  typeof PublishAlertFilterUserSettingSchema
>

export const DashboardAccessUserSettingSchema = v.boolean()

export type DashboardAccessUserSetting = v.InferOutput<typeof DashboardAccessUserSettingSchema>

export const HomepageUserSettingSchema = v.partial(
  v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/events/index'] })) }),
)

export type HomepageUserSetting = v.InferOutput<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = v.pipe(
  v.object({}),
  v.metadata({
    examples: [
      [
        {
          AND: [
            { NOT: [{ 'EventTag.name': ['%osint%'] }] },
            { OR: [{ 'Tag.name': ['tlp:green', 'tlp:amber', 'tlp:red', '%privint%'] }] },
          ],
        },
      ],
    ],
  }),
)

export type DefaultRestSearchParametersUserSetting = v.InferOutput<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = v.pipe(
  v.object({}),
  v.metadata({ examples: [[{ "false-positive:risk='medium'": 99 }]] }),
)

export type TagNumericalValueOverrideUserSetting = v.InferOutput<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = v.array(
  v.pipe(v.string(), v.metadata({ examples: ['clusters'] })),
)

export type EventIndexHideColumnsUserSetting = v.InferOutput<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type UserSettingId = v.InferOutput<typeof UserSettingIdSchema>

export const UserSettingNameSchema = v.picklist([
  'publish_alert_filter',
  'dashboard_access',
  'dashboard',
  'homepage',
  'default_restsearch_parameters',
  'tag_numerical_value_override',
  'event_index_hide_columns',
])

export type UserSettingName = v.InferOutput<typeof UserSettingNameSchema>

export const UserSettingSchema = v.partial(
  v.object({
    id: UserSettingIdSchema,
    setting: UserSettingNameSchema,
    value: v.union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ]),
    user_id: UserIdSchema,
    timestamp: TimestampSchema,
  }),
)

export type UserSetting = v.InferOutput<typeof UserSettingSchema>

export const ViewUserSettingsSchema = v.partial(
  v.object({
    publish_alert_filter: PublishAlertFilterUserSettingSchema,
    dashboard_access: DashboardAccessUserSettingSchema,
    dashboard: v.array(DashboardUserSettingSchema),
    homepage: HomepageUserSettingSchema,
    default_restsearch_parameters: DefaultRestSearchParametersUserSettingSchema,
    tag_numerical_value_override: TagNumericalValueOverrideUserSettingSchema,
    event_index_hide_columns: EventIndexHideColumnsUserSettingSchema,
  }),
)

export type ViewUserSettings = v.InferOutput<typeof ViewUserSettingsSchema>

export const UserSchema = v.intersect([v.partial(v.object({ id: UserIdSchema })), UserNoIdSchema])

export type User = v.InferOutput<typeof UserSchema>

export const RoleNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['ORGNAME'] }),
)

export type RoleName = v.InferOutput<typeof RoleNameSchema>

export const RoleSchema = v.partial(
  v.object({
    id: RoleIdSchema,
    name: RoleNameSchema,
    perm_add: v.boolean(),
    perm_modify: v.boolean(),
    perm_modify_org: v.boolean(),
    perm_publish: v.boolean(),
    perm_delegate: v.boolean(),
    perm_sync: v.boolean(),
    perm_admin: v.boolean(),
    perm_audit: v.boolean(),
    perm_auth: v.boolean(),
    perm_site_admin: v.boolean(),
    perm_regexp_access: v.boolean(),
    perm_tagger: v.boolean(),
    perm_template: v.boolean(),
    perm_sharing_group: v.boolean(),
    perm_tag_editor: v.boolean(),
    perm_sighting: v.boolean(),
    perm_object_template: v.boolean(),
    perm_publish_zmq: v.boolean(),
    perm_publish_kafka: v.boolean(),
    perm_decaying: v.boolean(),
    perm_galaxy_editor: v.boolean(),
    default_role: v.boolean(),
    memory_limit: v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))),
    max_execution_time: v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))),
    restricted_to_site_admin: v.boolean(),
    enforce_rate_limit: v.boolean(),
    rate_limit_count: v.pipe(v.string(), v.regex(/^\d+$/)),
    permission: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['3'] })),
    permission_description: v.pipe(v.string(), v.metadata({ examples: ['publish'] })),
  }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const ExtendedUserSchema = v.intersect([
  UserSchema,
  v.partial(v.object({ User: UserSchema, Role: RoleSchema, UserSetting: ViewUserSettingsSchema })),
])

export type ExtendedUser = v.InferOutput<typeof ExtendedUserSchema>

export const UserListItemSchema = v.partial(
  v.object({
    User: UserSchema,
    Role: RoleSchema,
    Organisation: v.partial(v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema })),
  }),
)

export type UserListItem = v.InferOutput<typeof UserListItemSchema>

export const UserListSchema = v.array(UserListItemSchema)

export type UserList = v.InferOutput<typeof UserListSchema>

export const OrganisationListItemSchema = v.partial(v.object({ Organisation: OrganisationSchema }))

export type OrganisationListItem = v.InferOutput<typeof OrganisationListItemSchema>

export const OrganisationListSchema = v.array(OrganisationListItemSchema)

export type OrganisationList = v.InferOutput<typeof OrganisationListSchema>

export const ServerNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['Phishing Server'] }),
)

export type ServerName = v.InferOutput<typeof ServerNameSchema>

export const AuthKeyRawSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(40)),
  v.metadata({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] }),
)

export type AuthKeyRaw = v.InferOutput<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = v.partial(
  v.object({
    name: ServerNameSchema,
    url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
    authkey: AuthKeyRawSchema,
    org_id: OrganisationIdSchema,
    push: v.boolean(),
    pull: v.boolean(),
    push_sightings: v.boolean(),
    push_galaxy_clusters: v.boolean(),
    pull_galaxy_clusters: v.boolean(),
    lastpulledid: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10))),
      v.metadata({ examples: ['12345'] }),
    ),
    lastpushedid: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10))),
      v.metadata({ examples: ['12345'] }),
    ),
    organization: v.nullable(v.string()),
    remote_org_id: OrganisationIdSchema,
    publish_without_email: v.boolean(),
    unpublish_event: v.boolean(),
    self_signed: v.boolean(),
    pull_rules: v.pipe(
      v.string(),
      v.description('Stringified JSON rules for pulling events from this server.'),
      v.metadata({
        examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
      }),
    ),
    push_rules: v.pipe(
      v.string(),
      v.description('Stringified JSON rules for pushing events from this server.'),
      v.metadata({ examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'] }),
    ),
    cert_file: v.pipe(v.nullable(v.string()), v.description('Base64 encoded certificate')),
    client_cert_file: v.pipe(
      v.nullable(v.string()),
      v.description('Base64 encoded client certificate'),
    ),
    internal: v.boolean(),
    skip_proxy: v.boolean(),
    caching_enabled: v.boolean(),
    priority: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10))),
      v.metadata({ examples: ['1'] }),
    ),
    cache_timestamp: v.boolean(),
  }),
)

export type ServerNoId = v.InferOutput<typeof ServerNoIdSchema>

export const ServerSchema = v.intersect([
  v.partial(v.object({ id: ServerIdSchema })),
  ServerNoIdSchema,
])

export type Server = v.InferOutput<typeof ServerSchema>

export const ServerListItemSchema = v.partial(
  v.object({
    Server: ServerSchema,
    Organisation: OrganisationSchema,
    RemoteOrg: OrganisationSchema,
    User: v.array(UserSchema),
  }),
)

export type ServerListItem = v.InferOutput<typeof ServerListItemSchema>

export const ServerListSchema = v.array(ServerListItemSchema)

export type ServerList = v.InferOutput<typeof ServerListSchema>

export const PhpServerSettingSchema = v.partial(
  v.object({
    explanation: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
        ],
      }),
    ),
    recommended: v.union([
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [300] })),
      v.string(),
    ]),
    unit: v.pipe(v.string(), v.metadata({ examples: ['seconds'] })),
    value: v.union([
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [300] }),
      ),
      v.string(),
    ]),
  }),
)

export type PhpServerSetting = v.InferOutput<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = v.partial(
  v.object({
    version: v.pipe(v.string(), v.metadata({ examples: ['1.2.0.11'] })),
    expected: v.pipe(v.string(), v.metadata({ examples: ['>1.2.0.9'] })),
    status: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type ServerPackageVersion = v.InferOutput<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = v.partial(
  v.object({
    used: v.pipe(v.string(), v.metadata({ examples: ['207.63MB'] })),
    reclaimable: v.pipe(v.string(), v.metadata({ examples: ['5MB'] })),
    table: v.pipe(v.string(), v.metadata({ examples: ['attributes'] })),
  }),
)

export type DatabaseTableDiagnostics = v.InferOutput<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = v.partial(
  v.object({
    level: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    value: v.union([v.string(), v.boolean(), v.number()]),
    errorMessage: v.pipe(
      v.nullable(v.string()),
      v.metadata({
        examples: [
          'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
        ],
      }),
    ),
    test: v.nullable(
      v.union([v.pipe(v.string(), v.metadata({ examples: ['testBaseURL'] })), v.boolean()]),
    ),
    type: v.pipe(
      v.picklist(['string', 'boolean', 'numeric']),
      v.metadata({ examples: ['string'] }),
    ),
    null: v.nullable(v.boolean()),
    subGroup: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Enrichment'] })),
    cli_only: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [1] })),
    redacted: v.nullable(v.boolean()),
    optionsSource: v.nullable(v.object({})),
    afterHook: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['cleanCacheFiles'] })),
    error: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [1] })),
    tab: v.pipe(v.string(), v.metadata({ examples: ['MISP'] })),
    setting: v.pipe(v.string(), v.metadata({ examples: ['MISP.baseurl'] })),
    options: v.nullable(
      v.union([v.object({}), v.string(), v.array(v.string()), v.array(v.object({}))]),
    ),
  }),
)

export type MispSetting = v.InferOutput<typeof MispSettingSchema>

export const WorkerSchema = v.partial(
  v.object({
    pid: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1233] })),
    user: v.pipe(v.string(), v.metadata({ examples: ['www-data'] })),
    alive: v.boolean(),
    correct_user: v.boolean(),
    ok: v.boolean(),
  }),
)

export type Worker = v.InferOutput<typeof WorkerSchema>

export const WorkersStatusSchema = v.partial(
  v.object({
    ok: v.boolean(),
    workers: v.array(WorkerSchema),
    jobCount: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
  }),
)

export type WorkersStatus = v.InferOutput<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = v.partial(
  v.object({
    input: v.pipe(
      v.string(),
      v.metadata({
        examples: ['cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1'],
      }),
    ),
    output: v.array(
      v.pipe(v.string(), v.metadata({ examples: ['Updated 1 path from the index'] })),
    ),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
  }),
)

export type UpdateServerResultItem = v.InferOutput<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type WarninglistId = v.InferOutput<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1234'] })),
    value: v.pipe(v.string(), v.metadata({ examples: ['10.128.0.0/24'] })),
    warninglist_id: WarninglistIdSchema,
  }),
)

export type WarninglistEntry = v.InferOutput<typeof WarninglistEntrySchema>

export const WarninglistSchema = v.partial(
  v.object({
    id: WarninglistIdSchema,
    name: v.pipe(
      v.string(),
      v.metadata({ examples: ['List of known domains to know external IP'] }),
    ),
    type: v.pipe(
      v.picklist(['cidr', 'hostname', 'substring', 'string', 'regex']),
      v.metadata({ examples: ['cidr'] }),
    ),
    description: v.string(),
    version: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['10'] })),
    enabled: v.boolean(),
    warninglist_entry_count: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/)),
      v.metadata({ examples: ['1234'] }),
    ),
    valid_attributes: v.pipe(
      v.string(),
      v.description('List of comma separated warninglist types.'),
      v.metadata({ examples: ['domain, hostname, domain|ip, uri, url'] }),
    ),
    WarninglistEntry: v.array(WarninglistEntrySchema),
  }),
)

export type Warninglist = v.InferOutput<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = v.union([
  WarninglistIdSchema,
  v.array(WarninglistIdSchema),
])

export type WarninglistsIdFilter = v.InferOutput<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = v.union([
  v.pipe(v.string(), v.metadata({ examples: ['%search term%'] })),
  v.array(v.pipe(v.string(), v.metadata({ examples: ['%search term%'] }))),
])

export type WarninglistsNameFilter = v.InferOutput<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type NoticelistId = v.InferOutput<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1234'] })),
    noticelist_id: NoticelistIdSchema,
    data: v.partial(
      v.object({
        scope: v.array(v.pipe(v.string(), v.metadata({ examples: ['attribute'] }))),
        field: v.array(v.pipe(v.string(), v.metadata({ examples: ['category'] }))),
        value: v.array(v.pipe(v.string(), v.metadata({ examples: ['Person'] }))),
        tags: v.array(TagNameSchema),
        message: v.partial(
          v.object({
            en: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
  }),
)

export type NoticelistEntry = v.InferOutput<typeof NoticelistEntrySchema>

export const NoticelistSchema = v.partial(
  v.object({
    id: NoticelistIdSchema,
    name: v.pipe(
      v.string(),
      v.metadata({ examples: ['List of known domains to know external IP'] }),
    ),
    type: v.pipe(
      v.picklist(['cidr', 'hostname', 'substring', 'string', 'regex']),
      v.metadata({ examples: ['cidr'] }),
    ),
    description: v.string(),
    version: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['10'] })),
    enabled: v.boolean(),
    warninglist_entry_count: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/)),
      v.metadata({ examples: ['1234'] }),
    ),
    valid_attributes: v.pipe(
      v.string(),
      v.description('List of comma separated warninglist types.'),
      v.metadata({ examples: ['domain, hostname, domain|ip, uri, url'] }),
    ),
    NoticelistEntry: v.array(NoticelistEntrySchema),
  }),
)

export type Noticelist = v.InferOutput<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupServerId = v.InferOutput<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupOrganisationId = v.InferOutput<typeof SharingGroupOrganisationIdSchema>

export const SharingGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['Banking Sharing Group'] }),
)

export type SharingGroupName = v.InferOutput<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Banking Institutions of X Sharing Group'] }),
)

export type SharingGroupDescription = v.InferOutput<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = v.pipe(v.string(), v.maxCodePoints(65535))

export type SharingGroupReleasability = v.InferOutput<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupBlueprintId = v.InferOutput<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    name: SharingGroupNameSchema,
    description: SharingGroupDescriptionSchema,
    releasability: SharingGroupReleasabilitySchema,
    local: v.boolean(),
    active: v.boolean(),
    org_count: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['6'] })),
  }),
)

export type SlimSharingGroupNoId = v.InferOutput<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = v.intersect([
  v.partial(v.object({ id: SharingGroupIdSchema })),
  SlimSharingGroupNoIdSchema,
])

export type SlimSharingGroup = v.InferOutput<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = v.intersect([
  SlimSharingGroupNoIdSchema,
  v.partial(
    v.object({
      organisation_uuid: UUIDSchema,
      org_id: OrganisationIdSchema,
      sync_user_id: UserIdSchema,
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      modified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      roaming: v.boolean(),
    }),
  ),
])

export type SharingGroupNoId = v.InferOutput<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = v.intersect([
  v.partial(v.object({ id: SharingGroupIdSchema })),
  SharingGroupNoIdSchema,
])

export type SharingGroup = v.InferOutput<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = v.partial(
  v.object({
    id: SharingGroupOrganisationIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    org_id: OrganisationIdSchema,
    extend: v.boolean(),
    Organisation: v.partial(
      v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
    ),
  }),
)

export type SharingGroupOrganisation = v.InferOutput<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = v.partial(
  v.object({
    all_orgs: v.boolean(),
    server_id: ServerIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    Server: v.partial(v.object({ id: ServerIdSchema, name: ServerNameSchema })),
  }),
)

export type SharingGroupServer = v.InferOutput<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = v.partial(
  v.object({
    SharingGroup: SlimSharingGroupSchema,
    Organisation: v.partial(
      v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
    ),
    SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
    SharingGroupServer: v.array(SharingGroupServerSchema),
    editable: v.boolean(),
    deletable: v.boolean(),
  }),
)

export type SharingGroupListItem = v.InferOutput<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = v.partial(
  v.object({
    name: v.string(),
    rules: v.pipe(
      v.string(),
      v.description(
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
      ),
      v.metadata({
        examples: [
          '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
        ],
      }),
    ),
  }),
)

export type SharingGroupBlueprintEdit = v.InferOutput<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = v.partial(
  v.object({
    SharingGroupBlueprint: v.intersect([
      SharingGroupBlueprintEditSchema,
      v.partial(v.object({ sharing_group_id: SharingGroupIntIdSchema })),
    ]),
  }),
)

export type SharingGroupBlueprintAdd = v.InferOutput<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = v.partial(
  v.object({
    id: SharingGroupBlueprintIdSchema,
    uuid: UUIDSchema,
    name: v.string(),
    timestamp: TimestampSchema,
    user_id: UserIdSchema,
    org_id: OrganisationIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    rules: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
        ],
      }),
    ),
  }),
)

export type FullSharingGroupBlueprint = v.InferOutput<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = v.picklist([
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
])

export type LogActionType = v.InferOutput<typeof LogActionTypeSchema>

export const LogIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type LogId = v.InferOutput<typeof LogIdSchema>

export const LogTitleSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Attribute (448272) from Event (1): Other/text foo'] }),
)

export type LogTitle = v.InferOutput<typeof LogTitleSchema>

export const LogChangeSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['name () => (ORGNAME)'] }),
)

export type LogChange = v.InferOutput<typeof LogChangeSchema>

export const LogDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'] }),
)

export type LogDescription = v.InferOutput<typeof LogDescriptionSchema>

export const ModelNameSchema = v.picklist([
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
])

export type ModelName = v.InferOutput<typeof ModelNameSchema>

export const ModelIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ModelId = v.InferOutput<typeof ModelIdSchema>

export const LogSchema = v.partial(
  v.object({
    id: LogIdSchema,
    title: LogTitleSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    model: ModelNameSchema,
    model_id: ModelIdSchema,
    action: LogActionTypeSchema,
    user_id: UserIdSchema,
    change: LogChangeSchema,
    email: v.pipe(v.string(), v.email()),
    org: OrganisationNameSchema,
    description: LogDescriptionSchema,
    ip: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.10'] })),
  }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const EnrichModulesListSchema = v.partial(
  v.strictObject({
    reversedns: v.boolean(),
    sigma_syntax_validator: v.boolean(),
    ods_enrich: v.boolean(),
    recordedfuture: v.boolean(),
    eupi: v.boolean(),
    docx_enrich: v.boolean(),
    passivetotal: v.boolean(),
    abuseipdb: v.boolean(),
    ransomcoindb: v.boolean(),
    domaintools: v.boolean(),
    crowdstrike_falcon: v.boolean(),
    google_safe_browsing: v.boolean(),
    geoip_country: v.boolean(),
    joesandbox_query: v.boolean(),
    crowdsec: v.boolean(),
    geoip_asn: v.boolean(),
    rbl: v.boolean(),
    yeti: v.boolean(),
    ocr_enrich: v.boolean(),
    onyphe: v.boolean(),
    odt_enrich: v.boolean(),
    socialscan: v.boolean(),
    sophoslabs_intelix: v.boolean(),
    mmdb_lookup: v.boolean(),
    vmray_submit: v.boolean(),
    trustar_enrich: v.boolean(),
    ipinfo: v.boolean(),
    backscatter_io: v.boolean(),
    ipasn: v.boolean(),
    urlscan: v.boolean(),
    threatcrowd: v.boolean(),
    html_to_markdown: v.boolean(),
    yara_query: v.boolean(),
    sigma_queries: v.boolean(),
    xforceexchange: v.boolean(),
    whois: v.boolean(),
    pdf_enrich: v.boolean(),
    threatfox: v.boolean(),
    clamav: v.boolean(),
    vmware_nsx: v.boolean(),
    'sigmf-expand': v.boolean(),
    urlhaus: v.boolean(),
    stix2_pattern_syntax_validator: v.boolean(),
    censys_enrich: v.boolean(),
    variotdbs: v.boolean(),
    joesandbox_submit: v.boolean(),
    virustotal_public: v.boolean(),
    macaddress_io: v.boolean(),
    mcafee_insights_enrich: v.boolean(),
    countrycode: v.boolean(),
    shodan: v.boolean(),
    dnsdb_query: v.boolean(),
    greynoise: v.boolean(),
    xlsx_enrich: v.boolean(),
    lastline_submit: v.boolean(),
    assemblyline_submit: v.boolean(),
    hashlookup: v.boolean(),
    apivoid: v.boolean(),
    lastline_query: v.boolean(),
    eql: v.boolean(),
    cuckoo_submit: v.boolean(),
    hyasinsight: v.boolean(),
    assemblyline_query: v.boolean(),
    circl_passivedns: v.boolean(),
    securitytrails: v.boolean(),
    hashdd: v.boolean(),
    geoip_city: v.boolean(),
    qrcode: v.boolean(),
    sourcecache: v.boolean(),
    threatminer: v.boolean(),
    cytomic_orion: v.boolean(),
    iprep: v.boolean(),
    qintel_qsentry: v.boolean(),
    wiki: v.boolean(),
    cve: v.boolean(),
    btc_scam_check: v.boolean(),
    whoisfreaks: v.boolean(),
    google_search: v.boolean(),
    malwarebazaar: v.boolean(),
    intel471: v.boolean(),
    btc_steroids: v.boolean(),
    mwdb: v.boolean(),
    dbl_spamhaus: v.boolean(),
    onyphe_full: v.boolean(),
    ipqs_fraud_and_risk_scoring: v.boolean(),
    farsight_passivedns: v.boolean(),
    cve_advanced: v.boolean(),
    cpe: v.boolean(),
    'passive-ssh': v.boolean(),
    vulners: v.boolean(),
    yara_syntax_validator: v.boolean(),
    jinja_template_rendering: v.boolean(),
    virustotal: v.boolean(),
    macvendors: v.boolean(),
    vulndb: v.boolean(),
    circl_passivessl: v.boolean(),
    dns: v.boolean(),
    otx: v.boolean(),
    bgpranking: v.boolean(),
    extract_url_components: v.boolean(),
    'intelmq_eventdb.experimental': v.boolean(),
    apiosintds: v.boolean(),
    pptx_enrich: v.boolean(),
    hibp: v.boolean(),
  }),
)

export type EnrichModulesList = v.InferOutput<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['1581984000000000'] }),
)

export type MicroTimestamp = v.InferOutput<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
  ),
)

export type ExtendingRestSearchFlag = v.InferOutput<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
  ),
)

export type ExtendedRestSearchFlag = v.InferOutput<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = v.optional(v.union([v.literal(0), v.literal(1)]), 0)

export type Local = v.InferOutput<typeof LocalSchema>

export const IsReadOnlySchema = v.boolean()

export type IsReadOnly = v.InferOutput<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Field to be used to sort the result'),
  v.metadata({ examples: ['timestamp'] }),
)

export type SortSearchField = v.InferOutput<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = v.pipe(
  v.optional(v.nullable(v.picklist(['asc', 'desc'])), 'asc'),
  v.description('Sort direction of the result'),
)

export type DirectionSearchField = v.InferOutput<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = v.pipe(
  v.pipe(v.array(DateRestSearchFilterSchema), v.length(2)),
  v.description('Interval described by two dates'),
)

export type DateIntervalRestSearchFilter = v.InferOutput<typeof DateIntervalRestSearchFilterSchema>

export const ExcludeLocalTagsRestSearchFilterSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Exclude local tags from the export'),
)

export type ExcludeLocalTagsRestSearchFilter = v.InferOutput<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilter = v.InferOutput<
  typeof ModelOverridesRestSearchFilterSchema
>

export const EventsRestSearchReturnFormatSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Format of the response payload'),
)

export type EventsRestSearchReturnFormat = v.InferOutput<typeof EventsRestSearchReturnFormatSchema>

export const AuthKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type AuthKeyId = v.InferOutput<typeof AuthKeyIdSchema>

export const AuthKeySchema = v.partial(
  v.object({
    id: AuthKeyIdSchema,
    uuid: UUIDSchema,
    authkey_start: v.pipe(v.string(), v.maxCodePoints(4)),
    authkey_end: v.pipe(v.string(), v.maxCodePoints(4)),
    created: TimestampSchema,
    expiration: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['1970-01-01 00:00:00'] }),
    ),
    read_only: IsReadOnlySchema,
    user_id: UserIdSchema,
    comment: v.string(),
    allowed_ips: v.nullable(
      v.array(
        v.pipe(v.string(), v.description('IP address'), v.metadata({ examples: ['127.0.0.1'] })),
      ),
    ),
    last_used: NullableTimestampSchema,
  }),
)

export type AuthKey = v.InferOutput<typeof AuthKeySchema>

export const ApiErrorSchema = v.object({
  name: v.string(),
  message: v.string(),
  url: v.pipe(v.string(), v.metadata({ examples: ['/attributes'] })),
})

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = v.object({
  name: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  ),
  message: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  ),
  url: v.pipe(v.string(), v.metadata({ examples: ['/attributes'] })),
})

export type UnauthorizedApiError = v.InferOutput<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Invalid attribute'] })),
  message: v.pipe(v.string(), v.metadata({ examples: ['Invalid attribute'] })),
  url: v.pipe(v.string(), v.metadata({ examples: ['/attributes/1234'] })),
})

export type NotFoundApiError = v.InferOutput<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Invalid user'] })),
  message: v.pipe(v.string(), v.metadata({ examples: ['Invalid user'] })),
  url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
})

export type NotFoundUserTotpDeleteError = v.InferOutput<typeof NotFoundUserTotpDeleteErrorSchema>

export const CollectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type CollectionId = v.InferOutput<typeof CollectionIdSchema>

export const CollectionElementIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type CollectionElementId = v.InferOutput<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = v.picklist([
  'campaign',
  'intrusion_set',
  'named_threat',
  'other',
  'research',
])

export type CollectionType = v.InferOutput<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(16777215)),
  v.metadata({ examples: ['This is a dummy description, for a collection about Aiur.'] }),
)

export type CollectionDescription = v.InferOutput<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = v.partial(
  v.object({
    type: CollectionTypeSchema,
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(191)),
      v.metadata({ examples: ['APT Campaign Collection'] }),
    ),
    description: CollectionDescriptionSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
  }),
)

export type BaseCollection = v.InferOutput<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = v.intersect([
  v.partial(
    v.object({
      id: CollectionIdSchema,
      org_id: OrganisationIdSchema,
      orgc_id: OrganisationIdSchema,
      uuid: UUIDSchema,
      created: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      modified: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      user_id: UserIdSchema,
    }),
  ),
  BaseCollectionSchema,
])

export type CollectionAddEdit = v.InferOutput<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = v.intersect([
  v.partial(
    v.object({
      id: CollectionIdSchema,
      org_id: OrganisationIdSchema,
      orgc_id: OrganisationIdSchema,
      uuid: UUIDSchema,
      created: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      modified: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      Org: EventOrganisationSchema,
      Orgc: EventOrganisationSchema,
    }),
  ),
  BaseCollectionSchema,
])

export type CollectionFullNoElements = v.InferOutput<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(16777215)),
  v.metadata({ examples: ['This is a dummy description, for a collection element.'] }),
)

export type CollectionElementDescription = v.InferOutput<typeof CollectionElementDescriptionSchema>

export const CollectionElementSchema = v.partial(
  v.object({
    id: CollectionElementIdSchema,
    uuid: UUIDSchema,
    collection_id: CollectionIdSchema,
    element_uuid: UUIDSchema,
    element_type: v.picklist(['Event', 'GalaxyCluster']),
    description: CollectionElementDescriptionSchema,
  }),
)

export type CollectionElement = v.InferOutput<typeof CollectionElementSchema>

export const CollectionElementListSchema = v.array(CollectionElementSchema)

export type CollectionElementList = v.InferOutput<typeof CollectionElementListSchema>

export const CollectionFullSchema = v.intersect([
  v.partial(v.object({ CollectionElement: CollectionElementListSchema })),
  CollectionFullNoElementsSchema,
])

export type CollectionFull = v.InferOutput<typeof CollectionFullSchema>

export const EventIdParameterParamsSchema = v.union([EventIdSchema, UUIDSchema])
export const AttributeIdParameterParamsSchema = v.union([AttributeIdSchema, UUIDSchema])
export const TagIdParameterParamsSchema = TagIdSchema
export const LocalParameterParamsSchema = IsLocalSchema
export const TagSearchTermParameterParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['%tlp%'] }),
)
export const GalaxyIdParameterParamsSchema = v.union([GalaxyIdSchema, UUIDSchema])
export const GalaxyClusterIdParameterParamsSchema = v.union([GalaxyClusterIdSchema, UUIDSchema])
export const UserIdParameterParamsSchema = UserIdSchema
export const FirstTimeResetParameterParamsSchema = v.picklist(['0', '1'])
export const OrganisationIdParameterParamsSchema = v.union([OrganisationIdSchema, UUIDSchema])
export const ServerIdParameterParamsSchema = v.union([ServerIdSchema, UUIDSchema])
export const PullTechniqueParameterParamsSchema = v.picklist([
  'full',
  'incremental',
  'pull_relevant_clusters',
])
export const PushTechniqueParameterParamsSchema = v.picklist(['full', 'incremental'])
export const WorkerTypeParameterParamsSchema = v.picklist([
  'default',
  'email',
  'scheduler',
  'cache',
  'prio',
  'update',
])
export const WorkerPidParameterParamsSchema = v.pipe(v.string(), v.regex(/^\d+$/))
export const SettingNameParameterParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['MISP.background_jobs'] }),
)
export const SharingGroupIdParameterParamsSchema = v.union([SharingGroupIdSchema, UUIDSchema])
export const SharingGroupBlueprintIdParameterParamsSchema = v.union([
  SharingGroupIdSchema,
  UUIDSchema,
])
export const SharingGroupServerIdParameterParamsSchema = SharingGroupServerIdSchema
export const FeedIdParameterParamsSchema = v.union([FeedIdSchema, UUIDSchema])
export const WarninglistIdParameterParamsSchema = WarninglistIdSchema
export const NoticelistIdParameterParamsSchema = NoticelistIdSchema
export const SightingIdParameterParamsSchema = SightingIdSchema
export const CacheFeedsScopeParameterParamsSchema = v.picklist(['all', 'csv', 'freetext'])
export const AttachTargetIdParameterParamsSchema = v.union([
  EventIdSchema,
  AttributeIdSchema,
  TagCollectionIdSchema,
])
export const AttachTargetTypeParameterParamsSchema = v.picklist([
  'event',
  'attribute',
  'tag_collection',
])
export const AttributeStatisticsContextParameterParamsSchema = v.optional(
  v.picklist(['type', 'category']),
  'type',
)
export const AttributeStatisticsPercentageParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ObjectIdParameterParamsSchema = v.union([ObjectIdSchema, UUIDSchema])
export const HardDeleteParameterParamsSchema = v.picklist(['0', '1'])
export const ObjectTemplateIdParameterParamsSchema = v.union([ObjectTemplateIdSchema, UUIDSchema])
export const AuthKeyIdParameterParamsSchema = v.union([AuthKeyIdSchema, UUIDSchema])
export const UserSettingIdParameterParamsSchema = UserSettingIdSchema
export const UserSettingNameParameterParamsSchema = UserSettingNameSchema
export const TaxonomyIdParameterParamsSchema = TaxonomyIdSchema
export const EventReportIdParameterParamsSchema = v.union([EventReportIdSchema, UUIDSchema])
export const AnalystDataIdParameterParamsSchema = v.union([AnalystDataIDSchema, UUIDSchema])
export const AnalystDataTypeParameterParamsSchema = AnalystDataTypeSchema
export const AnalystDataObjectUUIDParameterParamsSchema = UUIDSchema
export const AnalystDataObjectTypeParameterParamsSchema = AnalystObjectTypeSchema
export const CollectionIdParameterParamsSchema = v.union([CollectionIdSchema, UUIDSchema])

export const XResultCountHeaderSchema = v.pipe(v.number(), v.integer())
export const XExportModuleUsedHeaderSchema = v.picklist([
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
])
export const XResponseFormatHeaderSchema = v.picklist([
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
])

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
      schema: v.partial(
        v.object({ orgc_name: v.union([OrganisationNameSchema, v.array(OrganisationNameSchema)]) }),
      ),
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
    'application/json': {
      schema: v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]),
    },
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
      schema: v.partial(
        v.object({
          'Collection.uuid': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.metadata({ examples: ['c99506a6-%'] }),
          ),
          'Collection.type': v.pipe(v.string(), v.metadata({ examples: ['campaign%'] })),
          'Collection.name': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign%'] }),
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
      schema: v.object({
        page: v.optional(PageSearchFilterSchema),
        limit: v.optional(LimitSearchFilterSchema),
        sort: v.optional(SortSearchFieldSchema),
        direction: v.optional(DirectionSearchFieldSchema),
        minimal: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter events matching the given string with attributes values'),
            v.metadata({ examples: ['covert channel'] }),
          ),
        ),
        eventid: v.optional(EventIdSchema),
        datefrom: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Event creation date is greater or equal'),
            v.metadata({ examples: ['2021-03-05'] }),
          ),
        ),
        dateuntil: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Event creation date is less or equal'),
            v.metadata({ examples: ['2021-03-05'] }),
          ),
        ),
        org: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter events by matching the creator organisation name'),
            v.metadata({ examples: ['CIRCL'] }),
          ),
        ),
        eventinfo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter events by matching the event info text'),
            v.metadata({ examples: ['Phishing campaign'] }),
          ),
        ),
        tag: v.optional(TagNameSchema),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(TagNameSchema)),
            v.description(
              'Filter events by matching *any* of the event tags of a given list of tag names',
            ),
            v.metadata({ examples: [['tlp:amber', 'cycat:scope="exploit"']] }),
          ),
        ),
        distribution: v.optional(DistributionLevelIdSchema),
        sharinggroup: v.optional(SharingGroupIdSchema),
        analysis: v.optional(AnalysisLevelIdSchema),
        threatlevel: v.optional(ThreatLevelIdSchema),
        extending: v.optional(ExtendingRestSearchFlagSchema),
        extended: v.optional(ExtendedRestSearchFlagSchema),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('Filter events by matching the event creator user email'),
            v.metadata({ examples: ['admin@admin.test'] }),
          ),
        ),
        hasproposal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Event timestamp greater or equal'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        publish_timestamp: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Event publish timestamp greater or equal'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        searchDatefrom: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
            ),
            v.metadata({ examples: ['2020-01-20'] }),
          ),
        ),
        searchDateuntil: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
            ),
            v.metadata({ examples: ['2020-01-20'] }),
          ),
        ),
      }),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          value: AttributeValueSchema,
          type: AttributeTypeSchema,
          category: AttributeCategorySchema,
          org: v.union([OrganisationIdSchema, OrganisationNameSchema]),
          tags: TagsRestSearchFilterSchema,
          event_tags: TagsRestSearchFilterSchema,
          searchall: SearchAllRestSearchFilterSchema,
          from: DateRestSearchFilterSchema,
          to: DateRestSearchFilterSchema,
          last: LastRestSearchFilterSchema,
          eventid: EventIdSchema,
          withAttachments: WithAttachmentsRestSearchFilterSchema,
          sharinggroup: SharingGroupIDRestSearchFilterSchema,
          metadata: MetadataRestSearchFilterSchema,
          uuid: UUIDSchema,
          publish_timestamp: TimestampSchema,
          timestamp: TimestampSchema,
          published: PublishedFlagSchema,
          enforceWarninglist: EnforceWarninglistRestSearchFilterSchema,
          sgReferenceOnly: v.pipe(
            v.boolean(),
            v.description('Will only return the sharing group ID'),
          ),
          requested_attributes: RequestedAttributesRestSearchFilterSchema,
          includeContext: IncludeContextRestSearchFlagSchema,
          headerless: HeaderlessRestSearchFlagSchema,
          includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema,
          attackGalaxy: AttackGalaxyRestSearchFilterSchema,
          to_ids: ToIDSSchema,
          deleted: SoftDeletedFlagValuesToIncludeSchema,
          excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema,
          date: DateRestSearchFilterSchema,
          includeSightingdb: IncludeSightingDbRestSearchFlagSchema,
          tag: TagNameSchema,
          object_relation: ObjectRelationRestSearchFilterSchema,
          threat_level_id: ThreatLevelIdSchema,
          extending: ExtendingRestSearchFlagSchema,
          extended: ExtendedRestSearchFlagSchema,
          returnFormat: EventsRestSearchReturnFormatSchema,
        }),
      ),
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
  content: {
    'application/json': { schema: v.partial(v.object({ value: GalaxyValueSearchFilterSchema })) },
  },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: v.array(ImportGalaxyClusterItemSchema) } },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Galaxy: v.partial(
            v.object({
              default: v.pipe(
                v.boolean(),
                v.description(
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                ),
              ),
              custom: v.pipe(
                v.boolean(),
                v.description(
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                ),
              ),
              distribution: v.pipe(
                v.union([DistributionLevelIdSchema, v.array(DistributionLevelIdSchema)]),
                v.description(
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                ),
              ),
              format: v.pipe(
                v.picklist(['default', 'misp-galaxy']),
                v.description(
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                ),
              ),
            }),
          ),
        }),
      ),
    },
  },
}
export const AttachGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Galaxy: v.partial(
            v.object({
              target_id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Target galaxy cluster to attach.'),
                v.metadata({ examples: [1235] }),
              ),
            }),
          ),
        }),
      ),
    },
  },
}
export const SearchGalaxyClustersRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          context: v.picklist(['all', 'default', 'org', 'deleted']),
          searchall: v.pipe(
            v.string(),
            v.description(
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            ),
            v.metadata({ examples: ['botnet'] }),
          ),
        }),
      ),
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
      schema: v.partial(
        v.object({
          name: OrganisationNameSchema,
          type: OrganisationTypeSchema,
          nationality: v.nullable(v.string()),
          sector: v.nullable(v.string()),
          contacts: v.nullable(v.string()),
          description: v.nullable(v.string()),
          local: v.nullable(v.boolean()),
          uuid: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          restricted_to_domain: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
        }),
      ),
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
      schema: v.partial(
        v.object({ value: v.union([v.string(), v.boolean(), v.number(), v.object({})]) }),
      ),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: ServerNameSchema,
          url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
          uuid: UUIDSchema,
          authkey: AuthKeyRawSchema,
          Organisation: v.partial(v.object({ name: OrganisationNameSchema })),
        }),
      ),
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
      schema: v.partial(v.object({ SharingGroupBlueprint: SharingGroupBlueprintEditSchema })),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: FeedNameSchema,
          provider: FeedProviderSchema,
          url: FeedUrlSchema,
          rules: FeedRulesSchema,
          enabled: FeedEnabledFlagSchema,
          distribution: DistributionLevelIdSchema,
          sharing_group_id: SharingGroupIdSchema,
          tag_id: TagIdSchema,
          source_format: FeedSourceFormatSchema,
          fixed_event: FeedFixedEventSchema,
          delta_merge: FeedDeltaMergeFlagSchema,
          event_id: EventIdSchema,
          publish: PublishedFlagSchema,
          override_ids: FeedOverrideIDSFlagSchema,
          input_source: FeedInputSourceSchema,
          delete_local_file: FeedDeleteLocalFileFlagSchema,
          lookup_visible: FeedLookupVisibleFlagSchema,
          headers: FeedHeadersSchema,
          caching_enabled: FeedCachingEnabledFlagSchema,
          force_to_ids: FeedForceToIDSFlagSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    },
  },
}
export const EditFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          id: FeedIdSchema,
          name: FeedNameSchema,
          provider: FeedProviderSchema,
          url: FeedUrlSchema,
          rules: FeedRulesSchema,
          enabled: FeedEnabledFlagSchema,
          distribution: DistributionLevelIdSchema,
          sharing_group_id: SharingGroupIdSchema,
          tag_id: TagIdSchema,
          source_format: FeedSourceFormatSchema,
          fixed_event: FeedFixedEventSchema,
          delta_merge: FeedDeltaMergeFlagSchema,
          event_id: EventIdSchema,
          publish: PublishedFlagSchema,
          override_ids: FeedOverrideIDSFlagSchema,
          input_source: FeedInputSourceSchema,
          delete_local_file: FeedDeleteLocalFileFlagSchema,
          lookup_visible: FeedLookupVisibleFlagSchema,
          headers: FeedHeadersSchema,
          caching_enabled: FeedCachingEnabledFlagSchema,
          force_to_ids: FeedForceToIDSFlagSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    },
  },
}
export const WarninglistsSearchRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: v.partial(
        v.object({
          value: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search term to be used to match warninglists name, description or type.',
            ),
          ),
          enabled: v.nullable(v.boolean()),
        }),
      ),
    },
  },
}
export const WarninglistsToggleEnableRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: v.partial(
        v.object({
          id: WarninglistsIdFilterSchema,
          name: WarninglistsNameFilterSchema,
          enabled: v.boolean(),
        }),
      ),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] }))),
    },
  },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Noticelist: v.partial(
            v.object({
              data: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Id of the noticelist to enable/disable.'),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
        }),
      ),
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
      schema: v.partial(
        v.object({
          Attribute: v.array(
            v.partial(
              v.object({
                category: AttributeCategorySchema,
                value: AttributeValueSchema,
                to_ids: ToIDSSchema,
                disable_correlation: DisableCorrelationFlagSchema,
                distribution: DistributionLevelIdSchema,
                comment: AttributeCommentSchema,
                object_relation: ObjectRelationSchema,
              }),
            ),
          ),
        }),
      ),
    },
  },
}
export const AddSightingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          values: v.array(AttributeValueSchema),
          timestamp: NullableTimestampSchema,
          filters: AttributeRestSearchFilterSchema,
        }),
      ),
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
      schema: v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: LogIdSchema,
          title: LogTitleSchema,
          created: v.union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          model: ModelNameSchema,
          model_id: ModelIdSchema,
          action: LogActionTypeSchema,
          user_id: UserIdSchema,
          change: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%name () => (ORGNAME)%'] }),
          ),
          email: v.pipe(v.string(), v.email()),
          org: v.pipe(
            v.string(),
            v.description('Text search for log organisation name property'),
            v.metadata({ examples: ['ORG_%'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%updated by User%'] }),
          ),
          ip: v.pipe(v.string(), v.description('Text search for log ip property')),
        }),
      ),
    },
  },
}
export const GetAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: AuthKeyIdSchema,
          uuid: UUIDSchema,
          authkey_start: v.pipe(
            v.string(),
            v.description('Search term matching the first 4 characters of the authkey'),
          ),
          authkey_end: v.pipe(
            v.string(),
            v.description('Search term matching the last 4 characters of the authkey'),
          ),
          created: DateRestSearchFilterSchema,
          expiration: DateRestSearchFilterSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.pipe(
            v.string(),
            v.description('Stringified JSON array of the IP addresses.'),
            v.metadata({ examples: ['["127.0.0.1","127.0.0.2"]'] }),
          ),
          last_used: DateRestSearchFilterSchema,
        }),
      ),
    },
  },
}
export const AddAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          uuid: UUIDSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        }),
      ),
    },
  },
}
export const EditAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          read_only: IsReadOnlySchema,
          comment: v.string(),
          allowed_ips: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        }),
      ),
    },
  },
}
export const GetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          id: UserSettingIdSchema,
          setting: UserSettingNameSchema,
          user_id: UserIdSchema,
        }),
      ),
    },
  },
}
export const SetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        DashboardUserSettingSchema,
        PublishAlertFilterUserSettingSchema,
        DashboardAccessUserSettingSchema,
        HomepageUserSettingSchema,
        DefaultRestSearchParametersUserSettingSchema,
        TagNumericalValueOverrideUserSettingSchema,
        EventIndexHideColumnsUserSettingSchema,
      ]),
    },
  },
}
export const AddEventReportRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: EventReportNoIdSchema } },
}
export const ImportFromURLEventReportRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://domain.example/blogpost/123.pdf'] }),
          ),
        }),
      ),
    },
  },
}
export const AddAnalystDataRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    },
  },
}

export const AnalystDataResponseResponse = {
  description:
    'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  content: {
    'application/json': {
      schema: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          message: v.pipe(v.string(), v.metadata({ examples: ['Analyst Note deleted.'] })),
        }),
      ),
    },
  },
}
export const AnalystDataListResponseResponse = {
  description: 'A list of Analyst Data',
  content: {
    'application/json': {
      schema: v.array(
        v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: v.union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: { 'application/json': { schema: v.partial(v.object({ Attribute: AttributeSchema })) } },
}
export const AttributeListResponseResponse = {
  description: 'A list of attributes',
  content: { 'application/json': { schema: AttributeListSchema } },
}
export const DeleteAttributeResponseResponse = {
  description: 'Delete attribute response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Attribute deleted.'] })) }),
      ),
    },
  },
}
export const AddAttributeTagResponseResponse = {
  description: 'Add attribute tag response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the tag was successfully added, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.string()),
            v.description('Present if the tag was successfully added'),
            v.metadata({ examples: ['Tag added.'] }),
          ),
          check_publish: v.nullable(v.boolean()),
          errors: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Tag could not be added.'] }),
          ),
        }),
      ),
    },
  },
}
export const RemoveAttributeTagResponseResponse = {
  description: 'Remove attribute tag response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the tag was successfully removed, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.string()),
            v.description('Present if the tag was successfully added'),
            v.metadata({ examples: ['Tag removed.'] }),
          ),
          check_publish: v.nullable(v.boolean()),
          errors: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Tag could not be added.'] }),
          ),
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
      schema: v.partial(
        v.object({ response: v.partial(v.object({ Attribute: AttributeRestSearchListSchema })) }),
      ),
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
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('Present and `true` if the attribute was successfully enriched.'),
          ),
          success: v.pipe(v.boolean(), v.description('Status message of the operation.')),
          name: v.pipe(v.string(), v.metadata({ examples: ['Job queued (job ID: 1).'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Job queued (job ID: 1).'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/attributes/enrich/1'] })),
        }),
      ),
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
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Could not delete Event'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/events/delete/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event was not deleted.'] }),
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
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not deleted.'] }),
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
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 restored.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/restore/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not restored.'] }),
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
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description(
              '`true` if the event report was successfully created, `false` if it failed',
            ),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              '`true` if the event report was successfully created, `false` if it failed',
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report imported'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Report downloaded and created'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/importReportFromUrl/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({
              examples: [
                'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
              ],
            }),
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
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the tag was successfully added, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.string()),
            v.description('Present if the tag was successfully added'),
            v.metadata({ examples: ['Tag added.'] }),
          ),
          check_publish: v.nullable(v.boolean()),
          errors: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Tag could not be added.'] }),
          ),
        }),
      ),
    },
  },
}
export const RemoveEventTagResponseResponse = {
  description: 'Remove event tag response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the tag was successfully removed, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.string()),
            v.description('Present if the tag was successfully added'),
            v.metadata({ examples: ['Tag removed.'] }),
          ),
          check_publish: v.nullable(v.boolean()),
          errors: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Tag could not be added.'] }),
          ),
        }),
      ),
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
  content: { 'application/json': { schema: v.partial(v.object({ Event: ExtendedEventSchema })) } },
}
export const EventsRestSearchResponseResponse = {
  description: 'Rest search events response',
  headers: {
    'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' },
    'X-Export-Module-Used': { $ref: '#/components/headers/X-Export-Module-Used' },
    'X-Response-Format': { $ref: '#/components/headers/X-Response-Format' },
  },
  content: {
    'application/json': { schema: v.partial(v.object({ response: EventRestSearchListSchema })) },
  },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Publish'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Job queued'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['https://misp.local/events/alert/1'] })),
          id: v.pipe(v.string(), v.regex(/^\d+$/)),
        }),
      ),
    },
  },
}
export const UnpublishEventResponseResponse = {
  description: 'Unpublish event response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/events/unpublish/1'] })),
        }),
      ),
    },
  },
}
export const EventReportResponseResponse = {
  description: 'An Event Report',
  content: {
    'application/json': { schema: v.partial(v.object({ EventReport: EventReportSchema })) },
  },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': {
      schema: v.array(v.partial(v.object({ EventReport: EventReportSchema }))),
    },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('Present and `true` if the event was successfully enriched.'),
          ),
          success: v.pipe(v.boolean(), v.description('Status message of the operation.')),
          name: v.pipe(v.string(), v.metadata({ examples: ['enrichEvent'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['enrichEvent'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/events/enrichEvent/1'] })),
          data: v.pipe(
            v.string(),
            v.metadata({
              examples: ['#1 attributes have been created during the enrichment process.'],
            }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    },
  },
}
export const GalaxyListResponseResponse = {
  description: 'A list of galaxies',
  content: {
    'application/json': { schema: v.array(v.partial(v.object({ Galaxy: GalaxySchema }))) },
  },
}
export const ExtendedGalaxyResponseResponse = {
  description: 'A extended galaxy response',
  content: { 'application/json': { schema: ExtendedGalaxySchema } },
}
export const UpdateGalaxiesResponseResponse = {
  description: 'Update galaxies response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxies were successfully updated.'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxies were successfully updated.'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/update'] })),
        }),
      ),
    },
  },
}
export const DeleteGalaxyResponseResponse = {
  description: 'Delete galaxy response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully removed.'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully removed.'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/delete'] })),
        }),
      ),
    },
  },
}
export const ImportGalaxyClusterResponseResponse = {
  description: 'Import galaxy cluster response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully imported.'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully imported.'),
          ),
          name: v.pipe(
            v.string(),
            v.metadata({
              examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
            }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
            }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/import'] })),
        }),
      ),
    },
  },
}
export const ExportGalaxyClustersResponseResponse = {
  description: 'Export galaxy clusters response',
  content: {
    'application/json': { schema: v.union([v.array(GalaxyClusterSchema), GalaxyMispFormatSchema]) },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('Present and `true` if the galaxy cluster was successfully attached.'),
          ),
          success: v.pipe(
            v.string(),
            v.description('Status message of the operation.'),
            v.metadata({ examples: ['Cluster attached.'] }),
          ),
          check_publish: v.boolean(),
        }),
      ),
    },
  },
}
export const GalaxyClusterResponseResponse = {
  description: 'Galaxy cluster by ID response',
  content: {
    'application/json': { schema: v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })) },
  },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: v.partial(v.object({ GalaxyCluster: ExtendedGalaxyClusterSchema })),
    },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': {
      schema: v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))),
    },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
            }),
          ),
        }),
      ),
    },
  },
}
export const UnpublishGalaxyClusterResponseResponse = {
  description: 'Unpublish galaxy cluster response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/publish/1'] })),
        }),
      ),
    },
  },
}
export const DeleteGalaxyClusterResponseResponse = {
  description: 'Delete galaxy cluster response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/delete/1'] })),
        }),
      ),
    },
  },
}
export const RestoreGalaxyClusterResponseResponse = {
  description: 'Restore galaxy cluster response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/restore/1'] })),
        }),
      ),
    },
  },
}
export const ResetUserPasswordResponseResponse = {
  description: 'Reset user password response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.pipe(v.string(), v.metadata({ examples: ['New credentials sent.'] })),
        }),
      ),
    },
  },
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
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/admin/users/delete/1'] })),
        }),
      ),
    },
  },
}
export const DeleteUserTotpResponseResponse = {
  description: 'Delete user TOTP response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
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
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/admin/organisations/delete/1'] })),
        }),
      ),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: { 'application/json': { schema: v.partial(v.object({ Server: ServerSchema })) } },
}
export const ServerListResponseResponse = {
  description: 'Server list response',
  content: { 'application/json': { schema: ServerListSchema } },
}
export const DeleteServerResponseResponse = {
  description: 'Delete server response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/delete/1'] })),
        }),
      ),
    },
  },
}
export const PullServerResponseResponse = {
  description: 'Pull server response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/pull/1'] })),
        }),
      ),
    },
  },
}
export const PushServerResponseResponse = {
  description: 'Push server response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/push/1'] })),
        }),
      ),
    },
  },
}
export const ServerVersionResponseResponse = {
  description: 'Server version',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })),
          perm_sync: v.nullable(v.boolean()),
          perm_sighting: v.nullable(v.boolean()),
          perm_galaxy_editor: v.nullable(v.boolean()),
          request_encoding: v.array(v.picklist(['gzip', 'br'])),
        }),
      ),
    },
  },
}
export const ServerPyMISPVersionResponseResponse = {
  description: 'Server PyMISP version',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })) }),
      ),
    },
  },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          version: v.partial(
            v.object({
              current: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
              newest: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
              upToDate: v.pipe(v.string(), v.metadata({ examples: ['same'] })),
            }),
          ),
          phpSettings: v.partial(
            v.object({
              max_execution_time: PhpServerSettingSchema,
              memory_limit: PhpServerSettingSchema,
              upload_max_filesize: PhpServerSettingSchema,
              post_max_size: PhpServerSettingSchema,
            }),
          ),
          gpgStatus: v.pipe(v.string(), v.metadata({ examples: ['FAIL: Failed to load GnuPG'] })),
          proxyStatus: v.pipe(
            v.string(),
            v.metadata({ examples: ['not configured (so not tested)'] }),
          ),
          zmqStatus: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          stix: v.partial(
            v.object({
              operational: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              stix: ServerPackageVersionSchema,
              cybox: ServerPackageVersionSchema,
              mixbox: ServerPackageVersionSchema,
              maec: ServerPackageVersionSchema,
              stix2: ServerPackageVersionSchema,
              pymisp: ServerPackageVersionSchema,
            }),
          ),
          moduleStatus: v.partial(
            v.object({
              Enrichment: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              Import: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              Export: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              Cortex: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            }),
          ),
          writeableDirs: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  '/tmp': 0,
                  '/var/www/MISP/app/tmp': 0,
                  '/var/www/MISP/app/files': 0,
                  '/var/www/MISP/app/files/scripts/tmp': 0,
                },
              ],
            }),
          ),
          writeableFiles: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
              ],
            }),
          ),
          readableFiles: v.pipe(
            v.object({}),
            v.metadata({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] }),
          ),
          dbDiagnostics: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  admin_settings: {
                    table: 'admin_settings',
                    used: '0.03 MB',
                    reclaimable: '0 MB',
                    data_in_bytes: 16384,
                    index_in_bytes: 16384,
                    reclaimable_in_bytes: 0,
                  },
                },
              ],
            }),
          ),
          dbSchemaDiagnostics: v.partial(
            v.object({
              dataSource: v.pipe(v.string(), v.metadata({ examples: ['Database/Mysql'] })),
              actual_db_version: v.pipe(
                v.pipe(v.string(), v.regex(/^\d+$/)),
                v.metadata({ examples: ['68'] }),
              ),
              checked_table_column: v.array(
                v.pipe(v.string(), v.metadata({ examples: ['column_name'] })),
              ),
              diagnostic: v.object({}),
              diagnostic_index: v.union([
                v.pipe(
                  v.object({}),
                  v.metadata({
                    examples: [
                      {
                        event_reports: {
                          event_id: {
                            message: 'Column `event_id` is indexed but should not',
                            sql: 'DROP INDEX `event_id` ON event_reports;',
                          },
                        },
                      },
                    ],
                  }),
                ),
                v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
              ]),
              expected_db_version: v.pipe(
                v.pipe(v.string(), v.regex(/^\d+$/)),
                v.metadata({ examples: ['70'] }),
              ),
              error: v.string(),
              update_locked: v.boolean(),
              remaining_lock_time: v.pipe(v.number(), v.metadata({ examples: [0] })),
              update_fail_number_reached: v.boolean(),
              indexes: v.pipe(
                v.object({}),
                v.metadata({ examples: [{ admin_settings: { id: true, setting: false } }] }),
              ),
              columnPerTable: v.pipe(
                v.object({}),
                v.metadata({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] }),
              ),
            }),
          ),
          redisInfo: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  extensionVersion: '5.1.1',
                  connection: true,
                  redis_version: '5.0.7',
                  redis_git_sha1: 0,
                  redis_git_dirty: 0,
                  redis_build_id: '636cde3b5c7a3923',
                  redis_mode: 'standalone',
                  os: 'Linux 5.8.0-50-generic x86_64',
                  arch_bits: 64,
                  multiplexing_api: 'epoll',
                  atomicvar_api: 'atomic-builtin',
                  gcc_version: '9.2.1',
                  process_id: 1051,
                  run_id: 'f894944d92c978df93a18821fb5ebe30dfd0b257',
                  tcp_port: 6379,
                  uptime_in_seconds: 327116,
                  uptime_in_days: 3,
                  hz: 10,
                  configured_hz: 10,
                  lru_clock: 10365184,
                  executable: '/usr/bin/redis-server',
                  config_file: '/etc/redis/redis.conf',
                  connected_clients: 18,
                  client_recent_max_input_buffer: 2,
                  client_recent_max_output_buffer: 0,
                  blocked_clients: 0,
                  used_memory: 1309488,
                  used_memory_human: '1.25M',
                  used_memory_rss: 5541888,
                  used_memory_rss_human: '5.29M',
                  used_memory_peak: 1410464,
                  used_memory_peak_human: '1.35M',
                  used_memory_peak_perc: '92.84%',
                  used_memory_overhead: 1200800,
                  used_memory_startup: 796232,
                  used_memory_dataset: 108688,
                  used_memory_dataset_perc: '21.18%',
                  allocator_allocated: 1480176,
                  allocator_active: 1896448,
                  allocator_resident: 5890048,
                  total_system_memory: 33406590976,
                  total_system_memory_human: '31.11G',
                  used_memory_lua: 41984,
                  used_memory_lua_human: '41.00K',
                  used_memory_scripts: 0,
                  used_memory_scripts_human: '0B',
                  number_of_cached_scripts: 0,
                  maxmemory: 0,
                  maxmemory_human: '0B',
                  maxmemory_policy: 'noeviction',
                  allocator_frag_ratio: 1.28,
                  allocator_frag_bytes: 416272,
                  allocator_rss_ratio: 3.11,
                  allocator_rss_bytes: 3993600,
                  rss_overhead_ratio: 0.94,
                  rss_overhead_bytes: -348160,
                  mem_fragmentation_ratio: 4.24,
                  mem_fragmentation_bytes: 4233432,
                  mem_not_counted_for_evict: 0,
                  mem_replication_backlog: 0,
                  mem_clients_slaves: 0,
                  mem_clients_normal: 402912,
                  mem_aof_buffer: 0,
                  mem_allocator: 'jemalloc-5.2.1',
                  active_defrag_running: 0,
                  lazyfree_pending_objects: 0,
                  loading: 0,
                  rdb_changes_since_last_save: 0,
                  rdb_bgsave_in_progress: 0,
                  rdb_last_save_time: 1620977919,
                  rdb_last_bgsave_status: 'ok',
                  rdb_last_bgsave_time_sec: 0,
                  rdb_current_bgsave_time_sec: -1,
                  rdb_last_cow_size: 446464,
                  aof_enabled: 0,
                  aof_rewrite_in_progress: 0,
                  aof_rewrite_scheduled: 0,
                  aof_last_rewrite_time_sec: -1,
                  aof_current_rewrite_time_sec: -1,
                  aof_last_bgrewrite_status: 'ok',
                  aof_last_write_status: 'ok',
                  aof_last_cow_size: 0,
                  total_connections_received: 289,
                  total_commands_processed: 252747,
                  instantaneous_ops_per_sec: 7,
                  total_net_input_bytes: 12111506,
                  total_net_output_bytes: 1232466,
                  instantaneous_input_kbps: 0.36,
                  instantaneous_output_kbps: 0.03,
                  rejected_connections: 0,
                  sync_full: 0,
                  sync_partial_ok: 0,
                  sync_partial_err: 0,
                  expired_keys: 17,
                  expired_stale_perc: 0,
                  expired_time_cap_reached_count: 0,
                  evicted_keys: 0,
                  keyspace_hits: 70,
                  keyspace_misses: 62805,
                  pubsub_channels: 0,
                  pubsub_patterns: 0,
                  latest_fork_usec: 168,
                  migrate_cached_sockets: 0,
                  slave_expires_tracked_keys: 0,
                  active_defrag_hits: 0,
                  active_defrag_misses: 0,
                  active_defrag_key_hits: 0,
                  active_defrag_key_misses: 0,
                  role: 'master',
                  connected_slaves: 0,
                  master_replid: 'd5e7afcf4fd1a31e539a4eadd5caf2a7da6d121c',
                  master_replid2: 0,
                  master_repl_offset: 0,
                  second_repl_offset: -1,
                  repl_backlog_active: 0,
                  repl_backlog_size: 1048576,
                  repl_backlog_first_byte_offset: 0,
                  repl_backlog_histlen: 0,
                  used_cpu_sys: 195.014281,
                  used_cpu_user: 217.352183,
                  used_cpu_sys_children: 0.050885,
                  used_cpu_user_children: 0.076436,
                  cluster_enabled: 0,
                  db0: 'keys=15,expires=0,avg_ttl=0',
                  db13: 'keys=12,expires=4,avg_ttl=21265731140',
                },
              ],
            }),
          ),
          finalSettings: v.array(MispSettingSchema),
          extensions: v.partial(
            v.object({
              cli: v.partial(
                v.object({ phpversion: v.pipe(v.string(), v.metadata({ examples: ['7.4.3'] })) }),
              ),
              extensions: v.pipe(
                v.object({}),
                v.metadata({
                  examples: [
                    {
                      json: {
                        web_version: '7.4.3',
                        web_version_outdated: false,
                        cli_version: '7.4.3',
                        cli_version_outdated: false,
                        required: true,
                        info: null,
                      },
                    },
                  ],
                }),
              ),
            }),
          ),
          workers: v.partial(
            v.object({
              cache: WorkersStatusSchema,
              default: WorkersStatusSchema,
              email: WorkersStatusSchema,
              prio: WorkersStatusSchema,
              update: WorkersStatusSchema,
              scheduler: WorkersStatusSchema,
              proc_accessible: v.boolean(),
              controls: v.boolean(),
            }),
          ),
        }),
      ),
    },
  },
}
export const StartWorkerResponseResponse = {
  description: 'Start worker response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/email'] })),
        }),
      ),
    },
  },
}
export const StopWorkerResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/1234'] })),
        }),
      ),
    },
  },
}
export const KillAllWorkersResponseResponse = {
  description: 'Kill all workers response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/killAllWorkers'] })),
        }),
      ),
    },
  },
}
export const RestartWorkersResponseResponse = {
  description: 'Restart workers response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartWorkers'] })),
        }),
      ),
    },
  },
}
export const RestartDeadWorkersResponseResponse = {
  description: 'Restart dead workers response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartDeadWorkers'] })),
        }),
      ),
    },
  },
}
export const GetWorkersResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          cache: WorkersStatusSchema,
          default: WorkersStatusSchema,
          email: WorkersStatusSchema,
          prio: WorkersStatusSchema,
          update: WorkersStatusSchema,
          scheduler: WorkersStatusSchema,
          proc_accessible: v.boolean(),
          controls: v.boolean(),
        }),
      ),
    },
  },
}
export const UpdateServerResponseResponse = {
  description: 'Update server response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          results: v.array(
            v.union([
              UpdateServerResultItemSchema,
              v.pipe(
                v.string(),
                v.metadata({ examples: ['Update failed, you are not on branch'] }),
              ),
            ]),
          ),
        }),
      ),
    },
  },
}
export const UpdateServerJSONResponseResponse = {
  description:
    'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Galaxy: v.nullable(v.object({})),
            Noticelist: v.nullable(v.object({})),
            Warninglist: v.nullable(v.object({})),
            Taxonomy: v.nullable(v.object({})),
            ObjectTemplate: v.nullable(v.object({})),
            ObjectRelationship: v.nullable(v.object({})),
          }),
        ),
        v.partial(
          v.object({
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Server updateJSON job queued. Job ID: 181'] }),
            ),
          }),
        ),
      ]),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/cache'] })),
        }),
      ),
    },
  },
}
export const CreateSyncResponseResponse = {
  description: 'Create server sync',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Server: v.partial(
            v.object({
              url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
              uuid: UUIDSchema,
              authkey: AuthKeyRawSchema,
              Organisation: v.partial(v.object({ name: OrganisationNameSchema, uuid: UUIDSchema })),
            }),
          ),
        }),
      ),
    },
  },
}
export const GetInstanceUUIDResponseResponse = {
  description: 'Get instance UUID response',
  content: { 'application/json': { schema: v.partial(v.object({ uuid: UUIDSchema })) } },
}
export const GetServerSettingResponseResponse = {
  description: 'Get setting response',
  content: { 'application/json': { schema: MispSettingSchema } },
}
export const EditServerSettingResponseResponse = {
  description: 'Edit setting response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/serverSettingsEdit'] })),
        }),
      ),
    },
  },
}
export const SharingGroupResponseResponse = {
  description: 'Get sharing group response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintResponseResponse = {
  description: 'Sharing group blueprint response',
  content: {
    'application/json': {
      schema: v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Organisation: v.partial(
              v.object({
                id: OrganisationIdSchema,
                uuid: UUIDSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['Axiom'] })),
                sector: v.pipe(v.string(), v.metadata({ examples: ['Esports'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['Commercial'] })),
                nationality: v.pipe(v.string(), v.metadata({ examples: ['South Korea'] })),
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const SharingGroupBlueprintIndexResponseResponse = {
  description: 'Sharing group blueprint index response',
  content: {
    'application/json': {
      schema: v.array(
        v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
      ),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Invalid SharingGroupBlueprint.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Invalid SharingGroupBlueprint.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintDeletedResponseResponse = {
  description: 'Response when sharing group blueprint was deleted successfully',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintDetachedResponseResponse = {
  description: 'Response when sharing group was detached from a blueprint successfully',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintExecutedResponseResponse = {
  description: 'Response when sharing group blueprint was executed successfully',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    },
  },
}
export const SharingGroupListResponseResponse = {
  description: 'Get sharing groups response',
  content: {
    'application/json': {
      schema: v.partial(v.object({ response: v.array(SharingGroupListItemSchema) })),
    },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/delete/1'] })),
        }),
      ),
    },
  },
}
export const AddOrganisationToSharingGroupResponseResponse = {
  description: 'Add organisation to a sharing group response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation added to the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation added to the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addOrg'] })),
        }),
      ),
    },
  },
}
export const RemoveOrganisationFromSharingGroupResponseResponse = {
  description: 'Remove organisation from a sharing group response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeOrg'] })),
        }),
      ),
    },
  },
}
export const AddServerToSharingGroupResponseResponse = {
  description: 'Add server to a sharing group response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server added to the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server added to the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addServer'] })),
        }),
      ),
    },
  },
}
export const RemoveServerFromSharingGroupResponseResponse = {
  description: 'Remove server from a sharing group response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server removed from the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server removed from the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeServer'] })),
        }),
      ),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: { 'application/json': { schema: v.array(v.partial(v.object({ Feed: FeedSchema }))) } },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: { 'application/json': { schema: v.partial(v.object({ Feed: FeedSchema })) } },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/enable/1'] })),
        }),
      ),
    },
  },
}
export const DisableFeedResponseResponse = {
  description: 'Disable feed response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/disable/1'] })),
        }),
      ),
    },
  },
}
export const CacheFeedsResponseResponse = {
  description: 'Cache feeds response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/cacheFeed'] })),
        }),
      ),
    },
  },
}
export const FetchFromFeedResponseResponse = {
  description: 'Fetch feed response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          result: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution.'] }),
          ),
        }),
      ),
    },
  },
}
export const FetchFromAllFeedsResponseResponse = {
  description: 'Fetch all feeds response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          result: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution.'] }),
          ),
        }),
      ),
    },
  },
}
export const WarninglistListResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))),
        }),
      ),
    },
  },
}
export const WarninglistToggleEnabledResponseResponse = {
  description: 'Toggle enable warninglists response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.pipe(v.string(), v.metadata({ examples: ['1 warninglist(s) disabled'] })),
        }),
      ),
    },
  },
}
export const WarninglistResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': { schema: v.partial(v.object({ Warninglist: WarninglistSchema })) },
  },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
      ),
    },
  },
}
export const UpdateWarninglistsResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.nullable(v.boolean()),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/warninglists/update'] })),
        }),
      ),
    },
  },
}
export const NoticelistListResponseResponse = {
  description: 'Get noticelists response',
  content: {
    'application/json': { schema: v.array(v.partial(v.object({ Noticelist: NoticelistSchema }))) },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: {
    'application/json': { schema: v.partial(v.object({ Noticelist: NoticelistSchema })) },
  },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/toggleEnable/1'] })),
        }),
      ),
    },
  },
}
export const UpdateNoticelistsResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/update'] })),
        }),
      ),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: { 'application/json': { schema: v.partial(v.object({ Object: ObjectSchema })) } },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: {
    'application/json': { schema: v.partial(v.object({ Object: ExtendedObjectSchema })) },
  },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/objects/delete/1'] })),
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
      schema: v.partial(v.object({ response: v.array(ObjectRestSearchListSchema) })),
    },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: { 'application/json': { schema: v.array(SightingSchema) } },
}
export const SightingResponseResponse = {
  description: 'Add sighting response',
  content: { 'application/json': { schema: SightingSchema } },
}
export const DeleteSightingResponseResponse = {
  description: 'Delete sighting response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sightings/delete/1'] })),
        }),
      ),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: { 'application/json': { schema: v.partial(v.object({ Tag: TagListSchema })) } },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: TagSchema } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
          ),
        }),
      ),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: v.partial(v.object({ Tag: TagSchema })) } },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: { 'application/json': { schema: v.array(ExtendedTagSchema) } },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: { 'application/json': { schema: v.array(v.partial(v.object({ Log: LogSchema }))) } },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            AuthKey: AuthKeySchema,
            User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
          }),
        ),
      ),
    },
  },
}
export const AddAuthKeyResponseResponse = {
  description: 'Auth key response',
  content: { 'application/json': { schema: v.partial(v.object({ AuthKey: AuthKeySchema })) } },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          AuthKey: AuthKeySchema,
          User: v.partial(
            v.object({
              id: UserIdSchema,
              org_id: v.nullable(OrganisationIdSchema),
              email: v.nullable(v.pipe(v.string(), v.email())),
            }),
          ),
        }),
      ),
    },
  },
}
export const DeleteAuthKeyResponseResponse = {
  description: 'Delete auth key response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/auth_keys/delete/1234'] })),
        }),
      ),
    },
  },
}
export const GetUserSettingsResponseResponse = {
  description: 'Get user settings response',
  content: {
    'application/json': {
      schema: v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))),
    },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: {
    'application/json': { schema: v.partial(v.object({ UserSetting: UserSettingSchema })) },
  },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/user_settings/delete/1234'] })),
        }),
      ),
    },
  },
}
export const GetTaxonomiesResponseResponse = {
  description: 'Get taxonomies response',
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Taxonomy: TaxonomySchema,
            total_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of related tags to this taxonomy.'),
            ),
            current_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of active related tags to this taxonomy.'),
            ),
          }),
        ),
      ),
    },
  },
}
export const TaxonomiesResponseResponse = {
  description: 'Get taxonomy response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ Taxonomy: TaxonomySchema, entries: v.array(TaxonomyEntrySchema) }),
      ),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/enable/1234'] })),
        }),
      ),
    },
  },
}
export const DisableTaxonomyResponseResponse = {
  description: 'Disable taxonomy response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/disabled/1234'] })),
        }),
      ),
    },
  },
}
export const UpdateTaxonomiesResponseResponse = {
  description: 'Update taxonomies response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/update'] })),
        }),
      ),
    },
  },
}
export const GetTaxonomyTagsResponseResponse = {
  description: 'Get taxonomy tags response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ Taxonomy: TaxonomySchema, entries: v.array(ExtendedTaxonomyEntrySchema) }),
      ),
    },
  },
}
export const ExportTaxonomyTagsResponseResponse = {
  description: 'Export taxonomy response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          namespace: TaxonomyNamespaceSchema,
          description: TaxonomyDescriptionSchema,
          version: v.pipe(v.number(), v.integer()),
          exclusive: v.boolean(),
          predicates: v.array(TaxonomyPredicateExportSchema),
          values: v.array(TaxonomyValueExportSchema),
        }),
      ),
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
  content: {
    'application/json': { schema: v.partial(v.object({ Collection: CollectionAddEditSchema })) },
  },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': { schema: v.partial(v.object({ Collection: CollectionAddEditSchema })) },
  },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': { schema: v.partial(v.object({ Collection: CollectionFullSchema })) },
  },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: v.array(v.partial(v.object({ Collection: CollectionFullNoElementsSchema }))),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/collections/delete/1'] })),
          id: ModelIdSchema,
        }),
      ),
    },
  },
}

export const postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeHandler = defineHandler(
  {
    param: v.object({
      analystType: AnalystDataTypeSchema,
      analystObjectUUID: UUIDSchema,
      analystObjectType: AnalystObjectTypeSchema,
    }),
    json: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    response: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  },
)

export const postAnalystDataEditAnalystTypeAnalystDataIDHandler = defineHandler({
  param: v.object({
    analystType: AnalystDataTypeSchema,
    analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
  }),
  json: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  response: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
})

export const deleteAnalystDataDeleteAnalystTypeAnalystDataIDHandler = defineHandler({
  param: v.object({
    analystType: AnalystDataTypeSchema,
    analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
  }),
  response: v.partial(
    v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Analyst Note deleted.'] })) }),
  ),
})

export const getAnalystDataIndexAnalystTypeHandler = defineHandler({
  param: v.object({ analystType: AnalystDataTypeSchema }),
  response: v.array(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
})

export const getAnalystDataViewAnalystTypeAnalystDataIDHandler = defineHandler({
  param: v.object({
    analystType: AnalystDataTypeSchema,
    analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
  }),
  response: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
})

export const postAnalystDataIndexMinimalHandler = defineHandler({
  json: v.partial(
    v.object({ orgc_name: v.union([OrganisationNameSchema, v.array(OrganisationNameSchema)]) }),
  ),
  response: v.union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
})

export const postAttributesRestSearchHandler = defineHandler({
  json: AttributeRestSearchFilterSchema,
  response: v.partial(
    v.object({ response: v.partial(v.object({ Attribute: AttributeRestSearchListSchema })) }),
  ),
})

export const postAttributesAddEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  json: AttributeNoIdSchema,
  response: v.partial(v.object({ Attribute: AttributeSchema })),
})

export const putAttributesEditAttributeIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }),
  json: AttributeSchema,
  response: v.partial(v.object({ Attribute: AttributeSchema })),
})

export const deleteAttributesDeleteAttributeIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Attribute deleted.'] })) }),
  ),
})

export const postAttributesRestoreAttributeIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ Attribute: AttributeSchema })),
})

export const postAttributesAddTagAttributeIdTagIdLocalLocalHandler = defineHandler({
  param: v.object({
    attributeId: v.string(),
    tagId: v.string(),
    local: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  json: v.partial(
    v.object({
      attribute: v.pipe(
        v.string(),
        v.description('Attribute ID when path param id is not set'),
        v.metadata({ examples: ['12'] }),
      ),
      attribute_ids: v.pipe(
        v.string(),
        v.description("JSON encoded array of attribute IDs when id is 'selected'"),
        v.metadata({ examples: ['["1","2"]'] }),
      ),
      tag: v.pipe(
        v.string(),
        v.description(
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
        ),
        v.metadata({ examples: ['["tag","1","collection_1"]'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the tag was successfully added, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.string()),
        v.description('Present if the tag was successfully added'),
        v.metadata({ examples: ['Tag added.'] }),
      ),
      check_publish: v.nullable(v.boolean()),
      errors: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Tag could not be added.'] })),
    }),
  ),
})

export const postAttributesRemoveTagAttributeIdTagIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the tag was successfully removed, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.string()),
        v.description('Present if the tag was successfully added'),
        v.metadata({ examples: ['Tag removed.'] }),
      ),
      check_publish: v.nullable(v.boolean()),
      errors: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Tag could not be added.'] })),
    }),
  ),
})

export const getAttributesHandler = defineHandler({ response: AttributeListSchema })

export const getAttributesViewAttributeIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ Attribute: AttributeSchema })),
})

export const getAttributesGetAttributeByB64ValueBase64ValueHandler = defineHandler({
  param: v.object({
    base64Value: v.pipe(v.string(), v.metadata({ examples: ['MTkyLjE2OC4xLjE='] })),
  }),
  response: v.array(AttributeSchema),
})

export const getAttributesAttributeStatisticsContextPercentageHandler = defineHandler({
  param: v.object({
    context: v.optional(v.picklist(['type', 'category']), 'type'),
    percentage: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AttributeStatisticsResponseSchema,
})

export const getAttributesDescribeTypesHandler = defineHandler({
  response: DescribeAttributeTypesResponseSchema,
})

export const postAttributesEnrichAttributeIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }),
  json: EnrichModulesListSchema,
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('Present and `true` if the attribute was successfully enriched.'),
      ),
      success: v.pipe(v.boolean(), v.description('Status message of the operation.')),
      name: v.pipe(v.string(), v.metadata({ examples: ['Job queued (job ID: 1).'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Job queued (job ID: 1).'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/attributes/enrich/1'] })),
    }),
  ),
})

export const postCollectionsAddHandler = defineHandler({
  json: v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]),
  response: v.partial(v.object({ Collection: CollectionAddEditSchema })),
})

export const postCollectionsEditCollectionIdHandler = defineHandler({
  param: v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }),
  json: BaseCollectionSchema,
  response: v.partial(v.object({ Collection: CollectionAddEditSchema })),
})

export const deleteCollectionsDeleteCollectionIdHandler = defineHandler({
  param: v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/collections/delete/1'] })),
      id: ModelIdSchema,
    }),
  ),
})

export const getCollectionsViewCollectionIdHandler = defineHandler({
  param: v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ Collection: CollectionFullSchema })),
})

export const postCollectionsIndexFilterHandler = defineHandler({
  param: v.object({ filter: v.picklist(['my_collections', 'org_collections']) }),
  json: v.partial(
    v.object({
      'Collection.uuid': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(36)),
        v.metadata({ examples: ['c99506a6-%'] }),
      ),
      'Collection.type': v.pipe(v.string(), v.metadata({ examples: ['campaign%'] })),
      'Collection.name': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(191)),
        v.metadata({ examples: ['APT Campaign%'] }),
      ),
    }),
  ),
  response: v.array(v.partial(v.object({ Collection: CollectionFullNoElementsSchema }))),
})

export const getEventReportsViewEventReportIdHandler = defineHandler({
  param: v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ EventReport: EventReportSchema })),
})

export const postEventReportsAddEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  json: EventReportNoIdSchema,
  response: v.partial(v.object({ EventReport: EventReportSchema })),
})

export const postEventReportsEditEventReportIdHandler = defineHandler({
  param: v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ EventReport: EventReportSchema })),
})

export const postEventReportsDeleteEventReportIdHandler = defineHandler({
  param: v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
      errors: v.pipe(
        v.nullable(v.string()),
        v.description('Only present if an error occurred when deleting the event'),
        v.metadata({ examples: ['Event Report was not deleted.'] }),
      ),
    }),
  ),
})

export const postEventReportsDeleteEventReportIdHardDeleteHandler = defineHandler({
  param: v.object({
    eventReportId: v.union([EventReportIdSchema, UUIDSchema]),
    hardDelete: v.picklist(['0', '1']),
  }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
      errors: v.pipe(
        v.nullable(v.string()),
        v.description('Only present if an error occurred when deleting the event'),
        v.metadata({ examples: ['Event Report was not deleted.'] }),
      ),
    }),
  ),
})

export const postEventReportsRestoreEventReportIdHandler = defineHandler({
  param: v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 restored.'] })),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/restore/1'] })),
      errors: v.pipe(
        v.nullable(v.string()),
        v.description('Only present if an error occurred when deleting the event'),
        v.metadata({ examples: ['Event Report was not restored.'] }),
      ),
    }),
  ),
})

export const getEventReportsIndexHandler = defineHandler({
  response: v.array(v.partial(v.object({ EventReport: EventReportSchema }))),
})

export const postEventReportsImportReportFromUrlEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  json: v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://domain.example/blogpost/123.pdf'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the event report was successfully created, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('`true` if the event report was successfully created, `false` if it failed'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Event report imported'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Report downloaded and created'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/importReportFromUrl/1'] })),
      errors: v.pipe(
        v.nullable(v.string()),
        v.description('Only present if an error occurred when deleting the event'),
        v.metadata({
          examples: [
            'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
          ],
        }),
      ),
    }),
  ),
})

export const postEventsRestSearchHandler = defineHandler({
  json: v.partial(
    v.object({
      page: PageSearchFilterSchema,
      limit: LimitSearchFilterSchema,
      value: AttributeValueSchema,
      type: AttributeTypeSchema,
      category: AttributeCategorySchema,
      org: v.union([OrganisationIdSchema, OrganisationNameSchema]),
      tags: TagsRestSearchFilterSchema,
      event_tags: TagsRestSearchFilterSchema,
      searchall: SearchAllRestSearchFilterSchema,
      from: DateRestSearchFilterSchema,
      to: DateRestSearchFilterSchema,
      last: LastRestSearchFilterSchema,
      eventid: EventIdSchema,
      withAttachments: WithAttachmentsRestSearchFilterSchema,
      sharinggroup: SharingGroupIDRestSearchFilterSchema,
      metadata: MetadataRestSearchFilterSchema,
      uuid: UUIDSchema,
      publish_timestamp: TimestampSchema,
      timestamp: TimestampSchema,
      published: PublishedFlagSchema,
      enforceWarninglist: EnforceWarninglistRestSearchFilterSchema,
      sgReferenceOnly: v.pipe(v.boolean(), v.description('Will only return the sharing group ID')),
      requested_attributes: RequestedAttributesRestSearchFilterSchema,
      includeContext: IncludeContextRestSearchFlagSchema,
      headerless: HeaderlessRestSearchFlagSchema,
      includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema,
      attackGalaxy: AttackGalaxyRestSearchFilterSchema,
      to_ids: ToIDSSchema,
      deleted: SoftDeletedFlagValuesToIncludeSchema,
      excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema,
      date: DateRestSearchFilterSchema,
      includeSightingdb: IncludeSightingDbRestSearchFlagSchema,
      tag: TagNameSchema,
      object_relation: ObjectRelationRestSearchFilterSchema,
      threat_level_id: ThreatLevelIdSchema,
      extending: ExtendingRestSearchFlagSchema,
      extended: ExtendedRestSearchFlagSchema,
      returnFormat: EventsRestSearchReturnFormatSchema,
    }),
  ),
  response: v.partial(v.object({ response: EventRestSearchListSchema })),
})

export const postEventsAddHandler = defineHandler({
  json: EventNoIdSchema,
  response: EditedEventSchema,
})

export const putEventsEditEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  json: EventNoIdSchema,
  response: EditedEventSchema,
})

export const deleteEventsDeleteEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('`true` if the event was successfully deleted, `false` if it failed'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Event deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Could not delete Event'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/events/delete/1'] })),
      errors: v.pipe(
        v.nullable(v.string()),
        v.description('Only present if an error occurred when deleting the event'),
        v.metadata({ examples: ['Event was not deleted.'] }),
      ),
    }),
  ),
})

export const getEventsHandler = defineHandler({ response: ExtendedEventListSchema })

export const postEventsIndexHandler = defineHandler({
  json: v.object({
    page: v.optional(PageSearchFilterSchema),
    limit: v.optional(LimitSearchFilterSchema),
    sort: v.optional(SortSearchFieldSchema),
    direction: v.optional(DirectionSearchFieldSchema),
    minimal: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
      ),
    ),
    attribute: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Filter events matching the given string with attributes values'),
        v.metadata({ examples: ['covert channel'] }),
      ),
    ),
    eventid: v.optional(EventIdSchema),
    datefrom: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('Event creation date is greater or equal'),
        v.metadata({ examples: ['2021-03-05'] }),
      ),
    ),
    dateuntil: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('Event creation date is less or equal'),
        v.metadata({ examples: ['2021-03-05'] }),
      ),
    ),
    org: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Filter events by matching the creator organisation name'),
        v.metadata({ examples: ['CIRCL'] }),
      ),
    ),
    eventinfo: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Filter events by matching the event info text'),
        v.metadata({ examples: ['Phishing campaign'] }),
      ),
    ),
    tag: v.optional(TagNameSchema),
    tags: v.optional(
      v.pipe(
        v.nullable(v.array(TagNameSchema)),
        v.description(
          'Filter events by matching *any* of the event tags of a given list of tag names',
        ),
        v.metadata({ examples: [['tlp:amber', 'cycat:scope="exploit"']] }),
      ),
    ),
    distribution: v.optional(DistributionLevelIdSchema),
    sharinggroup: v.optional(SharingGroupIdSchema),
    analysis: v.optional(AnalysisLevelIdSchema),
    threatlevel: v.optional(ThreatLevelIdSchema),
    extending: v.optional(ExtendingRestSearchFlagSchema),
    extended: v.optional(ExtendedRestSearchFlagSchema),
    email: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('Filter events by matching the event creator user email'),
        v.metadata({ examples: ['admin@admin.test'] }),
      ),
    ),
    hasproposal: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    timestamp: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Event timestamp greater or equal'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    publish_timestamp: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Event publish timestamp greater or equal'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    searchDatefrom: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
        ),
        v.metadata({ examples: ['2020-01-20'] }),
      ),
    ),
    searchDateuntil: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
        ),
        v.metadata({ examples: ['2020-01-20'] }),
      ),
    ),
  }),
  response: ExtendedEventListSchema,
})

export const getEventsViewEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ Event: ExtendedEventSchema })),
})

export const postEventsPublishEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Publish'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Job queued'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['https://misp.local/events/alert/1'] })),
      id: v.pipe(v.string(), v.regex(/^\d+$/)),
    }),
  ),
})

export const postEventsUnpublishEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/events/unpublish/1'] })),
    }),
  ),
})

export const postEventsAddTagEventIdTagIdLocalLocalHandler = defineHandler({
  param: v.object({
    eventId: v.union([EventIdSchema, UUIDSchema]),
    tagId: TagIdSchema,
    local: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the tag was successfully added, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.string()),
        v.description('Present if the tag was successfully added'),
        v.metadata({ examples: ['Tag added.'] }),
      ),
      check_publish: v.nullable(v.boolean()),
      errors: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Tag could not be added.'] })),
    }),
  ),
})

export const postEventsRemoveTagEventIdTagIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('`true` if the tag was successfully removed, `false` if it failed'),
      ),
      success: v.pipe(
        v.nullable(v.string()),
        v.description('Present if the tag was successfully added'),
        v.metadata({ examples: ['Tag removed.'] }),
      ),
      check_publish: v.nullable(v.boolean()),
      errors: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Tag could not be added.'] })),
    }),
  ),
})

export const postEventsEnrichEventEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  json: EnrichModulesListSchema,
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.boolean(),
        v.description('Present and `true` if the event was successfully enriched.'),
      ),
      success: v.pipe(v.boolean(), v.description('Status message of the operation.')),
      name: v.pipe(v.string(), v.metadata({ examples: ['enrichEvent'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['enrichEvent'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/events/enrichEvent/1'] })),
      data: v.pipe(
        v.string(),
        v.metadata({
          examples: ['#1 attributes have been created during the enrichment process.'],
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
})

export const getGalaxiesHandler = defineHandler({
  response: v.array(v.partial(v.object({ Galaxy: GalaxySchema }))),
})

export const postGalaxiesHandler = defineHandler({
  json: v.partial(v.object({ value: GalaxyValueSearchFilterSchema })),
  response: v.array(v.partial(v.object({ Galaxy: GalaxySchema }))),
})

export const getGalaxiesViewGalaxyIdHandler = defineHandler({
  param: v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }),
  response: ExtendedGalaxySchema,
})

export const postGalaxiesUpdateHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.nullable(v.boolean()),
        v.description('Present and `true` if the galaxies were successfully updated.'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('Present and `true` if the galaxies were successfully updated.'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/update'] })),
    }),
  ),
})

export const deleteGalaxiesDeleteGalaxyIdHandler = defineHandler({
  param: v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.nullable(v.boolean()),
        v.description('Present and `true` if the galaxy was successfully removed.'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('Present and `true` if the galaxy was successfully removed.'),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/delete'] })),
    }),
  ),
})

export const postGalaxiesImportHandler = defineHandler({
  json: v.array(ImportGalaxyClusterItemSchema),
  response: v.partial(
    v.object({
      saved: v.pipe(
        v.nullable(v.boolean()),
        v.description('Present and `true` if the galaxy was successfully imported.'),
      ),
      success: v.pipe(
        v.nullable(v.boolean()),
        v.description('Present and `true` if the galaxy was successfully imported.'),
      ),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/import'] })),
    }),
  ),
})

export const postGalaxiesExportGalaxyIdHandler = defineHandler({
  param: v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }),
  json: v.partial(
    v.object({
      Galaxy: v.partial(
        v.object({
          default: v.pipe(
            v.boolean(),
            v.description(
              'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
            ),
          ),
          custom: v.pipe(
            v.boolean(),
            v.description(
              'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
            ),
          ),
          distribution: v.pipe(
            v.union([DistributionLevelIdSchema, v.array(DistributionLevelIdSchema)]),
            v.description(
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
            ),
          ),
          format: v.pipe(
            v.picklist(['default', 'misp-galaxy']),
            v.description(
              'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
            ),
          ),
          download: v.pipe(
            v.boolean(),
            v.description(
              'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
            ),
          ),
        }),
      ),
    }),
  ),
  response: v.union([v.array(GalaxyClusterSchema), GalaxyMispFormatSchema]),
})

export const postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocalHandler =
  defineHandler({
    param: v.object({
      attachTargetId: v.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
      attachTargetType: v.picklist(['event', 'attribute', 'tag_collection']),
      local: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
    json: v.partial(
      v.object({
        Galaxy: v.partial(
          v.object({
            target_id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Target galaxy cluster to attach.'),
              v.metadata({ examples: [1235] }),
            ),
          }),
        ),
      }),
    ),
    response: v.partial(
      v.object({
        saved: v.pipe(
          v.boolean(),
          v.description('Present and `true` if the galaxy cluster was successfully attached.'),
        ),
        success: v.pipe(
          v.string(),
          v.description('Status message of the operation.'),
          v.metadata({ examples: ['Cluster attached.'] }),
        ),
        check_publish: v.boolean(),
      }),
    ),
  })

export const postGalaxyClustersAddGalaxyIdHandler = defineHandler({
  param: v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }),
  json: GalaxyClusterSchema,
  response: v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })),
})

export const putGalaxyClustersEditGalaxyClusterIdHandler = defineHandler({
  param: v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  json: GalaxyClusterSchema,
  response: v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })),
})

export const getGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }),
  response: v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))),
})

export const postGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }),
  json: v.partial(
    v.object({
      context: v.picklist(['all', 'default', 'org', 'deleted']),
      searchall: v.pipe(
        v.string(),
        v.description(
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
        ),
        v.metadata({ examples: ['botnet'] }),
      ),
    }),
  ),
  response: v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))),
})

export const getGalaxyClustersViewGalaxyClusterIdHandler = defineHandler({
  param: v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ GalaxyCluster: ExtendedGalaxyClusterSchema })),
})

export const postGalaxyClustersPublishGalaxyClusterIdHandler = defineHandler({
  param: v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'] }),
      ),
    }),
  ),
})

export const postGalaxyClustersUnpublishGalaxyClusterIdHandler = defineHandler({
  param: v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/publish/1'] })),
    }),
  ),
})

export const postGalaxyClustersDeleteGalaxyClusterIdHandler = defineHandler({
  param: v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/delete/1'] })),
    }),
  ),
})

export const postGalaxyClustersRestoreGalaxyClusterIdHandler = defineHandler({
  param: v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/restore/1'] })),
    }),
  ),
})

export const postUsersInitiatePasswordResetUserIdFirstTimeResetHandler = defineHandler({
  param: v.object({ userId: UserIdSchema, firstTimeReset: v.picklist(['0', '1']) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.pipe(v.string(), v.metadata({ examples: ['New credentials sent.'] })),
    }),
  ),
})

export const deleteUsersTotpDeleteUserIdHandler = defineHandler({
  param: v.object({ userId: UserIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
      id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
})

export const postAdminUsersAddHandler = defineHandler({
  json: UserNoIdSchema,
  response: UserSchema,
})

export const putAdminUsersEditUserIdHandler = defineHandler({
  param: v.object({ userId: UserIdSchema }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteAdminUsersDeleteUserIdHandler = defineHandler({
  param: v.object({ userId: UserIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/admin/users/delete/1'] })),
    }),
  ),
})

export const getAdminUsersHandler = defineHandler({ response: UserListSchema })

export const getAdminUsersViewUserIdHandler = defineHandler({
  param: v.object({ userId: UserIdSchema }),
  response: ExtendedUserSchema,
})

export const postAdminOrganisationsAddHandler = defineHandler({
  json: OrganisationNoIdSchema,
  response: OrganisationSchema,
})

export const putAdminOrganisationsEditOrganisationIdHandler = defineHandler({
  param: v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }),
  json: v.partial(
    v.object({
      name: OrganisationNameSchema,
      type: OrganisationTypeSchema,
      nationality: v.nullable(v.string()),
      sector: v.nullable(v.string()),
      contacts: v.nullable(v.string()),
      description: v.nullable(v.string()),
      local: v.nullable(v.boolean()),
      uuid: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      restricted_to_domain: v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
      ),
    }),
  ),
  response: OrganisationSchema,
})

export const deleteAdminOrganisationsDeleteOrganisationIdHandler = defineHandler({
  param: v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/admin/organisations/delete/1'] })),
    }),
  ),
})

export const postAdminLogsHandler = defineHandler({
  json: v.partial(
    v.object({
      page: PageSearchFilterSchema,
      limit: LimitSearchFilterSchema,
      id: LogIdSchema,
      title: LogTitleSchema,
      created: v.union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
      model: ModelNameSchema,
      model_id: ModelIdSchema,
      action: LogActionTypeSchema,
      user_id: UserIdSchema,
      change: v.pipe(
        v.string(),
        v.description('Text search for log change property'),
        v.metadata({ examples: ['%name () => (ORGNAME)%'] }),
      ),
      email: v.pipe(v.string(), v.email()),
      org: v.pipe(
        v.string(),
        v.description('Text search for log organisation name property'),
        v.metadata({ examples: ['ORG_%'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Text search for log change property'),
        v.metadata({ examples: ['%updated by User%'] }),
      ),
      ip: v.pipe(v.string(), v.description('Text search for log ip property')),
    }),
  ),
  response: v.array(v.partial(v.object({ Log: LogSchema }))),
})

export const getOrganisationsHandler = defineHandler({ response: OrganisationListSchema })

export const getOrganisationsViewOrganisationIdHandler = defineHandler({
  param: v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }),
  response: OrganisationSchema,
})

export const postServersAddHandler = defineHandler({
  json: ServerNoIdSchema,
  response: v.partial(v.object({ Server: ServerSchema })),
})

export const putServersEditServerIdHandler = defineHandler({
  param: v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) }),
  json: ServerSchema,
  response: v.partial(v.object({ Server: ServerSchema })),
})

export const postServersDeleteServerIdHandler = defineHandler({
  param: v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/delete/1'] })),
    }),
  ),
})

export const getServersHandler = defineHandler({ response: ServerListSchema })

export const getServersPullServerIdPullTechniqueHandler = defineHandler({
  param: v.object({
    serverId: v.union([ServerIdSchema, UUIDSchema]),
    pullTechnique: v.picklist(['full', 'incremental', 'pull_relevant_clusters']),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/pull/1'] })),
    }),
  ),
})

export const getServersPushServerIdPushTechniqueHandler = defineHandler({
  param: v.object({
    serverId: v.union([ServerIdSchema, UUIDSchema]),
    pushTechnique: v.picklist(['full', 'incremental']),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/push/1'] })),
    }),
  ),
})

export const getServersGetVersionHandler = defineHandler({
  response: v.partial(
    v.object({
      version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })),
      perm_sync: v.nullable(v.boolean()),
      perm_sighting: v.nullable(v.boolean()),
      perm_galaxy_editor: v.nullable(v.boolean()),
      request_encoding: v.array(v.picklist(['gzip', 'br'])),
    }),
  ),
})

export const getServersGetPyMISPVersionHandler = defineHandler({
  response: v.partial(
    v.object({ version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })) }),
  ),
})

export const getServersServerSettingsHandler = defineHandler({
  response: v.partial(
    v.object({
      version: v.partial(
        v.object({
          current: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
          newest: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
          upToDate: v.pipe(v.string(), v.metadata({ examples: ['same'] })),
        }),
      ),
      phpSettings: v.partial(
        v.object({
          max_execution_time: PhpServerSettingSchema,
          memory_limit: PhpServerSettingSchema,
          upload_max_filesize: PhpServerSettingSchema,
          post_max_size: PhpServerSettingSchema,
        }),
      ),
      gpgStatus: v.pipe(v.string(), v.metadata({ examples: ['FAIL: Failed to load GnuPG'] })),
      proxyStatus: v.pipe(v.string(), v.metadata({ examples: ['not configured (so not tested)'] })),
      zmqStatus: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      stix: v.partial(
        v.object({
          operational: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          stix: ServerPackageVersionSchema,
          cybox: ServerPackageVersionSchema,
          mixbox: ServerPackageVersionSchema,
          maec: ServerPackageVersionSchema,
          stix2: ServerPackageVersionSchema,
          pymisp: ServerPackageVersionSchema,
        }),
      ),
      moduleStatus: v.partial(
        v.object({
          Enrichment: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          Import: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          Export: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          Cortex: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
      writeableDirs: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              '/tmp': 0,
              '/var/www/MISP/app/tmp': 0,
              '/var/www/MISP/app/files': 0,
              '/var/www/MISP/app/files/scripts/tmp': 0,
            },
          ],
        }),
      ),
      writeableFiles: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
          ],
        }),
      ),
      readableFiles: v.pipe(
        v.object({}),
        v.metadata({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] }),
      ),
      dbDiagnostics: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              admin_settings: {
                table: 'admin_settings',
                used: '0.03 MB',
                reclaimable: '0 MB',
                data_in_bytes: 16384,
                index_in_bytes: 16384,
                reclaimable_in_bytes: 0,
              },
            },
          ],
        }),
      ),
      dbSchemaDiagnostics: v.partial(
        v.object({
          dataSource: v.pipe(v.string(), v.metadata({ examples: ['Database/Mysql'] })),
          actual_db_version: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.metadata({ examples: ['68'] }),
          ),
          checked_table_column: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['column_name'] })),
          ),
          diagnostic: v.object({}),
          diagnostic_index: v.union([
            v.pipe(
              v.object({}),
              v.metadata({
                examples: [
                  {
                    event_reports: {
                      event_id: {
                        message: 'Column `event_id` is indexed but should not',
                        sql: 'DROP INDEX `event_id` ON event_reports;',
                      },
                    },
                  },
                ],
              }),
            ),
            v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
          ]),
          expected_db_version: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.metadata({ examples: ['70'] }),
          ),
          error: v.string(),
          update_locked: v.boolean(),
          remaining_lock_time: v.pipe(v.number(), v.metadata({ examples: [0] })),
          update_fail_number_reached: v.boolean(),
          indexes: v.pipe(
            v.object({}),
            v.metadata({ examples: [{ admin_settings: { id: true, setting: false } }] }),
          ),
          columnPerTable: v.pipe(
            v.object({}),
            v.metadata({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] }),
          ),
        }),
      ),
      redisInfo: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              extensionVersion: '5.1.1',
              connection: true,
              redis_version: '5.0.7',
              redis_git_sha1: 0,
              redis_git_dirty: 0,
              redis_build_id: '636cde3b5c7a3923',
              redis_mode: 'standalone',
              os: 'Linux 5.8.0-50-generic x86_64',
              arch_bits: 64,
              multiplexing_api: 'epoll',
              atomicvar_api: 'atomic-builtin',
              gcc_version: '9.2.1',
              process_id: 1051,
              run_id: 'f894944d92c978df93a18821fb5ebe30dfd0b257',
              tcp_port: 6379,
              uptime_in_seconds: 327116,
              uptime_in_days: 3,
              hz: 10,
              configured_hz: 10,
              lru_clock: 10365184,
              executable: '/usr/bin/redis-server',
              config_file: '/etc/redis/redis.conf',
              connected_clients: 18,
              client_recent_max_input_buffer: 2,
              client_recent_max_output_buffer: 0,
              blocked_clients: 0,
              used_memory: 1309488,
              used_memory_human: '1.25M',
              used_memory_rss: 5541888,
              used_memory_rss_human: '5.29M',
              used_memory_peak: 1410464,
              used_memory_peak_human: '1.35M',
              used_memory_peak_perc: '92.84%',
              used_memory_overhead: 1200800,
              used_memory_startup: 796232,
              used_memory_dataset: 108688,
              used_memory_dataset_perc: '21.18%',
              allocator_allocated: 1480176,
              allocator_active: 1896448,
              allocator_resident: 5890048,
              total_system_memory: 33406590976,
              total_system_memory_human: '31.11G',
              used_memory_lua: 41984,
              used_memory_lua_human: '41.00K',
              used_memory_scripts: 0,
              used_memory_scripts_human: '0B',
              number_of_cached_scripts: 0,
              maxmemory: 0,
              maxmemory_human: '0B',
              maxmemory_policy: 'noeviction',
              allocator_frag_ratio: 1.28,
              allocator_frag_bytes: 416272,
              allocator_rss_ratio: 3.11,
              allocator_rss_bytes: 3993600,
              rss_overhead_ratio: 0.94,
              rss_overhead_bytes: -348160,
              mem_fragmentation_ratio: 4.24,
              mem_fragmentation_bytes: 4233432,
              mem_not_counted_for_evict: 0,
              mem_replication_backlog: 0,
              mem_clients_slaves: 0,
              mem_clients_normal: 402912,
              mem_aof_buffer: 0,
              mem_allocator: 'jemalloc-5.2.1',
              active_defrag_running: 0,
              lazyfree_pending_objects: 0,
              loading: 0,
              rdb_changes_since_last_save: 0,
              rdb_bgsave_in_progress: 0,
              rdb_last_save_time: 1620977919,
              rdb_last_bgsave_status: 'ok',
              rdb_last_bgsave_time_sec: 0,
              rdb_current_bgsave_time_sec: -1,
              rdb_last_cow_size: 446464,
              aof_enabled: 0,
              aof_rewrite_in_progress: 0,
              aof_rewrite_scheduled: 0,
              aof_last_rewrite_time_sec: -1,
              aof_current_rewrite_time_sec: -1,
              aof_last_bgrewrite_status: 'ok',
              aof_last_write_status: 'ok',
              aof_last_cow_size: 0,
              total_connections_received: 289,
              total_commands_processed: 252747,
              instantaneous_ops_per_sec: 7,
              total_net_input_bytes: 12111506,
              total_net_output_bytes: 1232466,
              instantaneous_input_kbps: 0.36,
              instantaneous_output_kbps: 0.03,
              rejected_connections: 0,
              sync_full: 0,
              sync_partial_ok: 0,
              sync_partial_err: 0,
              expired_keys: 17,
              expired_stale_perc: 0,
              expired_time_cap_reached_count: 0,
              evicted_keys: 0,
              keyspace_hits: 70,
              keyspace_misses: 62805,
              pubsub_channels: 0,
              pubsub_patterns: 0,
              latest_fork_usec: 168,
              migrate_cached_sockets: 0,
              slave_expires_tracked_keys: 0,
              active_defrag_hits: 0,
              active_defrag_misses: 0,
              active_defrag_key_hits: 0,
              active_defrag_key_misses: 0,
              role: 'master',
              connected_slaves: 0,
              master_replid: 'd5e7afcf4fd1a31e539a4eadd5caf2a7da6d121c',
              master_replid2: 0,
              master_repl_offset: 0,
              second_repl_offset: -1,
              repl_backlog_active: 0,
              repl_backlog_size: 1048576,
              repl_backlog_first_byte_offset: 0,
              repl_backlog_histlen: 0,
              used_cpu_sys: 195.014281,
              used_cpu_user: 217.352183,
              used_cpu_sys_children: 0.050885,
              used_cpu_user_children: 0.076436,
              cluster_enabled: 0,
              db0: 'keys=15,expires=0,avg_ttl=0',
              db13: 'keys=12,expires=4,avg_ttl=21265731140',
            },
          ],
        }),
      ),
      finalSettings: v.array(MispSettingSchema),
      extensions: v.partial(
        v.object({
          cli: v.partial(
            v.object({ phpversion: v.pipe(v.string(), v.metadata({ examples: ['7.4.3'] })) }),
          ),
          extensions: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  json: {
                    web_version: '7.4.3',
                    web_version_outdated: false,
                    cli_version: '7.4.3',
                    cli_version_outdated: false,
                    required: true,
                    info: null,
                  },
                },
              ],
            }),
          ),
        }),
      ),
      workers: v.partial(
        v.object({
          cache: WorkersStatusSchema,
          default: WorkersStatusSchema,
          email: WorkersStatusSchema,
          prio: WorkersStatusSchema,
          update: WorkersStatusSchema,
          scheduler: WorkersStatusSchema,
          proc_accessible: v.boolean(),
          controls: v.boolean(),
        }),
      ),
    }),
  ),
})

export const getServersGetWorkersHandler = defineHandler({
  response: v.partial(
    v.object({
      cache: WorkersStatusSchema,
      default: WorkersStatusSchema,
      email: WorkersStatusSchema,
      prio: WorkersStatusSchema,
      update: WorkersStatusSchema,
      scheduler: WorkersStatusSchema,
      proc_accessible: v.boolean(),
      controls: v.boolean(),
    }),
  ),
})

export const postServersStartWorkerWorkerTypeHandler = defineHandler({
  param: v.object({
    workerType: v.picklist(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/email'] })),
    }),
  ),
})

export const postServersStopWorkerWorkerPidHandler = defineHandler({
  param: v.object({ workerPid: v.pipe(v.string(), v.regex(/^\d+$/)) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/1234'] })),
    }),
  ),
})

export const postServersKillAllWorkersHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/killAllWorkers'] })),
    }),
  ),
})

export const postServersRestartWorkersHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartWorkers'] })),
    }),
  ),
})

export const postServersRestartDeadWorkersHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartDeadWorkers'] })),
    }),
  ),
})

export const postServersUpdateHandler = defineHandler({
  response: v.partial(
    v.object({
      results: v.array(
        v.union([
          UpdateServerResultItemSchema,
          v.pipe(v.string(), v.metadata({ examples: ['Update failed, you are not on branch'] })),
        ]),
      ),
    }),
  ),
})

export const postServersUpdateJSONHandler = defineHandler({
  response: v.union([
    v.partial(
      v.object({
        Galaxy: v.nullable(v.object({})),
        Noticelist: v.nullable(v.object({})),
        Warninglist: v.nullable(v.object({})),
        Taxonomy: v.nullable(v.object({})),
        ObjectTemplate: v.nullable(v.object({})),
        ObjectRelationship: v.nullable(v.object({})),
      }),
    ),
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Server updateJSON job queued. Job ID: 181'] }),
        ),
      }),
    ),
  ]),
})

export const postServersCacheHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/cache'] })),
    }),
  ),
})

export const postServersCreateSyncHandler = defineHandler({
  response: v.partial(
    v.object({
      Server: v.partial(
        v.object({
          url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
          uuid: UUIDSchema,
          authkey: AuthKeyRawSchema,
          Organisation: v.partial(v.object({ name: OrganisationNameSchema, uuid: UUIDSchema })),
        }),
      ),
    }),
  ),
})

export const getServersGetInstanceUUIDHandler = defineHandler({
  response: v.partial(v.object({ uuid: UUIDSchema })),
})

export const getServersGetSettingSettingNameHandler = defineHandler({
  param: v.object({
    settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
  }),
  response: MispSettingSchema,
})

export const postServersServerSettingsEditSettingNameHandler = defineHandler({
  param: v.object({
    settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
  }),
  json: v.partial(
    v.object({ value: v.union([v.string(), v.boolean(), v.number(), v.object({})]) }),
  ),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/servers/serverSettingsEdit'] })),
    }),
  ),
})

export const postServersImportHandler = defineHandler({
  json: v.partial(
    v.object({
      name: ServerNameSchema,
      url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
      uuid: UUIDSchema,
      authkey: AuthKeyRawSchema,
      Organisation: v.partial(v.object({ name: OrganisationNameSchema })),
    }),
  ),
  response: v.partial(v.object({ Server: ServerSchema })),
})

export const postSharingGroupsAddHandler = defineHandler({
  json: SharingGroupNoIdSchema,
  response: v.partial(
    v.object({
      SharingGroup: SharingGroupSchema,
      Organisation: OrganisationSchema,
      SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
      SharingGroupServer: v.array(SharingGroupServerSchema),
      editable: v.boolean(),
      deletable: v.boolean(),
    }),
  ),
})

export const postSharingGroupsEditSharingGroupIdHandler = defineHandler({
  param: v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  json: SharingGroupSchema,
  response: v.partial(
    v.object({
      SharingGroup: SharingGroupSchema,
      Organisation: OrganisationSchema,
      SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
      SharingGroupServer: v.array(SharingGroupServerSchema),
      editable: v.boolean(),
      deletable: v.boolean(),
    }),
  ),
})

export const deleteSharingGroupsDeleteSharingGroupIdHandler = defineHandler({
  param: v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/delete/1'] })),
    }),
  ),
})

export const getSharingGroupsHandler = defineHandler({
  response: v.partial(v.object({ response: v.array(SharingGroupListItemSchema) })),
})

export const getSharingGroupsViewSharingGroupIdHandler = defineHandler({
  param: v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      SharingGroup: SharingGroupSchema,
      Organisation: OrganisationSchema,
      SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
      SharingGroupServer: v.array(SharingGroupServerSchema),
      editable: v.boolean(),
      deletable: v.boolean(),
    }),
  ),
})

export const postSharingGroupsAddOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: v.object({
    sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
    organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Organisation added to the sharing group.'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Organisation added to the sharing group.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addOrg'] })),
    }),
  ),
})

export const postSharingGroupsRemoveOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: v.object({
    sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
    organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeOrg'] })),
    }),
  ),
})

export const postSharingGroupsAddServerSharingGroupIdServerIdHandler = defineHandler({
  param: v.object({
    sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
    serverId: v.union([ServerIdSchema, UUIDSchema]),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Server added to the sharing group.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Server added to the sharing group.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addServer'] })),
    }),
  ),
})

export const postSharingGroupsRemoveServerSharingGroupServerIdServerIdHandler = defineHandler({
  param: v.object({
    sharingGroupServerId: SharingGroupServerIdSchema,
    serverId: v.union([ServerIdSchema, UUIDSchema]),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Server removed from the sharing group.'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Server removed from the sharing group.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeServer'] })),
    }),
  ),
})

export const postSharingGroupBlueprintsAddHandler = defineHandler({
  json: SharingGroupBlueprintAddSchema,
  response: v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
})

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdHandler = defineHandler({
  param: v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
      ),
    }),
  ),
})

export const postSharingGroupBlueprintsDetachSharingGroupBlueprintIdHandler = defineHandler({
  param: v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
      ),
    }),
  ),
})

export const postSharingGroupBlueprintsEditSharingGroupBlueprintIdHandler = defineHandler({
  param: v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  json: v.partial(v.object({ SharingGroupBlueprint: SharingGroupBlueprintEditSchema })),
  response: v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
})

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintIdHandler = defineHandler({
  param: v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      name: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
          ],
        }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
          ],
        }),
      ),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
      ),
    }),
  ),
})

export const getSharingGroupBlueprintsIndexHandler = defineHandler({
  response: v.array(
    v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
  ),
})

export const getSharingGroupBlueprintsViewSharingGroupBlueprintIdHandler = defineHandler({
  param: v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
})

export const getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdHandler = defineHandler({
  param: v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }),
  response: v.array(
    v.partial(
      v.object({
        Organisation: v.partial(
          v.object({
            id: OrganisationIdSchema,
            uuid: UUIDSchema,
            name: v.pipe(v.string(), v.metadata({ examples: ['Axiom'] })),
            sector: v.pipe(v.string(), v.metadata({ examples: ['Esports'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['Commercial'] })),
            nationality: v.pipe(v.string(), v.metadata({ examples: ['South Korea'] })),
          }),
        ),
      }),
    ),
  ),
})

export const getFeedsHandler = defineHandler({
  response: v.array(v.partial(v.object({ Feed: FeedSchema }))),
})

export const getFeedsViewFeedIdHandler = defineHandler({
  param: v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ Feed: FeedSchema })),
})

export const postFeedsAddHandler = defineHandler({
  json: v.partial(
    v.object({
      name: FeedNameSchema,
      provider: FeedProviderSchema,
      url: FeedUrlSchema,
      rules: FeedRulesSchema,
      enabled: FeedEnabledFlagSchema,
      distribution: DistributionLevelIdSchema,
      sharing_group_id: SharingGroupIdSchema,
      tag_id: TagIdSchema,
      source_format: FeedSourceFormatSchema,
      fixed_event: FeedFixedEventSchema,
      delta_merge: FeedDeltaMergeFlagSchema,
      event_id: EventIdSchema,
      publish: PublishedFlagSchema,
      override_ids: FeedOverrideIDSFlagSchema,
      input_source: FeedInputSourceSchema,
      delete_local_file: FeedDeleteLocalFileFlagSchema,
      lookup_visible: FeedLookupVisibleFlagSchema,
      headers: FeedHeadersSchema,
      caching_enabled: FeedCachingEnabledFlagSchema,
      force_to_ids: FeedForceToIDSFlagSchema,
      orgc_id: OrganisationIdSchema,
    }),
  ),
  response: v.partial(v.object({ Feed: FeedSchema })),
})

export const putFeedsEditFeedIdHandler = defineHandler({
  param: v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }),
  json: v.partial(
    v.object({
      id: FeedIdSchema,
      name: FeedNameSchema,
      provider: FeedProviderSchema,
      url: FeedUrlSchema,
      rules: FeedRulesSchema,
      enabled: FeedEnabledFlagSchema,
      distribution: DistributionLevelIdSchema,
      sharing_group_id: SharingGroupIdSchema,
      tag_id: TagIdSchema,
      source_format: FeedSourceFormatSchema,
      fixed_event: FeedFixedEventSchema,
      delta_merge: FeedDeltaMergeFlagSchema,
      event_id: EventIdSchema,
      publish: PublishedFlagSchema,
      override_ids: FeedOverrideIDSFlagSchema,
      input_source: FeedInputSourceSchema,
      delete_local_file: FeedDeleteLocalFileFlagSchema,
      lookup_visible: FeedLookupVisibleFlagSchema,
      headers: FeedHeadersSchema,
      caching_enabled: FeedCachingEnabledFlagSchema,
      force_to_ids: FeedForceToIDSFlagSchema,
      orgc_id: OrganisationIdSchema,
    }),
  ),
  response: v.partial(v.object({ Feed: FeedSchema })),
})

export const postFeedsEnableFeedIdHandler = defineHandler({
  param: v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/enable/1'] })),
    }),
  ),
})

export const postFeedsDisableFeedIdHandler = defineHandler({
  param: v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/disable/1'] })),
    }),
  ),
})

export const postFeedsCacheFeedsCacheFeedsScopeHandler = defineHandler({
  param: v.object({ cacheFeedsScope: v.picklist(['all', 'csv', 'freetext']) }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/cacheFeed'] })),
    }),
  ),
})

export const postFeedsFetchFromFeedFeedIdHandler = defineHandler({
  param: v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      result: v.pipe(
        v.string(),
        v.metadata({ examples: ['Pull queued for background execution.'] }),
      ),
    }),
  ),
})

export const postFeedsFetchFromAllFeedsHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.pipe(
        v.string(),
        v.metadata({ examples: ['Pull queued for background execution.'] }),
      ),
    }),
  ),
})

export const getWarninglistsHandler = defineHandler({
  response: v.partial(
    v.object({ Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))) }),
  ),
})

export const postWarninglistsHandler = defineHandler({
  form: v.partial(
    v.object({
      value: v.pipe(
        v.nullable(v.string()),
        v.description('Search term to be used to match warninglists name, description or type.'),
      ),
      enabled: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({ Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))) }),
  ),
})

export const postWarninglistsToggleEnableHandler = defineHandler({
  form: v.partial(
    v.object({
      id: v.union([
        WarninglistIdSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(WarninglistIdSchema),
        ),
      ]),
      name: v.union([
        v.pipe(v.string(), v.metadata({ examples: ['%search term%'] })),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: ['%search term%'] }))),
        ),
      ]),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.pipe(v.string(), v.metadata({ examples: ['1 warninglist(s) disabled'] })),
    }),
  ),
})

export const getWarninglistsViewWarninglistIdHandler = defineHandler({
  param: v.object({ warninglistId: WarninglistIdSchema }),
  response: v.partial(v.object({ Warninglist: WarninglistSchema })),
})

export const postWarninglistsCheckValueHandler = defineHandler({
  json: v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] }))),
  response: v.pipe(
    v.object({}),
    v.metadata({
      examples: [{ '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] }],
    }),
  ),
})

export const postWarninglistsUpdateHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.nullable(v.boolean()),
      name: v.pipe(v.string(), v.metadata({ examples: ['Successfully updated 1 warninglists.'] })),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/warninglists/update'] })),
    }),
  ),
})

export const getNoticelistsHandler = defineHandler({
  response: v.array(v.partial(v.object({ Noticelist: NoticelistSchema }))),
})

export const getNoticelistsViewNoticelistIdHandler = defineHandler({
  param: v.object({ noticelistId: NoticelistIdSchema }),
  response: v.partial(v.object({ Noticelist: NoticelistSchema })),
})

export const postNoticelistsToggleEnableNoticelistIdHandler = defineHandler({
  param: v.object({ noticelistId: NoticelistIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/toggleEnable/1'] })),
    }),
  ),
})

export const postNoticelistsUpdateHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Successfully updated 1 noticelists.'] })),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/update'] })),
    }),
  ),
})

export const postObjectsRestsearchHandler = defineHandler({
  json: ObjectRestSearchFilterSchema,
  response: v.partial(v.object({ response: v.array(ObjectRestSearchListSchema) })),
})

export const postObjectsAddEventIdObjectTemplateIdHandler = defineHandler({
  param: v.object({
    eventId: v.union([EventIdSchema, UUIDSchema]),
    objectTemplateId: v.union([ObjectTemplateIdSchema, UUIDSchema]),
  }),
  json: v.partial(
    v.object({
      Attribute: v.array(
        v.partial(
          v.object({
            category: AttributeCategorySchema,
            value: AttributeValueSchema,
            to_ids: ToIDSSchema,
            disable_correlation: DisableCorrelationFlagSchema,
            distribution: DistributionLevelIdSchema,
            comment: AttributeCommentSchema,
            object_relation: ObjectRelationSchema,
          }),
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ Object: ObjectSchema })),
})

export const getObjectsViewObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.union([ObjectIdSchema, UUIDSchema]) }),
  response: v.partial(v.object({ Object: ExtendedObjectSchema })),
})

export const deleteObjectsDeleteObjectIdHardDeleteHandler = defineHandler({
  param: v.object({
    objectId: v.union([ObjectIdSchema, UUIDSchema]),
    hardDelete: v.picklist(['0', '1']),
  }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/objects/delete/1'] })),
    }),
  ),
})

export const getSightingsIndexEventIdHandler = defineHandler({
  param: v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }),
  response: v.array(SightingSchema),
})

export const postSightingsAddHandler = defineHandler({
  json: v.partial(
    v.object({
      values: v.array(AttributeValueSchema),
      timestamp: NullableTimestampSchema,
      filters: AttributeRestSearchFilterSchema,
    }),
  ),
  response: SightingSchema,
})

export const postSightingsAddAttributeIdHandler = defineHandler({
  param: v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }),
  response: SightingSchema,
})

export const postSightingsDeleteSightingIdHandler = defineHandler({
  param: v.object({ sightingId: SightingIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/sightings/delete/1'] })),
    }),
  ),
})

export const getTagsHandler = defineHandler({
  response: v.partial(v.object({ Tag: TagListSchema })),
})

export const getTagsViewTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  response: TagSchema,
})

export const postTagsAddHandler = defineHandler({ json: TagNoIdSchema, response: TagSchema })

export const postTagsDeleteTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
      ),
    }),
  ),
})

export const postTagsEditTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  json: TagNoIdSchema,
  response: v.partial(v.object({ Tag: TagSchema })),
})

export const getTagsSearchTagSearchTermHandler = defineHandler({
  param: v.object({ tagSearchTerm: v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })) }),
  response: v.array(ExtendedTagSchema),
})

export const getAuthKeysHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        AuthKey: AuthKeySchema,
        User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
      }),
    ),
  ),
})

export const postAuthKeysHandler = defineHandler({
  json: v.partial(
    v.object({
      page: PageSearchFilterSchema,
      limit: LimitSearchFilterSchema,
      id: AuthKeyIdSchema,
      uuid: UUIDSchema,
      authkey_start: v.pipe(
        v.string(),
        v.description('Search term matching the first 4 characters of the authkey'),
      ),
      authkey_end: v.pipe(
        v.string(),
        v.description('Search term matching the last 4 characters of the authkey'),
      ),
      created: DateRestSearchFilterSchema,
      expiration: DateRestSearchFilterSchema,
      read_only: IsReadOnlySchema,
      user_id: UserIdSchema,
      comment: v.string(),
      allowed_ips: v.pipe(
        v.string(),
        v.description('Stringified JSON array of the IP addresses.'),
        v.metadata({ examples: ['["127.0.0.1","127.0.0.2"]'] }),
      ),
      last_used: DateRestSearchFilterSchema,
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        AuthKey: AuthKeySchema,
        User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
      }),
    ),
  ),
})

export const postAuthKeysAddUserIdHandler = defineHandler({
  param: v.object({ userId: UserIdSchema }),
  json: v.partial(
    v.object({
      uuid: UUIDSchema,
      read_only: IsReadOnlySchema,
      user_id: UserIdSchema,
      comment: v.string(),
      allowed_ips: v.nullable(
        v.array(
          v.pipe(v.string(), v.description('IP address'), v.metadata({ examples: ['127.0.0.1'] })),
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ AuthKey: AuthKeySchema })),
})

export const getAuthKeysViewAuthKeyIdHandler = defineHandler({
  param: v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      AuthKey: AuthKeySchema,
      User: v.partial(
        v.object({
          id: UserIdSchema,
          org_id: v.nullable(OrganisationIdSchema),
          email: v.nullable(v.pipe(v.string(), v.email())),
        }),
      ),
    }),
  ),
})

export const postAuthKeysEditAuthKeyIdHandler = defineHandler({
  param: v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }),
  json: v.partial(
    v.object({
      read_only: IsReadOnlySchema,
      comment: v.string(),
      allowed_ips: v.nullable(
        v.array(
          v.pipe(v.string(), v.description('IP address'), v.metadata({ examples: ['127.0.0.1'] })),
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      AuthKey: AuthKeySchema,
      User: v.partial(
        v.object({
          id: UserIdSchema,
          org_id: v.nullable(OrganisationIdSchema),
          email: v.nullable(v.pipe(v.string(), v.email())),
        }),
      ),
    }),
  ),
})

export const deleteAuthKeysDeleteAuthKeyIdHandler = defineHandler({
  param: v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/auth_keys/delete/1234'] })),
    }),
  ),
})

export const getUserSettingsHandler = defineHandler({
  response: v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))),
})

export const postUserSettingsHandler = defineHandler({
  json: v.partial(
    v.object({ id: UserSettingIdSchema, setting: UserSettingNameSchema, user_id: UserIdSchema }),
  ),
  response: v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))),
})

export const getUserSettingsViewUserSettingIdHandler = defineHandler({
  param: v.object({ userSettingId: UserSettingIdSchema }),
  response: v.partial(v.object({ UserSetting: UserSettingSchema })),
})

export const postUserSettingsSetSettingUserIdUserSettingNameHandler = defineHandler({
  param: v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
  json: v.union([
    DashboardUserSettingSchema,
    PublishAlertFilterUserSettingSchema,
    DashboardAccessUserSettingSchema,
    HomepageUserSettingSchema,
    DefaultRestSearchParametersUserSettingSchema,
    TagNumericalValueOverrideUserSettingSchema,
    EventIndexHideColumnsUserSettingSchema,
  ]),
  response: v.partial(v.object({ UserSetting: UserSettingSchema })),
})

export const getUserSettingsGetSettingUserIdUserSettingNameHandler = defineHandler({
  param: v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
  response: v.partial(v.object({ UserSetting: UserSettingSchema })),
})

export const deleteUserSettingsDeleteUserSettingIdHandler = defineHandler({
  param: v.object({ userSettingId: UserSettingIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/user_settings/delete/1234'] })),
    }),
  ),
})

export const getTaxonomiesHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        Taxonomy: TaxonomySchema,
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Amount of related tags to this taxonomy.'),
        ),
        current_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Amount of active related tags to this taxonomy.'),
        ),
      }),
    ),
  ),
})

export const getTaxonomiesViewTaxonomyIdHandler = defineHandler({
  param: v.object({ taxonomyId: TaxonomyIdSchema }),
  response: v.partial(
    v.object({ Taxonomy: TaxonomySchema, entries: v.array(TaxonomyEntrySchema) }),
  ),
})

export const postTaxonomiesEnableTaxonomyIdHandler = defineHandler({
  param: v.object({ taxonomyId: TaxonomyIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/enable/1234'] })),
    }),
  ),
})

export const postTaxonomiesDisableTaxonomyIdHandler = defineHandler({
  param: v.object({ taxonomyId: TaxonomyIdSchema }),
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/disabled/1234'] })),
    }),
  ),
})

export const postTaxonomiesUpdateHandler = defineHandler({
  response: v.partial(
    v.object({
      saved: v.boolean(),
      success: v.boolean(),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/update'] })),
    }),
  ),
})

export const getTaxonomiesTaxonomyTagsTaxonomyIdHandler = defineHandler({
  param: v.object({ taxonomyId: TaxonomyIdSchema }),
  response: v.partial(
    v.object({ Taxonomy: TaxonomySchema, entries: v.array(ExtendedTaxonomyEntrySchema) }),
  ),
})

export const getTaxonomiesExportTaxonomyIdHandler = defineHandler({
  param: v.object({ taxonomyId: TaxonomyIdSchema }),
  response: v.partial(
    v.object({
      namespace: TaxonomyNamespaceSchema,
      description: TaxonomyDescriptionSchema,
      version: v.pipe(v.number(), v.integer()),
      exclusive: v.boolean(),
      predicates: v.array(TaxonomyPredicateExportSchema),
      values: v.array(TaxonomyValueExportSchema),
    }),
  ),
})
