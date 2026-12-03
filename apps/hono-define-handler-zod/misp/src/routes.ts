import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnalystDataIDSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type AnalystDataID = z.infer<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = z.enum(['Note', 'Opinion', 'Relationship'])

export type AnalystDataType = z.infer<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = z.enum([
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

export type AnalystObjectType = z.infer<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = z.string().meta({ examples: ['john.doe@admin.test'] })

export type AnalystDataAuthors = z.infer<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = z.string().meta({ examples: ['Provide more context'] })

export type AnalystNoteNote = z.infer<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = z
  .string()
  .meta({ description: 'RFC5646 Language code', examples: ['fr-BE'] })

export type AnalystNoteLanguage = z.infer<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = z
  .int32()
  .min(0)
  .max(100)
  .meta({
    description:
      'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
    examples: [70],
  })

export type AnalystNoteOpinion = z.infer<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = z.uuid().meta({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] })

export type UUID = z.infer<typeof UUIDSchema>

export const DistributionLevelIdSchema = z
  .enum(['0', '1', '2', '3', '4', '5'])
  .meta({
    description:
      'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
    examples: ['4'],
  })

export type DistributionLevelId = z.infer<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupIntId = z.infer<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = z.uuid().nullable()

export type SharingGroupUuidId = z.infer<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = z.xor([SharingGroupIntIdSchema, SharingGroupUuidIdSchema])

export type SharingGroupId = z.infer<typeof SharingGroupIdSchema>

export const IsLockedSchema = z.boolean()

export type IsLocked = z.infer<typeof IsLockedSchema>

export const AnalystDataSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  object_uuid: UUIDSchema.exactOptional(),
  object_type: AnalystObjectTypeSchema.exactOptional(),
  authors: AnalystDataAuthorsSchema.exactOptional(),
  org_uuid: UUIDSchema.exactOptional(),
  orgc_uuid: UUIDSchema.exactOptional(),
  created: z
    .string()
    .meta({ examples: ['2024-03-19 11:10:24'] })
    .exactOptional(),
  modified: z
    .string()
    .meta({ examples: ['2024-03-19 11:10:24'] })
    .exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  locked: IsLockedSchema.exactOptional(),
})

export type AnalystData = z.infer<typeof AnalystDataSchema>

export const AnalystNoteSchema = z.intersection(
  z.object({
    note: AnalystNoteNoteSchema.exactOptional(),
    language: AnalystNoteLanguageSchema.exactOptional(),
    note_type_name: z.literal('Note').exactOptional(),
  }),
  AnalystDataSchema,
)

export type AnalystNote = z.infer<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = z.intersection(
  z.object({
    comment: AnalystNoteNoteSchema.exactOptional(),
    opinion: AnalystNoteOpinionSchema.exactOptional(),
    note_type_name: z.literal('Opinion').exactOptional(),
  }),
  AnalystDataSchema,
)

export type AnalystOpinion = z.infer<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = z.intersection(
  z.object({
    related_object_uuid: UUIDSchema.exactOptional(),
    related_object_type: AnalystObjectTypeSchema.exactOptional(),
    relationship_type: z
      .string()
      .meta({ examples: ['related-to'] })
      .exactOptional(),
    note_type_name: z.literal('Relationship').exactOptional(),
  }),
  AnalystDataSchema,
)

export type AnalystRelationship = z.infer<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = z
  .object({
    Note: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    Opinion: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    Relationship: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
  })
  .meta({ description: 'Minimal Analyst Data (notes, opinions and relationships).' })

export type MinimalAnalystData = z.infer<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = z
  .array(z.object({}))
  .max(0)
  .meta({ description: 'Minimal Analyst Data' })

export type MinimalAnalystDataEmpty = z.infer<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type AttributeId = z.infer<typeof AttributeIdSchema>

export const AttributeTypeSchema = z.enum([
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

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const AttributeValueSchema = z
  .string()
  .max(131071)
  .meta({ examples: ['127.0.0.1'] })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributeCategorySchema = z.enum([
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

export type AttributeCategory = z.infer<typeof AttributeCategorySchema>

export const AttributeCommentSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['logged source ip'] })

export type AttributeComment = z.infer<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = z.infer<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = z
  .string()
  .meta({ description: 'base64 representation of the attachment' })

export type AttributeAttachment = z.infer<typeof AttributeAttachmentSchema>

export const EventIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type EventId = z.infer<typeof EventIdSchema>

export const ObjectIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ObjectId = z.infer<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ examples: ['sensor'] })

export type NullableObjectRelation = z.infer<typeof NullableObjectRelationSchema>

export const ToIDSSchema = z.boolean().default(true)

export type ToIDS = z.infer<typeof ToIDSSchema>

export const NullableTimestampSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .nullable()
  .default('0')
  .meta({ examples: ['1617875568'] })

export type NullableTimestamp = z.infer<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = z.boolean().default(false)

export type SoftDeletedFlag = z.infer<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = z.boolean().default(false)

export type DisableCorrelationFlag = z.infer<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .nullable()
  .default(null)
  .meta({ examples: ['1581984000000000'] })

export type NullableMicroTimestamp = z.infer<typeof NullableMicroTimestampSchema>

export const TagIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TagId = z.infer<typeof TagIdSchema>

export const TagNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['tlp:white'] })

export type TagName = z.infer<typeof TagNameSchema>

export const TagColourSchema = z
  .string()
  .max(7)
  .meta({ examples: ['#ffffff'] })

export type TagColour = z.infer<typeof TagColourSchema>

export const IsExportableSchema = z.boolean().default(true)

export type IsExportable = z.infer<typeof IsExportableSchema>

export const OrganisationIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type OrganisationId = z.infer<typeof OrganisationIdSchema>

export const UserIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type UserId = z.infer<typeof UserIdSchema>

export const HideTagFlagSchema = z.boolean().default(false)

export type HideTagFlag = z.infer<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = z
  .string()
  .regex(/^\d+$/)
  .nullable()
  .meta({ examples: ['12345'] })

export type TagNumericalValue = z.infer<typeof TagNumericalValueSchema>

export const IsGalaxySchema = z.boolean().default(true)

export type IsGalaxy = z.infer<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = z.boolean().default(true)

export type IsCustomGalaxy = z.infer<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = z.int32().default(1)

export type IsInherited = z.infer<typeof IsInheritedSchema>

export const TagNoIdSchema = z.object({
  name: TagNameSchema.exactOptional(),
  colour: TagColourSchema.exactOptional(),
  exportable: IsExportableSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  hide_tag: HideTagFlagSchema.exactOptional(),
  numerical_value: TagNumericalValueSchema.exactOptional(),
  is_galaxy: IsGalaxySchema.exactOptional(),
  is_custom_galaxy: IsCustomGalaxySchema.exactOptional(),
  inherited: IsInheritedSchema.exactOptional(),
})

export type TagNoId = z.infer<typeof TagNoIdSchema>

export const TagSchema = z
  .intersection(z.object({ id: TagIdSchema.exactOptional() }), TagNoIdSchema)
  .meta({
    description:
      'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  })

export type Tag = z.infer<typeof TagSchema>

export const GalaxyIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type GalaxyId = z.infer<typeof GalaxyIdSchema>

export const GalaxyNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['Ransomware'] })

export type GalaxyName = z.infer<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = z
  .string()
  .max(255)
  .meta({ examples: ['ransomware'] })

export type GalaxyType = z.infer<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Ransomware galaxy based on ...'] })

export type GalaxyDescription = z.infer<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = z
  .string()
  .max(255)
  .meta({ examples: ['1'] })

export type GalaxyVersion = z.infer<typeof GalaxyVersionSchema>

export const IconSchema = z
  .string()
  .max(255)
  .meta({ examples: ['globe'] })

export type Icon = z.infer<typeof IconSchema>

export const GalaxyNamespaceSchema = z
  .string()
  .max(255)
  .meta({ examples: ['misp'] })

export type GalaxyNamespace = z.infer<typeof GalaxyNamespaceSchema>

export const GalaxySchema = z.object({
  id: GalaxyIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  name: GalaxyNameSchema.exactOptional(),
  type: GalaxyTypeSchema.exactOptional(),
  description: GalaxyDescriptionSchema.exactOptional(),
  version: GalaxyVersionSchema.exactOptional(),
  icon: IconSchema.exactOptional(),
  namespace: GalaxyNamespaceSchema.exactOptional(),
  kill_chain_order: z
    .object({})
    .nullable()
    .meta({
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
    })
    .exactOptional(),
})

export type Galaxy = z.infer<typeof GalaxySchema>

export const AttributeNoIdSchema = z.object({
  event_id: EventIdSchema.exactOptional(),
  object_id: ObjectIdSchema.exactOptional(),
  object_relation: NullableObjectRelationSchema.exactOptional(),
  category: AttributeCategorySchema.exactOptional(),
  type: AttributeTypeSchema.exactOptional(),
  value: AttributeValueSchema.exactOptional(),
  to_ids: ToIDSSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  timestamp: NullableTimestampSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  comment: AttributeCommentSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
  disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
  first_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  last_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  Tag: z.array(TagSchema).exactOptional(),
  Galaxy: z.array(GalaxySchema).exactOptional(),
})

export type AttributeNoId = z.infer<typeof AttributeNoIdSchema>

export const AttributeSchema = z.intersection(
  z.object({ id: AttributeIdSchema.exactOptional() }),
  AttributeNoIdSchema,
)

export type Attribute = z.infer<typeof AttributeSchema>

export const DecayingModelSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .meta({ examples: ['12345'] })
    .exactOptional(),
  name: z
    .string()
    .max(255)
    .meta({ examples: ['Phishing model'] })
    .exactOptional(),
})

export type DecayingModel = z.infer<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = z.object({
  lifetime: z
    .float32()
    .meta({ examples: [3] })
    .exactOptional(),
  decay_speed: z
    .float32()
    .meta({ examples: [2.3] })
    .exactOptional(),
  threshold: z
    .float32()
    .meta({ examples: [30] })
    .exactOptional(),
  default_base_score: z
    .float32()
    .meta({ examples: [80] })
    .exactOptional(),
  base_score_config: z
    .object({})
    .meta({
      examples: [
        {
          'estimative-language:confidence-in-analytic-judgment': 0.25,
          'estimative-language:likelihood-probability': 0.25,
          'phishing:psychological-acceptability': 0.25,
          'phishing:state': 0.2,
        },
      ],
    })
    .exactOptional(),
})

export type DecayingModelParameters = z.infer<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = z
  .object({
    id: z
      .string()
      .regex(/^\d+$/)
      .max(10)
      .meta({ examples: ['12345'] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({ examples: ['Phishing model'] })
      .exactOptional(),
    description: z
      .string()
      .max(65535)
      .meta({ examples: ['Simple model to rapidly decay phishing website.'] })
      .exactOptional(),
    parameters: DecayingModelParametersSchema.exactOptional(),
    attribute_types: z.array(AttributeTypeSchema).exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    all_orgs: z.boolean().exactOptional(),
    ref: z
      .array(z.string().meta({ examples: ['https://arxiv.org/abs/1902.03914'] }))
      .exactOptional(),
    formula: z.literal('Polynomial').exactOptional(),
    version: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    default: z.boolean().exactOptional(),
    isEditable: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Present if the `includeFullModel` flag was set to *true* in the rest search request',
  })

export type FullDecayingModel = z.infer<typeof FullDecayingModelSchema>

export const DecayScoreSchema = z.object({
  score: z
    .float32()
    .meta({ examples: [10.5] })
    .exactOptional(),
  base_score: z
    .float32()
    .meta({ examples: [80] })
    .exactOptional(),
  decayed: z.boolean().exactOptional(),
  DecayingModel: z.xor([DecayingModelSchema, FullDecayingModelSchema]).exactOptional(),
})

export type DecayScore = z.infer<typeof DecayScoreSchema>

export const DecayScoreListSchema = z.array(DecayScoreSchema)

export type DecayScoreList = z.infer<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = z.intersection(
  AttributeSchema,
  z.object({
    data: AttributeAttachmentSchema.exactOptional(),
    event_uuid: UUIDSchema.exactOptional(),
    decay_score: DecayScoreListSchema.exactOptional(),
  }),
)

export type ExtendedAttribute = z.infer<typeof ExtendedAttributeSchema>

export const AttributeListSchema = z.array(AttributeSchema)

export type AttributeList = z.infer<typeof AttributeListSchema>

export const EventInfoSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['logged source ip'] })

export type EventInfo = z.infer<typeof EventInfoSchema>

export const PublishedFlagSchema = z.boolean().default(false)

export type PublishedFlag = z.infer<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = z
  .enum(['0', '1', '2'])
  .meta({
    description:
      'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  })

export type AnalysisLevelId = z.infer<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['321'] })

export type EventAttributeCount = z.infer<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = z.boolean()

export type EventProposalEmailLock = z.infer<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = z
  .enum(['1', '2', '3', '4'])
  .meta({
    description:
      'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  })

export type ThreatLevelId = z.infer<typeof ThreatLevelIdSchema>

export const TimestampSchema = z
  .string()
  .regex(/^\d+$/)
  .default('0')
  .meta({ examples: ['1617875568'] })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ExtendsUUIDSchema = z
  .string()
  .max(36)
  .nullable()
  .meta({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] })

export type ExtendsUUID = z.infer<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = z.object({
  org_id: OrganisationIdSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  info: EventInfoSchema.exactOptional(),
  orgc_id: OrganisationIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  date: z
    .string()
    .meta({ examples: ['1991-01-15'] })
    .exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  analysis: AnalysisLevelIdSchema.exactOptional(),
  attribute_count: EventAttributeCountSchema.exactOptional(),
  timestamp: NullableTimestampSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  proposal_email_lock: EventProposalEmailLockSchema.exactOptional(),
  locked: IsLockedSchema.exactOptional(),
  threat_level_id: ThreatLevelIdSchema.exactOptional(),
  publish_timestamp: TimestampSchema.exactOptional(),
  sighting_timestamp: TimestampSchema.exactOptional(),
  disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
  extends_uuid: ExtendsUUIDSchema.exactOptional(),
  event_creator_email: z.email().exactOptional(),
})

export type EventNoId = z.infer<typeof EventNoIdSchema>

export const EventSchema = z.intersection(
  z.object({ id: EventIdSchema.exactOptional() }),
  EventNoIdSchema,
)

export type Event = z.infer<typeof EventSchema>

export const ObjectNameSchema = z
  .string()
  .max(131071)
  .meta({ examples: ['ail-leak'] })

export type ObjectName = z.infer<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = z.string()

export type ObjectMetaCategory = z.infer<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = z.string()

export type ObjectDescription = z.infer<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['1'] })

export type ObjectTemplateVersion = z.infer<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = z.object({
  id: ObjectIdSchema.exactOptional(),
  name: ObjectNameSchema.exactOptional(),
  'meta-category': ObjectMetaCategorySchema.exactOptional(),
  description: ObjectDescriptionSchema.exactOptional(),
  template_uuid: UUIDSchema.exactOptional(),
  template_version: ObjectTemplateVersionSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  comment: z.string().exactOptional(),
  deleted: z.boolean().exactOptional(),
  first_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  last_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  Attribute: z.array(AttributeSchema).exactOptional(),
})

export type Object = z.infer<typeof ObjectSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = z.intersection(
  ExtendedAttributeSchema,
  z.object({
    Event: EventSchema.exactOptional(),
    Object: ObjectSchema.exactOptional(),
    Tag: TagListSchema.exactOptional(),
  }),
)

export type AttributeRestSearchListItem = z.infer<typeof AttributeRestSearchListItemSchema>

export const AttributeRestSearchListSchema = z.array(AttributeRestSearchListItemSchema)

export type AttributeRestSearchList = z.infer<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = z
  .object({})
  .meta({
    description:
      'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
    examples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]],
  })

export type AttributeStatisticsResponse = z.infer<typeof AttributeStatisticsResponseSchema>

export const DescribeAttributeTypesResponseSchema = z
  .object({
    sane_defaults: z
      .object({})
      .meta({
        examples: [
          {
            md5: { default_category: 'Payload delivery', to_ids: 1 },
            pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
          },
        ],
      })
      .exactOptional(),
    types: z.array(AttributeTypeSchema).exactOptional(),
    categories: z.array(AttributeCategorySchema).exactOptional(),
    category_type_mappings: z
      .object({})
      .meta({
        examples: [
          {
            'Internal reference': ['text', 'link', 'comment', 'other'],
            'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
          },
        ],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Lists available attribute types, default categories and category-type mappings.',
  })

export type DescribeAttributeTypesResponse = z.infer<typeof DescribeAttributeTypesResponseSchema>

export const PageSearchFilterSchema = z.int32().min(1).nullable()

export type PageSearchFilter = z.infer<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = z
  .int32()
  .min(0)
  .nullable()
  .meta({
    description:
      "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  })

export type LimitSearchFilter = z.infer<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['ORGNAME'] })

export type OrganisationName = z.infer<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = z
  .array(z.string().meta({ examples: ['tlp:amber'] }))
  .nullable()

export type TagsRestSearchFilter = z.infer<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = z
  .string()
  .meta({
    description:
      'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
    examples: ['malware'],
  })

export type SearchAllRestSearchFilter = z.infer<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  })

export type DateRestSearchFilter = z.infer<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = z
  .xor([z.int(), z.string()])
  .nullable()
  .meta({
    description:
      'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  })

export type LastRestSearchFilter = z.infer<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Extends the response with the base64 representation of the attachment, if there is one',
  })

export type WithAttachmentsRestSearchFilter = z.infer<typeof WithAttachmentsRestSearchFilterSchema>

export const EnforceWarninglistRestSearchFilterSchema = z
  .boolean()
  .nullable()
  .meta({
    description: 'Should the warning list be enforced. Adds blocked field for matching attributes',
  })

export type EnforceWarninglistRestSearchFilter = z.infer<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = z.boolean().nullable()

export type ToIDSRestSearchFlag = z.infer<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
  })

export type SoftDeletedFlagValuesToInclude = z.infer<typeof SoftDeletedFlagValuesToIncludeSchema>

export const SharingGroupIDRestSearchFilterSchema = z
  .any()
  .nullable()
  .meta({ description: 'Sharing group ID(s), either as single string or list of IDs' })

export type SharingGroupIDRestSearchFilter = z.infer<typeof SharingGroupIDRestSearchFilterSchema>

export const DecayingModelRestSearchFilterSchema = z
  .string()
  .meta({
    description: 'Specify the decaying model from which the decaying score should be calculated',
  })

export type DecayingModelRestSearchFilter = z.infer<typeof DecayingModelRestSearchFilterSchema>

export const DecayingModelScoreRestSearchFilterSchema = z
  .string()
  .meta({ description: 'An alias to override on-the-fly the threshold of the decaying model' })

export type DecayingModelScoreRestSearchFilter = z.infer<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include matching eventUuids in the response' })

export type IncludeEventUUIDRestSearchFlag = z.infer<typeof IncludeEventUUIDRestSearchFlagSchema>

export const IncludeEventTagsRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include tags of matching events in the response' })

export type IncludeEventTagsRestSearchFlag = z.infer<typeof IncludeEventTagsRestSearchFlagSchema>

export const IncludeProposalsRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include proposals of matching events in the response' })

export type IncludeProposalsRestSearchFlag = z.infer<typeof IncludeProposalsRestSearchFlagSchema>

export const RequestedAttributesRestSearchFilterSchema = z
  .array(z.string().meta({ examples: ['id'] }))
  .meta({ description: 'List of properties that will be selected in the CSV export' })

export type RequestedAttributesRestSearchFilter = z.infer<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Adds events context fields in the CSV export' })

export type IncludeContextRestSearchFlag = z.infer<typeof IncludeContextRestSearchFlagSchema>

export const HeaderlessRestSearchFlagSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Removes header in the CSV export' })

export type HeaderlessRestSearchFlag = z.infer<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = z.boolean().nullable()

export type IncludeWarninglistHitsRestSearchFlag = z.infer<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = z
  .string()
  .nullable()
  .meta({ examples: ['mitre-attack'] })

export type AttackGalaxyRestSearchFilter = z.infer<typeof AttackGalaxyRestSearchFilterSchema>

export const ObjectRelationRestSearchFilterSchema = z
  .string()
  .nullable()
  .meta({ description: 'Filter by the attribute object relation value', examples: ['filepath'] })

export type ObjectRelationRestSearchFilter = z.infer<typeof ObjectRelationRestSearchFilterSchema>

export const IncludeSightingDbRestSearchFlagSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Extend response with Sightings DB results if the module is enabled' })

export type IncludeSightingDbRestSearchFlag = z.infer<typeof IncludeSightingDbRestSearchFlagSchema>

export const IncludeCorrelationsRestSearchFlagSchema = z.boolean().nullable()

export type IncludeCorrelationsRestSearchFlag = z.infer<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include all enabled decaying score' })

export type IncludeDecayScoreRestSearchFlag = z.infer<typeof IncludeDecayScoreRestSearchFlagSchema>

export const IncludeFullModelRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include all model information of matching events in the response' })

export type IncludeFullModelRestSearchFlag = z.infer<typeof IncludeFullModelRestSearchFlagSchema>

export const ExcludeDecayedRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Should the decayed elements by excluded' })

export type ExcludeDecayedRestSearchFlag = z.infer<typeof ExcludeDecayedRestSearchFlagSchema>

export const AttributesRestSearchReturnFormatSchema = z
  .enum([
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
  ])
  .meta({ description: 'Format of the response payload' })

export type AttributesRestSearchReturnFormat = z.infer<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = z.object({
  page: PageSearchFilterSchema.exactOptional(),
  limit: LimitSearchFilterSchema.exactOptional(),
  value: AttributeValueSchema.exactOptional(),
  value1: AttributeValueSchema.exactOptional(),
  value2: AttributeValueSchema.exactOptional(),
  type: AttributeTypeSchema.exactOptional(),
  category: AttributeCategorySchema.exactOptional(),
  org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
  tags: TagsRestSearchFilterSchema.exactOptional(),
  searchall: SearchAllRestSearchFilterSchema.exactOptional(),
  from: DateRestSearchFilterSchema.exactOptional(),
  to: DateRestSearchFilterSchema.exactOptional(),
  last: LastRestSearchFilterSchema.exactOptional(),
  eventid: EventIdSchema.exactOptional(),
  withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  publish_timestamp: TimestampSchema.exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  attribute_timestamp: TimestampSchema.exactOptional(),
  enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
  to_ids: ToIDSRestSearchFlagSchema.exactOptional(),
  deleted: SoftDeletedFlagValuesToIncludeSchema.exactOptional(),
  event_timestamp: TimestampSchema.exactOptional(),
  threat_level_id: ThreatLevelIdSchema.exactOptional(),
  eventinfo: z.string().meta({ description: 'Quick event description' }).exactOptional(),
  sharinggroup: SharingGroupIDRestSearchFilterSchema.exactOptional(),
  decayingModel: DecayingModelRestSearchFilterSchema.exactOptional(),
  score: DecayingModelScoreRestSearchFilterSchema.exactOptional(),
  first_seen: z
    .string()
    .meta({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    })
    .exactOptional(),
  last_seen: z
    .string()
    .meta({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    })
    .exactOptional(),
  includeEventUuid: IncludeEventUUIDRestSearchFlagSchema.exactOptional(),
  includeEventTags: IncludeEventTagsRestSearchFlagSchema.exactOptional(),
  includeProposals: IncludeProposalsRestSearchFlagSchema.exactOptional(),
  requested_attributes: RequestedAttributesRestSearchFilterSchema.exactOptional(),
  includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
  headerless: HeaderlessRestSearchFlagSchema.exactOptional(),
  includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
  attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
  object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
  includeSightings: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
  includeCorrelations: IncludeCorrelationsRestSearchFlagSchema.exactOptional(),
  modelOverrides: DecayingModelParametersSchema.exactOptional(),
  includeDecayScore: IncludeDecayScoreRestSearchFlagSchema.exactOptional(),
  includeFullModel: IncludeFullModelRestSearchFlagSchema.exactOptional(),
  excludeDecayed: ExcludeDecayedRestSearchFlagSchema.exactOptional(),
  returnFormat: AttributesRestSearchReturnFormatSchema.exactOptional(),
})

export type AttributeRestSearchFilter = z.infer<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = z.object({
  id: OrganisationIdSchema.exactOptional(),
  name: OrganisationNameSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
})

export type EventOrganisation = z.infer<typeof EventOrganisationSchema>

export const EventTagIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type EventTagId = z.infer<typeof EventTagIdSchema>

export const IsLocalSchema = z.boolean()

export type IsLocal = z.infer<typeof IsLocalSchema>

export const EventTagSchema = z.object({
  id: EventTagIdSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  tag_id: TagIdSchema.exactOptional(),
  local: IsLocalSchema.exactOptional(),
  Tag: TagSchema.exactOptional(),
})

export type EventTag = z.infer<typeof EventTagSchema>

export const EventTagListSchema = z.array(EventTagSchema)

export type EventTagList = z.infer<typeof EventTagListSchema>

export const EventReportIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type EventReportId = z.infer<typeof EventReportIdSchema>

export const EventReportNameSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Report of the incident'] })

export type EventReportName = z.infer<typeof EventReportNameSchema>

export const EventReportValueSchema = z.string()

export type EventReportValue = z.infer<typeof EventReportValueSchema>

export const EventReportNoIdSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  name: EventReportNameSchema.exactOptional(),
  content: EventReportValueSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  timestamp: NullableTimestampSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
})

export type EventReportNoId = z.infer<typeof EventReportNoIdSchema>

export const EventReportSchema = z.intersection(
  z.object({ id: EventReportIdSchema.exactOptional() }),
  EventReportNoIdSchema,
)

export type EventReport = z.infer<typeof EventReportSchema>

export const FeedIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type FeedId = z.infer<typeof FeedIdSchema>

export const FeedNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['CIRCL OSINT Feed'] })

export type FeedName = z.infer<typeof FeedNameSchema>

export const FeedProviderSchema = z.string().meta({ examples: ['CIRCL'] })

export type FeedProvider = z.infer<typeof FeedProviderSchema>

export const FeedUrlSchema = z
  .string()
  .meta({ examples: ['https://www.circl.lu/doc/misp/feed-osint'] })

export type FeedUrl = z.infer<typeof FeedUrlSchema>

export const FeedRulesSchema = z
  .string()
  .nullable()
  .meta({
    description: 'Stringified JSON filter rules.',
    examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
  })

export type FeedRules = z.infer<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = z.boolean()

export type FeedEnabledFlag = z.infer<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = z.boolean()

export type IsDefault = z.infer<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = z.enum(['1', 'csv', 'freetext', 'misp'])

export type FeedSourceFormat = z.infer<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = z
  .boolean()
  .meta({ description: 'target_event option might be considered' })

export type FeedFixedEvent = z.infer<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = z
  .boolean()
  .meta({ description: 'Merge attributes (only add new attribute, remove revoked attributes)' })

export type FeedDeltaMergeFlag = z.infer<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = z
  .boolean()
  .meta({ description: 'The IDS flags will be set to Off for this feed' })

export type FeedOverrideIDSFlag = z.infer<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = z
  .string()
  .nullable()
  .meta({
    examples: [
      '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
    ],
  })

export type FeedSettings = z.infer<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = z
  .enum(['local', 'network'])
  .meta({
    description:
      'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
  })

export type FeedInputSource = z.infer<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = z
  .boolean()
  .meta({ description: 'The IDS flags will be set to Off for this feed' })

export type FeedDeleteLocalFileFlag = z.infer<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = z
  .boolean()
  .meta({ description: 'The lookup will not be visible in the feed correlation' })

export type FeedLookupVisibleFlag = z.infer<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = z
  .string()
  .nullable()
  .meta({
    description: 'Headers to be passed with the requests. All separated by \n',
    examples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'],
  })

export type FeedHeaders = z.infer<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = z.boolean().meta({ description: 'The feed is cached' })

export type FeedCachingEnabledFlag = z.infer<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = z
  .boolean()
  .meta({ description: 'The IDS flags will be set to On for this feed' })

export type FeedForceToIDSFlag = z.infer<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = z.union([TimestampSchema, z.boolean()]).nullable()

export type FeedCacheTimestamp = z.infer<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = z.object({
  name: FeedNameSchema.exactOptional(),
  provider: FeedProviderSchema.exactOptional(),
  url: FeedUrlSchema.exactOptional(),
  rules: FeedRulesSchema.exactOptional(),
  enabled: FeedEnabledFlagSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  tag_id: TagIdSchema.exactOptional(),
  default: IsDefaultSchema.exactOptional(),
  source_format: FeedSourceFormatSchema.exactOptional(),
  fixed_event: FeedFixedEventSchema.exactOptional(),
  delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  publish: PublishedFlagSchema.exactOptional(),
  override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
  settings: FeedSettingsSchema.exactOptional(),
  input_source: FeedInputSourceSchema.exactOptional(),
  delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
  lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
  headers: FeedHeadersSchema.exactOptional(),
  caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
  force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
  orgc_id: OrganisationIdSchema.exactOptional(),
  cache_timestamp: FeedCacheTimestampSchema.exactOptional(),
})

export type FeedNoId = z.infer<typeof FeedNoIdSchema>

export const FeedSchema = z.intersection(
  z.object({ id: FeedIdSchema.exactOptional() }),
  FeedNoIdSchema,
)

export type Feed = z.infer<typeof FeedSchema>

type ExtendedEventType = z.infer<typeof EventSchema> & {
  Feed?: z.infer<typeof FeedSchema>
  Org?: z.infer<typeof EventOrganisationSchema>
  Orgc?: z.infer<typeof EventOrganisationSchema>
  Attribute?: z.infer<typeof AttributeListSchema>
  ShadowAttribute?: z.infer<typeof AttributeListSchema>
  RelatedEvent?: { Event?: ExtendedEventType }[]
  Galaxy?: z.infer<typeof GalaxySchema>[]
  Object?: z.infer<typeof ObjectSchema>[]
  EventReport?: z.infer<typeof EventReportSchema>[]
  Tag?: z.infer<typeof TagListSchema>
}

export const ExtendedEventSchema: z.ZodType<ExtendedEventType> = z.intersection(
  EventSchema,
  z.object({
    Feed: FeedSchema.exactOptional(),
    Org: EventOrganisationSchema.exactOptional(),
    Orgc: EventOrganisationSchema.exactOptional(),
    Attribute: AttributeListSchema.exactOptional(),
    ShadowAttribute: AttributeListSchema.exactOptional(),
    RelatedEvent: z
      .array(z.object({ Event: z.lazy(() => ExtendedEventSchema).exactOptional() }))
      .exactOptional(),
    Galaxy: z.array(GalaxySchema).exactOptional(),
    Object: z.array(ObjectSchema).exactOptional(),
    EventReport: z.array(EventReportSchema).exactOptional(),
    Tag: TagListSchema.exactOptional(),
  }),
)

export type ExtendedEvent = z.infer<typeof ExtendedEventSchema>

export const EditedEventSchema = z.object({
  Event: z
    .intersection(
      ExtendedEventSchema,
      z.object({
        event_creator_email: z.email().exactOptional(),
        Galaxy: z.array(GalaxySchema).exactOptional(),
        Object: z.array(ObjectSchema).exactOptional(),
        EventReport: z.array(EventReportSchema).exactOptional(),
        Tag: z.array(TagSchema).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type EditedEvent = z.infer<typeof EditedEventSchema>

export const SlimEventSchema = z.object({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: UUIDSchema.exactOptional(),
})

export type SlimEvent = z.infer<typeof SlimEventSchema>

export const EventListSchema = z.array(EventSchema)

export type EventList = z.infer<typeof EventListSchema>

export const ExtendedEventListSchema = z.array(ExtendedEventSchema)

export type ExtendedEventList = z.infer<typeof ExtendedEventListSchema>

export const SlimEventListSchema = z.array(SlimEventSchema)

export type SlimEventList = z.infer<typeof SlimEventListSchema>

export const EventRestSearchListSchema = z.array(
  z.object({ Event: z.intersection(ExtendedEventSchema, SlimEventSchema).exactOptional() }),
)

export type EventRestSearchList = z.infer<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = z
  .string()
  .max(255)
  .meta({ examples: ['sensor'] })

export type ObjectRelation = z.infer<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = z.intersection(
  ObjectSchema,
  z.object({
    Event: z
      .object({
        id: EventIdSchema.exactOptional(),
        info: EventInfoSchema.exactOptional(),
        org_id: OrganisationIdSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      })
      .exactOptional(),
  }),
)

export type ExtendedObject = z.infer<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ObjectTemplateId = z.infer<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = z.object({ Object: ObjectSchema.exactOptional() })

export type ObjectRestSearchList = z.infer<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include also exportable tags' })

export type IncludeAllTagsRestSearchFilter = z.infer<typeof IncludeAllTagsRestSearchFilterSchema>

export const AllowProposalBlockingRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
  })

export type AllowProposalBlockingRestSearchFlag = z.infer<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'Will only return the metadata of the given query scope, contained data is omitted.',
  })

export type MetadataRestSearchFilter = z.infer<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = z
  .literal('json')
  .meta({ description: 'Format of the response payload' })

export type ObjectsRestSearchReturnFormat = z.infer<typeof ObjectsRestSearchReturnFormatSchema>

export const ObjectRestSearchFilterSchema = z.object({
  page: PageSearchFilterSchema.exactOptional(),
  limit: LimitSearchFilterSchema.exactOptional(),
  quickFilter: SearchAllRestSearchFilterSchema.exactOptional(),
  searchall: SearchAllRestSearchFilterSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  object_name: ObjectNameSchema.exactOptional(),
  object_template_uuid: UUIDSchema.exactOptional(),
  object_template_version: ObjectTemplateVersionSchema.exactOptional(),
  eventid: EventIdSchema.exactOptional(),
  eventinfo: EventInfoSchema.exactOptional(),
  ignore: z
    .boolean()
    .default(false)
    .meta({
      description: 'If true matches both true and false values for `to_ids` and `published`',
    })
    .exactOptional(),
  from: DateRestSearchFilterSchema.exactOptional(),
  to: DateRestSearchFilterSchema.exactOptional(),
  date: DateRestSearchFilterSchema.exactOptional(),
  tags: TagsRestSearchFilterSchema.exactOptional(),
  last: LastRestSearchFilterSchema.exactOptional(),
  event_timestamp: TimestampSchema.exactOptional(),
  publish_timestamp: TimestampSchema.exactOptional(),
  org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  value: AttributeValueSchema.exactOptional(),
  type: AttributeTypeSchema.exactOptional(),
  category: AttributeCategorySchema.exactOptional(),
  object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
  attribute_timestamp: TimestampSchema.exactOptional(),
  first_seen: NullableMicroTimestampSchema.exactOptional(),
  last_seen: NullableMicroTimestampSchema.exactOptional(),
  comment: AttributeCommentSchema.exactOptional(),
  to_ids: ToIDSRestSearchFlagSchema.exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
  withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
  enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
  includeAllTags: IncludeAllTagsRestSearchFilterSchema.exactOptional(),
  includeEventUuid: IncludeEventUUIDRestSearchFlagSchema.exactOptional(),
  include_event_uuid: IncludeEventUUIDRestSearchFlagSchema.exactOptional(),
  includeEventTags: IncludeEventTagsRestSearchFlagSchema.exactOptional(),
  includeProposals: IncludeProposalsRestSearchFlagSchema.exactOptional(),
  includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
  includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
  includeSightings: IncludeContextRestSearchFlagSchema.exactOptional(),
  includeSightingdb: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
  includeCorrelations: IncludeCorrelationsRestSearchFlagSchema.exactOptional(),
  includeDecayScore: IncludeDecayScoreRestSearchFlagSchema.exactOptional(),
  includeFullModel: IncludeFullModelRestSearchFlagSchema.exactOptional(),
  allow_proposal_blocking: AllowProposalBlockingRestSearchFlagSchema.exactOptional(),
  metadata: MetadataRestSearchFilterSchema.exactOptional(),
  attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
  excludeDecayed: ExcludeDecayedRestSearchFlagSchema.exactOptional(),
  decayingModel: DecayingModelRestSearchFilterSchema.exactOptional(),
  modelOverrides: DecayingModelParametersSchema.exactOptional(),
  score: DecayingModelScoreRestSearchFilterSchema.exactOptional(),
  returnFormat: ObjectsRestSearchReturnFormatSchema.exactOptional(),
})

export type ObjectRestSearchFilter = z.infer<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type SightingId = z.infer<typeof SightingIdSchema>

export const SightingSchema = z.object({
  id: SightingIdSchema.exactOptional(),
  attribute_id: AttributeIdSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  date_sighting: TimestampSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  source: z.string().exactOptional(),
  type: z.string().exactOptional(),
  attribute_uuid: UUIDSchema.exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Sighting = z.infer<typeof SightingSchema>

export const GalaxyClusterIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type GalaxyClusterId = z.infer<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Brute Force - T1110'] })

export type GalaxyClusterValue = z.infer<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = z
  .string()
  .max(255)
  .meta({ examples: ['mitre-enterprise-attack-attack-pattern'] })

export type GalaxyClusterType = z.infer<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = z
  .string()
  .max(65535)
  .meta({
    examples: [
      'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
    ],
  })

export type GalaxyClusterDescription = z.infer<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = z
  .string()
  .max(255)
  .meta({ examples: ['https://github.com/mitre/cti'] })

export type GalaxyClusterSource = z.infer<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = z.array(z.string().meta({ examples: ['MITRE'] }))

export type GalaxyClusterAuthors = z.infer<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ examples: ['1'] })

export type GalaxyClusterVersion = z.infer<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type GalaxyElementId = z.infer<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = z
  .string()
  .max(255)
  .meta({ examples: ['categories'] })

export type GalaxyElementKey = z.infer<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Military'] })

export type GalaxyElementValue = z.infer<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = z.object({
  id: GalaxyElementIdSchema.exactOptional(),
  galaxy_cluster_id: GalaxyClusterIdSchema.exactOptional(),
  key: GalaxyElementKeySchema.exactOptional(),
  value: GalaxyElementValueSchema.exactOptional(),
})

export type GalaxyElement = z.infer<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = z.array(GalaxyElementSchema)

export type GalaxyElementList = z.infer<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = z.array(GalaxyElementSchema)

export type GalaxyClusterRelationList = z.infer<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  collection_uuid: UUIDSchema.exactOptional(),
  type: GalaxyClusterTypeSchema.exactOptional(),
  value: GalaxyClusterValueSchema.exactOptional(),
  tag_name: TagNameSchema.exactOptional(),
  description: GalaxyClusterDescriptionSchema.exactOptional(),
  galaxy_id: GalaxyIdSchema.exactOptional(),
  source: GalaxyClusterSourceSchema.exactOptional(),
  authors: GalaxyClusterAuthorsSchema.exactOptional(),
  version: GalaxyClusterVersionSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  orgc_id: OrganisationIdSchema.exactOptional(),
  default: IsDefaultSchema.exactOptional(),
  locked: IsLockedSchema.exactOptional(),
  extends_uuid: ExtendsUUIDSchema.exactOptional(),
  extends_version: GalaxyClusterVersionSchema.exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
  GalaxyElement: z.array(GalaxyElementSchema).exactOptional(),
})

export type GalaxyClusterNoId = z.infer<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = z.intersection(
  GalaxyClusterNoIdSchema,
  z.object({ Galaxy: z.object({ uuid: UUIDSchema.exactOptional() }).exactOptional() }),
)

export type GalaxyClusterNoIdWithGalaxy = z.infer<typeof GalaxyClusterNoIdWithGalaxySchema>

export const GalaxyClusterSchema = z
  .intersection(z.object({ id: GalaxyClusterIdSchema.exactOptional() }), GalaxyClusterNoIdSchema)
  .meta({
    description:
      'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  })

export type GalaxyCluster = z.infer<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ examples: ['ADMIN'] })

export type OrganisationType = z.infer<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = z.object({
  name: OrganisationNameSchema.exactOptional(),
  date_created: z
    .string()
    .meta({ examples: ['2021-06-14 14:29:19'] })
    .exactOptional(),
  date_modified: z
    .string()
    .meta({ examples: ['2021-06-14 14:29:19'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  type: OrganisationTypeSchema.exactOptional(),
  nationality: z.string().exactOptional(),
  sector: z.string().exactOptional(),
  created_by: UserIdSchema.exactOptional(),
  uuid: z.string().exactOptional(),
  contacts: z.string().nullable().exactOptional(),
  local: z.boolean().exactOptional(),
  restricted_to_domain: z.array(z.hostname()).exactOptional(),
  landingpage: z.string().nullable().exactOptional(),
  user_count: z
    .string()
    .regex(/^\d+$/)
    .nullable()
    .meta({ examples: ['3'] })
    .exactOptional(),
  created_by_email: z.string().nullable().exactOptional(),
})

export type OrganisationNoId = z.infer<typeof OrganisationNoIdSchema>

export const OrganisationSchema = z.intersection(
  z.object({ id: OrganisationIdSchema.exactOptional() }),
  OrganisationNoIdSchema,
)

export type Organisation = z.infer<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = z
  .intersection(
    GalaxyClusterSchema,
    z.object({
      Galaxy: GalaxySchema.exactOptional(),
      GalaxyClusterRelation: GalaxyClusterRelationListSchema.exactOptional(),
      Org: OrganisationSchema.exactOptional(),
      Orgc: OrganisationSchema.exactOptional(),
      tag_count: z.int32().exactOptional(),
      tag_id: TagIdSchema.exactOptional(),
    }),
  )
  .meta({ description: "A galaxy cluster with all it's details." })

export type ExtendedGalaxyCluster = z.infer<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = z
  .object({
    Galaxy: GalaxySchema.exactOptional(),
    GalaxyCluster: z.array(GalaxyClusterSchema).exactOptional(),
  })
  .meta({ description: "A galaxy with it's galaxy cluster details." })

export type ExtendedGalaxy = z.infer<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = z
  .object({
    name: GalaxyNameSchema.exactOptional(),
    type: GalaxyTypeSchema.exactOptional(),
    authors: GalaxyClusterAuthorsSchema.exactOptional(),
    version: z.xor([z.boolean(), GalaxyClusterVersionSchema]).exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    source: GalaxyClusterSourceSchema.exactOptional(),
    values: z
      .array(
        z.object({
          description: GalaxyClusterDescriptionSchema.exactOptional(),
          uuid: UUIDSchema.exactOptional(),
          value: GalaxyClusterValueSchema.exactOptional(),
          extends_uuid: ExtendsUUIDSchema.exactOptional(),
          extends_Version: GalaxyClusterVersionSchema.exactOptional(),
          meta: z
            .object({})
            .meta({
              description:
                'Each Galaxy element associated to this cluster represents a key-value property.',
              examples: [
                [
                  { categories: 'botnet' },
                  { refs: 'http://example.com' },
                  { aliases: ['malware', 'win32', 'windows'] },
                  { topics: ['Windows', 'Malware'] },
                ],
              ],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Galaxy and clusters representation in misp-galaxy format.' })

export type GalaxyMispFormat = z.infer<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = z
  .string()
  .meta({
    description:
      'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
    examples: ['botnet'],
  })

export type GalaxyValueSearchFilter = z.infer<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = z.object({
  GalaxyCluster: GalaxyClusterNoIdWithGalaxySchema.exactOptional(),
})

export type ImportGalaxyClusterItem = z.infer<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TagCollectionId = z.infer<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TaxonomyId = z.infer<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = z.string().meta({ examples: ['tlp'] })

export type TaxonomyNamespace = z.infer<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = z
  .string()
  .meta({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  })

export type TaxonomyDescription = z.infer<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['5'] })

export type TaxonomyVersion = z.infer<typeof TaxonomyVersionSchema>

export const TaxonomySchema = z.object({
  id: TaxonomyIdSchema.exactOptional(),
  namespace: TaxonomyNamespaceSchema.exactOptional(),
  description: TaxonomyDescriptionSchema.exactOptional(),
  version: TaxonomyVersionSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
  exclusive: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type Taxonomy = z.infer<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TaxonomyPredicateId = z.infer<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = z.string().meta({ examples: ['white'] })

export type TaxonomyPredicateValue = z.infer<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = z
  .string()
  .meta({
    examples: ['(TLP:WHITE) Information can be shared publicly in accordance with the law.'],
  })

export type TaxonomyPredicateExpanded = z.infer<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = z
  .string()
  .meta({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  })

export type TaxonomyPredicateDescription = z.infer<typeof TaxonomyPredicateDescriptionSchema>

export const TaxonomyPredicateSchema = z.object({
  id: TaxonomyPredicateIdSchema.exactOptional(),
  taxonomy_id: TaxonomyIdSchema.exactOptional(),
  value: TaxonomyPredicateValueSchema.exactOptional(),
  expanded: TaxonomyPredicateExpandedSchema.exactOptional(),
  colour: z
    .string()
    .meta({ examples: ['#ffffff'] })
    .exactOptional(),
  description: TaxonomyPredicateDescriptionSchema.exactOptional(),
  exclusive: z.boolean().exactOptional(),
  numerical_value: z.int().nullable().exactOptional(),
})

export type TaxonomyPredicate = z.infer<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = z.object({
  Tag: TagSchema.exactOptional(),
  Taxonomy: TaxonomySchema.exactOptional(),
  TaxonomyPredicate: TaxonomyPredicateSchema.exactOptional(),
  GalaxyCluster: GalaxyClusterSchema.exactOptional(),
})

export type ExtendedTag = z.infer<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = z.object({
  value: TaxonomyPredicateValueSchema.exactOptional(),
  expanded: TaxonomyPredicateExpandedSchema.exactOptional(),
})

export type TaxonomyPredicateExport = z.infer<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = z.object({
  value: z
    .string()
    .meta({ examples: ['spam'] })
    .exactOptional(),
  expanded: z
    .string()
    .meta({ examples: ['spam'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      examples: [
        'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
      ],
    })
    .exactOptional(),
})

export type TaxonomyEntryExport = z.infer<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = z.object({
  predicate: TaxonomyPredicateValueSchema.exactOptional(),
  entry: z.array(TaxonomyEntryExportSchema).exactOptional(),
})

export type TaxonomyValueExport = z.infer<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = z.object({
  tag: TagNameSchema.exactOptional(),
  expanded: z.string().exactOptional(),
  description: z.string().exactOptional(),
  exclusive_predicate: z.boolean().exactOptional(),
  existing_tag: z.boolean().exactOptional(),
})

export type TaxonomyEntry = z.infer<typeof TaxonomyEntrySchema>

export const ServerIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ServerId = z.infer<typeof ServerIdSchema>

export const RoleIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type RoleId = z.infer<typeof RoleIdSchema>

export const UserNoIdSchema = z.object({
  org_id: OrganisationIdSchema.exactOptional(),
  server_id: ServerIdSchema.exactOptional(),
  email: z.email().exactOptional(),
  autoalert: z.boolean().exactOptional(),
  authkey: z
    .string()
    .length(40)
    .nullable()
    .meta({
      description:
        'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'],
    })
    .exactOptional(),
  invited_by: UserIdSchema.exactOptional(),
  gpgkey: z.string().nullable().exactOptional(),
  certif_public: z.string().nullable().exactOptional(),
  nids_sid: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .meta({ examples: ['4000000'] })
    .exactOptional(),
  termsaccepted: z.boolean().exactOptional(),
  newsread: TimestampSchema.exactOptional(),
  role_id: RoleIdSchema.exactOptional(),
  change_pw: z.enum(['0', '1']).meta({ description: 'Password change required.' }).exactOptional(),
  contactalert: z.boolean().exactOptional(),
  disabled: z.boolean().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  current_login: TimestampSchema.exactOptional(),
  last_login: TimestampSchema.exactOptional(),
  force_logout: z.boolean().exactOptional(),
  date_created: TimestampSchema.exactOptional(),
  date_modified: TimestampSchema.exactOptional(),
})

export type UserNoId = z.infer<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = z.intersection(
  UserNoIdSchema,
  z.object({ events: z.number().exactOptional(), attributes: z.number().exactOptional() }),
)

export type ExtendedTaxonomyEntry = z.infer<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = z.object({
  widget: z
    .string()
    .meta({ examples: ['MispStatusWidget'] })
    .exactOptional(),
  position: z
    .object({
      x: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['0'] })
        .exactOptional(),
      y: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['0'] })
        .exactOptional(),
      width: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['2'] })
        .exactOptional(),
      height: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['2'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DashboardUserSetting = z.infer<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = z
  .object({})
  .meta({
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
  })

export type PublishAlertFilterUserSetting = z.infer<typeof PublishAlertFilterUserSettingSchema>

export const DashboardAccessUserSettingSchema = z.boolean()

export type DashboardAccessUserSetting = z.infer<typeof DashboardAccessUserSettingSchema>

export const HomepageUserSettingSchema = z.object({
  path: z
    .string()
    .meta({ examples: ['/events/index'] })
    .exactOptional(),
})

export type HomepageUserSetting = z.infer<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = z
  .object({})
  .meta({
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
  })

export type DefaultRestSearchParametersUserSetting = z.infer<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = z
  .object({})
  .meta({ examples: [[{ "false-positive:risk='medium'": 99 }]] })

export type TagNumericalValueOverrideUserSetting = z.infer<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = z.array(
  z.string().meta({ examples: ['clusters'] }),
)

export type EventIndexHideColumnsUserSetting = z.infer<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type UserSettingId = z.infer<typeof UserSettingIdSchema>

export const UserSettingNameSchema = z.enum([
  'publish_alert_filter',
  'dashboard_access',
  'dashboard',
  'homepage',
  'default_restsearch_parameters',
  'tag_numerical_value_override',
  'event_index_hide_columns',
])

export type UserSettingName = z.infer<typeof UserSettingNameSchema>

export const UserSettingSchema = z.object({
  id: UserSettingIdSchema.exactOptional(),
  setting: UserSettingNameSchema.exactOptional(),
  value: z
    .union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ])
    .exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
})

export type UserSetting = z.infer<typeof UserSettingSchema>

export const ViewUserSettingsSchema = z.object({
  publish_alert_filter: PublishAlertFilterUserSettingSchema.exactOptional(),
  dashboard_access: DashboardAccessUserSettingSchema.exactOptional(),
  dashboard: z.array(DashboardUserSettingSchema).exactOptional(),
  homepage: HomepageUserSettingSchema.exactOptional(),
  default_restsearch_parameters: DefaultRestSearchParametersUserSettingSchema.exactOptional(),
  tag_numerical_value_override: TagNumericalValueOverrideUserSettingSchema.exactOptional(),
  event_index_hide_columns: EventIndexHideColumnsUserSettingSchema.exactOptional(),
})

export type ViewUserSettings = z.infer<typeof ViewUserSettingsSchema>

export const UserSchema = z.intersection(
  z.object({ id: UserIdSchema.exactOptional() }),
  UserNoIdSchema,
)

export type User = z.infer<typeof UserSchema>

export const RoleNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['ORGNAME'] })

export type RoleName = z.infer<typeof RoleNameSchema>

export const RoleSchema = z.object({
  id: RoleIdSchema.exactOptional(),
  name: RoleNameSchema.exactOptional(),
  perm_add: z.boolean().exactOptional(),
  perm_modify: z.boolean().exactOptional(),
  perm_modify_org: z.boolean().exactOptional(),
  perm_publish: z.boolean().exactOptional(),
  perm_delegate: z.boolean().exactOptional(),
  perm_sync: z.boolean().exactOptional(),
  perm_admin: z.boolean().exactOptional(),
  perm_audit: z.boolean().exactOptional(),
  perm_auth: z.boolean().exactOptional(),
  perm_site_admin: z.boolean().exactOptional(),
  perm_regexp_access: z.boolean().exactOptional(),
  perm_tagger: z.boolean().exactOptional(),
  perm_template: z.boolean().exactOptional(),
  perm_sharing_group: z.boolean().exactOptional(),
  perm_tag_editor: z.boolean().exactOptional(),
  perm_sighting: z.boolean().exactOptional(),
  perm_object_template: z.boolean().exactOptional(),
  perm_publish_zmq: z.boolean().exactOptional(),
  perm_publish_kafka: z.boolean().exactOptional(),
  perm_decaying: z.boolean().exactOptional(),
  perm_galaxy_editor: z.boolean().exactOptional(),
  default_role: z.boolean().exactOptional(),
  memory_limit: z
    .string()
    .regex(/^\d+$|^$/)
    .nullable()
    .exactOptional(),
  max_execution_time: z
    .string()
    .regex(/^\d+$|^$/)
    .nullable()
    .exactOptional(),
  restricted_to_site_admin: z.boolean().exactOptional(),
  enforce_rate_limit: z.boolean().exactOptional(),
  rate_limit_count: z.string().regex(/^\d+$/).exactOptional(),
  permission: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['3'] })
    .exactOptional(),
  permission_description: z
    .string()
    .meta({ examples: ['publish'] })
    .exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const ExtendedUserSchema = z.intersection(
  UserSchema,
  z.object({
    User: UserSchema.exactOptional(),
    Role: RoleSchema.exactOptional(),
    UserSetting: ViewUserSettingsSchema.exactOptional(),
  }),
)

export type ExtendedUser = z.infer<typeof ExtendedUserSchema>

export const UserListItemSchema = z.object({
  User: UserSchema.exactOptional(),
  Role: RoleSchema.exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
    })
    .exactOptional(),
})

export type UserListItem = z.infer<typeof UserListItemSchema>

export const UserListSchema = z.array(UserListItemSchema)

export type UserList = z.infer<typeof UserListSchema>

export const OrganisationListItemSchema = z.object({
  Organisation: OrganisationSchema.exactOptional(),
})

export type OrganisationListItem = z.infer<typeof OrganisationListItemSchema>

export const OrganisationListSchema = z.array(OrganisationListItemSchema)

export type OrganisationList = z.infer<typeof OrganisationListSchema>

export const ServerNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['Phishing Server'] })

export type ServerName = z.infer<typeof ServerNameSchema>

export const AuthKeyRawSchema = z
  .string()
  .length(40)
  .meta({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] })

export type AuthKeyRaw = z.infer<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = z.object({
  name: ServerNameSchema.exactOptional(),
  url: z
    .string()
    .meta({ examples: ['https://misppriv.circl.lu'] })
    .exactOptional(),
  authkey: AuthKeyRawSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  push: z.boolean().exactOptional(),
  pull: z.boolean().exactOptional(),
  push_sightings: z.boolean().exactOptional(),
  push_galaxy_clusters: z.boolean().exactOptional(),
  pull_galaxy_clusters: z.boolean().exactOptional(),
  lastpulledid: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  lastpushedid: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  organization: z.string().nullable().exactOptional(),
  remote_org_id: OrganisationIdSchema.exactOptional(),
  publish_without_email: z.boolean().exactOptional(),
  unpublish_event: z.boolean().exactOptional(),
  self_signed: z.boolean().exactOptional(),
  pull_rules: z
    .string()
    .meta({
      description: 'Stringified JSON rules for pulling events from this server.',
      examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
    })
    .exactOptional(),
  push_rules: z
    .string()
    .meta({
      description: 'Stringified JSON rules for pushing events from this server.',
      examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'],
    })
    .exactOptional(),
  cert_file: z
    .string()
    .nullable()
    .meta({ description: 'Base64 encoded certificate' })
    .exactOptional(),
  client_cert_file: z
    .string()
    .nullable()
    .meta({ description: 'Base64 encoded client certificate' })
    .exactOptional(),
  internal: z.boolean().exactOptional(),
  skip_proxy: z.boolean().exactOptional(),
  caching_enabled: z.boolean().exactOptional(),
  priority: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .nullable()
    .meta({ examples: ['1'] })
    .exactOptional(),
  cache_timestamp: z.boolean().exactOptional(),
})

export type ServerNoId = z.infer<typeof ServerNoIdSchema>

export const ServerSchema = z.intersection(
  z.object({ id: ServerIdSchema.exactOptional() }),
  ServerNoIdSchema,
)

export type Server = z.infer<typeof ServerSchema>

export const ServerListItemSchema = z.object({
  Server: ServerSchema.exactOptional(),
  Organisation: OrganisationSchema.exactOptional(),
  RemoteOrg: OrganisationSchema.exactOptional(),
  User: z.array(UserSchema).exactOptional(),
})

export type ServerListItem = z.infer<typeof ServerListItemSchema>

export const ServerListSchema = z.array(ServerListItemSchema)

export type ServerList = z.infer<typeof ServerListSchema>

export const PhpServerSettingSchema = z.object({
  explanation: z
    .string()
    .meta({
      examples: [
        'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
      ],
    })
    .exactOptional(),
  recommended: z.union([z.int().meta({ examples: [300] }), z.string()]).exactOptional(),
  unit: z
    .string()
    .meta({ examples: ['seconds'] })
    .exactOptional(),
  value: z.union([z.int32().meta({ examples: [300] }), z.string()]).exactOptional(),
})

export type PhpServerSetting = z.infer<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = z.object({
  version: z
    .string()
    .meta({ examples: ['1.2.0.11'] })
    .exactOptional(),
  expected: z
    .string()
    .meta({ examples: ['>1.2.0.9'] })
    .exactOptional(),
  status: z
    .int32()
    .min(0)
    .meta({ examples: [1] })
    .exactOptional(),
})

export type ServerPackageVersion = z.infer<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = z.object({
  used: z
    .string()
    .meta({ examples: ['207.63MB'] })
    .exactOptional(),
  reclaimable: z
    .string()
    .meta({ examples: ['5MB'] })
    .exactOptional(),
  table: z
    .string()
    .meta({ examples: ['attributes'] })
    .exactOptional(),
})

export type DatabaseTableDiagnostics = z.infer<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = z.object({
  level: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
  value: z.union([z.string(), z.boolean(), z.number()]).exactOptional(),
  errorMessage: z
    .string()
    .nullable()
    .meta({
      examples: [
        'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
      ],
    })
    .exactOptional(),
  test: z
    .union([z.string().meta({ examples: ['testBaseURL'] }), z.boolean()])
    .nullable()
    .exactOptional(),
  type: z
    .enum(['string', 'boolean', 'numeric'])
    .meta({ examples: ['string'] })
    .exactOptional(),
  null: z.boolean().nullable().exactOptional(),
  subGroup: z
    .string()
    .nullable()
    .meta({ examples: ['Enrichment'] })
    .exactOptional(),
  cli_only: z
    .int()
    .nullable()
    .meta({ examples: [1] })
    .exactOptional(),
  redacted: z.boolean().nullable().exactOptional(),
  optionsSource: z.object({}).nullable().exactOptional(),
  afterHook: z
    .string()
    .nullable()
    .meta({ examples: ['cleanCacheFiles'] })
    .exactOptional(),
  error: z
    .int()
    .nullable()
    .meta({ examples: [1] })
    .exactOptional(),
  tab: z
    .string()
    .meta({ examples: ['MISP'] })
    .exactOptional(),
  setting: z
    .string()
    .meta({ examples: ['MISP.baseurl'] })
    .exactOptional(),
  options: z
    .union([z.object({}), z.string(), z.array(z.string()), z.array(z.object({}))])
    .nullable()
    .exactOptional(),
})

export type MispSetting = z.infer<typeof MispSettingSchema>

export const WorkerSchema = z.object({
  pid: z
    .int()
    .meta({ examples: [1233] })
    .exactOptional(),
  user: z
    .string()
    .meta({ examples: ['www-data'] })
    .exactOptional(),
  alive: z.boolean().exactOptional(),
  correct_user: z.boolean().exactOptional(),
  ok: z.boolean().exactOptional(),
})

export type Worker = z.infer<typeof WorkerSchema>

export const WorkersStatusSchema = z.object({
  ok: z.boolean().exactOptional(),
  workers: z.array(WorkerSchema).exactOptional(),
  jobCount: z
    .int()
    .nullable()
    .meta({ examples: [0] })
    .exactOptional(),
})

export type WorkersStatus = z.infer<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = z.object({
  input: z
    .string()
    .meta({
      examples: ['cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1'],
    })
    .exactOptional(),
  output: z.array(z.string().meta({ examples: ['Updated 1 path from the index'] })).exactOptional(),
  status: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
})

export type UpdateServerResultItem = z.infer<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type WarninglistId = z.infer<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ examples: ['10.128.0.0/24'] })
    .exactOptional(),
  warninglist_id: WarninglistIdSchema.exactOptional(),
})

export type WarninglistEntry = z.infer<typeof WarninglistEntrySchema>

export const WarninglistSchema = z.object({
  id: WarninglistIdSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['List of known domains to know external IP'] })
    .exactOptional(),
  type: z
    .enum(['cidr', 'hostname', 'substring', 'string', 'regex'])
    .meta({ examples: ['cidr'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  version: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['10'] })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  warninglist_entry_count: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  valid_attributes: z
    .string()
    .meta({
      description: 'List of comma separated warninglist types.',
      examples: ['domain, hostname, domain|ip, uri, url'],
    })
    .exactOptional(),
  WarninglistEntry: z.array(WarninglistEntrySchema).exactOptional(),
})

export type Warninglist = z.infer<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = z.union([
  WarninglistIdSchema,
  z.array(WarninglistIdSchema),
])

export type WarninglistsIdFilter = z.infer<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = z.union([
  z.string().meta({ examples: ['%search term%'] }),
  z.array(z.string().meta({ examples: ['%search term%'] })),
])

export type WarninglistsNameFilter = z.infer<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type NoticelistId = z.infer<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  noticelist_id: NoticelistIdSchema.exactOptional(),
  data: z
    .object({
      scope: z.array(z.string().meta({ examples: ['attribute'] })).exactOptional(),
      field: z.array(z.string().meta({ examples: ['category'] })).exactOptional(),
      value: z.array(z.string().meta({ examples: ['Person'] })).exactOptional(),
      tags: z.array(TagNameSchema).exactOptional(),
      message: z
        .object({
          en: z
            .string()
            .meta({
              examples: [
                'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type NoticelistEntry = z.infer<typeof NoticelistEntrySchema>

export const NoticelistSchema = z.object({
  id: NoticelistIdSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['List of known domains to know external IP'] })
    .exactOptional(),
  type: z
    .enum(['cidr', 'hostname', 'substring', 'string', 'regex'])
    .meta({ examples: ['cidr'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  version: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['10'] })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  warninglist_entry_count: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  valid_attributes: z
    .string()
    .meta({
      description: 'List of comma separated warninglist types.',
      examples: ['domain, hostname, domain|ip, uri, url'],
    })
    .exactOptional(),
  NoticelistEntry: z.array(NoticelistEntrySchema).exactOptional(),
})

export type Noticelist = z.infer<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupServerId = z.infer<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupOrganisationId = z.infer<typeof SharingGroupOrganisationIdSchema>

export const SharingGroupNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['Banking Sharing Group'] })

export type SharingGroupName = z.infer<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Banking Institutions of X Sharing Group'] })

export type SharingGroupDescription = z.infer<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = z.string().max(65535)

export type SharingGroupReleasability = z.infer<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupBlueprintId = z.infer<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  name: SharingGroupNameSchema.exactOptional(),
  description: SharingGroupDescriptionSchema.exactOptional(),
  releasability: SharingGroupReleasabilitySchema.exactOptional(),
  local: z.boolean().exactOptional(),
  active: z.boolean().exactOptional(),
  org_count: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['6'] })
    .exactOptional(),
})

export type SlimSharingGroupNoId = z.infer<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = z.intersection(
  z.object({ id: SharingGroupIdSchema.exactOptional() }),
  SlimSharingGroupNoIdSchema,
)

export type SlimSharingGroup = z.infer<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = z.intersection(
  SlimSharingGroupNoIdSchema,
  z.object({
    organisation_uuid: UUIDSchema.exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    sync_user_id: UserIdSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    modified: z.iso.datetime({ offset: true }).exactOptional(),
    roaming: z.boolean().exactOptional(),
  }),
)

export type SharingGroupNoId = z.infer<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = z.intersection(
  z.object({ id: SharingGroupIdSchema.exactOptional() }),
  SharingGroupNoIdSchema,
)

export type SharingGroup = z.infer<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = z.object({
  id: SharingGroupOrganisationIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  extend: z.boolean().exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
    })
    .exactOptional(),
})

export type SharingGroupOrganisation = z.infer<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = z.object({
  all_orgs: z.boolean().exactOptional(),
  server_id: ServerIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  Server: z
    .object({ id: ServerIdSchema.exactOptional(), name: ServerNameSchema.exactOptional() })
    .exactOptional(),
})

export type SharingGroupServer = z.infer<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = z.object({
  SharingGroup: SlimSharingGroupSchema.exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
    })
    .exactOptional(),
  SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
  SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
  editable: z.boolean().exactOptional(),
  deletable: z.boolean().exactOptional(),
})

export type SharingGroupListItem = z.infer<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = z.object({
  name: z.string().exactOptional(),
  rules: z
    .string()
    .meta({
      description:
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
      examples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    })
    .exactOptional(),
})

export type SharingGroupBlueprintEdit = z.infer<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = z.object({
  SharingGroupBlueprint: z
    .intersection(
      SharingGroupBlueprintEditSchema,
      z.object({ sharing_group_id: SharingGroupIntIdSchema.exactOptional() }),
    )
    .exactOptional(),
})

export type SharingGroupBlueprintAdd = z.infer<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = z.object({
  id: SharingGroupBlueprintIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  name: z.string().exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  rules: z
    .string()
    .meta({
      examples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    })
    .exactOptional(),
})

export type FullSharingGroupBlueprint = z.infer<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = z.enum([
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

export type LogActionType = z.infer<typeof LogActionTypeSchema>

export const LogIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type LogId = z.infer<typeof LogIdSchema>

export const LogTitleSchema = z
  .string()
  .meta({ examples: ['Attribute (448272) from Event (1): Other/text foo'] })

export type LogTitle = z.infer<typeof LogTitleSchema>

export const LogChangeSchema = z.string().meta({ examples: ['name () => (ORGNAME)'] })

export type LogChange = z.infer<typeof LogChangeSchema>

export const LogDescriptionSchema = z
  .string()
  .meta({ examples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'] })

export type LogDescription = z.infer<typeof LogDescriptionSchema>

export const ModelNameSchema = z.enum([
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

export type ModelName = z.infer<typeof ModelNameSchema>

export const ModelIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ModelId = z.infer<typeof ModelIdSchema>

export const LogSchema = z.object({
  id: LogIdSchema.exactOptional(),
  title: LogTitleSchema.exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  model: ModelNameSchema.exactOptional(),
  model_id: ModelIdSchema.exactOptional(),
  action: LogActionTypeSchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  change: LogChangeSchema.exactOptional(),
  email: z.email().exactOptional(),
  org: OrganisationNameSchema.exactOptional(),
  description: LogDescriptionSchema.exactOptional(),
  ip: z
    .string()
    .meta({ examples: ['10.0.0.10'] })
    .exactOptional(),
})

export type Log = z.infer<typeof LogSchema>

export const EnrichModulesListSchema = z.strictObject({
  reversedns: z.boolean().exactOptional(),
  sigma_syntax_validator: z.boolean().exactOptional(),
  ods_enrich: z.boolean().exactOptional(),
  recordedfuture: z.boolean().exactOptional(),
  eupi: z.boolean().exactOptional(),
  docx_enrich: z.boolean().exactOptional(),
  passivetotal: z.boolean().exactOptional(),
  abuseipdb: z.boolean().exactOptional(),
  ransomcoindb: z.boolean().exactOptional(),
  domaintools: z.boolean().exactOptional(),
  crowdstrike_falcon: z.boolean().exactOptional(),
  google_safe_browsing: z.boolean().exactOptional(),
  geoip_country: z.boolean().exactOptional(),
  joesandbox_query: z.boolean().exactOptional(),
  crowdsec: z.boolean().exactOptional(),
  geoip_asn: z.boolean().exactOptional(),
  rbl: z.boolean().exactOptional(),
  yeti: z.boolean().exactOptional(),
  ocr_enrich: z.boolean().exactOptional(),
  onyphe: z.boolean().exactOptional(),
  odt_enrich: z.boolean().exactOptional(),
  socialscan: z.boolean().exactOptional(),
  sophoslabs_intelix: z.boolean().exactOptional(),
  mmdb_lookup: z.boolean().exactOptional(),
  vmray_submit: z.boolean().exactOptional(),
  trustar_enrich: z.boolean().exactOptional(),
  ipinfo: z.boolean().exactOptional(),
  backscatter_io: z.boolean().exactOptional(),
  ipasn: z.boolean().exactOptional(),
  urlscan: z.boolean().exactOptional(),
  threatcrowd: z.boolean().exactOptional(),
  html_to_markdown: z.boolean().exactOptional(),
  yara_query: z.boolean().exactOptional(),
  sigma_queries: z.boolean().exactOptional(),
  xforceexchange: z.boolean().exactOptional(),
  whois: z.boolean().exactOptional(),
  pdf_enrich: z.boolean().exactOptional(),
  threatfox: z.boolean().exactOptional(),
  clamav: z.boolean().exactOptional(),
  vmware_nsx: z.boolean().exactOptional(),
  'sigmf-expand': z.boolean().exactOptional(),
  urlhaus: z.boolean().exactOptional(),
  stix2_pattern_syntax_validator: z.boolean().exactOptional(),
  censys_enrich: z.boolean().exactOptional(),
  variotdbs: z.boolean().exactOptional(),
  joesandbox_submit: z.boolean().exactOptional(),
  virustotal_public: z.boolean().exactOptional(),
  macaddress_io: z.boolean().exactOptional(),
  mcafee_insights_enrich: z.boolean().exactOptional(),
  countrycode: z.boolean().exactOptional(),
  shodan: z.boolean().exactOptional(),
  dnsdb_query: z.boolean().exactOptional(),
  greynoise: z.boolean().exactOptional(),
  xlsx_enrich: z.boolean().exactOptional(),
  lastline_submit: z.boolean().exactOptional(),
  assemblyline_submit: z.boolean().exactOptional(),
  hashlookup: z.boolean().exactOptional(),
  apivoid: z.boolean().exactOptional(),
  lastline_query: z.boolean().exactOptional(),
  eql: z.boolean().exactOptional(),
  cuckoo_submit: z.boolean().exactOptional(),
  hyasinsight: z.boolean().exactOptional(),
  assemblyline_query: z.boolean().exactOptional(),
  circl_passivedns: z.boolean().exactOptional(),
  securitytrails: z.boolean().exactOptional(),
  hashdd: z.boolean().exactOptional(),
  geoip_city: z.boolean().exactOptional(),
  qrcode: z.boolean().exactOptional(),
  sourcecache: z.boolean().exactOptional(),
  threatminer: z.boolean().exactOptional(),
  cytomic_orion: z.boolean().exactOptional(),
  iprep: z.boolean().exactOptional(),
  qintel_qsentry: z.boolean().exactOptional(),
  wiki: z.boolean().exactOptional(),
  cve: z.boolean().exactOptional(),
  btc_scam_check: z.boolean().exactOptional(),
  whoisfreaks: z.boolean().exactOptional(),
  google_search: z.boolean().exactOptional(),
  malwarebazaar: z.boolean().exactOptional(),
  intel471: z.boolean().exactOptional(),
  btc_steroids: z.boolean().exactOptional(),
  mwdb: z.boolean().exactOptional(),
  dbl_spamhaus: z.boolean().exactOptional(),
  onyphe_full: z.boolean().exactOptional(),
  ipqs_fraud_and_risk_scoring: z.boolean().exactOptional(),
  farsight_passivedns: z.boolean().exactOptional(),
  cve_advanced: z.boolean().exactOptional(),
  cpe: z.boolean().exactOptional(),
  'passive-ssh': z.boolean().exactOptional(),
  vulners: z.boolean().exactOptional(),
  yara_syntax_validator: z.boolean().exactOptional(),
  jinja_template_rendering: z.boolean().exactOptional(),
  virustotal: z.boolean().exactOptional(),
  macvendors: z.boolean().exactOptional(),
  vulndb: z.boolean().exactOptional(),
  circl_passivessl: z.boolean().exactOptional(),
  dns: z.boolean().exactOptional(),
  otx: z.boolean().exactOptional(),
  bgpranking: z.boolean().exactOptional(),
  extract_url_components: z.boolean().exactOptional(),
  'intelmq_eventdb.experimental': z.boolean().exactOptional(),
  apiosintds: z.boolean().exactOptional(),
  pptx_enrich: z.boolean().exactOptional(),
  hibp: z.boolean().exactOptional(),
})

export type EnrichModulesList = z.infer<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['1581984000000000'] })

export type MicroTimestamp = z.infer<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = z
  .boolean()
  .meta({
    description:
      'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
  })

export type ExtendingRestSearchFlag = z.infer<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = z
  .boolean()
  .meta({
    description:
      'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
  })

export type ExtendedRestSearchFlag = z.infer<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = z.union([z.literal(0), z.literal(1)]).default(0)

export type Local = z.infer<typeof LocalSchema>

export const IsReadOnlySchema = z.boolean()

export type IsReadOnly = z.infer<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = z
  .string()
  .nullable()
  .meta({ description: 'Field to be used to sort the result', examples: ['timestamp'] })

export type SortSearchField = z.infer<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = z
  .enum(['asc', 'desc'])
  .nullable()
  .default('asc')
  .meta({ description: 'Sort direction of the result' })

export type DirectionSearchField = z.infer<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = z
  .array(DateRestSearchFilterSchema)
  .length(2)
  .meta({ description: 'Interval described by two dates' })

export type DateIntervalRestSearchFilter = z.infer<typeof DateIntervalRestSearchFilterSchema>

export const ExcludeLocalTagsRestSearchFilterSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Exclude local tags from the export' })

export type ExcludeLocalTagsRestSearchFilter = z.infer<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilter = z.infer<typeof ModelOverridesRestSearchFilterSchema>

export const EventsRestSearchReturnFormatSchema = z
  .enum([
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
  ])
  .meta({ description: 'Format of the response payload' })

export type EventsRestSearchReturnFormat = z.infer<typeof EventsRestSearchReturnFormatSchema>

export const AuthKeyIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type AuthKeyId = z.infer<typeof AuthKeyIdSchema>

export const AuthKeySchema = z.object({
  id: AuthKeyIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  authkey_start: z.string().max(4).exactOptional(),
  authkey_end: z.string().max(4).exactOptional(),
  created: TimestampSchema.exactOptional(),
  expiration: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['1970-01-01 00:00:00'] })
    .exactOptional(),
  read_only: IsReadOnlySchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  comment: z.string().exactOptional(),
  allowed_ips: z
    .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
    .nullable()
    .exactOptional(),
  last_used: NullableTimestampSchema.exactOptional(),
})

export type AuthKey = z.infer<typeof AuthKeySchema>

export const ApiErrorSchema = z.object({
  name: z.string(),
  message: z.string(),
  url: z.string().meta({ examples: ['/attributes'] }),
})

export type ApiError = z.infer<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = z.object({
  name: z
    .string()
    .meta({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  message: z
    .string()
    .meta({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  url: z.string().meta({ examples: ['/attributes'] }),
})

export type UnauthorizedApiError = z.infer<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = z.object({
  name: z.string().meta({ examples: ['Invalid attribute'] }),
  message: z.string().meta({ examples: ['Invalid attribute'] }),
  url: z.string().meta({ examples: ['/attributes/1234'] }),
})

export type NotFoundApiError = z.infer<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = z.object({
  name: z.string().meta({ examples: ['Invalid user'] }),
  message: z.string().meta({ examples: ['Invalid user'] }),
  url: z.string().meta({ examples: ['/users/totp_delete/1'] }),
})

export type NotFoundUserTotpDeleteError = z.infer<typeof NotFoundUserTotpDeleteErrorSchema>

export const CollectionIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type CollectionId = z.infer<typeof CollectionIdSchema>

export const CollectionElementIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type CollectionElementId = z.infer<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = z.enum([
  'campaign',
  'intrusion_set',
  'named_threat',
  'other',
  'research',
])

export type CollectionType = z.infer<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = z
  .string()
  .max(16777215)
  .meta({ examples: ['This is a dummy description, for a collection about Aiur.'] })

export type CollectionDescription = z.infer<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = z.object({
  type: CollectionTypeSchema.exactOptional(),
  name: z
    .string()
    .max(191)
    .meta({ examples: ['APT Campaign Collection'] })
    .exactOptional(),
  description: CollectionDescriptionSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
})

export type BaseCollection = z.infer<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = z.intersection(
  z.object({
    id: CollectionIdSchema.exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    orgc_id: OrganisationIdSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    created: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    modified: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    user_id: UserIdSchema.exactOptional(),
  }),
  BaseCollectionSchema,
)

export type CollectionAddEdit = z.infer<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = z.intersection(
  z.object({
    id: CollectionIdSchema.exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    orgc_id: OrganisationIdSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    created: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    modified: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    Org: EventOrganisationSchema.exactOptional(),
    Orgc: EventOrganisationSchema.exactOptional(),
  }),
  BaseCollectionSchema,
)

export type CollectionFullNoElements = z.infer<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = z
  .string()
  .max(16777215)
  .meta({ examples: ['This is a dummy description, for a collection element.'] })

export type CollectionElementDescription = z.infer<typeof CollectionElementDescriptionSchema>

export const CollectionElementSchema = z.object({
  id: CollectionElementIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  collection_id: CollectionIdSchema.exactOptional(),
  element_uuid: UUIDSchema.exactOptional(),
  element_type: z.enum(['Event', 'GalaxyCluster']).exactOptional(),
  description: CollectionElementDescriptionSchema.exactOptional(),
})

export type CollectionElement = z.infer<typeof CollectionElementSchema>

export const CollectionElementListSchema = z.array(CollectionElementSchema)

export type CollectionElementList = z.infer<typeof CollectionElementListSchema>

export const CollectionFullSchema = z.intersection(
  z.object({ CollectionElement: CollectionElementListSchema.exactOptional() }),
  CollectionFullNoElementsSchema,
)

export type CollectionFull = z.infer<typeof CollectionFullSchema>

export const EventIdParameterParamsSchema = z.union([EventIdSchema, UUIDSchema])
export const AttributeIdParameterParamsSchema = z.union([AttributeIdSchema, UUIDSchema])
export const TagIdParameterParamsSchema = TagIdSchema
export const LocalParameterParamsSchema = IsLocalSchema
export const TagSearchTermParameterParamsSchema = z.string().meta({ examples: ['%tlp%'] })
export const GalaxyIdParameterParamsSchema = z.union([GalaxyIdSchema, UUIDSchema])
export const GalaxyClusterIdParameterParamsSchema = z.union([GalaxyClusterIdSchema, UUIDSchema])
export const UserIdParameterParamsSchema = UserIdSchema
export const FirstTimeResetParameterParamsSchema = z.enum(['0', '1'])
export const OrganisationIdParameterParamsSchema = z.union([OrganisationIdSchema, UUIDSchema])
export const ServerIdParameterParamsSchema = z.union([ServerIdSchema, UUIDSchema])
export const PullTechniqueParameterParamsSchema = z.enum([
  'full',
  'incremental',
  'pull_relevant_clusters',
])
export const PushTechniqueParameterParamsSchema = z.enum(['full', 'incremental'])
export const WorkerTypeParameterParamsSchema = z.enum([
  'default',
  'email',
  'scheduler',
  'cache',
  'prio',
  'update',
])
export const WorkerPidParameterParamsSchema = z.string().regex(/^\d+$/)
export const SettingNameParameterParamsSchema = z
  .string()
  .meta({ examples: ['MISP.background_jobs'] })
export const SharingGroupIdParameterParamsSchema = z.union([SharingGroupIdSchema, UUIDSchema])
export const SharingGroupBlueprintIdParameterParamsSchema = z.union([
  SharingGroupIdSchema,
  UUIDSchema,
])
export const SharingGroupServerIdParameterParamsSchema = SharingGroupServerIdSchema
export const FeedIdParameterParamsSchema = z.union([FeedIdSchema, UUIDSchema])
export const WarninglistIdParameterParamsSchema = WarninglistIdSchema
export const NoticelistIdParameterParamsSchema = NoticelistIdSchema
export const SightingIdParameterParamsSchema = SightingIdSchema
export const CacheFeedsScopeParameterParamsSchema = z.enum(['all', 'csv', 'freetext'])
export const AttachTargetIdParameterParamsSchema = z.union([
  EventIdSchema,
  AttributeIdSchema,
  TagCollectionIdSchema,
])
export const AttachTargetTypeParameterParamsSchema = z.enum([
  'event',
  'attribute',
  'tag_collection',
])
export const AttributeStatisticsContextParameterParamsSchema = z
  .enum(['type', 'category'])
  .default('type')
export const AttributeStatisticsPercentageParameterParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ObjectIdParameterParamsSchema = z.union([ObjectIdSchema, UUIDSchema])
export const HardDeleteParameterParamsSchema = z.enum(['0', '1'])
export const ObjectTemplateIdParameterParamsSchema = z.union([ObjectTemplateIdSchema, UUIDSchema])
export const AuthKeyIdParameterParamsSchema = z.union([AuthKeyIdSchema, UUIDSchema])
export const UserSettingIdParameterParamsSchema = UserSettingIdSchema
export const UserSettingNameParameterParamsSchema = UserSettingNameSchema
export const TaxonomyIdParameterParamsSchema = TaxonomyIdSchema
export const EventReportIdParameterParamsSchema = z.union([EventReportIdSchema, UUIDSchema])
export const AnalystDataIdParameterParamsSchema = z.union([AnalystDataIDSchema, UUIDSchema])
export const AnalystDataTypeParameterParamsSchema = AnalystDataTypeSchema
export const AnalystDataObjectUUIDParameterParamsSchema = UUIDSchema
export const AnalystDataObjectTypeParameterParamsSchema = AnalystObjectTypeSchema
export const CollectionIdParameterParamsSchema = z.union([CollectionIdSchema, UUIDSchema])

export const XResultCountHeaderSchema = z.int()
export const XExportModuleUsedHeaderSchema = z.enum([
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
export const XResponseFormatHeaderSchema = z.enum([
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
      schema: z.object({
        orgc_name: z.xor([OrganisationNameSchema, z.array(OrganisationNameSchema)]).exactOptional(),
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
    'application/json': {
      schema: z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema),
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
      schema: z.object({
        'Collection.uuid': z
          .string()
          .max(36)
          .meta({ examples: ['c99506a6-%'] })
          .exactOptional(),
        'Collection.type': z
          .string()
          .meta({ examples: ['campaign%'] })
          .exactOptional(),
        'Collection.name': z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign%'] })
          .exactOptional(),
      }),
    },
  },
}
export const SearchEventRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        sort: SortSearchFieldSchema.exactOptional(),
        direction: DirectionSearchFieldSchema.exactOptional(),
        minimal: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
          })
          .exactOptional(),
        attribute: z
          .string()
          .nullable()
          .meta({
            description: 'Filter events matching the given string with attributes values',
            examples: ['covert channel'],
          })
          .exactOptional(),
        eventid: EventIdSchema.exactOptional(),
        datefrom: z.iso
          .date()
          .nullable()
          .meta({
            description: 'Event creation date is greater or equal',
            examples: ['2021-03-05'],
          })
          .exactOptional(),
        dateuntil: z.iso
          .date()
          .nullable()
          .meta({ description: 'Event creation date is less or equal', examples: ['2021-03-05'] })
          .exactOptional(),
        org: z
          .string()
          .nullable()
          .meta({
            description: 'Filter events by matching the creator organisation name',
            examples: ['CIRCL'],
          })
          .exactOptional(),
        eventinfo: z
          .string()
          .nullable()
          .meta({
            description: 'Filter events by matching the event info text',
            examples: ['Phishing campaign'],
          })
          .exactOptional(),
        tag: TagNameSchema.exactOptional(),
        tags: z
          .array(TagNameSchema)
          .nullable()
          .meta({
            description:
              'Filter events by matching *any* of the event tags of a given list of tag names',
            examples: [['tlp:amber', 'cycat:scope="exploit"']],
          })
          .exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharinggroup: SharingGroupIdSchema.exactOptional(),
        analysis: AnalysisLevelIdSchema.exactOptional(),
        threatlevel: ThreatLevelIdSchema.exactOptional(),
        extending: ExtendingRestSearchFlagSchema.exactOptional(),
        extended: ExtendedRestSearchFlagSchema.exactOptional(),
        email: z
          .email()
          .nullable()
          .meta({
            description: 'Filter events by matching the event creator user email',
            examples: ['admin@admin.test'],
          })
          .exactOptional(),
        hasproposal: z
          .string()
          .nullable()
          .meta({
            description:
              'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
            examples: ['1'],
          })
          .exactOptional(),
        timestamp: z
          .string()
          .nullable()
          .meta({ description: 'Event timestamp greater or equal', examples: ['1'] })
          .exactOptional(),
        publish_timestamp: z
          .string()
          .nullable()
          .meta({ description: 'Event publish timestamp greater or equal', examples: ['1'] })
          .exactOptional(),
        searchDatefrom: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
            examples: ['2020-01-20'],
          })
          .exactOptional(),
        searchDateuntil: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
            examples: ['2020-01-20'],
          })
          .exactOptional(),
      }),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        value: AttributeValueSchema.exactOptional(),
        type: AttributeTypeSchema.exactOptional(),
        category: AttributeCategorySchema.exactOptional(),
        org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
        tags: TagsRestSearchFilterSchema.exactOptional(),
        event_tags: TagsRestSearchFilterSchema.exactOptional(),
        searchall: SearchAllRestSearchFilterSchema.exactOptional(),
        from: DateRestSearchFilterSchema.exactOptional(),
        to: DateRestSearchFilterSchema.exactOptional(),
        last: LastRestSearchFilterSchema.exactOptional(),
        eventid: EventIdSchema.exactOptional(),
        withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
        sharinggroup: SharingGroupIDRestSearchFilterSchema.exactOptional(),
        metadata: MetadataRestSearchFilterSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        publish_timestamp: TimestampSchema.exactOptional(),
        timestamp: TimestampSchema.exactOptional(),
        published: PublishedFlagSchema.exactOptional(),
        enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
        sgReferenceOnly: z
          .boolean()
          .meta({ description: 'Will only return the sharing group ID' })
          .exactOptional(),
        requested_attributes: RequestedAttributesRestSearchFilterSchema.exactOptional(),
        includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
        headerless: HeaderlessRestSearchFlagSchema.exactOptional(),
        includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
        attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
        to_ids: ToIDSSchema.exactOptional(),
        deleted: SoftDeletedFlagValuesToIncludeSchema.exactOptional(),
        excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema.exactOptional(),
        date: DateRestSearchFilterSchema.exactOptional(),
        includeSightingdb: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
        tag: TagNameSchema.exactOptional(),
        object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
        threat_level_id: ThreatLevelIdSchema.exactOptional(),
        extending: ExtendingRestSearchFlagSchema.exactOptional(),
        extended: ExtendedRestSearchFlagSchema.exactOptional(),
        returnFormat: EventsRestSearchReturnFormatSchema.exactOptional(),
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
  content: {
    'application/json': {
      schema: z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() }),
    },
  },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: z.array(ImportGalaxyClusterItemSchema) } },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        Galaxy: z
          .object({
            default: z
              .boolean()
              .meta({
                description:
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            custom: z
              .boolean()
              .meta({
                description:
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            distribution: z
              .xor([DistributionLevelIdSchema, z.array(DistributionLevelIdSchema)])
              .meta({
                description:
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
              })
              .exactOptional(),
            format: z
              .enum(['default', 'misp-galaxy'])
              .meta({
                description:
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}
export const AttachGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        Galaxy: z
          .object({
            target_id: z
              .int32()
              .meta({ description: 'Target galaxy cluster to attach.', examples: [1235] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}
export const SearchGalaxyClustersRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        context: z.enum(['all', 'default', 'org', 'deleted']).exactOptional(),
        searchall: z
          .string()
          .meta({
            description:
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            examples: ['botnet'],
          })
          .exactOptional(),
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
      schema: z.object({
        name: OrganisationNameSchema.exactOptional(),
        type: OrganisationTypeSchema.exactOptional(),
        nationality: z.string().nullable().exactOptional(),
        sector: z.string().nullable().exactOptional(),
        contacts: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        local: z.boolean().nullable().exactOptional(),
        uuid: z.uuid().nullable().exactOptional(),
        restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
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
      schema: z.object({
        value: z.union([z.string(), z.boolean(), z.number(), z.object({})]).exactOptional(),
      }),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        name: ServerNameSchema.exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu'] })
          .exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey: AuthKeyRawSchema.exactOptional(),
        Organisation: z.object({ name: OrganisationNameSchema.exactOptional() }).exactOptional(),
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
      schema: z.object({ SharingGroupBlueprint: SharingGroupBlueprintEditSchema.exactOptional() }),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
    },
  },
}
export const EditFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        id: FeedIdSchema.exactOptional(),
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
    },
  },
}
export const WarninglistsSearchRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: z.object({
        value: z
          .string()
          .nullable()
          .meta({
            description: 'Search term to be used to match warninglists name, description or type.',
          })
          .exactOptional(),
        enabled: z.boolean().nullable().exactOptional(),
      }),
    },
  },
}
export const WarninglistsToggleEnableRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: z.object({
        id: WarninglistsIdFilterSchema.exactOptional(),
        name: WarninglistsNameFilterSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: {
    'application/json': { schema: z.array(z.string().meta({ examples: ['10.128.0.2'] })) },
  },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        Noticelist: z
          .object({
            data: z
              .int()
              .meta({ description: 'Id of the noticelist to enable/disable.', examples: [1] })
              .exactOptional(),
          })
          .exactOptional(),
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
      schema: z.object({
        Attribute: z
          .array(
            z.object({
              category: AttributeCategorySchema.exactOptional(),
              value: AttributeValueSchema.exactOptional(),
              to_ids: ToIDSSchema.exactOptional(),
              disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
              distribution: DistributionLevelIdSchema.exactOptional(),
              comment: AttributeCommentSchema.exactOptional(),
              object_relation: ObjectRelationSchema.exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    },
  },
}
export const AddSightingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        values: z.array(AttributeValueSchema).exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        filters: AttributeRestSearchFilterSchema.exactOptional(),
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
      schema: z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: LogIdSchema.exactOptional(),
        title: LogTitleSchema.exactOptional(),
        created: z
          .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
          .exactOptional(),
        model: ModelNameSchema.exactOptional(),
        model_id: ModelIdSchema.exactOptional(),
        action: LogActionTypeSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        change: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%name () => (ORGNAME)%'],
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Text search for log organisation name property',
            examples: ['ORG_%'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%updated by User%'],
          })
          .exactOptional(),
        ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
      }),
    },
  },
}
export const GetAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: AuthKeyIdSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey_start: z
          .string()
          .meta({ description: 'Search term matching the first 4 characters of the authkey' })
          .exactOptional(),
        authkey_end: z
          .string()
          .meta({ description: 'Search term matching the last 4 characters of the authkey' })
          .exactOptional(),
        created: DateRestSearchFilterSchema.exactOptional(),
        expiration: DateRestSearchFilterSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .string()
          .meta({
            description: 'Stringified JSON array of the IP addresses.',
            examples: ['["127.0.0.1","127.0.0.2"]'],
          })
          .exactOptional(),
        last_used: DateRestSearchFilterSchema.exactOptional(),
      }),
    },
  },
}
export const AddAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        uuid: UUIDSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    },
  },
}
export const EditAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        read_only: IsReadOnlySchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    },
  },
}
export const GetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        id: UserSettingIdSchema.exactOptional(),
        setting: UserSettingNameSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      }),
    },
  },
}
export const SetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.union([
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
      schema: z.object({
        url: z
          .string()
          .meta({ examples: ['https://domain.example/blogpost/123.pdf'] })
          .exactOptional(),
      }),
    },
  },
}
export const AddAnalystDataRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    },
  },
}

export const AnalystDataResponseResponse = {
  description:
    'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  content: {
    'application/json': {
      schema: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: {
    'application/json': {
      schema: z.object({
        message: z
          .string()
          .meta({ examples: ['Analyst Note deleted.'] })
          .exactOptional(),
      }),
    },
  },
}
export const AnalystDataListResponseResponse = {
  description: 'A list of Analyst Data',
  content: {
    'application/json': {
      schema: z.array(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: z.xor([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: {
    'application/json': { schema: z.object({ Attribute: AttributeSchema.exactOptional() }) },
  },
}
export const AttributeListResponseResponse = {
  description: 'A list of attributes',
  content: { 'application/json': { schema: AttributeListSchema } },
}
export const DeleteAttributeResponseResponse = {
  description: 'Delete attribute response',
  content: {
    'application/json': {
      schema: z.object({
        message: z
          .string()
          .meta({ examples: ['Attribute deleted.'] })
          .exactOptional(),
      }),
    },
  },
}
export const AddAttributeTagResponseResponse = {
  description: 'Add attribute tag response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ description: '`true` if the tag was successfully added, `false` if it failed' })
          .exactOptional(),
        success: z
          .string()
          .nullable()
          .meta({
            description: 'Present if the tag was successfully added',
            examples: ['Tag added.'],
          })
          .exactOptional(),
        check_publish: z.boolean().nullable().exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({ examples: ['Tag could not be added.'] })
          .exactOptional(),
      }),
    },
  },
}
export const RemoveAttributeTagResponseResponse = {
  description: 'Remove attribute tag response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ description: '`true` if the tag was successfully removed, `false` if it failed' })
          .exactOptional(),
        success: z
          .string()
          .nullable()
          .meta({
            description: 'Present if the tag was successfully added',
            examples: ['Tag removed.'],
          })
          .exactOptional(),
        check_publish: z.boolean().nullable().exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({ examples: ['Tag could not be added.'] })
          .exactOptional(),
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
      schema: z.object({
        response: z
          .object({ Attribute: AttributeRestSearchListSchema.exactOptional() })
          .exactOptional(),
      }),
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
      schema: z.object({
        saved: z
          .boolean()
          .meta({ description: 'Present and `true` if the attribute was successfully enriched.' })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Status message of the operation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Job queued (job ID: 1).'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Job queued (job ID: 1).'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/attributes/enrich/1'] })
          .exactOptional(),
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
      schema: z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Could not delete Event'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/events/delete/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event was not deleted.'],
          })
          .exactOptional(),
      }),
    },
  },
}
export const DeleteEventReportResponseResponse = {
  description: 'Delete event report response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/delete/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not deleted.'],
          })
          .exactOptional(),
      }),
    },
  },
}
export const RestoreEventReportResponseResponse = {
  description: 'Restore Event Report response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 restored.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/restore/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not restored.'],
          })
          .exactOptional(),
      }),
    },
  },
}
export const EventReportImportFromUrlResponseResponse = {
  description: 'Import from URL Event Report response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report imported'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Report downloaded and created'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/importReportFromUrl/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: [
              'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
            ],
          })
          .exactOptional(),
      }),
    },
  },
}
export const AddEventTagResponseResponse = {
  description: 'Add event tag response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ description: '`true` if the tag was successfully added, `false` if it failed' })
          .exactOptional(),
        success: z
          .string()
          .nullable()
          .meta({
            description: 'Present if the tag was successfully added',
            examples: ['Tag added.'],
          })
          .exactOptional(),
        check_publish: z.boolean().nullable().exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({ examples: ['Tag could not be added.'] })
          .exactOptional(),
      }),
    },
  },
}
export const RemoveEventTagResponseResponse = {
  description: 'Remove event tag response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ description: '`true` if the tag was successfully removed, `false` if it failed' })
          .exactOptional(),
        success: z
          .string()
          .nullable()
          .meta({
            description: 'Present if the tag was successfully added',
            examples: ['Tag removed.'],
          })
          .exactOptional(),
        check_publish: z.boolean().nullable().exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({ examples: ['Tag could not be added.'] })
          .exactOptional(),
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
  content: {
    'application/json': { schema: z.object({ Event: ExtendedEventSchema.exactOptional() }) },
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
      schema: z.object({ response: EventRestSearchListSchema.exactOptional() }),
    },
  },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: z.object({
        name: z
          .string()
          .meta({ examples: ['Publish'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Job queued'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misp.local/events/alert/1'] })
          .exactOptional(),
        id: z.string().regex(/^\d+$/).exactOptional(),
      }),
    },
  },
}
export const UnpublishEventResponseResponse = {
  description: 'Unpublish event response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event unpublished.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event unpublished.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/events/unpublish/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const EventReportResponseResponse = {
  description: 'An Event Report',
  content: {
    'application/json': { schema: z.object({ EventReport: EventReportSchema.exactOptional() }) },
  },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': {
      schema: z.array(z.object({ EventReport: EventReportSchema.exactOptional() })),
    },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ description: 'Present and `true` if the event was successfully enriched.' })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Status message of the operation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['enrichEvent'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['enrichEvent'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/events/enrichEvent/1'] })
          .exactOptional(),
        data: z
          .string()
          .meta({ examples: ['#1 attributes have been created during the enrichment process.'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    },
  },
}
export const GalaxyListResponseResponse = {
  description: 'A list of galaxies',
  content: {
    'application/json': { schema: z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })) },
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
      schema: z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxies updated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxies updated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/update'] })
          .exactOptional(),
      }),
    },
  },
}
export const DeleteGalaxyResponseResponse = {
  description: 'Delete galaxy response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxy deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxy deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/delete'] })
          .exactOptional(),
      }),
    },
  },
}
export const ImportGalaxyClusterResponseResponse = {
  description: 'Import galaxy cluster response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/import'] })
          .exactOptional(),
      }),
    },
  },
}
export const ExportGalaxyClustersResponseResponse = {
  description: 'Export galaxy clusters response',
  content: {
    'application/json': { schema: z.xor([z.array(GalaxyClusterSchema), GalaxyMispFormatSchema]) },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({
            description: 'Present and `true` if the galaxy cluster was successfully attached.',
          })
          .exactOptional(),
        success: z
          .string()
          .meta({
            description: 'Status message of the operation.',
            examples: ['Cluster attached.'],
          })
          .exactOptional(),
        check_publish: z.boolean().exactOptional(),
      }),
    },
  },
}
export const GalaxyClusterResponseResponse = {
  description: 'Galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }),
    },
  },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: z.object({ GalaxyCluster: ExtendedGalaxyClusterSchema.exactOptional() }),
    },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': {
      schema: z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })),
    },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: {
    'application/json': {
      schema: z.object({
        message: z
          .string()
          .meta({ examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'] })
          .exactOptional(),
      }),
    },
  },
}
export const UnpublishGalaxyClusterResponseResponse = {
  description: 'Unpublish galaxy cluster response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GalaxyCluster unpublished'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['GalaxyCluster unpublished'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/publish/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const DeleteGalaxyClusterResponseResponse = {
  description: 'Delete galaxy cluster response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const RestoreGalaxyClusterResponseResponse = {
  description: 'Restore galaxy cluster response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GalaxyCluster restored'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['GalaxyCluster restored'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/restore/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const ResetUserPasswordResponseResponse = {
  description: 'Reset user password response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['New credentials sent.'] })
          .exactOptional(),
      }),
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
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['User deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['User deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/admin/users/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const DeleteUserTotpResponseResponse = {
  description: 'Delete user TOTP response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['User TOTP deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['User TOTP deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/users/totp_delete/1'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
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
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/admin/organisations/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: { 'application/json': { schema: z.object({ Server: ServerSchema.exactOptional() }) } },
}
export const ServerListResponseResponse = {
  description: 'Server list response',
  content: { 'application/json': { schema: ServerListSchema } },
}
export const DeleteServerResponseResponse = {
  description: 'Delete server response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const PullServerResponseResponse = {
  description: 'Pull server response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/pull/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const PushServerResponseResponse = {
  description: 'Push server response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/push/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const ServerVersionResponseResponse = {
  description: 'Server version',
  content: {
    'application/json': {
      schema: z.object({
        version: z
          .string()
          .meta({ examples: ['2.4.142'] })
          .exactOptional(),
        perm_sync: z.boolean().nullable().exactOptional(),
        perm_sighting: z.boolean().nullable().exactOptional(),
        perm_galaxy_editor: z.boolean().nullable().exactOptional(),
        request_encoding: z.array(z.enum(['gzip', 'br'])).exactOptional(),
      }),
    },
  },
}
export const ServerPyMISPVersionResponseResponse = {
  description: 'Server PyMISP version',
  content: {
    'application/json': {
      schema: z.object({
        version: z
          .string()
          .meta({ examples: ['2.4.142'] })
          .exactOptional(),
      }),
    },
  },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: z.object({
        version: z
          .object({
            current: z
              .string()
              .meta({ examples: ['v2.4.142'] })
              .exactOptional(),
            newest: z
              .string()
              .meta({ examples: ['v2.4.142'] })
              .exactOptional(),
            upToDate: z
              .string()
              .meta({ examples: ['same'] })
              .exactOptional(),
          })
          .exactOptional(),
        phpSettings: z
          .object({
            max_execution_time: PhpServerSettingSchema.exactOptional(),
            memory_limit: PhpServerSettingSchema.exactOptional(),
            upload_max_filesize: PhpServerSettingSchema.exactOptional(),
            post_max_size: PhpServerSettingSchema.exactOptional(),
          })
          .exactOptional(),
        gpgStatus: z
          .string()
          .meta({ examples: ['FAIL: Failed to load GnuPG'] })
          .exactOptional(),
        proxyStatus: z
          .string()
          .meta({ examples: ['not configured (so not tested)'] })
          .exactOptional(),
        zmqStatus: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        stix: z
          .object({
            operational: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            stix: ServerPackageVersionSchema.exactOptional(),
            cybox: ServerPackageVersionSchema.exactOptional(),
            mixbox: ServerPackageVersionSchema.exactOptional(),
            maec: ServerPackageVersionSchema.exactOptional(),
            stix2: ServerPackageVersionSchema.exactOptional(),
            pymisp: ServerPackageVersionSchema.exactOptional(),
          })
          .exactOptional(),
        moduleStatus: z
          .object({
            Enrichment: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            Import: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            Export: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            Cortex: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
          })
          .exactOptional(),
        writeableDirs: z
          .object({})
          .meta({
            examples: [
              {
                '/tmp': 0,
                '/var/www/MISP/app/tmp': 0,
                '/var/www/MISP/app/files': 0,
                '/var/www/MISP/app/files/scripts/tmp': 0,
              },
            ],
          })
          .exactOptional(),
        writeableFiles: z
          .object({})
          .meta({
            examples: [
              { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
            ],
          })
          .exactOptional(),
        readableFiles: z
          .object({})
          .meta({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] })
          .exactOptional(),
        dbDiagnostics: z
          .object({})
          .meta({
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
          })
          .exactOptional(),
        dbSchemaDiagnostics: z
          .object({
            dataSource: z
              .string()
              .meta({ examples: ['Database/Mysql'] })
              .exactOptional(),
            actual_db_version: z
              .string()
              .regex(/^\d+$/)
              .meta({ examples: ['68'] })
              .exactOptional(),
            checked_table_column: z
              .array(z.string().meta({ examples: ['column_name'] }))
              .exactOptional(),
            diagnostic: z.object({}).exactOptional(),
            diagnostic_index: z
              .union([
                z
                  .object({})
                  .meta({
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
                z.array(z.object({})).meta({ examples: [[]] }),
              ])
              .exactOptional(),
            expected_db_version: z
              .string()
              .regex(/^\d+$/)
              .meta({ examples: ['70'] })
              .exactOptional(),
            error: z.string().exactOptional(),
            update_locked: z.boolean().exactOptional(),
            remaining_lock_time: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            update_fail_number_reached: z.boolean().exactOptional(),
            indexes: z
              .object({})
              .meta({ examples: [{ admin_settings: { id: true, setting: false } }] })
              .exactOptional(),
            columnPerTable: z
              .object({})
              .meta({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] })
              .exactOptional(),
          })
          .exactOptional(),
        redisInfo: z
          .object({})
          .meta({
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
          })
          .exactOptional(),
        finalSettings: z.array(MispSettingSchema).exactOptional(),
        extensions: z
          .object({
            cli: z
              .object({
                phpversion: z
                  .string()
                  .meta({ examples: ['7.4.3'] })
                  .exactOptional(),
              })
              .exactOptional(),
            extensions: z
              .object({})
              .meta({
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
              })
              .exactOptional(),
          })
          .exactOptional(),
        workers: z
          .object({
            cache: WorkersStatusSchema.exactOptional(),
            default: WorkersStatusSchema.exactOptional(),
            email: WorkersStatusSchema.exactOptional(),
            prio: WorkersStatusSchema.exactOptional(),
            update: WorkersStatusSchema.exactOptional(),
            scheduler: WorkersStatusSchema.exactOptional(),
            proc_accessible: z.boolean().exactOptional(),
            controls: z.boolean().exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}
export const StartWorkerResponseResponse = {
  description: 'Start worker response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Worker start signal sent'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Worker start signal sent'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/startWorker/email'] })
          .exactOptional(),
      }),
    },
  },
}
export const StopWorkerResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Worker stop signal sent'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Worker stop signal sent'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/startWorker/1234'] })
          .exactOptional(),
      }),
    },
  },
}
export const KillAllWorkersResponseResponse = {
  description: 'Kill all workers response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Killing workers.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Killing workers.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/killAllWorkers'] })
          .exactOptional(),
      }),
    },
  },
}
export const RestartWorkersResponseResponse = {
  description: 'Restart workers response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/restartWorkers'] })
          .exactOptional(),
      }),
    },
  },
}
export const RestartDeadWorkersResponseResponse = {
  description: 'Restart dead workers response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/restartDeadWorkers'] })
          .exactOptional(),
      }),
    },
  },
}
export const GetWorkersResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: z.object({
        cache: WorkersStatusSchema.exactOptional(),
        default: WorkersStatusSchema.exactOptional(),
        email: WorkersStatusSchema.exactOptional(),
        prio: WorkersStatusSchema.exactOptional(),
        update: WorkersStatusSchema.exactOptional(),
        scheduler: WorkersStatusSchema.exactOptional(),
        proc_accessible: z.boolean().exactOptional(),
        controls: z.boolean().exactOptional(),
      }),
    },
  },
}
export const UpdateServerResponseResponse = {
  description: 'Update server response',
  content: {
    'application/json': {
      schema: z.object({
        results: z
          .array(
            z.union([
              UpdateServerResultItemSchema,
              z.string().meta({ examples: ['Update failed, you are not on branch'] }),
            ]),
          )
          .exactOptional(),
      }),
    },
  },
}
export const UpdateServerJSONResponseResponse = {
  description:
    'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
  content: {
    'application/json': {
      schema: z.xor([
        z.object({
          Galaxy: z.object({}).nullable().exactOptional(),
          Noticelist: z.object({}).nullable().exactOptional(),
          Warninglist: z.object({}).nullable().exactOptional(),
          Taxonomy: z.object({}).nullable().exactOptional(),
          ObjectTemplate: z.object({}).nullable().exactOptional(),
          ObjectRelationship: z.object({}).nullable().exactOptional(),
        }),
        z.object({
          message: z
            .string()
            .meta({ examples: ['Server updateJSON job queued. Job ID: 181'] })
            .exactOptional(),
        }),
      ]),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server caching job initiated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server caching job initiated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/cache'] })
          .exactOptional(),
      }),
    },
  },
}
export const CreateSyncResponseResponse = {
  description: 'Create server sync',
  content: {
    'application/json': {
      schema: z.object({
        Server: z
          .object({
            url: z
              .string()
              .meta({ examples: ['https://misppriv.circl.lu'] })
              .exactOptional(),
            uuid: UUIDSchema.exactOptional(),
            authkey: AuthKeyRawSchema.exactOptional(),
            Organisation: z
              .object({
                name: OrganisationNameSchema.exactOptional(),
                uuid: UUIDSchema.exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetInstanceUUIDResponseResponse = {
  description: 'Get instance UUID response',
  content: { 'application/json': { schema: z.object({ uuid: UUIDSchema.exactOptional() }) } },
}
export const GetServerSettingResponseResponse = {
  description: 'Get setting response',
  content: { 'application/json': { schema: MispSettingSchema } },
}
export const EditServerSettingResponseResponse = {
  description: 'Edit setting response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Field updated'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Field updated'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/serverSettingsEdit'] })
          .exactOptional(),
      }),
    },
  },
}
export const SharingGroupResponseResponse = {
  description: 'Get sharing group response',
  content: {
    'application/json': {
      schema: z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
      }),
    },
  },
}
export const SharingGroupBlueprintResponseResponse = {
  description: 'Sharing group blueprint response',
  content: {
    'application/json': {
      schema: z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: z.array(
        z.object({
          Organisation: z
            .object({
              id: OrganisationIdSchema.exactOptional(),
              uuid: UUIDSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Axiom'] })
                .exactOptional(),
              sector: z
                .string()
                .meta({ examples: ['Esports'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Commercial'] })
                .exactOptional(),
              nationality: z
                .string()
                .meta({ examples: ['South Korea'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintIndexResponseResponse = {
  description: 'Sharing group blueprint index response',
  content: {
    'application/json': {
      schema: z.array(
        z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }),
      ),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: z.object({
        name: z
          .string()
          .meta({ examples: ['Invalid SharingGroupBlueprint.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Invalid SharingGroupBlueprint.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    },
  },
}
export const SharingGroupBlueprintDeletedResponseResponse = {
  description: 'Response when sharing group blueprint was deleted successfully',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['SharingGroupBlueprint deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SharingGroupBlueprint deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    },
  },
}
export const SharingGroupBlueprintDetachedResponseResponse = {
  description: 'Response when sharing group was detached from a blueprint successfully',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sharing group detached.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Sharing group detached.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    },
  },
}
export const SharingGroupBlueprintExecutedResponseResponse = {
  description: 'Response when sharing group blueprint was executed successfully',
  content: {
    'application/json': {
      schema: z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    },
  },
}
export const SharingGroupListResponseResponse = {
  description: 'Get sharing groups response',
  content: {
    'application/json': {
      schema: z.object({ response: z.array(SharingGroupListItemSchema).exactOptional() }),
    },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['SharingGroup deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SharingGroup deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const AddOrganisationToSharingGroupResponseResponse = {
  description: 'Add organisation to a sharing group response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation added to the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation added to the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/addOrg'] })
          .exactOptional(),
      }),
    },
  },
}
export const RemoveOrganisationFromSharingGroupResponseResponse = {
  description: 'Remove organisation from a sharing group response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation removed from the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation removed from the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/removeOrg'] })
          .exactOptional(),
      }),
    },
  },
}
export const AddServerToSharingGroupResponseResponse = {
  description: 'Add server to a sharing group response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server added to the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server added to the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/addServer'] })
          .exactOptional(),
      }),
    },
  },
}
export const RemoveServerFromSharingGroupResponseResponse = {
  description: 'Remove server from a sharing group response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server removed from the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server removed from the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/removeServer'] })
          .exactOptional(),
      }),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: {
    'application/json': { schema: z.array(z.object({ Feed: FeedSchema.exactOptional() })) },
  },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: { 'application/json': { schema: z.object({ Feed: FeedSchema.exactOptional() }) } },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: z.object({
        name: z
          .string()
          .meta({ examples: ['Feed enabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed enabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/enable/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const DisableFeedResponseResponse = {
  description: 'Disable feed response',
  content: {
    'application/json': {
      schema: z.object({
        name: z
          .string()
          .meta({ examples: ['Feed disabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed disabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/disable/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const CacheFeedsResponseResponse = {
  description: 'Cache feeds response',
  content: {
    'application/json': {
      schema: z.object({
        name: z
          .string()
          .meta({ examples: ['Feed caching job initiated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed caching job initiated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/cacheFeed'] })
          .exactOptional(),
      }),
    },
  },
}
export const FetchFromFeedResponseResponse = {
  description: 'Fetch feed response',
  content: {
    'application/json': {
      schema: z.object({
        result: z
          .string()
          .meta({ examples: ['Pull queued for background execution.'] })
          .exactOptional(),
      }),
    },
  },
}
export const FetchFromAllFeedsResponseResponse = {
  description: 'Fetch all feeds response',
  content: {
    'application/json': {
      schema: z.object({
        result: z
          .string()
          .meta({ examples: ['Pull queued for background execution.'] })
          .exactOptional(),
      }),
    },
  },
}
export const WarninglistListResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: z.object({
        Warninglists: z
          .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
          .exactOptional(),
      }),
    },
  },
}
export const WarninglistToggleEnabledResponseResponse = {
  description: 'Toggle enable warninglists response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['1 warninglist(s) disabled'] })
          .exactOptional(),
      }),
    },
  },
}
export const WarninglistResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': { schema: z.object({ Warninglist: WarninglistSchema.exactOptional() }) },
  },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: z
        .object({})
        .meta({
          examples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
    },
  },
}
export const UpdateWarninglistsResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().nullable().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 1 warninglists.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 1 warninglists.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/warninglists/update'] })
          .exactOptional(),
      }),
    },
  },
}
export const NoticelistListResponseResponse = {
  description: 'Get noticelists response',
  content: {
    'application/json': {
      schema: z.array(z.object({ Noticelist: NoticelistSchema.exactOptional() })),
    },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: {
    'application/json': { schema: z.object({ Noticelist: NoticelistSchema.exactOptional() }) },
  },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Noticelist enabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Noticelist enabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/noticelists/toggleEnable/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const UpdateNoticelistsResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 1 noticelists.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 1 noticelists.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/noticelists/update'] })
          .exactOptional(),
      }),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: { 'application/json': { schema: z.object({ Object: ObjectSchema.exactOptional() }) } },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: {
    'application/json': { schema: z.object({ Object: ExtendedObjectSchema.exactOptional() }) },
  },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Object deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Object deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/objects/delete/1'] })
          .exactOptional(),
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
    'application/json': {
      schema: z.object({ response: z.array(ObjectRestSearchListSchema).exactOptional() }),
    },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: { 'application/json': { schema: z.array(SightingSchema) } },
}
export const SightingResponseResponse = {
  description: 'Add sighting response',
  content: { 'application/json': { schema: SightingSchema } },
}
export const DeleteSightingResponseResponse = {
  description: 'Delete sighting response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sighting successfully deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Sighting successfully deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sightings/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: { 'application/json': { schema: z.object({ Tag: TagListSchema.exactOptional() }) } },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: TagSchema } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: z.object({
        name: z
          .string()
          .meta({ examples: ['Tag deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Tag deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu/tags/delete/1'] })
          .exactOptional(),
      }),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: z.object({ Tag: TagSchema.exactOptional() }) } },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: { 'application/json': { schema: z.array(ExtendedTagSchema) } },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: {
    'application/json': { schema: z.array(z.object({ Log: LogSchema.exactOptional() })) },
  },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: z.array(
        z.object({
          AuthKey: AuthKeySchema.exactOptional(),
          User: z
            .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const AddAuthKeyResponseResponse = {
  description: 'Auth key response',
  content: { 'application/json': { schema: z.object({ AuthKey: AuthKeySchema.exactOptional() }) } },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({
            id: UserIdSchema.exactOptional(),
            org_id: OrganisationIdSchema.nullable().exactOptional(),
            email: z.email().nullable().exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}
export const DeleteAuthKeyResponseResponse = {
  description: 'Delete auth key response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['AuthKey deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['AuthKey deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/auth_keys/delete/1234'] })
          .exactOptional(),
      }),
    },
  },
}
export const GetUserSettingsResponseResponse = {
  description: 'Get user settings response',
  content: {
    'application/json': {
      schema: z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })),
    },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: {
    'application/json': { schema: z.object({ UserSetting: UserSettingSchema.exactOptional() }) },
  },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Setting deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Setting deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/user_settings/delete/1234'] })
          .exactOptional(),
      }),
    },
  },
}
export const GetTaxonomiesResponseResponse = {
  description: 'Get taxonomies response',
  content: {
    'application/json': {
      schema: z.array(
        z.object({
          Taxonomy: TaxonomySchema.exactOptional(),
          total_count: z
            .int()
            .meta({ description: 'Amount of related tags to this taxonomy.' })
            .exactOptional(),
          current_count: z
            .int()
            .meta({ description: 'Amount of active related tags to this taxonomy.' })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const TaxonomiesResponseResponse = {
  description: 'Get taxonomy response',
  content: {
    'application/json': {
      schema: z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        entries: z.array(TaxonomyEntrySchema).exactOptional(),
      }),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Taxonomy enabled'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Taxonomy enabled'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/enable/1234'] })
          .exactOptional(),
      }),
    },
  },
}
export const DisableTaxonomyResponseResponse = {
  description: 'Disable taxonomy response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Taxonomy disabled'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Taxonomy disabled'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/disabled/1234'] })
          .exactOptional(),
      }),
    },
  },
}
export const UpdateTaxonomiesResponseResponse = {
  description: 'Update taxonomies response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/update'] })
          .exactOptional(),
      }),
    },
  },
}
export const GetTaxonomyTagsResponseResponse = {
  description: 'Get taxonomy tags response',
  content: {
    'application/json': {
      schema: z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        entries: z.array(ExtendedTaxonomyEntrySchema).exactOptional(),
      }),
    },
  },
}
export const ExportTaxonomyTagsResponseResponse = {
  description: 'Export taxonomy response',
  content: {
    'application/json': {
      schema: z.object({
        namespace: TaxonomyNamespaceSchema.exactOptional(),
        description: TaxonomyDescriptionSchema.exactOptional(),
        version: z.int().exactOptional(),
        exclusive: z.boolean().exactOptional(),
        predicates: z.array(TaxonomyPredicateExportSchema).exactOptional(),
        values: z.array(TaxonomyValueExportSchema).exactOptional(),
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
  content: {
    'application/json': {
      schema: z.object({ Collection: CollectionAddEditSchema.exactOptional() }),
    },
  },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: z.object({ Collection: CollectionAddEditSchema.exactOptional() }),
    },
  },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': { schema: z.object({ Collection: CollectionFullSchema.exactOptional() }) },
  },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: z.array(z.object({ Collection: CollectionFullNoElementsSchema.exactOptional() })),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Collection deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Collection deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/collections/delete/1'] })
          .exactOptional(),
        id: ModelIdSchema.exactOptional(),
      }),
    },
  },
}

export const postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeHandler = defineHandler(
  {
    param: z.object({
      analystType: AnalystDataTypeSchema,
      analystObjectUUID: UUIDSchema,
      analystObjectType: AnalystObjectTypeSchema,
    }),
    json: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    response: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  },
)

export const postAnalystDataEditAnalystTypeAnalystDataIDHandler = defineHandler({
  param: z.object({
    analystType: AnalystDataTypeSchema,
    analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
  }),
  json: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  response: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
})

export const deleteAnalystDataDeleteAnalystTypeAnalystDataIDHandler = defineHandler({
  param: z.object({
    analystType: AnalystDataTypeSchema,
    analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
  }),
  response: z.object({
    message: z
      .string()
      .meta({ examples: ['Analyst Note deleted.'] })
      .exactOptional(),
  }),
})

export const getAnalystDataIndexAnalystTypeHandler = defineHandler({
  param: z.object({ analystType: AnalystDataTypeSchema }),
  response: z.array(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
})

export const getAnalystDataViewAnalystTypeAnalystDataIDHandler = defineHandler({
  param: z.object({
    analystType: AnalystDataTypeSchema,
    analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
  }),
  response: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
})

export const postAnalystDataIndexMinimalHandler = defineHandler({
  json: z.object({
    orgc_name: z.xor([OrganisationNameSchema, z.array(OrganisationNameSchema)]).exactOptional(),
  }),
  response: z.xor([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
})

export const postAttributesRestSearchHandler = defineHandler({
  json: AttributeRestSearchFilterSchema,
  response: z.object({
    response: z
      .object({ Attribute: AttributeRestSearchListSchema.exactOptional() })
      .exactOptional(),
  }),
})

export const postAttributesAddEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  json: AttributeNoIdSchema,
  response: z.object({ Attribute: AttributeSchema.exactOptional() }),
})

export const putAttributesEditAttributeIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }),
  json: AttributeSchema,
  response: z.object({ Attribute: AttributeSchema.exactOptional() }),
})

export const deleteAttributesDeleteAttributeIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }),
  response: z.object({
    message: z
      .string()
      .meta({ examples: ['Attribute deleted.'] })
      .exactOptional(),
  }),
})

export const postAttributesRestoreAttributeIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }),
  response: z.object({ Attribute: AttributeSchema.exactOptional() }),
})

export const postAttributesAddTagAttributeIdTagIdLocalLocalHandler = defineHandler({
  param: z.object({
    attributeId: z.string(),
    tagId: z.string(),
    local: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .default(0),
  }),
  json: z.object({
    attribute: z
      .string()
      .meta({ description: 'Attribute ID when path param id is not set', examples: ['12'] })
      .exactOptional(),
    attribute_ids: z
      .string()
      .meta({
        description: "JSON encoded array of attribute IDs when id is 'selected'",
        examples: ['["1","2"]'],
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
        examples: ['["tag","1","collection_1"]'],
      })
      .exactOptional(),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the tag was successfully added, `false` if it failed' })
      .exactOptional(),
    success: z
      .string()
      .nullable()
      .meta({ description: 'Present if the tag was successfully added', examples: ['Tag added.'] })
      .exactOptional(),
    check_publish: z.boolean().nullable().exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({ examples: ['Tag could not be added.'] })
      .exactOptional(),
  }),
})

export const postAttributesRemoveTagAttributeIdTagIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the tag was successfully removed, `false` if it failed' })
      .exactOptional(),
    success: z
      .string()
      .nullable()
      .meta({
        description: 'Present if the tag was successfully added',
        examples: ['Tag removed.'],
      })
      .exactOptional(),
    check_publish: z.boolean().nullable().exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({ examples: ['Tag could not be added.'] })
      .exactOptional(),
  }),
})

export const getAttributesHandler = defineHandler({ response: AttributeListSchema })

export const getAttributesViewAttributeIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }),
  response: z.object({ Attribute: AttributeSchema.exactOptional() }),
})

export const getAttributesGetAttributeByB64ValueBase64ValueHandler = defineHandler({
  param: z.object({ base64Value: z.string().meta({ examples: ['MTkyLjE2OC4xLjE='] }) }),
  response: z.array(AttributeSchema),
})

export const getAttributesAttributeStatisticsContextPercentageHandler = defineHandler({
  param: z.object({
    context: z.enum(['type', 'category']).default('type'),
    percentage: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AttributeStatisticsResponseSchema,
})

export const getAttributesDescribeTypesHandler = defineHandler({
  response: DescribeAttributeTypesResponseSchema,
})

export const postAttributesEnrichAttributeIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }),
  json: EnrichModulesListSchema,
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: 'Present and `true` if the attribute was successfully enriched.' })
      .exactOptional(),
    success: z.boolean().meta({ description: 'Status message of the operation.' }).exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Job queued (job ID: 1).'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Job queued (job ID: 1).'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/attributes/enrich/1'] })
      .exactOptional(),
  }),
})

export const postCollectionsAddHandler = defineHandler({
  json: z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema),
  response: z.object({ Collection: CollectionAddEditSchema.exactOptional() }),
})

export const postCollectionsEditCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }),
  json: BaseCollectionSchema,
  response: z.object({ Collection: CollectionAddEditSchema.exactOptional() }),
})

export const deleteCollectionsDeleteCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Collection deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Collection deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/collections/delete/1'] })
      .exactOptional(),
    id: ModelIdSchema.exactOptional(),
  }),
})

export const getCollectionsViewCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }),
  response: z.object({ Collection: CollectionFullSchema.exactOptional() }),
})

export const postCollectionsIndexFilterHandler = defineHandler({
  param: z.object({ filter: z.enum(['my_collections', 'org_collections']) }),
  json: z.object({
    'Collection.uuid': z
      .string()
      .max(36)
      .meta({ examples: ['c99506a6-%'] })
      .exactOptional(),
    'Collection.type': z
      .string()
      .meta({ examples: ['campaign%'] })
      .exactOptional(),
    'Collection.name': z
      .string()
      .max(191)
      .meta({ examples: ['APT Campaign%'] })
      .exactOptional(),
  }),
  response: z.array(z.object({ Collection: CollectionFullNoElementsSchema.exactOptional() })),
})

export const getEventReportsViewEventReportIdHandler = defineHandler({
  param: z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }),
  response: z.object({ EventReport: EventReportSchema.exactOptional() }),
})

export const postEventReportsAddEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  json: EventReportNoIdSchema,
  response: z.object({ EventReport: EventReportSchema.exactOptional() }),
})

export const postEventReportsEditEventReportIdHandler = defineHandler({
  param: z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }),
  response: z.object({ EventReport: EventReportSchema.exactOptional() }),
})

export const postEventReportsDeleteEventReportIdHandler = defineHandler({
  param: z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Event report 1 soft deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/eventReport/delete/1'] })
      .exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({
        description: 'Only present if an error occurred when deleting the event',
        examples: ['Event Report was not deleted.'],
      })
      .exactOptional(),
  }),
})

export const postEventReportsDeleteEventReportIdHardDeleteHandler = defineHandler({
  param: z.object({
    eventReportId: z.union([EventReportIdSchema, UUIDSchema]),
    hardDelete: z.enum(['0', '1']),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Event report 1 soft deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/eventReport/delete/1'] })
      .exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({
        description: 'Only present if an error occurred when deleting the event',
        examples: ['Event Report was not deleted.'],
      })
      .exactOptional(),
  }),
})

export const postEventReportsRestoreEventReportIdHandler = defineHandler({
  param: z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Event report 1 restored.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/eventReport/restore/1'] })
      .exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({
        description: 'Only present if an error occurred when deleting the event',
        examples: ['Event Report was not restored.'],
      })
      .exactOptional(),
  }),
})

export const getEventReportsIndexHandler = defineHandler({
  response: z.array(z.object({ EventReport: EventReportSchema.exactOptional() })),
})

export const postEventReportsImportReportFromUrlEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  json: z.object({
    url: z
      .string()
      .meta({ examples: ['https://domain.example/blogpost/123.pdf'] })
      .exactOptional(),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({
        description: '`true` if the event report was successfully created, `false` if it failed',
      })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({
        description: '`true` if the event report was successfully created, `false` if it failed',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Event report imported'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Report downloaded and created'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/eventReport/importReportFromUrl/1'] })
      .exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({
        description: 'Only present if an error occurred when deleting the event',
        examples: [
          'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
        ],
      })
      .exactOptional(),
  }),
})

export const postEventsRestSearchHandler = defineHandler({
  json: z.object({
    page: PageSearchFilterSchema.exactOptional(),
    limit: LimitSearchFilterSchema.exactOptional(),
    value: AttributeValueSchema.exactOptional(),
    type: AttributeTypeSchema.exactOptional(),
    category: AttributeCategorySchema.exactOptional(),
    org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
    tags: TagsRestSearchFilterSchema.exactOptional(),
    event_tags: TagsRestSearchFilterSchema.exactOptional(),
    searchall: SearchAllRestSearchFilterSchema.exactOptional(),
    from: DateRestSearchFilterSchema.exactOptional(),
    to: DateRestSearchFilterSchema.exactOptional(),
    last: LastRestSearchFilterSchema.exactOptional(),
    eventid: EventIdSchema.exactOptional(),
    withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
    sharinggroup: SharingGroupIDRestSearchFilterSchema.exactOptional(),
    metadata: MetadataRestSearchFilterSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    publish_timestamp: TimestampSchema.exactOptional(),
    timestamp: TimestampSchema.exactOptional(),
    published: PublishedFlagSchema.exactOptional(),
    enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
    sgReferenceOnly: z
      .boolean()
      .meta({ description: 'Will only return the sharing group ID' })
      .exactOptional(),
    requested_attributes: RequestedAttributesRestSearchFilterSchema.exactOptional(),
    includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
    headerless: HeaderlessRestSearchFlagSchema.exactOptional(),
    includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
    attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
    to_ids: ToIDSSchema.exactOptional(),
    deleted: SoftDeletedFlagValuesToIncludeSchema.exactOptional(),
    excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema.exactOptional(),
    date: DateRestSearchFilterSchema.exactOptional(),
    includeSightingdb: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
    tag: TagNameSchema.exactOptional(),
    object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
    threat_level_id: ThreatLevelIdSchema.exactOptional(),
    extending: ExtendingRestSearchFlagSchema.exactOptional(),
    extended: ExtendedRestSearchFlagSchema.exactOptional(),
    returnFormat: EventsRestSearchReturnFormatSchema.exactOptional(),
  }),
  response: z.object({ response: EventRestSearchListSchema.exactOptional() }),
})

export const postEventsAddHandler = defineHandler({
  json: EventNoIdSchema,
  response: EditedEventSchema,
})

export const putEventsEditEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  json: EventNoIdSchema,
  response: EditedEventSchema,
})

export const deleteEventsDeleteEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Event deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Could not delete Event'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/events/delete/1'] })
      .exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({
        description: 'Only present if an error occurred when deleting the event',
        examples: ['Event was not deleted.'],
      })
      .exactOptional(),
  }),
})

export const getEventsHandler = defineHandler({ response: ExtendedEventListSchema })

export const postEventsIndexHandler = defineHandler({
  json: z.object({
    page: PageSearchFilterSchema.exactOptional(),
    limit: LimitSearchFilterSchema.exactOptional(),
    sort: SortSearchFieldSchema.exactOptional(),
    direction: DirectionSearchFieldSchema.exactOptional(),
    minimal: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
      })
      .exactOptional(),
    attribute: z
      .string()
      .nullable()
      .meta({
        description: 'Filter events matching the given string with attributes values',
        examples: ['covert channel'],
      })
      .exactOptional(),
    eventid: EventIdSchema.exactOptional(),
    datefrom: z.iso
      .date()
      .nullable()
      .meta({ description: 'Event creation date is greater or equal', examples: ['2021-03-05'] })
      .exactOptional(),
    dateuntil: z.iso
      .date()
      .nullable()
      .meta({ description: 'Event creation date is less or equal', examples: ['2021-03-05'] })
      .exactOptional(),
    org: z
      .string()
      .nullable()
      .meta({
        description: 'Filter events by matching the creator organisation name',
        examples: ['CIRCL'],
      })
      .exactOptional(),
    eventinfo: z
      .string()
      .nullable()
      .meta({
        description: 'Filter events by matching the event info text',
        examples: ['Phishing campaign'],
      })
      .exactOptional(),
    tag: TagNameSchema.exactOptional(),
    tags: z
      .array(TagNameSchema)
      .nullable()
      .meta({
        description:
          'Filter events by matching *any* of the event tags of a given list of tag names',
        examples: [['tlp:amber', 'cycat:scope="exploit"']],
      })
      .exactOptional(),
    distribution: DistributionLevelIdSchema.exactOptional(),
    sharinggroup: SharingGroupIdSchema.exactOptional(),
    analysis: AnalysisLevelIdSchema.exactOptional(),
    threatlevel: ThreatLevelIdSchema.exactOptional(),
    extending: ExtendingRestSearchFlagSchema.exactOptional(),
    extended: ExtendedRestSearchFlagSchema.exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({
        description: 'Filter events by matching the event creator user email',
        examples: ['admin@admin.test'],
      })
      .exactOptional(),
    hasproposal: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
        examples: ['1'],
      })
      .exactOptional(),
    timestamp: z
      .string()
      .nullable()
      .meta({ description: 'Event timestamp greater or equal', examples: ['1'] })
      .exactOptional(),
    publish_timestamp: z
      .string()
      .nullable()
      .meta({ description: 'Event publish timestamp greater or equal', examples: ['1'] })
      .exactOptional(),
    searchDatefrom: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
        examples: ['2020-01-20'],
      })
      .exactOptional(),
    searchDateuntil: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
        examples: ['2020-01-20'],
      })
      .exactOptional(),
  }),
  response: ExtendedEventListSchema,
})

export const getEventsViewEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  response: z.object({ Event: ExtendedEventSchema.exactOptional() }),
})

export const postEventsPublishEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  response: z.object({
    name: z
      .string()
      .meta({ examples: ['Publish'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Job queued'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://misp.local/events/alert/1'] })
      .exactOptional(),
    id: z.string().regex(/^\d+$/).exactOptional(),
  }),
})

export const postEventsUnpublishEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Event unpublished.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Event unpublished.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/events/unpublish/1'] })
      .exactOptional(),
  }),
})

export const postEventsAddTagEventIdTagIdLocalLocalHandler = defineHandler({
  param: z.object({
    eventId: z.union([EventIdSchema, UUIDSchema]),
    tagId: TagIdSchema,
    local: z.stringbool(),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the tag was successfully added, `false` if it failed' })
      .exactOptional(),
    success: z
      .string()
      .nullable()
      .meta({ description: 'Present if the tag was successfully added', examples: ['Tag added.'] })
      .exactOptional(),
    check_publish: z.boolean().nullable().exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({ examples: ['Tag could not be added.'] })
      .exactOptional(),
  }),
})

export const postEventsRemoveTagEventIdTagIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: '`true` if the tag was successfully removed, `false` if it failed' })
      .exactOptional(),
    success: z
      .string()
      .nullable()
      .meta({
        description: 'Present if the tag was successfully added',
        examples: ['Tag removed.'],
      })
      .exactOptional(),
    check_publish: z.boolean().nullable().exactOptional(),
    errors: z
      .string()
      .nullable()
      .meta({ examples: ['Tag could not be added.'] })
      .exactOptional(),
  }),
})

export const postEventsEnrichEventEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  json: EnrichModulesListSchema,
  response: z.object({
    saved: z
      .boolean()
      .meta({ description: 'Present and `true` if the event was successfully enriched.' })
      .exactOptional(),
    success: z.boolean().meta({ description: 'Status message of the operation.' }).exactOptional(),
    name: z
      .string()
      .meta({ examples: ['enrichEvent'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['enrichEvent'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/events/enrichEvent/1'] })
      .exactOptional(),
    data: z
      .string()
      .meta({ examples: ['#1 attributes have been created during the enrichment process.'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
})

export const getGalaxiesHandler = defineHandler({
  response: z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })),
})

export const postGalaxiesHandler = defineHandler({
  json: z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() }),
  response: z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })),
})

export const getGalaxiesViewGalaxyIdHandler = defineHandler({
  param: z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }),
  response: ExtendedGalaxySchema,
})

export const postGalaxiesUpdateHandler = defineHandler({
  response: z.object({
    saved: z
      .boolean()
      .nullable()
      .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Galaxies updated.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Galaxies updated.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/galaxies/update'] })
      .exactOptional(),
  }),
})

export const deleteGalaxiesDeleteGalaxyIdHandler = defineHandler({
  param: z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z
      .boolean()
      .nullable()
      .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Galaxy deleted'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Galaxy deleted'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/galaxies/delete'] })
      .exactOptional(),
  }),
})

export const postGalaxiesImportHandler = defineHandler({
  json: z.array(ImportGalaxyClusterItemSchema),
  response: z.object({
    saved: z
      .boolean()
      .nullable()
      .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
      .exactOptional(),
    success: z
      .boolean()
      .nullable()
      .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/galaxies/import'] })
      .exactOptional(),
  }),
})

export const postGalaxiesExportGalaxyIdHandler = defineHandler({
  param: z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }),
  json: z.object({
    Galaxy: z
      .object({
        default: z
          .boolean()
          .meta({
            description:
              'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          })
          .exactOptional(),
        custom: z
          .boolean()
          .meta({
            description:
              'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          })
          .exactOptional(),
        distribution: z
          .xor([DistributionLevelIdSchema, z.array(DistributionLevelIdSchema)])
          .meta({
            description:
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
          })
          .exactOptional(),
        format: z
          .enum(['default', 'misp-galaxy'])
          .meta({
            description:
              'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
          })
          .exactOptional(),
        download: z
          .boolean()
          .meta({
            description:
              'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.xor([z.array(GalaxyClusterSchema), GalaxyMispFormatSchema]),
})

export const postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocalHandler =
  defineHandler({
    param: z.object({
      attachTargetId: z.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
      attachTargetType: z.enum(['event', 'attribute', 'tag_collection']),
      local: z.stringbool(),
    }),
    json: z.object({
      Galaxy: z
        .object({
          target_id: z
            .int32()
            .meta({ description: 'Target galaxy cluster to attach.', examples: [1235] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    response: z.object({
      saved: z
        .boolean()
        .meta({
          description: 'Present and `true` if the galaxy cluster was successfully attached.',
        })
        .exactOptional(),
      success: z
        .string()
        .meta({ description: 'Status message of the operation.', examples: ['Cluster attached.'] })
        .exactOptional(),
      check_publish: z.boolean().exactOptional(),
    }),
  })

export const postGalaxyClustersAddGalaxyIdHandler = defineHandler({
  param: z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }),
  json: GalaxyClusterSchema,
  response: z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }),
})

export const putGalaxyClustersEditGalaxyClusterIdHandler = defineHandler({
  param: z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  json: GalaxyClusterSchema,
  response: z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }),
})

export const getGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }),
  response: z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })),
})

export const postGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }),
  json: z.object({
    context: z.enum(['all', 'default', 'org', 'deleted']).exactOptional(),
    searchall: z
      .string()
      .meta({
        description:
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
        examples: ['botnet'],
      })
      .exactOptional(),
  }),
  response: z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })),
})

export const getGalaxyClustersViewGalaxyClusterIdHandler = defineHandler({
  param: z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: z.object({ GalaxyCluster: ExtendedGalaxyClusterSchema.exactOptional() }),
})

export const postGalaxyClustersPublishGalaxyClusterIdHandler = defineHandler({
  param: z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: z.object({
    message: z
      .string()
      .meta({ examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'] })
      .exactOptional(),
  }),
})

export const postGalaxyClustersUnpublishGalaxyClusterIdHandler = defineHandler({
  param: z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['GalaxyCluster unpublished'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['GalaxyCluster unpublished'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/galaxy_clusters/publish/1'] })
      .exactOptional(),
  }),
})

export const postGalaxyClustersDeleteGalaxyClusterIdHandler = defineHandler({
  param: z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/galaxy_clusters/delete/1'] })
      .exactOptional(),
  }),
})

export const postGalaxyClustersRestoreGalaxyClusterIdHandler = defineHandler({
  param: z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['GalaxyCluster restored'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['GalaxyCluster restored'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/galaxy_clusters/restore/1'] })
      .exactOptional(),
  }),
})

export const postUsersInitiatePasswordResetUserIdFirstTimeResetHandler = defineHandler({
  param: z.object({ userId: UserIdSchema, firstTimeReset: z.enum(['0', '1']) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z
      .string()
      .meta({ examples: ['New credentials sent.'] })
      .exactOptional(),
  }),
})

export const deleteUsersTotpDeleteUserIdHandler = defineHandler({
  param: z.object({ userId: UserIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['User TOTP deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['User TOTP deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/users/totp_delete/1'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
})

export const postAdminUsersAddHandler = defineHandler({
  json: UserNoIdSchema,
  response: UserSchema,
})

export const putAdminUsersEditUserIdHandler = defineHandler({
  param: z.object({ userId: UserIdSchema }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteAdminUsersDeleteUserIdHandler = defineHandler({
  param: z.object({ userId: UserIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['User deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['User deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/admin/users/delete/1'] })
      .exactOptional(),
  }),
})

export const getAdminUsersHandler = defineHandler({ response: UserListSchema })

export const getAdminUsersViewUserIdHandler = defineHandler({
  param: z.object({ userId: UserIdSchema }),
  response: ExtendedUserSchema,
})

export const postAdminOrganisationsAddHandler = defineHandler({
  json: OrganisationNoIdSchema,
  response: OrganisationSchema,
})

export const putAdminOrganisationsEditOrganisationIdHandler = defineHandler({
  param: z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) }),
  json: z.object({
    name: OrganisationNameSchema.exactOptional(),
    type: OrganisationTypeSchema.exactOptional(),
    nationality: z.string().nullable().exactOptional(),
    sector: z.string().nullable().exactOptional(),
    contacts: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    local: z.boolean().nullable().exactOptional(),
    uuid: z.uuid().nullable().exactOptional(),
    restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
  }),
  response: OrganisationSchema,
})

export const deleteAdminOrganisationsDeleteOrganisationIdHandler = defineHandler({
  param: z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Organisation deleted'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Organisation deleted'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/admin/organisations/delete/1'] })
      .exactOptional(),
  }),
})

export const postAdminLogsHandler = defineHandler({
  json: z.object({
    page: PageSearchFilterSchema.exactOptional(),
    limit: LimitSearchFilterSchema.exactOptional(),
    id: LogIdSchema.exactOptional(),
    title: LogTitleSchema.exactOptional(),
    created: z
      .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
      .exactOptional(),
    model: ModelNameSchema.exactOptional(),
    model_id: ModelIdSchema.exactOptional(),
    action: LogActionTypeSchema.exactOptional(),
    user_id: UserIdSchema.exactOptional(),
    change: z
      .string()
      .meta({
        description: 'Text search for log change property',
        examples: ['%name () => (ORGNAME)%'],
      })
      .exactOptional(),
    email: z.email().exactOptional(),
    org: z
      .string()
      .meta({ description: 'Text search for log organisation name property', examples: ['ORG_%'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Text search for log change property', examples: ['%updated by User%'] })
      .exactOptional(),
    ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
  }),
  response: z.array(z.object({ Log: LogSchema.exactOptional() })),
})

export const getOrganisationsHandler = defineHandler({ response: OrganisationListSchema })

export const getOrganisationsViewOrganisationIdHandler = defineHandler({
  param: z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) }),
  response: OrganisationSchema,
})

export const postServersAddHandler = defineHandler({
  json: ServerNoIdSchema,
  response: z.object({ Server: ServerSchema.exactOptional() }),
})

export const putServersEditServerIdHandler = defineHandler({
  param: z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) }),
  json: ServerSchema,
  response: z.object({ Server: ServerSchema.exactOptional() }),
})

export const postServersDeleteServerIdHandler = defineHandler({
  param: z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Server deleted'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Server deleted'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/delete/1'] })
      .exactOptional(),
  }),
})

export const getServersHandler = defineHandler({ response: ServerListSchema })

export const getServersPullServerIdPullTechniqueHandler = defineHandler({
  param: z.object({
    serverId: z.union([ServerIdSchema, UUIDSchema]),
    pullTechnique: z.enum(['full', 'incremental', 'pull_relevant_clusters']),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/pull/1'] })
      .exactOptional(),
  }),
})

export const getServersPushServerIdPushTechniqueHandler = defineHandler({
  param: z.object({
    serverId: z.union([ServerIdSchema, UUIDSchema]),
    pushTechnique: z.enum(['full', 'incremental']),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/push/1'] })
      .exactOptional(),
  }),
})

export const getServersGetVersionHandler = defineHandler({
  response: z.object({
    version: z
      .string()
      .meta({ examples: ['2.4.142'] })
      .exactOptional(),
    perm_sync: z.boolean().nullable().exactOptional(),
    perm_sighting: z.boolean().nullable().exactOptional(),
    perm_galaxy_editor: z.boolean().nullable().exactOptional(),
    request_encoding: z.array(z.enum(['gzip', 'br'])).exactOptional(),
  }),
})

export const getServersGetPyMISPVersionHandler = defineHandler({
  response: z.object({
    version: z
      .string()
      .meta({ examples: ['2.4.142'] })
      .exactOptional(),
  }),
})

export const getServersServerSettingsHandler = defineHandler({
  response: z.object({
    version: z
      .object({
        current: z
          .string()
          .meta({ examples: ['v2.4.142'] })
          .exactOptional(),
        newest: z
          .string()
          .meta({ examples: ['v2.4.142'] })
          .exactOptional(),
        upToDate: z
          .string()
          .meta({ examples: ['same'] })
          .exactOptional(),
      })
      .exactOptional(),
    phpSettings: z
      .object({
        max_execution_time: PhpServerSettingSchema.exactOptional(),
        memory_limit: PhpServerSettingSchema.exactOptional(),
        upload_max_filesize: PhpServerSettingSchema.exactOptional(),
        post_max_size: PhpServerSettingSchema.exactOptional(),
      })
      .exactOptional(),
    gpgStatus: z
      .string()
      .meta({ examples: ['FAIL: Failed to load GnuPG'] })
      .exactOptional(),
    proxyStatus: z
      .string()
      .meta({ examples: ['not configured (so not tested)'] })
      .exactOptional(),
    zmqStatus: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    stix: z
      .object({
        operational: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        stix: ServerPackageVersionSchema.exactOptional(),
        cybox: ServerPackageVersionSchema.exactOptional(),
        mixbox: ServerPackageVersionSchema.exactOptional(),
        maec: ServerPackageVersionSchema.exactOptional(),
        stix2: ServerPackageVersionSchema.exactOptional(),
        pymisp: ServerPackageVersionSchema.exactOptional(),
      })
      .exactOptional(),
    moduleStatus: z
      .object({
        Enrichment: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        Import: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        Export: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        Cortex: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      })
      .exactOptional(),
    writeableDirs: z
      .object({})
      .meta({
        examples: [
          {
            '/tmp': 0,
            '/var/www/MISP/app/tmp': 0,
            '/var/www/MISP/app/files': 0,
            '/var/www/MISP/app/files/scripts/tmp': 0,
          },
        ],
      })
      .exactOptional(),
    writeableFiles: z
      .object({})
      .meta({
        examples: [{ '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 }],
      })
      .exactOptional(),
    readableFiles: z
      .object({})
      .meta({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] })
      .exactOptional(),
    dbDiagnostics: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    dbSchemaDiagnostics: z
      .object({
        dataSource: z
          .string()
          .meta({ examples: ['Database/Mysql'] })
          .exactOptional(),
        actual_db_version: z
          .string()
          .regex(/^\d+$/)
          .meta({ examples: ['68'] })
          .exactOptional(),
        checked_table_column: z
          .array(z.string().meta({ examples: ['column_name'] }))
          .exactOptional(),
        diagnostic: z.object({}).exactOptional(),
        diagnostic_index: z
          .union([
            z
              .object({})
              .meta({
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
            z.array(z.object({})).meta({ examples: [[]] }),
          ])
          .exactOptional(),
        expected_db_version: z
          .string()
          .regex(/^\d+$/)
          .meta({ examples: ['70'] })
          .exactOptional(),
        error: z.string().exactOptional(),
        update_locked: z.boolean().exactOptional(),
        remaining_lock_time: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        update_fail_number_reached: z.boolean().exactOptional(),
        indexes: z
          .object({})
          .meta({ examples: [{ admin_settings: { id: true, setting: false } }] })
          .exactOptional(),
        columnPerTable: z
          .object({})
          .meta({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] })
          .exactOptional(),
      })
      .exactOptional(),
    redisInfo: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    finalSettings: z.array(MispSettingSchema).exactOptional(),
    extensions: z
      .object({
        cli: z
          .object({
            phpversion: z
              .string()
              .meta({ examples: ['7.4.3'] })
              .exactOptional(),
          })
          .exactOptional(),
        extensions: z
          .object({})
          .meta({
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
          })
          .exactOptional(),
      })
      .exactOptional(),
    workers: z
      .object({
        cache: WorkersStatusSchema.exactOptional(),
        default: WorkersStatusSchema.exactOptional(),
        email: WorkersStatusSchema.exactOptional(),
        prio: WorkersStatusSchema.exactOptional(),
        update: WorkersStatusSchema.exactOptional(),
        scheduler: WorkersStatusSchema.exactOptional(),
        proc_accessible: z.boolean().exactOptional(),
        controls: z.boolean().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getServersGetWorkersHandler = defineHandler({
  response: z.object({
    cache: WorkersStatusSchema.exactOptional(),
    default: WorkersStatusSchema.exactOptional(),
    email: WorkersStatusSchema.exactOptional(),
    prio: WorkersStatusSchema.exactOptional(),
    update: WorkersStatusSchema.exactOptional(),
    scheduler: WorkersStatusSchema.exactOptional(),
    proc_accessible: z.boolean().exactOptional(),
    controls: z.boolean().exactOptional(),
  }),
})

export const postServersStartWorkerWorkerTypeHandler = defineHandler({
  param: z.object({
    workerType: z.enum(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Worker start signal sent'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Worker start signal sent'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/startWorker/email'] })
      .exactOptional(),
  }),
})

export const postServersStopWorkerWorkerPidHandler = defineHandler({
  param: z.object({ workerPid: z.string().regex(/^\d+$/) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Worker stop signal sent'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Worker stop signal sent'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/startWorker/1234'] })
      .exactOptional(),
  }),
})

export const postServersKillAllWorkersHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Killing workers.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Killing workers.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/killAllWorkers'] })
      .exactOptional(),
  }),
})

export const postServersRestartWorkersHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Restarting workers.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Restarting workers.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/restartWorkers'] })
      .exactOptional(),
  }),
})

export const postServersRestartDeadWorkersHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Restarting workers.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Restarting workers.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/restartDeadWorkers'] })
      .exactOptional(),
  }),
})

export const postServersUpdateHandler = defineHandler({
  response: z.object({
    results: z
      .array(
        z.union([
          UpdateServerResultItemSchema,
          z.string().meta({ examples: ['Update failed, you are not on branch'] }),
        ]),
      )
      .exactOptional(),
  }),
})

export const postServersUpdateJSONHandler = defineHandler({
  response: z.xor([
    z.object({
      Galaxy: z.object({}).nullable().exactOptional(),
      Noticelist: z.object({}).nullable().exactOptional(),
      Warninglist: z.object({}).nullable().exactOptional(),
      Taxonomy: z.object({}).nullable().exactOptional(),
      ObjectTemplate: z.object({}).nullable().exactOptional(),
      ObjectRelationship: z.object({}).nullable().exactOptional(),
    }),
    z.object({
      message: z
        .string()
        .meta({ examples: ['Server updateJSON job queued. Job ID: 181'] })
        .exactOptional(),
    }),
  ]),
})

export const postServersCacheHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Server caching job initiated.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Server caching job initiated.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/cache'] })
      .exactOptional(),
  }),
})

export const postServersCreateSyncHandler = defineHandler({
  response: z.object({
    Server: z
      .object({
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu'] })
          .exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey: AuthKeyRawSchema.exactOptional(),
        Organisation: z
          .object({
            name: OrganisationNameSchema.exactOptional(),
            uuid: UUIDSchema.exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getServersGetInstanceUUIDHandler = defineHandler({
  response: z.object({ uuid: UUIDSchema.exactOptional() }),
})

export const getServersGetSettingSettingNameHandler = defineHandler({
  param: z.object({ settingName: z.string().meta({ examples: ['MISP.background_jobs'] }) }),
  response: MispSettingSchema,
})

export const postServersServerSettingsEditSettingNameHandler = defineHandler({
  param: z.object({ settingName: z.string().meta({ examples: ['MISP.background_jobs'] }) }),
  json: z.object({
    value: z.union([z.string(), z.boolean(), z.number(), z.object({})]).exactOptional(),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Field updated'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Field updated'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/servers/serverSettingsEdit'] })
      .exactOptional(),
  }),
})

export const postServersImportHandler = defineHandler({
  json: z.object({
    name: ServerNameSchema.exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://misppriv.circl.lu'] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    authkey: AuthKeyRawSchema.exactOptional(),
    Organisation: z.object({ name: OrganisationNameSchema.exactOptional() }).exactOptional(),
  }),
  response: z.object({ Server: ServerSchema.exactOptional() }),
})

export const postSharingGroupsAddHandler = defineHandler({
  json: SharingGroupNoIdSchema,
  response: z.object({
    SharingGroup: SharingGroupSchema.exactOptional(),
    Organisation: OrganisationSchema.exactOptional(),
    SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
    SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
    editable: z.boolean().exactOptional(),
    deletable: z.boolean().exactOptional(),
  }),
})

export const postSharingGroupsEditSharingGroupIdHandler = defineHandler({
  param: z.object({
    sharingGroupId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  json: SharingGroupSchema,
  response: z.object({
    SharingGroup: SharingGroupSchema.exactOptional(),
    Organisation: OrganisationSchema.exactOptional(),
    SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
    SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
    editable: z.boolean().exactOptional(),
    deletable: z.boolean().exactOptional(),
  }),
})

export const deleteSharingGroupsDeleteSharingGroupIdHandler = defineHandler({
  param: z.object({
    sharingGroupId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['SharingGroup deleted'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['SharingGroup deleted'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_groups/delete/1'] })
      .exactOptional(),
  }),
})

export const getSharingGroupsHandler = defineHandler({
  response: z.object({ response: z.array(SharingGroupListItemSchema).exactOptional() }),
})

export const getSharingGroupsViewSharingGroupIdHandler = defineHandler({
  param: z.object({
    sharingGroupId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.object({
    SharingGroup: SharingGroupSchema.exactOptional(),
    Organisation: OrganisationSchema.exactOptional(),
    SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
    SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
    editable: z.boolean().exactOptional(),
    deletable: z.boolean().exactOptional(),
  }),
})

export const postSharingGroupsAddOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: z.object({
    sharingGroupId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
    organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Organisation added to the sharing group.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Organisation added to the sharing group.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_groups/addOrg'] })
      .exactOptional(),
  }),
})

export const postSharingGroupsRemoveOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: z.object({
    sharingGroupId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
    organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Organisation removed from the sharing group.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Organisation removed from the sharing group.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_groups/removeOrg'] })
      .exactOptional(),
  }),
})

export const postSharingGroupsAddServerSharingGroupIdServerIdHandler = defineHandler({
  param: z.object({
    sharingGroupId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
    serverId: z.union([ServerIdSchema, UUIDSchema]),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Server added to the sharing group.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Server added to the sharing group.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_groups/addServer'] })
      .exactOptional(),
  }),
})

export const postSharingGroupsRemoveServerSharingGroupServerIdServerIdHandler = defineHandler({
  param: z.object({
    sharingGroupServerId: SharingGroupServerIdSchema,
    serverId: z.union([ServerIdSchema, UUIDSchema]),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Server removed from the sharing group.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Server removed from the sharing group.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_groups/removeServer'] })
      .exactOptional(),
  }),
})

export const postSharingGroupBlueprintsAddHandler = defineHandler({
  json: SharingGroupBlueprintAddSchema,
  response: z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }),
})

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdHandler = defineHandler({
  param: z.object({
    sharingGroupBlueprintId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['SharingGroupBlueprint deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['SharingGroupBlueprint deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
      .exactOptional(),
  }),
})

export const postSharingGroupBlueprintsDetachSharingGroupBlueprintIdHandler = defineHandler({
  param: z.object({
    sharingGroupBlueprintId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Sharing group detached.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Sharing group detached.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
      .exactOptional(),
  }),
})

export const postSharingGroupBlueprintsEditSharingGroupBlueprintIdHandler = defineHandler({
  param: z.object({
    sharingGroupBlueprintId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  json: z.object({ SharingGroupBlueprint: SharingGroupBlueprintEditSchema.exactOptional() }),
  response: z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }),
})

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintIdHandler = defineHandler({
  param: z.object({
    sharingGroupBlueprintId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.object({
    saved: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        examples: [
          'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
        ],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        examples: [
          'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
        ],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
      .exactOptional(),
  }),
})

export const getSharingGroupBlueprintsIndexHandler = defineHandler({
  response: z.array(
    z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }),
  ),
})

export const getSharingGroupBlueprintsViewSharingGroupBlueprintIdHandler = defineHandler({
  param: z.object({
    sharingGroupBlueprintId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }),
})

export const getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdHandler = defineHandler({
  param: z.object({
    sharingGroupBlueprintId: z.union([
      z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
      UUIDSchema,
    ]),
  }),
  response: z.array(
    z.object({
      Organisation: z
        .object({
          id: OrganisationIdSchema.exactOptional(),
          uuid: UUIDSchema.exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Axiom'] })
            .exactOptional(),
          sector: z
            .string()
            .meta({ examples: ['Esports'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['Commercial'] })
            .exactOptional(),
          nationality: z
            .string()
            .meta({ examples: ['South Korea'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  ),
})

export const getFeedsHandler = defineHandler({
  response: z.array(z.object({ Feed: FeedSchema.exactOptional() })),
})

export const getFeedsViewFeedIdHandler = defineHandler({
  param: z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }),
  response: z.object({ Feed: FeedSchema.exactOptional() }),
})

export const postFeedsAddHandler = defineHandler({
  json: z.object({
    name: FeedNameSchema.exactOptional(),
    provider: FeedProviderSchema.exactOptional(),
    url: FeedUrlSchema.exactOptional(),
    rules: FeedRulesSchema.exactOptional(),
    enabled: FeedEnabledFlagSchema.exactOptional(),
    distribution: DistributionLevelIdSchema.exactOptional(),
    sharing_group_id: SharingGroupIdSchema.exactOptional(),
    tag_id: TagIdSchema.exactOptional(),
    source_format: FeedSourceFormatSchema.exactOptional(),
    fixed_event: FeedFixedEventSchema.exactOptional(),
    delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
    event_id: EventIdSchema.exactOptional(),
    publish: PublishedFlagSchema.exactOptional(),
    override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
    input_source: FeedInputSourceSchema.exactOptional(),
    delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
    lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
    headers: FeedHeadersSchema.exactOptional(),
    caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
    force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
    orgc_id: OrganisationIdSchema.exactOptional(),
  }),
  response: z.object({ Feed: FeedSchema.exactOptional() }),
})

export const putFeedsEditFeedIdHandler = defineHandler({
  param: z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }),
  json: z.object({
    id: FeedIdSchema.exactOptional(),
    name: FeedNameSchema.exactOptional(),
    provider: FeedProviderSchema.exactOptional(),
    url: FeedUrlSchema.exactOptional(),
    rules: FeedRulesSchema.exactOptional(),
    enabled: FeedEnabledFlagSchema.exactOptional(),
    distribution: DistributionLevelIdSchema.exactOptional(),
    sharing_group_id: SharingGroupIdSchema.exactOptional(),
    tag_id: TagIdSchema.exactOptional(),
    source_format: FeedSourceFormatSchema.exactOptional(),
    fixed_event: FeedFixedEventSchema.exactOptional(),
    delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
    event_id: EventIdSchema.exactOptional(),
    publish: PublishedFlagSchema.exactOptional(),
    override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
    input_source: FeedInputSourceSchema.exactOptional(),
    delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
    lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
    headers: FeedHeadersSchema.exactOptional(),
    caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
    force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
    orgc_id: OrganisationIdSchema.exactOptional(),
  }),
  response: z.object({ Feed: FeedSchema.exactOptional() }),
})

export const postFeedsEnableFeedIdHandler = defineHandler({
  param: z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }),
  response: z.object({
    name: z
      .string()
      .meta({ examples: ['Feed enabled.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Feed enabled.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/feeds/enable/1'] })
      .exactOptional(),
  }),
})

export const postFeedsDisableFeedIdHandler = defineHandler({
  param: z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }),
  response: z.object({
    name: z
      .string()
      .meta({ examples: ['Feed disabled.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Feed disabled.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/feeds/disable/1'] })
      .exactOptional(),
  }),
})

export const postFeedsCacheFeedsCacheFeedsScopeHandler = defineHandler({
  param: z.object({ cacheFeedsScope: z.enum(['all', 'csv', 'freetext']) }),
  response: z.object({
    name: z
      .string()
      .meta({ examples: ['Feed caching job initiated.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Feed caching job initiated.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/feeds/cacheFeed'] })
      .exactOptional(),
  }),
})

export const postFeedsFetchFromFeedFeedIdHandler = defineHandler({
  param: z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }),
  response: z.object({
    result: z
      .string()
      .meta({ examples: ['Pull queued for background execution.'] })
      .exactOptional(),
  }),
})

export const postFeedsFetchFromAllFeedsHandler = defineHandler({
  response: z.object({
    result: z
      .string()
      .meta({ examples: ['Pull queued for background execution.'] })
      .exactOptional(),
  }),
})

export const getWarninglistsHandler = defineHandler({
  response: z.object({
    Warninglists: z
      .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
      .exactOptional(),
  }),
})

export const postWarninglistsHandler = defineHandler({
  form: z.object({
    value: z
      .string()
      .nullable()
      .meta({
        description: 'Search term to be used to match warninglists name, description or type.',
      })
      .exactOptional(),
    enabled: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
  }),
  response: z.object({
    Warninglists: z
      .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
      .exactOptional(),
  }),
})

export const postWarninglistsToggleEnableHandler = defineHandler({
  form: z.object({
    id: z
      .union([
        WarninglistIdSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(WarninglistIdSchema),
        ),
      ])
      .exactOptional(),
    name: z
      .union([
        z.string().meta({ examples: ['%search term%'] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: ['%search term%'] })),
        ),
      ])
      .exactOptional(),
    enabled: z.stringbool().exactOptional(),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z
      .string()
      .meta({ examples: ['1 warninglist(s) disabled'] })
      .exactOptional(),
  }),
})

export const getWarninglistsViewWarninglistIdHandler = defineHandler({
  param: z.object({ warninglistId: WarninglistIdSchema }),
  response: z.object({ Warninglist: WarninglistSchema.exactOptional() }),
})

export const postWarninglistsCheckValueHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['10.128.0.2'] })),
  response: z
    .object({})
    .meta({
      examples: [{ '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] }],
    }),
})

export const postWarninglistsUpdateHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().nullable().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Successfully updated 1 warninglists.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Successfully updated 1 warninglists.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/warninglists/update'] })
      .exactOptional(),
  }),
})

export const getNoticelistsHandler = defineHandler({
  response: z.array(z.object({ Noticelist: NoticelistSchema.exactOptional() })),
})

export const getNoticelistsViewNoticelistIdHandler = defineHandler({
  param: z.object({ noticelistId: NoticelistIdSchema }),
  response: z.object({ Noticelist: NoticelistSchema.exactOptional() }),
})

export const postNoticelistsToggleEnableNoticelistIdHandler = defineHandler({
  param: z.object({ noticelistId: NoticelistIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Noticelist enabled.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Noticelist enabled.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/noticelists/toggleEnable/1'] })
      .exactOptional(),
  }),
})

export const postNoticelistsUpdateHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Successfully updated 1 noticelists.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Successfully updated 1 noticelists.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/noticelists/update'] })
      .exactOptional(),
  }),
})

export const postObjectsRestsearchHandler = defineHandler({
  json: ObjectRestSearchFilterSchema,
  response: z.object({ response: z.array(ObjectRestSearchListSchema).exactOptional() }),
})

export const postObjectsAddEventIdObjectTemplateIdHandler = defineHandler({
  param: z.object({
    eventId: z.union([EventIdSchema, UUIDSchema]),
    objectTemplateId: z.union([ObjectTemplateIdSchema, UUIDSchema]),
  }),
  json: z.object({
    Attribute: z
      .array(
        z.object({
          category: AttributeCategorySchema.exactOptional(),
          value: AttributeValueSchema.exactOptional(),
          to_ids: ToIDSSchema.exactOptional(),
          disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
          distribution: DistributionLevelIdSchema.exactOptional(),
          comment: AttributeCommentSchema.exactOptional(),
          object_relation: ObjectRelationSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  }),
  response: z.object({ Object: ObjectSchema.exactOptional() }),
})

export const getObjectsViewObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]) }),
  response: z.object({ Object: ExtendedObjectSchema.exactOptional() }),
})

export const deleteObjectsDeleteObjectIdHardDeleteHandler = defineHandler({
  param: z.object({
    objectId: z.union([ObjectIdSchema, UUIDSchema]),
    hardDelete: z.enum(['0', '1']),
  }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Object deleted'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Object deleted'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/objects/delete/1'] })
      .exactOptional(),
  }),
})

export const getSightingsIndexEventIdHandler = defineHandler({
  param: z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }),
  response: z.array(SightingSchema),
})

export const postSightingsAddHandler = defineHandler({
  json: z.object({
    values: z.array(AttributeValueSchema).exactOptional(),
    timestamp: NullableTimestampSchema.exactOptional(),
    filters: AttributeRestSearchFilterSchema.exactOptional(),
  }),
  response: SightingSchema,
})

export const postSightingsAddAttributeIdHandler = defineHandler({
  param: z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }),
  response: SightingSchema,
})

export const postSightingsDeleteSightingIdHandler = defineHandler({
  param: z.object({ sightingId: SightingIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Sighting successfully deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Sighting successfully deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/sightings/delete/1'] })
      .exactOptional(),
  }),
})

export const getTagsHandler = defineHandler({
  response: z.object({ Tag: TagListSchema.exactOptional() }),
})

export const getTagsViewTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  response: TagSchema,
})

export const postTagsAddHandler = defineHandler({ json: TagNoIdSchema, response: TagSchema })

export const postTagsDeleteTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  response: z.object({
    name: z
      .string()
      .meta({ examples: ['Tag deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Tag deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://misppriv.circl.lu/tags/delete/1'] })
      .exactOptional(),
  }),
})

export const postTagsEditTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  json: TagNoIdSchema,
  response: z.object({ Tag: TagSchema.exactOptional() }),
})

export const getTagsSearchTagSearchTermHandler = defineHandler({
  param: z.object({ tagSearchTerm: z.string().meta({ examples: ['%tlp%'] }) }),
  response: z.array(ExtendedTagSchema),
})

export const getAuthKeysHandler = defineHandler({
  response: z.array(
    z.object({
      AuthKey: AuthKeySchema.exactOptional(),
      User: z
        .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
        .exactOptional(),
    }),
  ),
})

export const postAuthKeysHandler = defineHandler({
  json: z.object({
    page: PageSearchFilterSchema.exactOptional(),
    limit: LimitSearchFilterSchema.exactOptional(),
    id: AuthKeyIdSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    authkey_start: z
      .string()
      .meta({ description: 'Search term matching the first 4 characters of the authkey' })
      .exactOptional(),
    authkey_end: z
      .string()
      .meta({ description: 'Search term matching the last 4 characters of the authkey' })
      .exactOptional(),
    created: DateRestSearchFilterSchema.exactOptional(),
    expiration: DateRestSearchFilterSchema.exactOptional(),
    read_only: IsReadOnlySchema.exactOptional(),
    user_id: UserIdSchema.exactOptional(),
    comment: z.string().exactOptional(),
    allowed_ips: z
      .string()
      .meta({
        description: 'Stringified JSON array of the IP addresses.',
        examples: ['["127.0.0.1","127.0.0.2"]'],
      })
      .exactOptional(),
    last_used: DateRestSearchFilterSchema.exactOptional(),
  }),
  response: z.array(
    z.object({
      AuthKey: AuthKeySchema.exactOptional(),
      User: z
        .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
        .exactOptional(),
    }),
  ),
})

export const postAuthKeysAddUserIdHandler = defineHandler({
  param: z.object({ userId: UserIdSchema }),
  json: z.object({
    uuid: UUIDSchema.exactOptional(),
    read_only: IsReadOnlySchema.exactOptional(),
    user_id: UserIdSchema.exactOptional(),
    comment: z.string().exactOptional(),
    allowed_ips: z
      .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
      .nullable()
      .exactOptional(),
  }),
  response: z.object({ AuthKey: AuthKeySchema.exactOptional() }),
})

export const getAuthKeysViewAuthKeyIdHandler = defineHandler({
  param: z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }),
  response: z.object({
    AuthKey: AuthKeySchema.exactOptional(),
    User: z
      .object({
        id: UserIdSchema.exactOptional(),
        org_id: OrganisationIdSchema.nullable().exactOptional(),
        email: z.email().nullable().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postAuthKeysEditAuthKeyIdHandler = defineHandler({
  param: z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }),
  json: z.object({
    read_only: IsReadOnlySchema.exactOptional(),
    comment: z.string().exactOptional(),
    allowed_ips: z
      .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
      .nullable()
      .exactOptional(),
  }),
  response: z.object({
    AuthKey: AuthKeySchema.exactOptional(),
    User: z
      .object({
        id: UserIdSchema.exactOptional(),
        org_id: OrganisationIdSchema.nullable().exactOptional(),
        email: z.email().nullable().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteAuthKeysDeleteAuthKeyIdHandler = defineHandler({
  param: z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['AuthKey deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['AuthKey deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/auth_keys/delete/1234'] })
      .exactOptional(),
  }),
})

export const getUserSettingsHandler = defineHandler({
  response: z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })),
})

export const postUserSettingsHandler = defineHandler({
  json: z.object({
    id: UserSettingIdSchema.exactOptional(),
    setting: UserSettingNameSchema.exactOptional(),
    user_id: UserIdSchema.exactOptional(),
  }),
  response: z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })),
})

export const getUserSettingsViewUserSettingIdHandler = defineHandler({
  param: z.object({ userSettingId: UserSettingIdSchema }),
  response: z.object({ UserSetting: UserSettingSchema.exactOptional() }),
})

export const postUserSettingsSetSettingUserIdUserSettingNameHandler = defineHandler({
  param: z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
  json: z.union([
    DashboardUserSettingSchema,
    PublishAlertFilterUserSettingSchema,
    DashboardAccessUserSettingSchema,
    HomepageUserSettingSchema,
    DefaultRestSearchParametersUserSettingSchema,
    TagNumericalValueOverrideUserSettingSchema,
    EventIndexHideColumnsUserSettingSchema,
  ]),
  response: z.object({ UserSetting: UserSettingSchema.exactOptional() }),
})

export const getUserSettingsGetSettingUserIdUserSettingNameHandler = defineHandler({
  param: z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
  response: z.object({ UserSetting: UserSettingSchema.exactOptional() }),
})

export const deleteUserSettingsDeleteUserSettingIdHandler = defineHandler({
  param: z.object({ userSettingId: UserSettingIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Setting deleted.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Setting deleted.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/user_settings/delete/1234'] })
      .exactOptional(),
  }),
})

export const getTaxonomiesHandler = defineHandler({
  response: z.array(
    z.object({
      Taxonomy: TaxonomySchema.exactOptional(),
      total_count: z
        .int()
        .meta({ description: 'Amount of related tags to this taxonomy.' })
        .exactOptional(),
      current_count: z
        .int()
        .meta({ description: 'Amount of active related tags to this taxonomy.' })
        .exactOptional(),
    }),
  ),
})

export const getTaxonomiesViewTaxonomyIdHandler = defineHandler({
  param: z.object({ taxonomyId: TaxonomyIdSchema }),
  response: z.object({
    Taxonomy: TaxonomySchema.exactOptional(),
    entries: z.array(TaxonomyEntrySchema).exactOptional(),
  }),
})

export const postTaxonomiesEnableTaxonomyIdHandler = defineHandler({
  param: z.object({ taxonomyId: TaxonomyIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Taxonomy enabled'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Taxonomy enabled'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/taxonomies/enable/1234'] })
      .exactOptional(),
  }),
})

export const postTaxonomiesDisableTaxonomyIdHandler = defineHandler({
  param: z.object({ taxonomyId: TaxonomyIdSchema }),
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Taxonomy disabled'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Taxonomy disabled'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/taxonomies/disabled/1234'] })
      .exactOptional(),
  }),
})

export const postTaxonomiesUpdateHandler = defineHandler({
  response: z.object({
    saved: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/taxonomies/update'] })
      .exactOptional(),
  }),
})

export const getTaxonomiesTaxonomyTagsTaxonomyIdHandler = defineHandler({
  param: z.object({ taxonomyId: TaxonomyIdSchema }),
  response: z.object({
    Taxonomy: TaxonomySchema.exactOptional(),
    entries: z.array(ExtendedTaxonomyEntrySchema).exactOptional(),
  }),
})

export const getTaxonomiesExportTaxonomyIdHandler = defineHandler({
  param: z.object({ taxonomyId: TaxonomyIdSchema }),
  response: z.object({
    namespace: TaxonomyNamespaceSchema.exactOptional(),
    description: TaxonomyDescriptionSchema.exactOptional(),
    version: z.int().exactOptional(),
    exclusive: z.boolean().exactOptional(),
    predicates: z.array(TaxonomyPredicateExportSchema).exactOptional(),
    values: z.array(TaxonomyValueExportSchema).exactOptional(),
  }),
})
