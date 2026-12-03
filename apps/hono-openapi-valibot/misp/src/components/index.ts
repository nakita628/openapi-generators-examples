import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AnalystDataIDSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'AnalystDataID' }),
)

export type AnalystDataID = v.InferOutput<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = v.pipe(
  v.picklist(['Note', 'Opinion', 'Relationship']),
  v.metadata({ ref: 'AnalystDataType' }),
)

export type AnalystDataType = v.InferOutput<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AnalystObjectType' }),
)

export type AnalystObjectType = v.InferOutput<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['john.doe@admin.test'] })),
  v.metadata({ ref: 'AnalystDataAuthors' }),
)

export type AnalystDataAuthors = v.InferOutput<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['Provide more context'] })),
  v.metadata({ ref: 'AnalystNoteNote' }),
)

export type AnalystNoteNote = v.InferOutput<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = v.pipe(
  v.pipe(v.string(), v.description('RFC5646 Language code'), v.metadata({ examples: ['fr-BE'] })),
  v.metadata({ ref: 'AnalystNoteLanguage' }),
)

export type AnalystNoteLanguage = v.InferOutput<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AnalystNoteOpinion' }),
)

export type AnalystNoteOpinion = v.InferOutput<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] }),
  ),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const DistributionLevelIdSchema = v.pipe(
  v.pipe(
    v.picklist(['0', '1', '2', '3', '4', '5']),
    v.description(
      'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
    ),
    v.metadata({ examples: ['4'] }),
  ),
  v.metadata({ ref: 'DistributionLevelId' }),
)

export type DistributionLevelId = v.InferOutput<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
    v.metadata({ examples: ['1'] }),
  ),
  v.metadata({ ref: 'SharingGroupIntId' }),
)

export type SharingGroupIntId = v.InferOutput<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  v.metadata({ ref: 'SharingGroupUuidId' }),
)

export type SharingGroupUuidId = v.InferOutput<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = v.pipe(
  v.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
  v.metadata({ ref: 'SharingGroupId' }),
)

export type SharingGroupId = v.InferOutput<typeof SharingGroupIdSchema>

export const IsLockedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsLocked' }))

export type IsLocked = v.InferOutput<typeof IsLockedSchema>

export const AnalystDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnalystData' }),
)

export type AnalystData = v.InferOutput<typeof AnalystDataSchema>

export const AnalystNoteSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        note: AnalystNoteNoteSchema,
        language: AnalystNoteLanguageSchema,
        note_type_name: v.literal('Note'),
      }),
    ),
    AnalystDataSchema,
  ]),
  v.metadata({ ref: 'AnalystNote' }),
)

export type AnalystNote = v.InferOutput<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        comment: AnalystNoteNoteSchema,
        opinion: AnalystNoteOpinionSchema,
        note_type_name: v.literal('Opinion'),
      }),
    ),
    AnalystDataSchema,
  ]),
  v.metadata({ ref: 'AnalystOpinion' }),
)

export type AnalystOpinion = v.InferOutput<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        related_object_uuid: UUIDSchema,
        related_object_type: AnalystObjectTypeSchema,
        relationship_type: v.pipe(v.string(), v.metadata({ examples: ['related-to'] })),
        note_type_name: v.literal('Relationship'),
      }),
    ),
    AnalystDataSchema,
  ]),
  v.metadata({ ref: 'AnalystRelationship' }),
)

export type AnalystRelationship = v.InferOutput<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MinimalAnalystData' }),
)

export type MinimalAnalystData = v.InferOutput<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = v.pipe(
  v.pipe(v.pipe(v.array(v.object({})), v.maxLength(0)), v.description('Minimal Analyst Data')),
  v.metadata({ ref: 'MinimalAnalystDataEmpty' }),
)

export type MinimalAnalystDataEmpty = v.InferOutput<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'AttributeId' }),
)

export type AttributeId = v.InferOutput<typeof AttributeIdSchema>

export const AttributeTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AttributeType' }),
)

export type AttributeType = v.InferOutput<typeof AttributeTypeSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(131071)), v.metadata({ examples: ['127.0.0.1'] })),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeCategorySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AttributeCategory' }),
)

export type AttributeCategory = v.InferOutput<typeof AttributeCategorySchema>

export const AttributeCommentSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({ examples: ['logged source ip'] }),
  ),
  v.metadata({ ref: 'AttributeComment' }),
)

export type AttributeComment = v.InferOutput<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = v.InferOutput<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = v.pipe(
  v.pipe(v.string(), v.description('base64 representation of the attachment')),
  v.metadata({ ref: 'AttributeAttachment' }),
)

export type AttributeAttachment = v.InferOutput<typeof AttributeAttachmentSchema>

export const EventIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'EventId' }),
)

export type EventId = v.InferOutput<typeof EventIdSchema>

export const ObjectIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'ObjectId' }),
)

export type ObjectId = v.InferOutput<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.metadata({ examples: ['sensor'] }),
  ),
  v.metadata({ ref: 'NullableObjectRelation' }),
)

export type NullableObjectRelation = v.InferOutput<typeof NullableObjectRelationSchema>

export const ToIDSSchema = v.pipe(v.optional(v.boolean(), true), v.metadata({ ref: 'ToIDS' }))

export type ToIDS = v.InferOutput<typeof ToIDSSchema>

export const NullableTimestampSchema = v.pipe(
  v.pipe(
    v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))), '0'),
    v.metadata({ examples: ['1617875568'] }),
  ),
  v.metadata({ ref: 'NullableTimestamp' }),
)

export type NullableTimestamp = v.InferOutput<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.metadata({ ref: 'SoftDeletedFlag' }),
)

export type SoftDeletedFlag = v.InferOutput<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.metadata({ ref: 'DisableCorrelationFlag' }),
)

export type DisableCorrelationFlag = v.InferOutput<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = v.pipe(
  v.pipe(
    v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))), null),
    v.metadata({ examples: ['1581984000000000'] }),
  ),
  v.metadata({ ref: 'NullableMicroTimestamp' }),
)

export type NullableMicroTimestamp = v.InferOutput<typeof NullableMicroTimestampSchema>

export const TagIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'TagId' }),
)

export type TagId = v.InferOutput<typeof TagIdSchema>

export const TagNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['tlp:white'] })),
  v.metadata({ ref: 'TagName' }),
)

export type TagName = v.InferOutput<typeof TagNameSchema>

export const TagColourSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(7)), v.metadata({ examples: ['#ffffff'] })),
  v.metadata({ ref: 'TagColour' }),
)

export type TagColour = v.InferOutput<typeof TagColourSchema>

export const IsExportableSchema = v.pipe(
  v.optional(v.boolean(), true),
  v.metadata({ ref: 'IsExportable' }),
)

export type IsExportable = v.InferOutput<typeof IsExportableSchema>

export const OrganisationIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'OrganisationId' }),
)

export type OrganisationId = v.InferOutput<typeof OrganisationIdSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const HideTagFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.metadata({ ref: 'HideTagFlag' }),
)

export type HideTagFlag = v.InferOutput<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = v.pipe(
  v.pipe(v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))), v.metadata({ examples: ['12345'] })),
  v.metadata({ ref: 'TagNumericalValue' }),
)

export type TagNumericalValue = v.InferOutput<typeof TagNumericalValueSchema>

export const IsGalaxySchema = v.pipe(v.optional(v.boolean(), true), v.metadata({ ref: 'IsGalaxy' }))

export type IsGalaxy = v.InferOutput<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = v.pipe(
  v.optional(v.boolean(), true),
  v.metadata({ ref: 'IsCustomGalaxy' }),
)

export type IsCustomGalaxy = v.InferOutput<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 1),
  v.metadata({ ref: 'IsInherited' }),
)

export type IsInherited = v.InferOutput<typeof IsInheritedSchema>

export const TagNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TagNoId' }),
)

export type TagNoId = v.InferOutput<typeof TagNoIdSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ id: TagIdSchema })), TagNoIdSchema]),
    v.description(
      'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const GalaxyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'GalaxyId' }),
)

export type GalaxyId = v.InferOutput<typeof GalaxyIdSchema>

export const GalaxyNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['Ransomware'] })),
  v.metadata({ ref: 'GalaxyName' }),
)

export type GalaxyName = v.InferOutput<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['ransomware'] })),
  v.metadata({ ref: 'GalaxyType' }),
)

export type GalaxyType = v.InferOutput<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({ examples: ['Ransomware galaxy based on ...'] }),
  ),
  v.metadata({ ref: 'GalaxyDescription' }),
)

export type GalaxyDescription = v.InferOutput<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['1'] })),
  v.metadata({ ref: 'GalaxyVersion' }),
)

export type GalaxyVersion = v.InferOutput<typeof GalaxyVersionSchema>

export const IconSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['globe'] })),
  v.metadata({ ref: 'Icon' }),
)

export type Icon = v.InferOutput<typeof IconSchema>

export const GalaxyNamespaceSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['misp'] })),
  v.metadata({ ref: 'GalaxyNamespace' }),
)

export type GalaxyNamespace = v.InferOutput<typeof GalaxyNamespaceSchema>

export const GalaxySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Galaxy' }),
)

export type Galaxy = v.InferOutput<typeof GalaxySchema>

export const AttributeNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AttributeNoId' }),
)

export type AttributeNoId = v.InferOutput<typeof AttributeNoIdSchema>

export const AttributeSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: AttributeIdSchema })), AttributeNoIdSchema]),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const DecayingModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DecayingModel' }),
)

export type DecayingModel = v.InferOutput<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DecayingModelParameters' }),
)

export type DecayingModelParameters = v.InferOutput<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FullDecayingModel' }),
)

export type FullDecayingModel = v.InferOutput<typeof FullDecayingModelSchema>

export const DecayScoreSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DecayScore' }),
)

export type DecayScore = v.InferOutput<typeof DecayScoreSchema>

export const DecayScoreListSchema = v.pipe(
  v.array(DecayScoreSchema),
  v.metadata({ ref: 'DecayScoreList' }),
)

export type DecayScoreList = v.InferOutput<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = v.pipe(
  v.intersect([
    AttributeSchema,
    v.partial(
      v.object({
        data: AttributeAttachmentSchema,
        event_uuid: UUIDSchema,
        decay_score: DecayScoreListSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'ExtendedAttribute' }),
)

export type ExtendedAttribute = v.InferOutput<typeof ExtendedAttributeSchema>

export const AttributeListSchema = v.pipe(
  v.array(AttributeSchema),
  v.metadata({ ref: 'AttributeList' }),
)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const EventInfoSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({ examples: ['logged source ip'] }),
  ),
  v.metadata({ ref: 'EventInfo' }),
)

export type EventInfo = v.InferOutput<typeof EventInfoSchema>

export const PublishedFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.metadata({ ref: 'PublishedFlag' }),
)

export type PublishedFlag = v.InferOutput<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = v.pipe(
  v.pipe(
    v.picklist(['0', '1', '2']),
    v.description(
      'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
    ),
  ),
  v.metadata({ ref: 'AnalysisLevelId' }),
)

export type AnalysisLevelId = v.InferOutput<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['321'] })),
  v.metadata({ ref: 'EventAttributeCount' }),
)

export type EventAttributeCount = v.InferOutput<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EventProposalEmailLock' }),
)

export type EventProposalEmailLock = v.InferOutput<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = v.pipe(
  v.pipe(
    v.picklist(['1', '2', '3', '4']),
    v.description(
      'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
    ),
  ),
  v.metadata({ ref: 'ThreatLevelId' }),
)

export type ThreatLevelId = v.InferOutput<typeof ThreatLevelIdSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.string(), v.regex(/^\d+$/)), '0'),
    v.metadata({ examples: ['1617875568'] }),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ExtendsUUIDSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(36))),
    v.metadata({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] }),
  ),
  v.metadata({ ref: 'ExtendsUUID' }),
)

export type ExtendsUUID = v.InferOutput<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EventNoId' }),
)

export type EventNoId = v.InferOutput<typeof EventNoIdSchema>

export const EventSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: EventIdSchema })), EventNoIdSchema]),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ObjectNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(131071)), v.metadata({ examples: ['ail-leak'] })),
  v.metadata({ ref: 'ObjectName' }),
)

export type ObjectName = v.InferOutput<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ObjectMetaCategory' }),
)

export type ObjectMetaCategory = v.InferOutput<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'ObjectDescription' }))

export type ObjectDescription = v.InferOutput<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1'] })),
  v.metadata({ ref: 'ObjectTemplateVersion' }),
)

export type ObjectTemplateVersion = v.InferOutput<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Object' }),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = v.pipe(
  v.intersect([
    ExtendedAttributeSchema,
    v.partial(v.object({ Event: EventSchema, Object: ObjectSchema, Tag: TagListSchema })),
  ]),
  v.metadata({ ref: 'AttributeRestSearchListItem' }),
)

export type AttributeRestSearchListItem = v.InferOutput<typeof AttributeRestSearchListItemSchema>

export const AttributeRestSearchListSchema = v.pipe(
  v.array(AttributeRestSearchListItemSchema),
  v.metadata({ ref: 'AttributeRestSearchList' }),
)

export type AttributeRestSearchList = v.InferOutput<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
    ),
    v.metadata({ examples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]] }),
  ),
  v.metadata({ ref: 'AttributeStatisticsResponse' }),
)

export type AttributeStatisticsResponse = v.InferOutput<typeof AttributeStatisticsResponseSchema>

export const DescribeAttributeTypesResponseSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Lists available attribute types, default categories and category-type mappings.',
    ),
  ),
  v.metadata({ ref: 'DescribeAttributeTypesResponse' }),
)

export type DescribeAttributeTypesResponse = v.InferOutput<
  typeof DescribeAttributeTypesResponseSchema
>

export const PageSearchFilterSchema = v.pipe(
  v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  ),
  v.metadata({ ref: 'PageSearchFilter' }),
)

export type PageSearchFilter = v.InferOutput<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    ),
    v.description(
      "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
    ),
  ),
  v.metadata({ ref: 'LimitSearchFilter' }),
)

export type LimitSearchFilter = v.InferOutput<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['ORGNAME'] })),
  v.metadata({ ref: 'OrganisationName' }),
)

export type OrganisationName = v.InferOutput<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = v.pipe(
  v.nullable(v.array(v.pipe(v.string(), v.metadata({ examples: ['tlp:amber'] })))),
  v.metadata({ ref: 'TagsRestSearchFilter' }),
)

export type TagsRestSearchFilter = v.InferOutput<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
    ),
    v.metadata({ examples: ['malware'] }),
  ),
  v.metadata({ ref: 'SearchAllRestSearchFilter' }),
)

export type SearchAllRestSearchFilter = v.InferOutput<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
    ),
  ),
  v.metadata({ ref: 'DateRestSearchFilter' }),
)

export type DateRestSearchFilter = v.InferOutput<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(v.union([v.pipe(v.number(), v.integer()), v.string()])),
    v.description(
      'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
    ),
  ),
  v.metadata({ ref: 'LastRestSearchFilter' }),
)

export type LastRestSearchFilter = v.InferOutput<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Extends the response with the base64 representation of the attachment, if there is one',
    ),
  ),
  v.metadata({ ref: 'WithAttachmentsRestSearchFilter' }),
)

export type WithAttachmentsRestSearchFilter = v.InferOutput<
  typeof WithAttachmentsRestSearchFilterSchema
>

export const EnforceWarninglistRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(v.boolean()),
    v.description(
      'Should the warning list be enforced. Adds blocked field for matching attributes',
    ),
  ),
  v.metadata({ ref: 'EnforceWarninglistRestSearchFilter' }),
)

export type EnforceWarninglistRestSearchFilter = v.InferOutput<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.metadata({ ref: 'ToIDSRestSearchFlag' }),
)

export type ToIDSRestSearchFlag = v.InferOutput<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
    ),
  ),
  v.metadata({ ref: 'SoftDeletedFlagValuesToInclude' }),
)

export type SoftDeletedFlagValuesToInclude = v.InferOutput<
  typeof SoftDeletedFlagValuesToIncludeSchema
>

export const SharingGroupIDRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(v.any()),
    v.description('Sharing group ID(s), either as single string or list of IDs'),
  ),
  v.metadata({ ref: 'SharingGroupIDRestSearchFilter' }),
)

export type SharingGroupIDRestSearchFilter = v.InferOutput<
  typeof SharingGroupIDRestSearchFilterSchema
>

export const DecayingModelRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Specify the decaying model from which the decaying score should be calculated'),
  ),
  v.metadata({ ref: 'DecayingModelRestSearchFilter' }),
)

export type DecayingModelRestSearchFilter = v.InferOutput<
  typeof DecayingModelRestSearchFilterSchema
>

export const DecayingModelScoreRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('An alias to override on-the-fly the threshold of the decaying model'),
  ),
  v.metadata({ ref: 'DecayingModelScoreRestSearchFilter' }),
)

export type DecayingModelScoreRestSearchFilter = v.InferOutput<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Include matching eventUuids in the response'),
  ),
  v.metadata({ ref: 'IncludeEventUUIDRestSearchFlag' }),
)

export type IncludeEventUUIDRestSearchFlag = v.InferOutput<
  typeof IncludeEventUUIDRestSearchFlagSchema
>

export const IncludeEventTagsRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Include tags of matching events in the response'),
  ),
  v.metadata({ ref: 'IncludeEventTagsRestSearchFlag' }),
)

export type IncludeEventTagsRestSearchFlag = v.InferOutput<
  typeof IncludeEventTagsRestSearchFlagSchema
>

export const IncludeProposalsRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Include proposals of matching events in the response'),
  ),
  v.metadata({ ref: 'IncludeProposalsRestSearchFlag' }),
)

export type IncludeProposalsRestSearchFlag = v.InferOutput<
  typeof IncludeProposalsRestSearchFlagSchema
>

export const RequestedAttributesRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
    v.description('List of properties that will be selected in the CSV export'),
  ),
  v.metadata({ ref: 'RequestedAttributesRestSearchFilter' }),
)

export type RequestedAttributesRestSearchFilter = v.InferOutput<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = v.pipe(
  v.pipe(v.nullable(v.boolean()), v.description('Adds events context fields in the CSV export')),
  v.metadata({ ref: 'IncludeContextRestSearchFlag' }),
)

export type IncludeContextRestSearchFlag = v.InferOutput<typeof IncludeContextRestSearchFlagSchema>

export const HeaderlessRestSearchFlagSchema = v.pipe(
  v.pipe(v.nullable(v.boolean()), v.description('Removes header in the CSV export')),
  v.metadata({ ref: 'HeaderlessRestSearchFlag' }),
)

export type HeaderlessRestSearchFlag = v.InferOutput<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.metadata({ ref: 'IncludeWarninglistHitsRestSearchFlag' }),
)

export type IncludeWarninglistHitsRestSearchFlag = v.InferOutput<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = v.pipe(
  v.pipe(v.nullable(v.string()), v.metadata({ examples: ['mitre-attack'] })),
  v.metadata({ ref: 'AttackGalaxyRestSearchFilter' }),
)

export type AttackGalaxyRestSearchFilter = v.InferOutput<typeof AttackGalaxyRestSearchFilterSchema>

export const ObjectRelationRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('Filter by the attribute object relation value'),
    v.metadata({ examples: ['filepath'] }),
  ),
  v.metadata({ ref: 'ObjectRelationRestSearchFilter' }),
)

export type ObjectRelationRestSearchFilter = v.InferOutput<
  typeof ObjectRelationRestSearchFilterSchema
>

export const IncludeSightingDbRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.nullable(v.boolean()),
    v.description('Extend response with Sightings DB results if the module is enabled'),
  ),
  v.metadata({ ref: 'IncludeSightingDbRestSearchFlag' }),
)

export type IncludeSightingDbRestSearchFlag = v.InferOutput<
  typeof IncludeSightingDbRestSearchFlagSchema
>

export const IncludeCorrelationsRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.metadata({ ref: 'IncludeCorrelationsRestSearchFlag' }),
)

export type IncludeCorrelationsRestSearchFlag = v.InferOutput<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = v.pipe(
  v.pipe(v.optional(v.boolean(), false), v.description('Include all enabled decaying score')),
  v.metadata({ ref: 'IncludeDecayScoreRestSearchFlag' }),
)

export type IncludeDecayScoreRestSearchFlag = v.InferOutput<
  typeof IncludeDecayScoreRestSearchFlagSchema
>

export const IncludeFullModelRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Include all model information of matching events in the response'),
  ),
  v.metadata({ ref: 'IncludeFullModelRestSearchFlag' }),
)

export type IncludeFullModelRestSearchFlag = v.InferOutput<
  typeof IncludeFullModelRestSearchFlagSchema
>

export const ExcludeDecayedRestSearchFlagSchema = v.pipe(
  v.pipe(v.optional(v.boolean(), false), v.description('Should the decayed elements by excluded')),
  v.metadata({ ref: 'ExcludeDecayedRestSearchFlag' }),
)

export type ExcludeDecayedRestSearchFlag = v.InferOutput<typeof ExcludeDecayedRestSearchFlagSchema>

export const AttributesRestSearchReturnFormatSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AttributesRestSearchReturnFormat' }),
)

export type AttributesRestSearchReturnFormat = v.InferOutput<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AttributeRestSearchFilter' }),
)

export type AttributeRestSearchFilter = v.InferOutput<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = v.pipe(
  v.partial(v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema })),
  v.metadata({ ref: 'EventOrganisation' }),
)

export type EventOrganisation = v.InferOutput<typeof EventOrganisationSchema>

export const EventTagIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'EventTagId' }),
)

export type EventTagId = v.InferOutput<typeof EventTagIdSchema>

export const IsLocalSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsLocal' }))

export type IsLocal = v.InferOutput<typeof IsLocalSchema>

export const EventTagSchema = v.pipe(
  v.partial(
    v.object({
      id: EventTagIdSchema,
      event_id: EventIdSchema,
      tag_id: TagIdSchema,
      local: IsLocalSchema,
      Tag: TagSchema,
    }),
  ),
  v.metadata({ ref: 'EventTag' }),
)

export type EventTag = v.InferOutput<typeof EventTagSchema>

export const EventTagListSchema = v.pipe(
  v.array(EventTagSchema),
  v.metadata({ ref: 'EventTagList' }),
)

export type EventTagList = v.InferOutput<typeof EventTagListSchema>

export const EventReportIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'EventReportId' }),
)

export type EventReportId = v.InferOutput<typeof EventReportIdSchema>

export const EventReportNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({ examples: ['Report of the incident'] }),
  ),
  v.metadata({ ref: 'EventReportName' }),
)

export type EventReportName = v.InferOutput<typeof EventReportNameSchema>

export const EventReportValueSchema = v.pipe(v.string(), v.metadata({ ref: 'EventReportValue' }))

export type EventReportValue = v.InferOutput<typeof EventReportValueSchema>

export const EventReportNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EventReportNoId' }),
)

export type EventReportNoId = v.InferOutput<typeof EventReportNoIdSchema>

export const EventReportSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: EventReportIdSchema })), EventReportNoIdSchema]),
  v.metadata({ ref: 'EventReport' }),
)

export type EventReport = v.InferOutput<typeof EventReportSchema>

export const FeedIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['3'] }),
  ),
  v.metadata({ ref: 'FeedId' }),
)

export type FeedId = v.InferOutput<typeof FeedIdSchema>

export const FeedNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['CIRCL OSINT Feed'] })),
  v.metadata({ ref: 'FeedName' }),
)

export type FeedName = v.InferOutput<typeof FeedNameSchema>

export const FeedProviderSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['CIRCL'] })),
  v.metadata({ ref: 'FeedProvider' }),
)

export type FeedProvider = v.InferOutput<typeof FeedProviderSchema>

export const FeedUrlSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['https://www.circl.lu/doc/misp/feed-osint'] })),
  v.metadata({ ref: 'FeedUrl' }),
)

export type FeedUrl = v.InferOutput<typeof FeedUrlSchema>

export const FeedRulesSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('Stringified JSON filter rules.'),
    v.metadata({
      examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
    }),
  ),
  v.metadata({ ref: 'FeedRules' }),
)

export type FeedRules = v.InferOutput<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = v.pipe(v.boolean(), v.metadata({ ref: 'FeedEnabledFlag' }))

export type FeedEnabledFlag = v.InferOutput<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsDefault' }))

export type IsDefault = v.InferOutput<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = v.pipe(
  v.picklist(['1', 'csv', 'freetext', 'misp']),
  v.metadata({ ref: 'FeedSourceFormat' }),
)

export type FeedSourceFormat = v.InferOutput<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = v.pipe(
  v.pipe(v.boolean(), v.description('target_event option might be considered')),
  v.metadata({ ref: 'FeedFixedEvent' }),
)

export type FeedFixedEvent = v.InferOutput<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Merge attributes (only add new attribute, remove revoked attributes)'),
  ),
  v.metadata({ ref: 'FeedDeltaMergeFlag' }),
)

export type FeedDeltaMergeFlag = v.InferOutput<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = v.pipe(
  v.pipe(v.boolean(), v.description('The IDS flags will be set to Off for this feed')),
  v.metadata({ ref: 'FeedOverrideIDSFlag' }),
)

export type FeedOverrideIDSFlag = v.InferOutput<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.metadata({
      examples: [
        '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
      ],
    }),
  ),
  v.metadata({ ref: 'FeedSettings' }),
)

export type FeedSettings = v.InferOutput<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = v.pipe(
  v.pipe(
    v.picklist(['local', 'network']),
    v.description(
      'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
    ),
  ),
  v.metadata({ ref: 'FeedInputSource' }),
)

export type FeedInputSource = v.InferOutput<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = v.pipe(
  v.pipe(v.boolean(), v.description('The IDS flags will be set to Off for this feed')),
  v.metadata({ ref: 'FeedDeleteLocalFileFlag' }),
)

export type FeedDeleteLocalFileFlag = v.InferOutput<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = v.pipe(
  v.pipe(v.boolean(), v.description('The lookup will not be visible in the feed correlation')),
  v.metadata({ ref: 'FeedLookupVisibleFlag' }),
)

export type FeedLookupVisibleFlag = v.InferOutput<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('Headers to be passed with the requests. All separated by \n'),
    v.metadata({ examples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'] }),
  ),
  v.metadata({ ref: 'FeedHeaders' }),
)

export type FeedHeaders = v.InferOutput<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = v.pipe(
  v.pipe(v.boolean(), v.description('The feed is cached')),
  v.metadata({ ref: 'FeedCachingEnabledFlag' }),
)

export type FeedCachingEnabledFlag = v.InferOutput<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = v.pipe(
  v.pipe(v.boolean(), v.description('The IDS flags will be set to On for this feed')),
  v.metadata({ ref: 'FeedForceToIDSFlag' }),
)

export type FeedForceToIDSFlag = v.InferOutput<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = v.pipe(
  v.nullable(v.union([TimestampSchema, v.boolean()])),
  v.metadata({ ref: 'FeedCacheTimestamp' }),
)

export type FeedCacheTimestamp = v.InferOutput<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FeedNoId' }),
)

export type FeedNoId = v.InferOutput<typeof FeedNoIdSchema>

export const FeedSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: FeedIdSchema })), FeedNoIdSchema]),
  v.metadata({ ref: 'Feed' }),
)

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

export const ExtendedEventSchema: v.GenericSchema<ExtendedEventType> = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ExtendedEvent' }),
)

export type ExtendedEvent = v.InferOutput<typeof ExtendedEventSchema>

export const EditedEventSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EditedEvent' }),
)

export type EditedEvent = v.InferOutput<typeof EditedEventSchema>

export const SlimEventSchema = v.pipe(
  v.object({
    id: EventIdSchema,
    timestamp: TimestampSchema,
    sighting_timestamp: TimestampSchema,
    published: PublishedFlagSchema,
    uuid: UUIDSchema,
    orgc_uuid: v.optional(UUIDSchema),
  }),
  v.metadata({ ref: 'SlimEvent' }),
)

export type SlimEvent = v.InferOutput<typeof SlimEventSchema>

export const EventListSchema = v.pipe(v.array(EventSchema), v.metadata({ ref: 'EventList' }))

export type EventList = v.InferOutput<typeof EventListSchema>

export const ExtendedEventListSchema = v.pipe(
  v.array(ExtendedEventSchema),
  v.metadata({ ref: 'ExtendedEventList' }),
)

export type ExtendedEventList = v.InferOutput<typeof ExtendedEventListSchema>

export const SlimEventListSchema = v.pipe(
  v.array(SlimEventSchema),
  v.metadata({ ref: 'SlimEventList' }),
)

export type SlimEventList = v.InferOutput<typeof SlimEventListSchema>

export const EventRestSearchListSchema = v.pipe(
  v.array(v.partial(v.object({ Event: v.intersect([ExtendedEventSchema, SlimEventSchema]) }))),
  v.metadata({ ref: 'EventRestSearchList' }),
)

export type EventRestSearchList = v.InferOutput<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['sensor'] })),
  v.metadata({ ref: 'ObjectRelation' }),
)

export type ObjectRelation = v.InferOutput<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ExtendedObject' }),
)

export type ExtendedObject = v.InferOutput<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'ObjectTemplateId' }),
)

export type ObjectTemplateId = v.InferOutput<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = v.pipe(
  v.partial(v.object({ Object: ObjectSchema })),
  v.metadata({ ref: 'ObjectRestSearchList' }),
)

export type ObjectRestSearchList = v.InferOutput<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = v.pipe(
  v.pipe(v.optional(v.boolean(), false), v.description('Include also exportable tags')),
  v.metadata({ ref: 'IncludeAllTagsRestSearchFilter' }),
)

export type IncludeAllTagsRestSearchFilter = v.InferOutput<
  typeof IncludeAllTagsRestSearchFilterSchema
>

export const AllowProposalBlockingRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
    ),
  ),
  v.metadata({ ref: 'AllowProposalBlockingRestSearchFlag' }),
)

export type AllowProposalBlockingRestSearchFlag = v.InferOutput<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.nullable(v.boolean()),
    v.description(
      'Will only return the metadata of the given query scope, contained data is omitted.',
    ),
  ),
  v.metadata({ ref: 'MetadataRestSearchFilter' }),
)

export type MetadataRestSearchFilter = v.InferOutput<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = v.pipe(
  v.pipe(v.literal('json'), v.description('Format of the response payload')),
  v.metadata({ ref: 'ObjectsRestSearchReturnFormat' }),
)

export type ObjectsRestSearchReturnFormat = v.InferOutput<
  typeof ObjectsRestSearchReturnFormatSchema
>

export const ObjectRestSearchFilterSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ObjectRestSearchFilter' }),
)

export type ObjectRestSearchFilter = v.InferOutput<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'SightingId' }),
)

export type SightingId = v.InferOutput<typeof SightingIdSchema>

export const SightingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Sighting' }),
)

export type Sighting = v.InferOutput<typeof SightingSchema>

export const GalaxyClusterIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'GalaxyClusterId' }),
)

export type GalaxyClusterId = v.InferOutput<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({ examples: ['Brute Force - T1110'] }),
  ),
  v.metadata({ ref: 'GalaxyClusterValue' }),
)

export type GalaxyClusterValue = v.InferOutput<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.metadata({ examples: ['mitre-enterprise-attack-attack-pattern'] }),
  ),
  v.metadata({ ref: 'GalaxyClusterType' }),
)

export type GalaxyClusterType = v.InferOutput<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({
      examples: [
        'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
      ],
    }),
  ),
  v.metadata({ ref: 'GalaxyClusterDescription' }),
)

export type GalaxyClusterDescription = v.InferOutput<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://github.com/mitre/cti'] }),
  ),
  v.metadata({ ref: 'GalaxyClusterSource' }),
)

export type GalaxyClusterSource = v.InferOutput<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['MITRE'] }))),
  v.metadata({ ref: 'GalaxyClusterAuthors' }),
)

export type GalaxyClusterAuthors = v.InferOutput<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = v.pipe(
  v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))), v.metadata({ examples: ['1'] })),
  v.metadata({ ref: 'GalaxyClusterVersion' }),
)

export type GalaxyClusterVersion = v.InferOutput<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'GalaxyElementId' }),
)

export type GalaxyElementId = v.InferOutput<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['categories'] })),
  v.metadata({ ref: 'GalaxyElementKey' }),
)

export type GalaxyElementKey = v.InferOutput<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(65535)), v.metadata({ examples: ['Military'] })),
  v.metadata({ ref: 'GalaxyElementValue' }),
)

export type GalaxyElementValue = v.InferOutput<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = v.pipe(
  v.partial(
    v.object({
      id: GalaxyElementIdSchema,
      galaxy_cluster_id: GalaxyClusterIdSchema,
      key: GalaxyElementKeySchema,
      value: GalaxyElementValueSchema,
    }),
  ),
  v.metadata({ ref: 'GalaxyElement' }),
)

export type GalaxyElement = v.InferOutput<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = v.pipe(
  v.array(GalaxyElementSchema),
  v.metadata({ ref: 'GalaxyElementList' }),
)

export type GalaxyElementList = v.InferOutput<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = v.pipe(
  v.array(GalaxyElementSchema),
  v.metadata({ ref: 'GalaxyClusterRelationList' }),
)

export type GalaxyClusterRelationList = v.InferOutput<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GalaxyClusterNoId' }),
)

export type GalaxyClusterNoId = v.InferOutput<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = v.pipe(
  v.intersect([
    GalaxyClusterNoIdSchema,
    v.partial(v.object({ Galaxy: v.partial(v.object({ uuid: UUIDSchema })) })),
  ]),
  v.metadata({ ref: 'GalaxyClusterNoIdWithGalaxy' }),
)

export type GalaxyClusterNoIdWithGalaxy = v.InferOutput<typeof GalaxyClusterNoIdWithGalaxySchema>

export const GalaxyClusterSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ id: GalaxyClusterIdSchema })), GalaxyClusterNoIdSchema]),
    v.description(
      'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
    ),
  ),
  v.metadata({ ref: 'GalaxyCluster' }),
)

export type GalaxyCluster = v.InferOutput<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = v.pipe(
  v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))), v.metadata({ examples: ['ADMIN'] })),
  v.metadata({ ref: 'OrganisationType' }),
)

export type OrganisationType = v.InferOutput<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OrganisationNoId' }),
)

export type OrganisationNoId = v.InferOutput<typeof OrganisationNoIdSchema>

export const OrganisationSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: OrganisationIdSchema })), OrganisationNoIdSchema]),
  v.metadata({ ref: 'Organisation' }),
)

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = v.pipe(
  v.pipe(
    v.intersect([
      GalaxyClusterSchema,
      v.partial(
        v.object({
          Galaxy: GalaxySchema,
          GalaxyClusterRelation: GalaxyClusterRelationListSchema,
          Org: OrganisationSchema,
          Orgc: OrganisationSchema,
          tag_count: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          tag_id: TagIdSchema,
        }),
      ),
    ]),
    v.description("A galaxy cluster with all it's details."),
  ),
  v.metadata({ ref: 'ExtendedGalaxyCluster' }),
)

export type ExtendedGalaxyCluster = v.InferOutput<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Galaxy: GalaxySchema, GalaxyCluster: v.array(GalaxyClusterSchema) })),
    v.description("A galaxy with it's galaxy cluster details."),
  ),
  v.metadata({ ref: 'ExtendedGalaxy' }),
)

export type ExtendedGalaxy = v.InferOutput<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GalaxyMispFormat' }),
)

export type GalaxyMispFormat = v.InferOutput<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
    ),
    v.metadata({ examples: ['botnet'] }),
  ),
  v.metadata({ ref: 'GalaxyValueSearchFilter' }),
)

export type GalaxyValueSearchFilter = v.InferOutput<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = v.pipe(
  v.partial(v.object({ GalaxyCluster: GalaxyClusterNoIdWithGalaxySchema })),
  v.metadata({ ref: 'ImportGalaxyClusterItem' }),
)

export type ImportGalaxyClusterItem = v.InferOutput<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'TagCollectionId' }),
)

export type TagCollectionId = v.InferOutput<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'TaxonomyId' }),
)

export type TaxonomyId = v.InferOutput<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['tlp'] })),
  v.metadata({ ref: 'TaxonomyNamespace' }),
)

export type TaxonomyNamespace = v.InferOutput<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
      ],
    }),
  ),
  v.metadata({ ref: 'TaxonomyDescription' }),
)

export type TaxonomyDescription = v.InferOutput<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['5'] })),
  v.metadata({ ref: 'TaxonomyVersion' }),
)

export type TaxonomyVersion = v.InferOutput<typeof TaxonomyVersionSchema>

export const TaxonomySchema = v.pipe(
  v.partial(
    v.object({
      id: TaxonomyIdSchema,
      namespace: TaxonomyNamespaceSchema,
      description: TaxonomyDescriptionSchema,
      version: TaxonomyVersionSchema,
      enabled: v.boolean(),
      exclusive: v.boolean(),
      required: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Taxonomy' }),
)

export type Taxonomy = v.InferOutput<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'TaxonomyPredicateId' }),
)

export type TaxonomyPredicateId = v.InferOutput<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['white'] })),
  v.metadata({ ref: 'TaxonomyPredicateValue' }),
)

export type TaxonomyPredicateValue = v.InferOutput<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      examples: ['(TLP:WHITE) Information can be shared publicly in accordance with the law.'],
    }),
  ),
  v.metadata({ ref: 'TaxonomyPredicateExpanded' }),
)

export type TaxonomyPredicateExpanded = v.InferOutput<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
      ],
    }),
  ),
  v.metadata({ ref: 'TaxonomyPredicateDescription' }),
)

export type TaxonomyPredicateDescription = v.InferOutput<typeof TaxonomyPredicateDescriptionSchema>

export const TaxonomyPredicateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxonomyPredicate' }),
)

export type TaxonomyPredicate = v.InferOutput<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = v.pipe(
  v.partial(
    v.object({
      Tag: TagSchema,
      Taxonomy: TaxonomySchema,
      TaxonomyPredicate: TaxonomyPredicateSchema,
      GalaxyCluster: GalaxyClusterSchema,
    }),
  ),
  v.metadata({ ref: 'ExtendedTag' }),
)

export type ExtendedTag = v.InferOutput<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = v.pipe(
  v.partial(
    v.object({ value: TaxonomyPredicateValueSchema, expanded: TaxonomyPredicateExpandedSchema }),
  ),
  v.metadata({ ref: 'TaxonomyPredicateExport' }),
)

export type TaxonomyPredicateExport = v.InferOutput<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxonomyEntryExport' }),
)

export type TaxonomyEntryExport = v.InferOutput<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = v.pipe(
  v.partial(
    v.object({
      predicate: TaxonomyPredicateValueSchema,
      entry: v.array(TaxonomyEntryExportSchema),
    }),
  ),
  v.metadata({ ref: 'TaxonomyValueExport' }),
)

export type TaxonomyValueExport = v.InferOutput<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = v.pipe(
  v.partial(
    v.object({
      tag: TagNameSchema,
      expanded: v.string(),
      description: v.string(),
      exclusive_predicate: v.boolean(),
      existing_tag: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'TaxonomyEntry' }),
)

export type TaxonomyEntry = v.InferOutput<typeof TaxonomyEntrySchema>

export const ServerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'ServerId' }),
)

export type ServerId = v.InferOutput<typeof ServerIdSchema>

export const RoleIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['3'] }),
  ),
  v.metadata({ ref: 'RoleId' }),
)

export type RoleId = v.InferOutput<typeof RoleIdSchema>

export const UserNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserNoId' }),
)

export type UserNoId = v.InferOutput<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = v.pipe(
  v.intersect([
    UserNoIdSchema,
    v.partial(v.object({ events: v.number(), attributes: v.number() })),
  ]),
  v.metadata({ ref: 'ExtendedTaxonomyEntry' }),
)

export type ExtendedTaxonomyEntry = v.InferOutput<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardUserSetting' }),
)

export type DashboardUserSetting = v.InferOutput<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PublishAlertFilterUserSetting' }),
)

export type PublishAlertFilterUserSetting = v.InferOutput<
  typeof PublishAlertFilterUserSettingSchema
>

export const DashboardAccessUserSettingSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DashboardAccessUserSetting' }),
)

export type DashboardAccessUserSetting = v.InferOutput<typeof DashboardAccessUserSettingSchema>

export const HomepageUserSettingSchema = v.pipe(
  v.partial(v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/events/index'] })) })),
  v.metadata({ ref: 'HomepageUserSetting' }),
)

export type HomepageUserSetting = v.InferOutput<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DefaultRestSearchParametersUserSetting' }),
)

export type DefaultRestSearchParametersUserSetting = v.InferOutput<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = v.pipe(
  v.pipe(v.object({}), v.metadata({ examples: [[{ "false-positive:risk='medium'": 99 }]] })),
  v.metadata({ ref: 'TagNumericalValueOverrideUserSetting' }),
)

export type TagNumericalValueOverrideUserSetting = v.InferOutput<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['clusters'] }))),
  v.metadata({ ref: 'EventIndexHideColumnsUserSetting' }),
)

export type EventIndexHideColumnsUserSetting = v.InferOutput<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'UserSettingId' }),
)

export type UserSettingId = v.InferOutput<typeof UserSettingIdSchema>

export const UserSettingNameSchema = v.pipe(
  v.picklist([
    'publish_alert_filter',
    'dashboard_access',
    'dashboard',
    'homepage',
    'default_restsearch_parameters',
    'tag_numerical_value_override',
    'event_index_hide_columns',
  ]),
  v.metadata({ ref: 'UserSettingName' }),
)

export type UserSettingName = v.InferOutput<typeof UserSettingNameSchema>

export const UserSettingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserSetting' }),
)

export type UserSetting = v.InferOutput<typeof UserSettingSchema>

export const ViewUserSettingsSchema = v.pipe(
  v.partial(
    v.object({
      publish_alert_filter: PublishAlertFilterUserSettingSchema,
      dashboard_access: DashboardAccessUserSettingSchema,
      dashboard: v.array(DashboardUserSettingSchema),
      homepage: HomepageUserSettingSchema,
      default_restsearch_parameters: DefaultRestSearchParametersUserSettingSchema,
      tag_numerical_value_override: TagNumericalValueOverrideUserSettingSchema,
      event_index_hide_columns: EventIndexHideColumnsUserSettingSchema,
    }),
  ),
  v.metadata({ ref: 'ViewUserSettings' }),
)

export type ViewUserSettings = v.InferOutput<typeof ViewUserSettingsSchema>

export const UserSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: UserIdSchema })), UserNoIdSchema]),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const RoleNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['ORGNAME'] })),
  v.metadata({ ref: 'RoleName' }),
)

export type RoleName = v.InferOutput<typeof RoleNameSchema>

export const RoleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const ExtendedUserSchema = v.pipe(
  v.intersect([
    UserSchema,
    v.partial(
      v.object({ User: UserSchema, Role: RoleSchema, UserSetting: ViewUserSettingsSchema }),
    ),
  ]),
  v.metadata({ ref: 'ExtendedUser' }),
)

export type ExtendedUser = v.InferOutput<typeof ExtendedUserSchema>

export const UserListItemSchema = v.pipe(
  v.partial(
    v.object({
      User: UserSchema,
      Role: RoleSchema,
      Organisation: v.partial(v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema })),
    }),
  ),
  v.metadata({ ref: 'UserListItem' }),
)

export type UserListItem = v.InferOutput<typeof UserListItemSchema>

export const UserListSchema = v.pipe(v.array(UserListItemSchema), v.metadata({ ref: 'UserList' }))

export type UserList = v.InferOutput<typeof UserListSchema>

export const OrganisationListItemSchema = v.pipe(
  v.partial(v.object({ Organisation: OrganisationSchema })),
  v.metadata({ ref: 'OrganisationListItem' }),
)

export type OrganisationListItem = v.InferOutput<typeof OrganisationListItemSchema>

export const OrganisationListSchema = v.pipe(
  v.array(OrganisationListItemSchema),
  v.metadata({ ref: 'OrganisationList' }),
)

export type OrganisationList = v.InferOutput<typeof OrganisationListSchema>

export const ServerNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['Phishing Server'] })),
  v.metadata({ ref: 'ServerName' }),
)

export type ServerName = v.InferOutput<typeof ServerNameSchema>

export const AuthKeyRawSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(40)),
    v.metadata({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] }),
  ),
  v.metadata({ ref: 'AuthKeyRaw' }),
)

export type AuthKeyRaw = v.InferOutput<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServerNoId' }),
)

export type ServerNoId = v.InferOutput<typeof ServerNoIdSchema>

export const ServerSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: ServerIdSchema })), ServerNoIdSchema]),
  v.metadata({ ref: 'Server' }),
)

export type Server = v.InferOutput<typeof ServerSchema>

export const ServerListItemSchema = v.pipe(
  v.partial(
    v.object({
      Server: ServerSchema,
      Organisation: OrganisationSchema,
      RemoteOrg: OrganisationSchema,
      User: v.array(UserSchema),
    }),
  ),
  v.metadata({ ref: 'ServerListItem' }),
)

export type ServerListItem = v.InferOutput<typeof ServerListItemSchema>

export const ServerListSchema = v.pipe(
  v.array(ServerListItemSchema),
  v.metadata({ ref: 'ServerList' }),
)

export type ServerList = v.InferOutput<typeof ServerListSchema>

export const PhpServerSettingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PhpServerSetting' }),
)

export type PhpServerSetting = v.InferOutput<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServerPackageVersion' }),
)

export type ServerPackageVersion = v.InferOutput<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = v.pipe(
  v.partial(
    v.object({
      used: v.pipe(v.string(), v.metadata({ examples: ['207.63MB'] })),
      reclaimable: v.pipe(v.string(), v.metadata({ examples: ['5MB'] })),
      table: v.pipe(v.string(), v.metadata({ examples: ['attributes'] })),
    }),
  ),
  v.metadata({ ref: 'DatabaseTableDiagnostics' }),
)

export type DatabaseTableDiagnostics = v.InferOutput<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MispSetting' }),
)

export type MispSetting = v.InferOutput<typeof MispSettingSchema>

export const WorkerSchema = v.pipe(
  v.partial(
    v.object({
      pid: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1233] })),
      user: v.pipe(v.string(), v.metadata({ examples: ['www-data'] })),
      alive: v.boolean(),
      correct_user: v.boolean(),
      ok: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Worker' }),
)

export type Worker = v.InferOutput<typeof WorkerSchema>

export const WorkersStatusSchema = v.pipe(
  v.partial(
    v.object({
      ok: v.boolean(),
      workers: v.array(WorkerSchema),
      jobCount: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
    }),
  ),
  v.metadata({ ref: 'WorkersStatus' }),
)

export type WorkersStatus = v.InferOutput<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateServerResultItem' }),
)

export type UpdateServerResultItem = v.InferOutput<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['3'] }),
  ),
  v.metadata({ ref: 'WarninglistId' }),
)

export type WarninglistId = v.InferOutput<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1234'] })),
      value: v.pipe(v.string(), v.metadata({ examples: ['10.128.0.0/24'] })),
      warninglist_id: WarninglistIdSchema,
    }),
  ),
  v.metadata({ ref: 'WarninglistEntry' }),
)

export type WarninglistEntry = v.InferOutput<typeof WarninglistEntrySchema>

export const WarninglistSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Warninglist' }),
)

export type Warninglist = v.InferOutput<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = v.pipe(
  v.union([WarninglistIdSchema, v.array(WarninglistIdSchema)]),
  v.metadata({ ref: 'WarninglistsIdFilter' }),
)

export type WarninglistsIdFilter = v.InferOutput<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = v.pipe(
  v.union([
    v.pipe(v.string(), v.metadata({ examples: ['%search term%'] })),
    v.array(v.pipe(v.string(), v.metadata({ examples: ['%search term%'] }))),
  ]),
  v.metadata({ ref: 'WarninglistsNameFilter' }),
)

export type WarninglistsNameFilter = v.InferOutput<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['3'] }),
  ),
  v.metadata({ ref: 'NoticelistId' }),
)

export type NoticelistId = v.InferOutput<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NoticelistEntry' }),
)

export type NoticelistEntry = v.InferOutput<typeof NoticelistEntrySchema>

export const NoticelistSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Noticelist' }),
)

export type Noticelist = v.InferOutput<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
    v.metadata({ examples: ['1'] }),
  ),
  v.metadata({ ref: 'SharingGroupServerId' }),
)

export type SharingGroupServerId = v.InferOutput<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
    v.metadata({ examples: ['1'] }),
  ),
  v.metadata({ ref: 'SharingGroupOrganisationId' }),
)

export type SharingGroupOrganisationId = v.InferOutput<typeof SharingGroupOrganisationIdSchema>

export const SharingGroupNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.metadata({ examples: ['Banking Sharing Group'] }),
  ),
  v.metadata({ ref: 'SharingGroupName' }),
)

export type SharingGroupName = v.InferOutput<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(65535)),
    v.metadata({ examples: ['Banking Institutions of X Sharing Group'] }),
  ),
  v.metadata({ ref: 'SharingGroupDescription' }),
)

export type SharingGroupDescription = v.InferOutput<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ ref: 'SharingGroupReleasability' }),
)

export type SharingGroupReleasability = v.InferOutput<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
    v.metadata({ examples: ['1'] }),
  ),
  v.metadata({ ref: 'SharingGroupBlueprintId' }),
)

export type SharingGroupBlueprintId = v.InferOutput<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = v.pipe(
  v.partial(
    v.object({
      uuid: UUIDSchema,
      name: SharingGroupNameSchema,
      description: SharingGroupDescriptionSchema,
      releasability: SharingGroupReleasabilitySchema,
      local: v.boolean(),
      active: v.boolean(),
      org_count: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['6'] })),
    }),
  ),
  v.metadata({ ref: 'SlimSharingGroupNoId' }),
)

export type SlimSharingGroupNoId = v.InferOutput<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: SharingGroupIdSchema })), SlimSharingGroupNoIdSchema]),
  v.metadata({ ref: 'SlimSharingGroup' }),
)

export type SlimSharingGroup = v.InferOutput<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SharingGroupNoId' }),
)

export type SharingGroupNoId = v.InferOutput<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: SharingGroupIdSchema })), SharingGroupNoIdSchema]),
  v.metadata({ ref: 'SharingGroup' }),
)

export type SharingGroup = v.InferOutput<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = v.pipe(
  v.partial(
    v.object({
      id: SharingGroupOrganisationIdSchema,
      sharing_group_id: SharingGroupIdSchema,
      org_id: OrganisationIdSchema,
      extend: v.boolean(),
      Organisation: v.partial(
        v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
      ),
    }),
  ),
  v.metadata({ ref: 'SharingGroupOrganisation' }),
)

export type SharingGroupOrganisation = v.InferOutput<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = v.pipe(
  v.partial(
    v.object({
      all_orgs: v.boolean(),
      server_id: ServerIdSchema,
      sharing_group_id: SharingGroupIdSchema,
      Server: v.partial(v.object({ id: ServerIdSchema, name: ServerNameSchema })),
    }),
  ),
  v.metadata({ ref: 'SharingGroupServer' }),
)

export type SharingGroupServer = v.InferOutput<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SharingGroupListItem' }),
)

export type SharingGroupListItem = v.InferOutput<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SharingGroupBlueprintEdit' }),
)

export type SharingGroupBlueprintEdit = v.InferOutput<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = v.pipe(
  v.partial(
    v.object({
      SharingGroupBlueprint: v.intersect([
        SharingGroupBlueprintEditSchema,
        v.partial(v.object({ sharing_group_id: SharingGroupIntIdSchema })),
      ]),
    }),
  ),
  v.metadata({ ref: 'SharingGroupBlueprintAdd' }),
)

export type SharingGroupBlueprintAdd = v.InferOutput<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FullSharingGroupBlueprint' }),
)

export type FullSharingGroupBlueprint = v.InferOutput<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LogActionType' }),
)

export type LogActionType = v.InferOutput<typeof LogActionTypeSchema>

export const LogIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'LogId' }),
)

export type LogId = v.InferOutput<typeof LogIdSchema>

export const LogTitleSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({ examples: ['Attribute (448272) from Event (1): Other/text foo'] }),
  ),
  v.metadata({ ref: 'LogTitle' }),
)

export type LogTitle = v.InferOutput<typeof LogTitleSchema>

export const LogChangeSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['name () => (ORGNAME)'] })),
  v.metadata({ ref: 'LogChange' }),
)

export type LogChange = v.InferOutput<typeof LogChangeSchema>

export const LogDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({ examples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'] }),
  ),
  v.metadata({ ref: 'LogDescription' }),
)

export type LogDescription = v.InferOutput<typeof LogDescriptionSchema>

export const ModelNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ModelName' }),
)

export type ModelName = v.InferOutput<typeof ModelNameSchema>

export const ModelIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'ModelId' }),
)

export type ModelId = v.InferOutput<typeof ModelIdSchema>

export const LogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Log' }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const EnrichModulesListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EnrichModulesList' }),
)

export type EnrichModulesList = v.InferOutput<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1581984000000000'] })),
  v.metadata({ ref: 'MicroTimestamp' }),
)

export type MicroTimestamp = v.InferOutput<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
    ),
  ),
  v.metadata({ ref: 'ExtendingRestSearchFlag' }),
)

export type ExtendingRestSearchFlag = v.InferOutput<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
    ),
  ),
  v.metadata({ ref: 'ExtendedRestSearchFlag' }),
)

export type ExtendedRestSearchFlag = v.InferOutput<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = v.pipe(
  v.optional(v.union([v.literal(0), v.literal(1)]), 0),
  v.metadata({ ref: 'Local' }),
)

export type Local = v.InferOutput<typeof LocalSchema>

export const IsReadOnlySchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsReadOnly' }))

export type IsReadOnly = v.InferOutput<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('Field to be used to sort the result'),
    v.metadata({ examples: ['timestamp'] }),
  ),
  v.metadata({ ref: 'SortSearchField' }),
)

export type SortSearchField = v.InferOutput<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = v.pipe(
  v.pipe(
    v.optional(v.nullable(v.picklist(['asc', 'desc'])), 'asc'),
    v.description('Sort direction of the result'),
  ),
  v.metadata({ ref: 'DirectionSearchField' }),
)

export type DirectionSearchField = v.InferOutput<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DateRestSearchFilterSchema), v.length(2)),
    v.description('Interval described by two dates'),
  ),
  v.metadata({ ref: 'DateIntervalRestSearchFilter' }),
)

export type DateIntervalRestSearchFilter = v.InferOutput<typeof DateIntervalRestSearchFilterSchema>

export const ExcludeLocalTagsRestSearchFilterSchema = v.pipe(
  v.pipe(v.nullable(v.boolean()), v.description('Exclude local tags from the export')),
  v.metadata({ ref: 'ExcludeLocalTagsRestSearchFilter' }),
)

export type ExcludeLocalTagsRestSearchFilter = v.InferOutput<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilter = v.InferOutput<
  typeof ModelOverridesRestSearchFilterSchema
>

export const EventsRestSearchReturnFormatSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EventsRestSearchReturnFormat' }),
)

export type EventsRestSearchReturnFormat = v.InferOutput<typeof EventsRestSearchReturnFormatSchema>

export const AuthKeyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'AuthKeyId' }),
)

export type AuthKeyId = v.InferOutput<typeof AuthKeyIdSchema>

export const AuthKeySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthKey' }),
)

export type AuthKey = v.InferOutput<typeof AuthKeySchema>

export const ApiErrorSchema = v.pipe(
  v.object({
    name: v.string(),
    message: v.string(),
    url: v.pipe(v.string(), v.metadata({ examples: ['/attributes'] })),
  }),
  v.metadata({ ref: 'ApiError' }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UnauthorizedApiError' }),
)

export type UnauthorizedApiError = v.InferOutput<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['Invalid attribute'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Invalid attribute'] })),
    url: v.pipe(v.string(), v.metadata({ examples: ['/attributes/1234'] })),
  }),
  v.metadata({ ref: 'NotFoundApiError' }),
)

export type NotFoundApiError = v.InferOutput<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['Invalid user'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Invalid user'] })),
    url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
  }),
  v.metadata({ ref: 'NotFoundUserTotpDeleteError' }),
)

export type NotFoundUserTotpDeleteError = v.InferOutput<typeof NotFoundUserTotpDeleteErrorSchema>

export const CollectionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'CollectionId' }),
)

export type CollectionId = v.InferOutput<typeof CollectionIdSchema>

export const CollectionElementIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
    v.metadata({ examples: ['12345'] }),
  ),
  v.metadata({ ref: 'CollectionElementId' }),
)

export type CollectionElementId = v.InferOutput<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = v.pipe(
  v.picklist(['campaign', 'intrusion_set', 'named_threat', 'other', 'research']),
  v.metadata({ ref: 'CollectionType' }),
)

export type CollectionType = v.InferOutput<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(16777215)),
    v.metadata({ examples: ['This is a dummy description, for a collection about Aiur.'] }),
  ),
  v.metadata({ ref: 'CollectionDescription' }),
)

export type CollectionDescription = v.InferOutput<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BaseCollection' }),
)

export type BaseCollection = v.InferOutput<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'CollectionAddEdit' }),
)

export type CollectionAddEdit = v.InferOutput<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'CollectionFullNoElements' }),
)

export type CollectionFullNoElements = v.InferOutput<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(16777215)),
    v.metadata({ examples: ['This is a dummy description, for a collection element.'] }),
  ),
  v.metadata({ ref: 'CollectionElementDescription' }),
)

export type CollectionElementDescription = v.InferOutput<typeof CollectionElementDescriptionSchema>

export const CollectionElementSchema = v.pipe(
  v.partial(
    v.object({
      id: CollectionElementIdSchema,
      uuid: UUIDSchema,
      collection_id: CollectionIdSchema,
      element_uuid: UUIDSchema,
      element_type: v.picklist(['Event', 'GalaxyCluster']),
      description: CollectionElementDescriptionSchema,
    }),
  ),
  v.metadata({ ref: 'CollectionElement' }),
)

export type CollectionElement = v.InferOutput<typeof CollectionElementSchema>

export const CollectionElementListSchema = v.pipe(
  v.array(CollectionElementSchema),
  v.metadata({ ref: 'CollectionElementList' }),
)

export type CollectionElementList = v.InferOutput<typeof CollectionElementListSchema>

export const CollectionFullSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ CollectionElement: CollectionElementListSchema })),
    CollectionFullNoElementsSchema,
  ]),
  v.metadata({ ref: 'CollectionFull' }),
)

export type CollectionFull = v.InferOutput<typeof CollectionFullSchema>

export const EventIdParameterParamsSchema = resolver(v.union([EventIdSchema, UUIDSchema]))
export const AttributeIdParameterParamsSchema = resolver(v.union([AttributeIdSchema, UUIDSchema]))
export const TagIdParameterParamsSchema = resolver(TagIdSchema)
export const LocalParameterParamsSchema = resolver(IsLocalSchema)
export const TagSearchTermParameterParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })),
)
export const GalaxyIdParameterParamsSchema = resolver(v.union([GalaxyIdSchema, UUIDSchema]))
export const GalaxyClusterIdParameterParamsSchema = resolver(
  v.union([GalaxyClusterIdSchema, UUIDSchema]),
)
export const UserIdParameterParamsSchema = resolver(UserIdSchema)
export const FirstTimeResetParameterParamsSchema = resolver(v.picklist(['0', '1']))
export const OrganisationIdParameterParamsSchema = resolver(
  v.union([OrganisationIdSchema, UUIDSchema]),
)
export const ServerIdParameterParamsSchema = resolver(v.union([ServerIdSchema, UUIDSchema]))
export const PullTechniqueParameterParamsSchema = resolver(
  v.picklist(['full', 'incremental', 'pull_relevant_clusters']),
)
export const PushTechniqueParameterParamsSchema = resolver(v.picklist(['full', 'incremental']))
export const WorkerTypeParameterParamsSchema = resolver(
  v.picklist(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
)
export const WorkerPidParameterParamsSchema = resolver(v.pipe(v.string(), v.regex(/^\d+$/)))
export const SettingNameParameterParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
)
export const SharingGroupIdParameterParamsSchema = resolver(
  v.union([SharingGroupIdSchema, UUIDSchema]),
)
export const SharingGroupBlueprintIdParameterParamsSchema = resolver(
  v.union([SharingGroupIdSchema, UUIDSchema]),
)
export const SharingGroupServerIdParameterParamsSchema = resolver(SharingGroupServerIdSchema)
export const FeedIdParameterParamsSchema = resolver(v.union([FeedIdSchema, UUIDSchema]))
export const WarninglistIdParameterParamsSchema = resolver(WarninglistIdSchema)
export const NoticelistIdParameterParamsSchema = resolver(NoticelistIdSchema)
export const SightingIdParameterParamsSchema = resolver(SightingIdSchema)
export const CacheFeedsScopeParameterParamsSchema = resolver(v.picklist(['all', 'csv', 'freetext']))
export const AttachTargetIdParameterParamsSchema = resolver(
  v.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
)
export const AttachTargetTypeParameterParamsSchema = resolver(
  v.picklist(['event', 'attribute', 'tag_collection']),
)
export const AttributeStatisticsContextParameterParamsSchema = resolver(
  v.optional(v.picklist(['type', 'category']), 'type'),
)
export const AttributeStatisticsPercentageParameterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const ObjectIdParameterParamsSchema = resolver(v.union([ObjectIdSchema, UUIDSchema]))
export const HardDeleteParameterParamsSchema = resolver(v.picklist(['0', '1']))
export const ObjectTemplateIdParameterParamsSchema = resolver(
  v.union([ObjectTemplateIdSchema, UUIDSchema]),
)
export const AuthKeyIdParameterParamsSchema = resolver(v.union([AuthKeyIdSchema, UUIDSchema]))
export const UserSettingIdParameterParamsSchema = resolver(UserSettingIdSchema)
export const UserSettingNameParameterParamsSchema = resolver(UserSettingNameSchema)
export const TaxonomyIdParameterParamsSchema = resolver(TaxonomyIdSchema)
export const EventReportIdParameterParamsSchema = resolver(
  v.union([EventReportIdSchema, UUIDSchema]),
)
export const AnalystDataIdParameterParamsSchema = resolver(
  v.union([AnalystDataIDSchema, UUIDSchema]),
)
export const AnalystDataTypeParameterParamsSchema = resolver(AnalystDataTypeSchema)
export const AnalystDataObjectUUIDParameterParamsSchema = resolver(UUIDSchema)
export const AnalystDataObjectTypeParameterParamsSchema = resolver(AnalystObjectTypeSchema)
export const CollectionIdParameterParamsSchema = resolver(v.union([CollectionIdSchema, UUIDSchema]))

export const XResultCountHeaderSchema = resolver(v.pipe(v.number(), v.integer()))
export const XExportModuleUsedHeaderSchema = resolver(
  v.picklist([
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
  ]),
)
export const XResponseFormatHeaderSchema = resolver(
  v.picklist([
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
  ]),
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
        v.partial(
          v.object({
            orgc_name: v.union([OrganisationNameSchema, v.array(OrganisationNameSchema)]),
          }),
        ),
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
      schema: resolver(
        v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]),
      ),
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
        v.partial(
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
      ),
    },
  },
}
export const SearchEventRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        v.object({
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
      ),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
    'application/json': {
      schema: resolver(v.partial(v.object({ value: GalaxyValueSearchFilterSchema }))),
    },
  },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(v.array(ImportGalaxyClusterItemSchema)) } },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const AttachGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const SearchGalaxyClustersRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
        v.partial(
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
        v.partial(
          v.object({ value: v.union([v.string(), v.boolean(), v.number(), v.object({})]) }),
        ),
      ),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: ServerNameSchema,
            url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
            uuid: UUIDSchema,
            authkey: AuthKeyRawSchema,
            Organisation: v.partial(v.object({ name: OrganisationNameSchema })),
          }),
        ),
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
      schema: resolver(
        v.partial(v.object({ SharingGroupBlueprint: SharingGroupBlueprintEditSchema })),
      ),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const EditFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const WarninglistsSearchRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const WarninglistsToggleEnableRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.partial(
          v.object({
            id: WarninglistsIdFilterSchema,
            name: WarninglistsNameFilterSchema,
            enabled: v.boolean(),
          }),
        ),
      ),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] })))),
    },
  },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
        v.partial(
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
      ),
    },
  },
}
export const AddSightingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            values: v.array(AttributeValueSchema),
            timestamp: NullableTimestampSchema,
            filters: AttributeRestSearchFilterSchema,
          }),
        ),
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
        v.partial(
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
      ),
    },
  },
}
export const GetAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const AddAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const EditAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const GetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            id: UserSettingIdSchema,
            setting: UserSettingNameSchema,
            user_id: UserIdSchema,
          }),
        ),
      ),
    },
  },
}
export const SetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.union([
          DashboardUserSettingSchema,
          PublishAlertFilterUserSettingSchema,
          DashboardAccessUserSettingSchema,
          HomepageUserSettingSchema,
          DefaultRestSearchParametersUserSettingSchema,
          TagNumericalValueOverrideUserSettingSchema,
          EventIndexHideColumnsUserSettingSchema,
        ]),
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
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['https://domain.example/blogpost/123.pdf'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const AddAnalystDataRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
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
        v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            message: v.pipe(v.string(), v.metadata({ examples: ['Analyst Note deleted.'] })),
          }),
        ),
      ),
    },
  },
}
export const AnalystDataListResponseResponse = {
  description: 'A list of Analyst Data',
  content: {
    'application/json': {
      schema: resolver(
        v.array(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
      ),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: resolver(v.union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema])),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Attribute: AttributeSchema }))) },
  },
}
export const AttributeListResponseResponse = {
  description: 'A list of attributes',
  content: { 'application/json': { schema: resolver(AttributeListSchema) } },
}
export const DeleteAttributeResponseResponse = {
  description: 'Delete attribute response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            message: v.pipe(v.string(), v.metadata({ examples: ['Attribute deleted.'] })),
          }),
        ),
      ),
    },
  },
}
export const AddAttributeTagResponseResponse = {
  description: 'Add attribute tag response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const RemoveAttributeTagResponseResponse = {
  description: 'Remove attribute tag response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
        v.partial(
          v.object({ response: v.partial(v.object({ Attribute: AttributeRestSearchListSchema })) }),
        ),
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
        v.partial(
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
        v.partial(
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
      ),
    },
  },
}
export const DeleteEventReportResponseResponse = {
  description: 'Delete event report response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
              v.metadata({
                examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
              }),
            ),
            url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
            errors: v.pipe(
              v.nullable(v.string()),
              v.description('Only present if an error occurred when deleting the event'),
              v.metadata({ examples: ['Event Report was not deleted.'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const RestoreEventReportResponseResponse = {
  description: 'Restore Event Report response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const EventReportImportFromUrlResponseResponse = {
  description: 'Import from URL Event Report response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Report downloaded and created'] }),
            ),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['/eventReport/importReportFromUrl/1'] }),
            ),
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
      ),
    },
  },
}
export const AddEventTagResponseResponse = {
  description: 'Add event tag response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const RemoveEventTagResponseResponse = {
  description: 'Remove event tag response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Event: ExtendedEventSchema }))) },
  },
}
export const EventsRestSearchResponseResponse = {
  description: 'Rest search events response',
  headers: {
    'X-Result-Count': { $ref: '#/components/headers/X-Result-Count' },
    'X-Export-Module-Used': { $ref: '#/components/headers/X-Export-Module-Used' },
    'X-Response-Format': { $ref: '#/components/headers/X-Response-Format' },
  },
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ response: EventRestSearchListSchema }))),
    },
  },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Publish'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Job queued'] })),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['https://misp.local/events/alert/1'] }),
            ),
            id: v.pipe(v.string(), v.regex(/^\d+$/)),
          }),
        ),
      ),
    },
  },
}
export const UnpublishEventResponseResponse = {
  description: 'Unpublish event response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/events/unpublish/1'] })),
          }),
        ),
      ),
    },
  },
}
export const EventReportResponseResponse = {
  description: 'An Event Report',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ EventReport: EventReportSchema }))),
    },
  },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': {
      schema: resolver(v.array(v.partial(v.object({ EventReport: EventReportSchema })))),
    },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const GalaxyListResponseResponse = {
  description: 'A list of galaxies',
  content: {
    'application/json': {
      schema: resolver(v.array(v.partial(v.object({ Galaxy: GalaxySchema })))),
    },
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
        v.partial(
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
      ),
    },
  },
}
export const DeleteGalaxyResponseResponse = {
  description: 'Delete galaxy response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const ImportGalaxyClusterResponseResponse = {
  description: 'Import galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const ExportGalaxyClustersResponseResponse = {
  description: 'Export galaxy clusters response',
  content: {
    'application/json': {
      schema: resolver(v.union([v.array(GalaxyClusterSchema), GalaxyMispFormatSchema])),
    },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const GalaxyClusterResponseResponse = {
  description: 'Galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))),
    },
  },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ GalaxyCluster: ExtendedGalaxyClusterSchema }))),
    },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': {
      schema: resolver(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))),
    },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            message: v.pipe(
              v.string(),
              v.metadata({
                examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const UnpublishGalaxyClusterResponseResponse = {
  description: 'Unpublish galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/publish/1'] })),
          }),
        ),
      ),
    },
  },
}
export const DeleteGalaxyClusterResponseResponse = {
  description: 'Delete galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const RestoreGalaxyClusterResponseResponse = {
  description: 'Restore galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/restore/1'] })),
          }),
        ),
      ),
    },
  },
}
export const ResetUserPasswordResponseResponse = {
  description: 'Reset user password response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.pipe(v.string(), v.metadata({ examples: ['New credentials sent.'] })),
          }),
        ),
      ),
    },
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
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/admin/users/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const DeleteUserTotpResponseResponse = {
  description: 'Delete user TOTP response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          }),
        ),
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
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/admin/organisations/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Server: ServerSchema }))) },
  },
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
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const PullServerResponseResponse = {
  description: 'Pull server response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const PushServerResponseResponse = {
  description: 'Push server response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const ServerVersionResponseResponse = {
  description: 'Server version',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })),
            perm_sync: v.nullable(v.boolean()),
            perm_sighting: v.nullable(v.boolean()),
            perm_galaxy_editor: v.nullable(v.boolean()),
            request_encoding: v.array(v.picklist(['gzip', 'br'])),
          }),
        ),
      ),
    },
  },
}
export const ServerPyMISPVersionResponseResponse = {
  description: 'Server PyMISP version',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.object({ version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })) })),
      ),
    },
  },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const StartWorkerResponseResponse = {
  description: 'Start worker response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/email'] })),
          }),
        ),
      ),
    },
  },
}
export const StopWorkerResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/1234'] })),
          }),
        ),
      ),
    },
  },
}
export const KillAllWorkersResponseResponse = {
  description: 'Kill all workers response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/killAllWorkers'] })),
          }),
        ),
      ),
    },
  },
}
export const RestartWorkersResponseResponse = {
  description: 'Restart workers response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartWorkers'] })),
          }),
        ),
      ),
    },
  },
}
export const RestartDeadWorkersResponseResponse = {
  description: 'Restart dead workers response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartDeadWorkers'] })),
          }),
        ),
      ),
    },
  },
}
export const GetWorkersResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const UpdateServerResponseResponse = {
  description: 'Update server response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
        v.union([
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
      ),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Server caching job initiated.'] }),
            ),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/cache'] })),
          }),
        ),
      ),
    },
  },
}
export const CreateSyncResponseResponse = {
  description: 'Create server sync',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            Server: v.partial(
              v.object({
                url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
                uuid: UUIDSchema,
                authkey: AuthKeyRawSchema,
                Organisation: v.partial(
                  v.object({ name: OrganisationNameSchema, uuid: UUIDSchema }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetInstanceUUIDResponseResponse = {
  description: 'Get instance UUID response',
  content: { 'application/json': { schema: resolver(v.partial(v.object({ uuid: UUIDSchema }))) } },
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
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/servers/serverSettingsEdit'] })),
          }),
        ),
      ),
    },
  },
}
export const SharingGroupResponseResponse = {
  description: 'Get sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            SharingGroup: SharingGroupSchema,
            Organisation: OrganisationSchema,
            SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
            SharingGroupServer: v.array(SharingGroupServerSchema),
            editable: v.boolean(),
            deletable: v.boolean(),
          }),
        ),
      ),
    },
  },
}
export const SharingGroupBlueprintResponseResponse = {
  description: 'Sharing group blueprint response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })),
      ),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
}
export const SharingGroupBlueprintIndexResponseResponse = {
  description: 'Sharing group blueprint index response',
  content: {
    'application/json': {
      schema: resolver(
        v.array(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))),
      ),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Invalid SharingGroupBlueprint.'] })),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Invalid SharingGroupBlueprint.'] }),
            ),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const SharingGroupBlueprintDeletedResponseResponse = {
  description: 'Response when sharing group blueprint was deleted successfully',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['SharingGroupBlueprint deleted.'] }),
            ),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const SharingGroupBlueprintDetachedResponseResponse = {
  description: 'Response when sharing group was detached from a blueprint successfully',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const SharingGroupBlueprintExecutedResponseResponse = {
  description: 'Response when sharing group blueprint was executed successfully',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const SharingGroupListResponseResponse = {
  description: 'Get sharing groups response',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ response: v.array(SharingGroupListItemSchema) }))),
    },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const AddOrganisationToSharingGroupResponseResponse = {
  description: 'Add organisation to a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const RemoveOrganisationFromSharingGroupResponseResponse = {
  description: 'Remove organisation from a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const AddServerToSharingGroupResponseResponse = {
  description: 'Add server to a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const RemoveServerFromSharingGroupResponseResponse = {
  description: 'Remove server from a sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: {
    'application/json': { schema: resolver(v.array(v.partial(v.object({ Feed: FeedSchema })))) },
  },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: { 'application/json': { schema: resolver(v.partial(v.object({ Feed: FeedSchema }))) } },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/enable/1'] })),
          }),
        ),
      ),
    },
  },
}
export const DisableFeedResponseResponse = {
  description: 'Disable feed response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/disable/1'] })),
          }),
        ),
      ),
    },
  },
}
export const CacheFeedsResponseResponse = {
  description: 'Cache feeds response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/cacheFeed'] })),
          }),
        ),
      ),
    },
  },
}
export const FetchFromFeedResponseResponse = {
  description: 'Fetch feed response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            result: v.pipe(
              v.string(),
              v.metadata({ examples: ['Pull queued for background execution.'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const FetchFromAllFeedsResponseResponse = {
  description: 'Fetch all feeds response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            result: v.pipe(
              v.string(),
              v.metadata({ examples: ['Pull queued for background execution.'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const WarninglistListResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))),
          }),
        ),
      ),
    },
  },
}
export const WarninglistToggleEnabledResponseResponse = {
  description: 'Toggle enable warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.pipe(v.string(), v.metadata({ examples: ['1 warninglist(s) disabled'] })),
          }),
        ),
      ),
    },
  },
}
export const WarninglistResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ Warninglist: WarninglistSchema }))),
    },
  },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
            ],
          }),
        ),
      ),
    },
  },
}
export const UpdateWarninglistsResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const NoticelistListResponseResponse = {
  description: 'Get noticelists response',
  content: {
    'application/json': {
      schema: resolver(v.array(v.partial(v.object({ Noticelist: NoticelistSchema })))),
    },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Noticelist: NoticelistSchema }))) },
  },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/toggleEnable/1'] })),
          }),
        ),
      ),
    },
  },
}
export const UpdateNoticelistsResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Object: ObjectSchema }))) },
  },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Object: ExtendedObjectSchema }))) },
  },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/objects/delete/1'] })),
          }),
        ),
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
      schema: resolver(v.partial(v.object({ response: v.array(ObjectRestSearchListSchema) }))),
    },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: { 'application/json': { schema: resolver(v.array(SightingSchema)) } },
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
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Sighting successfully deleted.'] }),
            ),
            url: v.pipe(v.string(), v.metadata({ examples: ['/sightings/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Tag: TagListSchema }))) },
  },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: resolver(TagSchema) } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: resolver(v.partial(v.object({ Tag: TagSchema }))) } },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: { 'application/json': { schema: resolver(v.array(ExtendedTagSchema)) } },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: {
    'application/json': { schema: resolver(v.array(v.partial(v.object({ Log: LogSchema })))) },
  },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.partial(
            v.object({
              AuthKey: AuthKeySchema,
              User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
            }),
          ),
        ),
      ),
    },
  },
}
export const AddAuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ AuthKey: AuthKeySchema }))) },
  },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const DeleteAuthKeyResponseResponse = {
  description: 'Delete auth key response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/auth_keys/delete/1234'] })),
          }),
        ),
      ),
    },
  },
}
export const GetUserSettingsResponseResponse = {
  description: 'Get user settings response',
  content: {
    'application/json': {
      schema: resolver(v.array(v.partial(v.object({ UserSetting: UserSettingSchema })))),
    },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ UserSetting: UserSettingSchema }))),
    },
  },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/user_settings/delete/1234'] })),
          }),
        ),
      ),
    },
  },
}
export const GetTaxonomiesResponseResponse = {
  description: 'Get taxonomies response',
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
}
export const TaxonomiesResponseResponse = {
  description: 'Get taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.object({ Taxonomy: TaxonomySchema, entries: v.array(TaxonomyEntrySchema) })),
      ),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/enable/1234'] })),
          }),
        ),
      ),
    },
  },
}
export const DisableTaxonomyResponseResponse = {
  description: 'Disable taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/disabled/1234'] })),
          }),
        ),
      ),
    },
  },
}
export const UpdateTaxonomiesResponseResponse = {
  description: 'Update taxonomies response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const GetTaxonomyTagsResponseResponse = {
  description: 'Get taxonomy tags response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({ Taxonomy: TaxonomySchema, entries: v.array(ExtendedTaxonomyEntrySchema) }),
        ),
      ),
    },
  },
}
export const ExportTaxonomyTagsResponseResponse = {
  description: 'Export taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            namespace: TaxonomyNamespaceSchema,
            description: TaxonomyDescriptionSchema,
            version: v.pipe(v.number(), v.integer()),
            exclusive: v.boolean(),
            predicates: v.array(TaxonomyPredicateExportSchema),
            values: v.array(TaxonomyValueExportSchema),
          }),
        ),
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
    'application/json': {
      schema: resolver(v.partial(v.object({ Collection: CollectionAddEditSchema }))),
    },
  },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ Collection: CollectionAddEditSchema }))),
    },
  },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ Collection: CollectionFullSchema }))),
    },
  },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: resolver(
        v.array(v.partial(v.object({ Collection: CollectionFullNoElementsSchema }))),
      ),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            saved: v.boolean(),
            success: v.boolean(),
            name: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
            url: v.pipe(v.string(), v.metadata({ examples: ['/collections/delete/1'] })),
            id: ModelIdSchema,
          }),
        ),
      ),
    },
  },
}
