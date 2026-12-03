import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AnalystDataIDSchema = Type.String({
  ref: 'AnalystDataID',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type AnalystDataID = Static<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = Type.Union(
  [Type.Literal('Note'), Type.Literal('Opinion'), Type.Literal('Relationship')],
  { ref: 'AnalystDataType' },
)

export type AnalystDataType = Static<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = Type.Union(
  [
    Type.Literal('Attribute'),
    Type.Literal('Event'),
    Type.Literal('EventReport'),
    Type.Literal('GalaxyCluster'),
    Type.Literal('Galaxy'),
    Type.Literal('Object'),
    Type.Literal('Note'),
    Type.Literal('Opinion'),
    Type.Literal('Relationship'),
    Type.Literal('Organisation'),
    Type.Literal('SharingGroup'),
  ],
  { ref: 'AnalystObjectType' },
)

export type AnalystObjectType = Static<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = Type.String({
  ref: 'AnalystDataAuthors',
  examples: ['john.doe@admin.test'],
})

export type AnalystDataAuthors = Static<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = Type.String({
  ref: 'AnalystNoteNote',
  examples: ['Provide more context'],
})

export type AnalystNoteNote = Static<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = Type.String({
  ref: 'AnalystNoteLanguage',
  description: 'RFC5646 Language code',
  examples: ['fr-BE'],
})

export type AnalystNoteLanguage = Static<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = Type.Integer({
  ref: 'AnalystNoteOpinion',
  minimum: 0,
  maximum: 100,
  description:
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
  examples: [70],
})

export type AnalystNoteOpinion = Static<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  format: 'uuid',
  examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'],
})

export type UUID = Static<typeof UUIDSchema>

export const DistributionLevelIdSchema = Type.Union(
  [
    Type.Literal('0'),
    Type.Literal('1'),
    Type.Literal('2'),
    Type.Literal('3'),
    Type.Literal('4'),
    Type.Literal('5'),
  ],
  {
    ref: 'DistributionLevelId',
    description:
      'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
    examples: ['4'],
  },
)

export type DistributionLevelId = Static<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = Type.Union([
  Type.String({ ref: 'SharingGroupIntId', pattern: '^\\d+$|^$', maxLength: 10, examples: ['1'] }),
  Type.Null(),
])

export type SharingGroupIntId = Static<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = Type.Union([
  Type.String({ ref: 'SharingGroupUuidId', format: 'uuid' }),
  Type.Null(),
])

export type SharingGroupUuidId = Static<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = Type.Union(
  [SharingGroupIntIdSchema, SharingGroupUuidIdSchema],
  { ref: 'SharingGroupId' },
)

export type SharingGroupId = Static<typeof SharingGroupIdSchema>

export const IsLockedSchema = Type.Boolean({ ref: 'IsLocked' })

export type IsLocked = Static<typeof IsLockedSchema>

export const AnalystDataSchema = Type.Object(
  {
    uuid: Type.Optional(UUIDSchema),
    object_uuid: Type.Optional(UUIDSchema),
    object_type: Type.Optional(AnalystObjectTypeSchema),
    authors: Type.Optional(AnalystDataAuthorsSchema),
    org_uuid: Type.Optional(UUIDSchema),
    orgc_uuid: Type.Optional(UUIDSchema),
    created: Type.Optional(Type.String({ examples: ['2024-03-19 11:10:24'] })),
    modified: Type.Optional(Type.String({ examples: ['2024-03-19 11:10:24'] })),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    locked: Type.Optional(IsLockedSchema),
  },
  { ref: 'AnalystData' },
)

export type AnalystData = Static<typeof AnalystDataSchema>

export const AnalystNoteSchema = Type.Intersect(
  [
    Type.Object({
      note: Type.Optional(AnalystNoteNoteSchema),
      language: Type.Optional(AnalystNoteLanguageSchema),
      note_type_name: Type.Optional(Type.Literal('Note')),
    }),
    AnalystDataSchema,
  ],
  { ref: 'AnalystNote' },
)

export type AnalystNote = Static<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = Type.Intersect(
  [
    Type.Object({
      comment: Type.Optional(AnalystNoteNoteSchema),
      opinion: Type.Optional(AnalystNoteOpinionSchema),
      note_type_name: Type.Optional(Type.Literal('Opinion')),
    }),
    AnalystDataSchema,
  ],
  { ref: 'AnalystOpinion' },
)

export type AnalystOpinion = Static<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = Type.Intersect(
  [
    Type.Object({
      related_object_uuid: Type.Optional(UUIDSchema),
      related_object_type: Type.Optional(AnalystObjectTypeSchema),
      relationship_type: Type.Optional(Type.String({ examples: ['related-to'] })),
      note_type_name: Type.Optional(Type.Literal('Relationship')),
    }),
    AnalystDataSchema,
  ],
  { ref: 'AnalystRelationship' },
)

export type AnalystRelationship = Static<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = Type.Object(
  {
    Note: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
    Opinion: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
    Relationship: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
  },
  {
    ref: 'MinimalAnalystData',
    description: 'Minimal Analyst Data (notes, opinions and relationships).',
  },
)

export type MinimalAnalystData = Static<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = Type.Array(Type.Object({}), {
  ref: 'MinimalAnalystDataEmpty',
  maxItems: 0,
  description: 'Minimal Analyst Data',
})

export type MinimalAnalystDataEmpty = Static<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = Type.String({
  ref: 'AttributeId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type AttributeId = Static<typeof AttributeIdSchema>

export const AttributeTypeSchema = Type.Union(
  [
    Type.Literal('md5'),
    Type.Literal('sha1'),
    Type.Literal('sha256'),
    Type.Literal('filename'),
    Type.Literal('pdb'),
    Type.Literal('filename|md5'),
    Type.Literal('filename|sha1'),
    Type.Literal('filename|sha256'),
    Type.Literal('ip-src'),
    Type.Literal('ip-dst'),
    Type.Literal('hostname'),
    Type.Literal('domain'),
    Type.Literal('domain|ip'),
    Type.Literal('email'),
    Type.Literal('email-src'),
    Type.Literal('eppn'),
    Type.Literal('email-dst'),
    Type.Literal('email-subject'),
    Type.Literal('email-attachment'),
    Type.Literal('email-body'),
    Type.Literal('float'),
    Type.Literal('git-commit-id'),
    Type.Literal('url'),
    Type.Literal('http-method'),
    Type.Literal('user-agent'),
    Type.Literal('ja3-fingerprint-md5'),
    Type.Literal('jarm-fingerprint'),
    Type.Literal('favicon-mmh3'),
    Type.Literal('hassh-md5'),
    Type.Literal('hasshserver-md5'),
    Type.Literal('regkey'),
    Type.Literal('regkey|value'),
    Type.Literal('AS'),
    Type.Literal('snort'),
    Type.Literal('suricata'),
    Type.Literal('bro'),
    Type.Literal('zeek'),
    Type.Literal('community-id'),
    Type.Literal('pattern-in-file'),
    Type.Literal('pattern-in-traffic'),
    Type.Literal('pattern-in-memory'),
    Type.Literal('pattern-filename'),
    Type.Literal('pgp-public-key'),
    Type.Literal('pgp-private-key'),
    Type.Literal('yara'),
    Type.Literal('stix2-pattern'),
    Type.Literal('sigma'),
    Type.Literal('gene'),
    Type.Literal('kusto-query'),
    Type.Literal('mime-type'),
    Type.Literal('identity-card-number'),
    Type.Literal('cookie'),
    Type.Literal('vulnerability'),
    Type.Literal('cpe'),
    Type.Literal('weakness'),
    Type.Literal('attachment'),
    Type.Literal('malware-sample'),
    Type.Literal('link'),
    Type.Literal('comment'),
    Type.Literal('text'),
    Type.Literal('hex'),
    Type.Literal('other'),
    Type.Literal('named pipe'),
    Type.Literal('mutex'),
    Type.Literal('process-state'),
    Type.Literal('target-user'),
    Type.Literal('target-email'),
    Type.Literal('target-machine'),
    Type.Literal('target-org'),
    Type.Literal('target-location'),
    Type.Literal('target-external'),
    Type.Literal('btc'),
    Type.Literal('dash'),
    Type.Literal('xmr'),
    Type.Literal('iban'),
    Type.Literal('bic'),
    Type.Literal('bank-account-nr'),
    Type.Literal('aba-rtn'),
    Type.Literal('bin'),
    Type.Literal('cc-number'),
    Type.Literal('prtn'),
    Type.Literal('phone-number'),
    Type.Literal('threat-actor'),
    Type.Literal('campaign-name'),
    Type.Literal('campaign-id'),
    Type.Literal('malware-type'),
    Type.Literal('uri'),
    Type.Literal('authentihash'),
    Type.Literal('vhash'),
    Type.Literal('ssdeep'),
    Type.Literal('imphash'),
    Type.Literal('telfhash'),
    Type.Literal('pehash'),
    Type.Literal('impfuzzy'),
    Type.Literal('sha224'),
    Type.Literal('sha384'),
    Type.Literal('sha512'),
    Type.Literal('sha512/224'),
    Type.Literal('sha512/256'),
    Type.Literal('sha3-224'),
    Type.Literal('sha3-256'),
    Type.Literal('sha3-384'),
    Type.Literal('sha3-512'),
    Type.Literal('tlsh'),
    Type.Literal('cdhash'),
    Type.Literal('filename|authentihash'),
    Type.Literal('filename|vhash'),
    Type.Literal('filename|ssdeep'),
    Type.Literal('filename|imphash'),
    Type.Literal('filename|impfuzzy'),
    Type.Literal('filename|pehash'),
    Type.Literal('filename|sha224'),
    Type.Literal('filename|sha384'),
    Type.Literal('filename|sha512'),
    Type.Literal('filename|sha512/224'),
    Type.Literal('filename|sha512/256'),
    Type.Literal('filename|sha3-224'),
    Type.Literal('filename|sha3-256'),
    Type.Literal('filename|sha3-384'),
    Type.Literal('filename|sha3-512'),
    Type.Literal('filename|tlsh'),
    Type.Literal('windows-scheduled-task'),
    Type.Literal('windows-service-name'),
    Type.Literal('windows-service-displayname'),
    Type.Literal('whois-registrant-email'),
    Type.Literal('whois-registrant-phone'),
    Type.Literal('whois-registrant-name'),
    Type.Literal('whois-registrant-org'),
    Type.Literal('whois-registrar'),
    Type.Literal('whois-creation-date'),
    Type.Literal('x509-fingerprint-sha1'),
    Type.Literal('x509-fingerprint-md5'),
    Type.Literal('x509-fingerprint-sha256'),
    Type.Literal('dns-soa-email'),
    Type.Literal('size-in-bytes'),
    Type.Literal('counter'),
    Type.Literal('datetime'),
    Type.Literal('port'),
    Type.Literal('ip-dst|port'),
    Type.Literal('ip-src|port'),
    Type.Literal('hostname|port'),
    Type.Literal('mac-address'),
    Type.Literal('mac-eui-64'),
    Type.Literal('email-dst-display-name'),
    Type.Literal('email-src-display-name'),
    Type.Literal('email-header'),
    Type.Literal('email-reply-to'),
    Type.Literal('email-x-mailer'),
    Type.Literal('email-mime-boundary'),
    Type.Literal('email-thread-index'),
    Type.Literal('email-message-id'),
    Type.Literal('github-username'),
    Type.Literal('github-repository'),
    Type.Literal('github-organisation'),
    Type.Literal('jabber-id'),
    Type.Literal('twitter-id'),
    Type.Literal('dkim'),
    Type.Literal('dkim-signature'),
    Type.Literal('first-name'),
    Type.Literal('middle-name'),
    Type.Literal('last-name'),
    Type.Literal('full-name'),
    Type.Literal('date-of-birth'),
    Type.Literal('place-of-birth'),
    Type.Literal('gender'),
    Type.Literal('passport-number'),
    Type.Literal('passport-country'),
    Type.Literal('passport-expiration'),
    Type.Literal('redress-number'),
    Type.Literal('nationality'),
    Type.Literal('visa-number'),
    Type.Literal('issue-date-of-the-visa'),
    Type.Literal('primary-residence'),
    Type.Literal('country-of-residence'),
    Type.Literal('special-service-request'),
    Type.Literal('frequent-flyer-number'),
    Type.Literal('travel-details'),
    Type.Literal('payment-details'),
    Type.Literal('place-port-of-original-embarkation'),
    Type.Literal('place-port-of-clearance'),
    Type.Literal('place-port-of-onward-foreign-destination'),
    Type.Literal('passenger-name-record-locator-number'),
    Type.Literal('mobile-application-id'),
    Type.Literal('chrome-extension-id'),
    Type.Literal('edge-extension-id'),
    Type.Literal('cortex'),
    Type.Literal('boolean'),
    Type.Literal('anonymised'),
  ],
  { ref: 'AttributeType' },
)

export type AttributeType = Static<typeof AttributeTypeSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  maxLength: 131071,
  examples: ['127.0.0.1'],
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributeCategorySchema = Type.Union(
  [
    Type.Literal('Internal reference'),
    Type.Literal('Targeting data'),
    Type.Literal('Antivirus detection'),
    Type.Literal('Payload delivery'),
    Type.Literal('Artifacts dropped'),
    Type.Literal('Payload installation'),
    Type.Literal('Persistence mechanism'),
    Type.Literal('Network activity'),
    Type.Literal('Payload type'),
    Type.Literal('Attribution'),
    Type.Literal('External analysis'),
    Type.Literal('Financial fraud'),
    Type.Literal('Support Tool'),
    Type.Literal('Social network'),
    Type.Literal('Person'),
    Type.Literal('Other'),
  ],
  { ref: 'AttributeCategory' },
)

export type AttributeCategory = Static<typeof AttributeCategorySchema>

export const AttributeCommentSchema = Type.String({
  ref: 'AttributeComment',
  maxLength: 65535,
  examples: ['logged source ip'],
})

export type AttributeComment = Static<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = Static<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = Type.String({
  ref: 'AttributeAttachment',
  description: 'base64 representation of the attachment',
})

export type AttributeAttachment = Static<typeof AttributeAttachmentSchema>

export const EventIdSchema = Type.String({
  ref: 'EventId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type EventId = Static<typeof EventIdSchema>

export const ObjectIdSchema = Type.String({
  ref: 'ObjectId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type ObjectId = Static<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = Type.Union([
  Type.String({ ref: 'NullableObjectRelation', maxLength: 255, examples: ['sensor'] }),
  Type.Null(),
])

export type NullableObjectRelation = Static<typeof NullableObjectRelationSchema>

export const ToIDSSchema = Type.Optional(Type.Boolean({ ref: 'ToIDS', default: true }))

export type ToIDS = Static<typeof ToIDSSchema>

export const NullableTimestampSchema = Type.Optional(
  Type.Union([
    Type.String({
      ref: 'NullableTimestamp',
      pattern: '^\\d+$|^$',
      examples: ['1617875568'],
      default: '0',
    }),
    Type.Null(),
  ]),
)

export type NullableTimestamp = Static<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = Type.Optional(
  Type.Boolean({ ref: 'SoftDeletedFlag', default: false }),
)

export type SoftDeletedFlag = Static<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = Type.Optional(
  Type.Boolean({ ref: 'DisableCorrelationFlag', default: false }),
)

export type DisableCorrelationFlag = Static<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = Type.Optional(
  Type.Union([
    Type.String({
      ref: 'NullableMicroTimestamp',
      pattern: '^\\d+$|^$',
      examples: ['1581984000000000'],
      default: null,
    }),
    Type.Null(),
  ]),
)

export type NullableMicroTimestamp = Static<typeof NullableMicroTimestampSchema>

export const TagIdSchema = Type.String({
  ref: 'TagId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type TagId = Static<typeof TagIdSchema>

export const TagNameSchema = Type.String({
  ref: 'TagName',
  maxLength: 255,
  examples: ['tlp:white'],
})

export type TagName = Static<typeof TagNameSchema>

export const TagColourSchema = Type.String({
  ref: 'TagColour',
  maxLength: 7,
  examples: ['#ffffff'],
})

export type TagColour = Static<typeof TagColourSchema>

export const IsExportableSchema = Type.Optional(
  Type.Boolean({ ref: 'IsExportable', default: true }),
)

export type IsExportable = Static<typeof IsExportableSchema>

export const OrganisationIdSchema = Type.String({
  ref: 'OrganisationId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type OrganisationId = Static<typeof OrganisationIdSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type UserId = Static<typeof UserIdSchema>

export const HideTagFlagSchema = Type.Optional(Type.Boolean({ ref: 'HideTagFlag', default: false }))

export type HideTagFlag = Static<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = Type.Union([
  Type.String({ ref: 'TagNumericalValue', pattern: '^\\d+$', examples: ['12345'] }),
  Type.Null(),
])

export type TagNumericalValue = Static<typeof TagNumericalValueSchema>

export const IsGalaxySchema = Type.Optional(Type.Boolean({ ref: 'IsGalaxy', default: true }))

export type IsGalaxy = Static<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = Type.Optional(
  Type.Boolean({ ref: 'IsCustomGalaxy', default: true }),
)

export type IsCustomGalaxy = Static<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = Type.Optional(Type.Integer({ ref: 'IsInherited', default: 1 }))

export type IsInherited = Static<typeof IsInheritedSchema>

export const TagNoIdSchema = Type.Object(
  {
    name: Type.Optional(TagNameSchema),
    colour: Type.Optional(TagColourSchema),
    exportable: Type.Optional(IsExportableSchema),
    org_id: Type.Optional(OrganisationIdSchema),
    user_id: Type.Optional(UserIdSchema),
    hide_tag: Type.Optional(HideTagFlagSchema),
    numerical_value: Type.Optional(TagNumericalValueSchema),
    is_galaxy: Type.Optional(IsGalaxySchema),
    is_custom_galaxy: Type.Optional(IsCustomGalaxySchema),
    inherited: Type.Optional(IsInheritedSchema),
  },
  { ref: 'TagNoId' },
)

export type TagNoId = Static<typeof TagNoIdSchema>

export const TagSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(TagIdSchema) }), TagNoIdSchema],
  {
    ref: 'Tag',
    description:
      'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  },
)

export type Tag = Static<typeof TagSchema>

export const GalaxyIdSchema = Type.String({
  ref: 'GalaxyId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type GalaxyId = Static<typeof GalaxyIdSchema>

export const GalaxyNameSchema = Type.String({
  ref: 'GalaxyName',
  maxLength: 255,
  examples: ['Ransomware'],
})

export type GalaxyName = Static<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = Type.String({
  ref: 'GalaxyType',
  maxLength: 255,
  examples: ['ransomware'],
})

export type GalaxyType = Static<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = Type.String({
  ref: 'GalaxyDescription',
  maxLength: 65535,
  examples: ['Ransomware galaxy based on ...'],
})

export type GalaxyDescription = Static<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = Type.String({
  ref: 'GalaxyVersion',
  maxLength: 255,
  examples: ['1'],
})

export type GalaxyVersion = Static<typeof GalaxyVersionSchema>

export const IconSchema = Type.String({ ref: 'Icon', maxLength: 255, examples: ['globe'] })

export type Icon = Static<typeof IconSchema>

export const GalaxyNamespaceSchema = Type.String({
  ref: 'GalaxyNamespace',
  maxLength: 255,
  examples: ['misp'],
})

export type GalaxyNamespace = Static<typeof GalaxyNamespaceSchema>

export const GalaxySchema = Type.Object(
  {
    id: Type.Optional(GalaxyIdSchema),
    uuid: Type.Optional(UUIDSchema),
    name: Type.Optional(GalaxyNameSchema),
    type: Type.Optional(GalaxyTypeSchema),
    description: Type.Optional(GalaxyDescriptionSchema),
    version: Type.Optional(GalaxyVersionSchema),
    icon: Type.Optional(IconSchema),
    namespace: Type.Optional(GalaxyNamespaceSchema),
    kill_chain_order: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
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
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Galaxy' },
)

export type Galaxy = Static<typeof GalaxySchema>

export const AttributeNoIdSchema = Type.Object(
  {
    event_id: Type.Optional(EventIdSchema),
    object_id: Type.Optional(ObjectIdSchema),
    object_relation: Type.Optional(NullableObjectRelationSchema),
    category: Type.Optional(AttributeCategorySchema),
    type: Type.Optional(AttributeTypeSchema),
    value: Type.Optional(AttributeValueSchema),
    to_ids: Type.Optional(ToIDSSchema),
    uuid: Type.Optional(UUIDSchema),
    timestamp: Type.Optional(NullableTimestampSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    comment: Type.Optional(AttributeCommentSchema),
    deleted: Type.Optional(SoftDeletedFlagSchema),
    disable_correlation: Type.Optional(DisableCorrelationFlagSchema),
    first_seen: Type.Optional(
      Type.Union([NullableMicroTimestampSchema, Type.String({ format: 'date-time' })]),
    ),
    last_seen: Type.Optional(
      Type.Union([NullableMicroTimestampSchema, Type.String({ format: 'date-time' })]),
    ),
    Tag: Type.Optional(Type.Array(TagSchema)),
    Galaxy: Type.Optional(Type.Array(GalaxySchema)),
  },
  { ref: 'AttributeNoId' },
)

export type AttributeNoId = Static<typeof AttributeNoIdSchema>

export const AttributeSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(AttributeIdSchema) }), AttributeNoIdSchema],
  { ref: 'Attribute' },
)

export type Attribute = Static<typeof AttributeSchema>

export const DecayingModelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 10, examples: ['12345'] })),
    name: Type.Optional(Type.String({ maxLength: 255, examples: ['Phishing model'] })),
  },
  { ref: 'DecayingModel' },
)

export type DecayingModel = Static<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = Type.Object(
  {
    lifetime: Type.Optional(Type.Number({ examples: [3] })),
    decay_speed: Type.Optional(Type.Number({ examples: [2.3] })),
    threshold: Type.Optional(Type.Number({ examples: [30] })),
    default_base_score: Type.Optional(Type.Number({ examples: [80] })),
    base_score_config: Type.Optional(
      Type.Object(
        {},
        {
          examples: [
            {
              'estimative-language:confidence-in-analytic-judgment': 0.25,
              'estimative-language:likelihood-probability': 0.25,
              'phishing:psychological-acceptability': 0.25,
              'phishing:state': 0.2,
            },
          ],
        },
      ),
    ),
  },
  { ref: 'DecayingModelParameters' },
)

export type DecayingModelParameters = Static<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 10, examples: ['12345'] })),
    uuid: Type.Optional(UUIDSchema),
    name: Type.Optional(Type.String({ maxLength: 255, examples: ['Phishing model'] })),
    description: Type.Optional(
      Type.String({
        maxLength: 65535,
        examples: ['Simple model to rapidly decay phishing website.'],
      }),
    ),
    parameters: Type.Optional(DecayingModelParametersSchema),
    attribute_types: Type.Optional(Type.Array(AttributeTypeSchema)),
    org_id: Type.Optional(OrganisationIdSchema),
    enabled: Type.Optional(Type.Boolean()),
    all_orgs: Type.Optional(Type.Boolean()),
    ref: Type.Optional(Type.Array(Type.String({ examples: ['https://arxiv.org/abs/1902.03914'] }))),
    formula: Type.Optional(Type.Literal('Polynomial')),
    version: Type.Optional(Type.String({ examples: ['2'] })),
    default: Type.Optional(Type.Boolean()),
    isEditable: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'FullDecayingModel',
    description:
      'Present if the `includeFullModel` flag was set to *true* in the rest search request',
  },
)

export type FullDecayingModel = Static<typeof FullDecayingModelSchema>

export const DecayScoreSchema = Type.Object(
  {
    score: Type.Optional(Type.Number({ examples: [10.5] })),
    base_score: Type.Optional(Type.Number({ examples: [80] })),
    decayed: Type.Optional(Type.Boolean()),
    DecayingModel: Type.Optional(Type.Union([DecayingModelSchema, FullDecayingModelSchema])),
  },
  { ref: 'DecayScore' },
)

export type DecayScore = Static<typeof DecayScoreSchema>

export const DecayScoreListSchema = Type.Array(DecayScoreSchema, { ref: 'DecayScoreList' })

export type DecayScoreList = Static<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = Type.Intersect(
  [
    AttributeSchema,
    Type.Object({
      data: Type.Optional(AttributeAttachmentSchema),
      event_uuid: Type.Optional(UUIDSchema),
      decay_score: Type.Optional(DecayScoreListSchema),
    }),
  ],
  { ref: 'ExtendedAttribute' },
)

export type ExtendedAttribute = Static<typeof ExtendedAttributeSchema>

export const AttributeListSchema = Type.Array(AttributeSchema, { ref: 'AttributeList' })

export type AttributeList = Static<typeof AttributeListSchema>

export const EventInfoSchema = Type.String({
  ref: 'EventInfo',
  maxLength: 65535,
  examples: ['logged source ip'],
})

export type EventInfo = Static<typeof EventInfoSchema>

export const PublishedFlagSchema = Type.Optional(
  Type.Boolean({ ref: 'PublishedFlag', default: false }),
)

export type PublishedFlag = Static<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = Type.Union(
  [Type.Literal('0'), Type.Literal('1'), Type.Literal('2')],
  {
    ref: 'AnalysisLevelId',
    description:
      'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  },
)

export type AnalysisLevelId = Static<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = Type.String({
  ref: 'EventAttributeCount',
  pattern: '^\\d+$',
  examples: ['321'],
})

export type EventAttributeCount = Static<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = Type.Boolean({ ref: 'EventProposalEmailLock' })

export type EventProposalEmailLock = Static<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = Type.Union(
  [Type.Literal('1'), Type.Literal('2'), Type.Literal('3'), Type.Literal('4')],
  {
    ref: 'ThreatLevelId',
    description:
      'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  },
)

export type ThreatLevelId = Static<typeof ThreatLevelIdSchema>

export const TimestampSchema = Type.Optional(
  Type.String({ ref: 'Timestamp', pattern: '^\\d+$', examples: ['1617875568'], default: '0' }),
)

export type Timestamp = Static<typeof TimestampSchema>

export const ExtendsUUIDSchema = Type.Union([
  Type.String({
    ref: 'ExtendsUUID',
    maxLength: 36,
    examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'],
  }),
  Type.Null(),
])

export type ExtendsUUID = Static<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = Type.Object(
  {
    org_id: Type.Optional(OrganisationIdSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    info: Type.Optional(EventInfoSchema),
    orgc_id: Type.Optional(OrganisationIdSchema),
    uuid: Type.Optional(UUIDSchema),
    date: Type.Optional(Type.String({ examples: ['1991-01-15'] })),
    published: Type.Optional(PublishedFlagSchema),
    analysis: Type.Optional(AnalysisLevelIdSchema),
    attribute_count: Type.Optional(EventAttributeCountSchema),
    timestamp: Type.Optional(NullableTimestampSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    proposal_email_lock: Type.Optional(EventProposalEmailLockSchema),
    locked: Type.Optional(IsLockedSchema),
    threat_level_id: Type.Optional(ThreatLevelIdSchema),
    publish_timestamp: Type.Optional(TimestampSchema),
    sighting_timestamp: Type.Optional(TimestampSchema),
    disable_correlation: Type.Optional(DisableCorrelationFlagSchema),
    extends_uuid: Type.Optional(ExtendsUUIDSchema),
    event_creator_email: Type.Optional(Type.String({ format: 'email' })),
  },
  { ref: 'EventNoId' },
)

export type EventNoId = Static<typeof EventNoIdSchema>

export const EventSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(EventIdSchema) }), EventNoIdSchema],
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ObjectNameSchema = Type.String({
  ref: 'ObjectName',
  maxLength: 131071,
  examples: ['ail-leak'],
})

export type ObjectName = Static<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = Type.String({ ref: 'ObjectMetaCategory' })

export type ObjectMetaCategory = Static<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = Type.String({ ref: 'ObjectDescription' })

export type ObjectDescription = Static<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = Type.String({
  ref: 'ObjectTemplateVersion',
  pattern: '^\\d+$',
  examples: ['1'],
})

export type ObjectTemplateVersion = Static<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = Type.Object(
  {
    id: Type.Optional(ObjectIdSchema),
    name: Type.Optional(ObjectNameSchema),
    'meta-category': Type.Optional(ObjectMetaCategorySchema),
    description: Type.Optional(ObjectDescriptionSchema),
    template_uuid: Type.Optional(UUIDSchema),
    template_version: Type.Optional(ObjectTemplateVersionSchema),
    event_id: Type.Optional(EventIdSchema),
    uuid: Type.Optional(UUIDSchema),
    timestamp: Type.Optional(TimestampSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    comment: Type.Optional(Type.String()),
    deleted: Type.Optional(Type.Boolean()),
    first_seen: Type.Optional(
      Type.Union([NullableMicroTimestampSchema, Type.String({ format: 'date-time' })]),
    ),
    last_seen: Type.Optional(
      Type.Union([NullableMicroTimestampSchema, Type.String({ format: 'date-time' })]),
    ),
    Attribute: Type.Optional(Type.Array(AttributeSchema)),
  },
  { ref: 'Object' },
)

export type Object = Static<typeof ObjectSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = Type.Intersect(
  [
    ExtendedAttributeSchema,
    Type.Object({
      Event: Type.Optional(EventSchema),
      Object: Type.Optional(ObjectSchema),
      Tag: Type.Optional(TagListSchema),
    }),
  ],
  { ref: 'AttributeRestSearchListItem' },
)

export type AttributeRestSearchListItem = Static<typeof AttributeRestSearchListItemSchema>

export const AttributeRestSearchListSchema = Type.Array(AttributeRestSearchListItemSchema, {
  ref: 'AttributeRestSearchList',
})

export type AttributeRestSearchList = Static<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = Type.Object(
  {},
  {
    ref: 'AttributeStatisticsResponse',
    description:
      'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
    examples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]],
  },
)

export type AttributeStatisticsResponse = Static<typeof AttributeStatisticsResponseSchema>

export const DescribeAttributeTypesResponseSchema = Type.Object(
  {
    sane_defaults: Type.Optional(
      Type.Object(
        {},
        {
          examples: [
            {
              md5: { default_category: 'Payload delivery', to_ids: 1 },
              pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
            },
          ],
        },
      ),
    ),
    types: Type.Optional(Type.Array(AttributeTypeSchema)),
    categories: Type.Optional(Type.Array(AttributeCategorySchema)),
    category_type_mappings: Type.Optional(
      Type.Object(
        {},
        {
          examples: [
            {
              'Internal reference': ['text', 'link', 'comment', 'other'],
              'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
            },
          ],
        },
      ),
    ),
  },
  {
    ref: 'DescribeAttributeTypesResponse',
    description: 'Lists available attribute types, default categories and category-type mappings.',
  },
)

export type DescribeAttributeTypesResponse = Static<typeof DescribeAttributeTypesResponseSchema>

export const PageSearchFilterSchema = Type.Union([
  Type.Integer({ ref: 'PageSearchFilter', minimum: 1 }),
  Type.Null(),
])

export type PageSearchFilter = Static<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = Type.Union([
  Type.Integer({
    ref: 'LimitSearchFilter',
    minimum: 0,
    description:
      "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  }),
  Type.Null(),
])

export type LimitSearchFilter = Static<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = Type.String({
  ref: 'OrganisationName',
  maxLength: 255,
  examples: ['ORGNAME'],
})

export type OrganisationName = Static<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = Type.Union([
  Type.Array(Type.String({ examples: ['tlp:amber'] }), { ref: 'TagsRestSearchFilter' }),
  Type.Null(),
])

export type TagsRestSearchFilter = Static<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = Type.String({
  ref: 'SearchAllRestSearchFilter',
  description:
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
  examples: ['malware'],
})

export type SearchAllRestSearchFilter = Static<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = Type.Union([
  Type.String({
    ref: 'DateRestSearchFilter',
    description:
      'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  }),
  Type.Null(),
])

export type DateRestSearchFilter = Static<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = Type.Union([
  Type.Union([Type.Integer(), Type.String()], {
    ref: 'LastRestSearchFilter',
    description:
      'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  }),
  Type.Null(),
])

export type LastRestSearchFilter = Static<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = Type.Optional(
  Type.Boolean({
    ref: 'WithAttachmentsRestSearchFilter',
    description:
      'Extends the response with the base64 representation of the attachment, if there is one',
    default: false,
  }),
)

export type WithAttachmentsRestSearchFilter = Static<typeof WithAttachmentsRestSearchFilterSchema>

export const EnforceWarninglistRestSearchFilterSchema = Type.Union([
  Type.Boolean({
    ref: 'EnforceWarninglistRestSearchFilter',
    description: 'Should the warning list be enforced. Adds blocked field for matching attributes',
  }),
  Type.Null(),
])

export type EnforceWarninglistRestSearchFilter = Static<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = Type.Union([
  Type.Boolean({ ref: 'ToIDSRestSearchFlag' }),
  Type.Null(),
])

export type ToIDSRestSearchFlag = Static<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = Type.Optional(
  Type.Boolean({
    ref: 'SoftDeletedFlagValuesToInclude',
    description:
      'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
    default: false,
  }),
)

export type SoftDeletedFlagValuesToInclude = Static<typeof SoftDeletedFlagValuesToIncludeSchema>

export const SharingGroupIDRestSearchFilterSchema = Type.Union([
  Type.Any({
    ref: 'SharingGroupIDRestSearchFilter',
    description: 'Sharing group ID(s), either as single string or list of IDs',
  }),
  Type.Null(),
])

export type SharingGroupIDRestSearchFilter = Static<typeof SharingGroupIDRestSearchFilterSchema>

export const DecayingModelRestSearchFilterSchema = Type.String({
  ref: 'DecayingModelRestSearchFilter',
  description: 'Specify the decaying model from which the decaying score should be calculated',
})

export type DecayingModelRestSearchFilter = Static<typeof DecayingModelRestSearchFilterSchema>

export const DecayingModelScoreRestSearchFilterSchema = Type.String({
  ref: 'DecayingModelScoreRestSearchFilter',
  description: 'An alias to override on-the-fly the threshold of the decaying model',
})

export type DecayingModelScoreRestSearchFilter = Static<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'IncludeEventUUIDRestSearchFlag',
    description: 'Include matching eventUuids in the response',
    default: false,
  }),
)

export type IncludeEventUUIDRestSearchFlag = Static<typeof IncludeEventUUIDRestSearchFlagSchema>

export const IncludeEventTagsRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'IncludeEventTagsRestSearchFlag',
    description: 'Include tags of matching events in the response',
    default: false,
  }),
)

export type IncludeEventTagsRestSearchFlag = Static<typeof IncludeEventTagsRestSearchFlagSchema>

export const IncludeProposalsRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'IncludeProposalsRestSearchFlag',
    description: 'Include proposals of matching events in the response',
    default: false,
  }),
)

export type IncludeProposalsRestSearchFlag = Static<typeof IncludeProposalsRestSearchFlagSchema>

export const RequestedAttributesRestSearchFilterSchema = Type.Array(
  Type.String({ examples: ['id'] }),
  {
    ref: 'RequestedAttributesRestSearchFilter',
    description: 'List of properties that will be selected in the CSV export',
  },
)

export type RequestedAttributesRestSearchFilter = Static<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = Type.Union([
  Type.Boolean({
    ref: 'IncludeContextRestSearchFlag',
    description: 'Adds events context fields in the CSV export',
  }),
  Type.Null(),
])

export type IncludeContextRestSearchFlag = Static<typeof IncludeContextRestSearchFlagSchema>

export const HeaderlessRestSearchFlagSchema = Type.Union([
  Type.Boolean({
    ref: 'HeaderlessRestSearchFlag',
    description: 'Removes header in the CSV export',
  }),
  Type.Null(),
])

export type HeaderlessRestSearchFlag = Static<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = Type.Union([
  Type.Boolean({ ref: 'IncludeWarninglistHitsRestSearchFlag' }),
  Type.Null(),
])

export type IncludeWarninglistHitsRestSearchFlag = Static<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = Type.Union([
  Type.String({ ref: 'AttackGalaxyRestSearchFilter', examples: ['mitre-attack'] }),
  Type.Null(),
])

export type AttackGalaxyRestSearchFilter = Static<typeof AttackGalaxyRestSearchFilterSchema>

export const ObjectRelationRestSearchFilterSchema = Type.Union([
  Type.String({
    ref: 'ObjectRelationRestSearchFilter',
    description: 'Filter by the attribute object relation value',
    examples: ['filepath'],
  }),
  Type.Null(),
])

export type ObjectRelationRestSearchFilter = Static<typeof ObjectRelationRestSearchFilterSchema>

export const IncludeSightingDbRestSearchFlagSchema = Type.Union([
  Type.Boolean({
    ref: 'IncludeSightingDbRestSearchFlag',
    description: 'Extend response with Sightings DB results if the module is enabled',
  }),
  Type.Null(),
])

export type IncludeSightingDbRestSearchFlag = Static<typeof IncludeSightingDbRestSearchFlagSchema>

export const IncludeCorrelationsRestSearchFlagSchema = Type.Union([
  Type.Boolean({ ref: 'IncludeCorrelationsRestSearchFlag' }),
  Type.Null(),
])

export type IncludeCorrelationsRestSearchFlag = Static<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'IncludeDecayScoreRestSearchFlag',
    description: 'Include all enabled decaying score',
    default: false,
  }),
)

export type IncludeDecayScoreRestSearchFlag = Static<typeof IncludeDecayScoreRestSearchFlagSchema>

export const IncludeFullModelRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'IncludeFullModelRestSearchFlag',
    description: 'Include all model information of matching events in the response',
    default: false,
  }),
)

export type IncludeFullModelRestSearchFlag = Static<typeof IncludeFullModelRestSearchFlagSchema>

export const ExcludeDecayedRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'ExcludeDecayedRestSearchFlag',
    description: 'Should the decayed elements by excluded',
    default: false,
  }),
)

export type ExcludeDecayedRestSearchFlag = Static<typeof ExcludeDecayedRestSearchFlagSchema>

export const AttributesRestSearchReturnFormatSchema = Type.Union(
  [
    Type.Literal('json'),
    Type.Literal('xml'),
    Type.Literal('csv'),
    Type.Literal('text'),
    Type.Literal('stix'),
    Type.Literal('stix2'),
    Type.Literal('stix-json'),
    Type.Literal('hashes'),
    Type.Literal('cache'),
    Type.Literal('count'),
    Type.Literal('netfilter'),
    Type.Literal('opendata'),
    Type.Literal('openioc'),
    Type.Literal('rpz'),
    Type.Literal('snort'),
    Type.Literal('suricata'),
    Type.Literal('text'),
    Type.Literal('yara'),
    Type.Literal('yara-json'),
  ],
  { ref: 'AttributesRestSearchReturnFormat', description: 'Format of the response payload' },
)

export type AttributesRestSearchReturnFormat = Static<typeof AttributesRestSearchReturnFormatSchema>

export const AttributeRestSearchFilterSchema = Type.Object(
  {
    page: Type.Optional(PageSearchFilterSchema),
    limit: Type.Optional(LimitSearchFilterSchema),
    value: Type.Optional(AttributeValueSchema),
    value1: Type.Optional(AttributeValueSchema),
    value2: Type.Optional(AttributeValueSchema),
    type: Type.Optional(AttributeTypeSchema),
    category: Type.Optional(AttributeCategorySchema),
    org: Type.Optional(Type.Union([OrganisationIdSchema, OrganisationNameSchema])),
    tags: Type.Optional(TagsRestSearchFilterSchema),
    searchall: Type.Optional(SearchAllRestSearchFilterSchema),
    from: Type.Optional(DateRestSearchFilterSchema),
    to: Type.Optional(DateRestSearchFilterSchema),
    last: Type.Optional(LastRestSearchFilterSchema),
    eventid: Type.Optional(EventIdSchema),
    withAttachments: Type.Optional(WithAttachmentsRestSearchFilterSchema),
    uuid: Type.Optional(UUIDSchema),
    publish_timestamp: Type.Optional(TimestampSchema),
    published: Type.Optional(PublishedFlagSchema),
    timestamp: Type.Optional(TimestampSchema),
    attribute_timestamp: Type.Optional(TimestampSchema),
    enforceWarninglist: Type.Optional(EnforceWarninglistRestSearchFilterSchema),
    to_ids: Type.Optional(ToIDSRestSearchFlagSchema),
    deleted: Type.Optional(SoftDeletedFlagValuesToIncludeSchema),
    event_timestamp: Type.Optional(TimestampSchema),
    threat_level_id: Type.Optional(ThreatLevelIdSchema),
    eventinfo: Type.Optional(Type.String({ description: 'Quick event description' })),
    sharinggroup: Type.Optional(SharingGroupIDRestSearchFilterSchema),
    decayingModel: Type.Optional(DecayingModelRestSearchFilterSchema),
    score: Type.Optional(DecayingModelScoreRestSearchFilterSchema),
    first_seen: Type.Optional(
      Type.String({
        description:
          'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
      }),
    ),
    last_seen: Type.Optional(
      Type.String({
        description:
          'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
      }),
    ),
    includeEventUuid: Type.Optional(IncludeEventUUIDRestSearchFlagSchema),
    includeEventTags: Type.Optional(IncludeEventTagsRestSearchFlagSchema),
    includeProposals: Type.Optional(IncludeProposalsRestSearchFlagSchema),
    requested_attributes: Type.Optional(RequestedAttributesRestSearchFilterSchema),
    includeContext: Type.Optional(IncludeContextRestSearchFlagSchema),
    headerless: Type.Optional(HeaderlessRestSearchFlagSchema),
    includeWarninglistHits: Type.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
    attackGalaxy: Type.Optional(AttackGalaxyRestSearchFilterSchema),
    object_relation: Type.Optional(ObjectRelationRestSearchFilterSchema),
    includeSightings: Type.Optional(IncludeSightingDbRestSearchFlagSchema),
    includeCorrelations: Type.Optional(IncludeCorrelationsRestSearchFlagSchema),
    modelOverrides: Type.Optional(DecayingModelParametersSchema),
    includeDecayScore: Type.Optional(IncludeDecayScoreRestSearchFlagSchema),
    includeFullModel: Type.Optional(IncludeFullModelRestSearchFlagSchema),
    excludeDecayed: Type.Optional(ExcludeDecayedRestSearchFlagSchema),
    returnFormat: Type.Optional(AttributesRestSearchReturnFormatSchema),
  },
  { ref: 'AttributeRestSearchFilter' },
)

export type AttributeRestSearchFilter = Static<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = Type.Object(
  {
    id: Type.Optional(OrganisationIdSchema),
    name: Type.Optional(OrganisationNameSchema),
    uuid: Type.Optional(UUIDSchema),
  },
  { ref: 'EventOrganisation' },
)

export type EventOrganisation = Static<typeof EventOrganisationSchema>

export const EventTagIdSchema = Type.String({
  ref: 'EventTagId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type EventTagId = Static<typeof EventTagIdSchema>

export const IsLocalSchema = Type.Boolean({ ref: 'IsLocal' })

export type IsLocal = Static<typeof IsLocalSchema>

export const EventTagSchema = Type.Object(
  {
    id: Type.Optional(EventTagIdSchema),
    event_id: Type.Optional(EventIdSchema),
    tag_id: Type.Optional(TagIdSchema),
    local: Type.Optional(IsLocalSchema),
    Tag: Type.Optional(TagSchema),
  },
  { ref: 'EventTag' },
)

export type EventTag = Static<typeof EventTagSchema>

export const EventTagListSchema = Type.Array(EventTagSchema, { ref: 'EventTagList' })

export type EventTagList = Static<typeof EventTagListSchema>

export const EventReportIdSchema = Type.String({
  ref: 'EventReportId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type EventReportId = Static<typeof EventReportIdSchema>

export const EventReportNameSchema = Type.String({
  ref: 'EventReportName',
  maxLength: 65535,
  examples: ['Report of the incident'],
})

export type EventReportName = Static<typeof EventReportNameSchema>

export const EventReportValueSchema = Type.String({ ref: 'EventReportValue' })

export type EventReportValue = Static<typeof EventReportValueSchema>

export const EventReportNoIdSchema = Type.Object(
  {
    uuid: Type.Optional(UUIDSchema),
    event_id: Type.Optional(EventIdSchema),
    name: Type.Optional(EventReportNameSchema),
    content: Type.Optional(EventReportValueSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    timestamp: Type.Optional(NullableTimestampSchema),
    deleted: Type.Optional(SoftDeletedFlagSchema),
  },
  { ref: 'EventReportNoId' },
)

export type EventReportNoId = Static<typeof EventReportNoIdSchema>

export const EventReportSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(EventReportIdSchema) }), EventReportNoIdSchema],
  { ref: 'EventReport' },
)

export type EventReport = Static<typeof EventReportSchema>

export const FeedIdSchema = Type.String({
  ref: 'FeedId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['3'],
})

export type FeedId = Static<typeof FeedIdSchema>

export const FeedNameSchema = Type.String({
  ref: 'FeedName',
  maxLength: 255,
  examples: ['CIRCL OSINT Feed'],
})

export type FeedName = Static<typeof FeedNameSchema>

export const FeedProviderSchema = Type.String({ ref: 'FeedProvider', examples: ['CIRCL'] })

export type FeedProvider = Static<typeof FeedProviderSchema>

export const FeedUrlSchema = Type.String({
  ref: 'FeedUrl',
  examples: ['https://www.circl.lu/doc/misp/feed-osint'],
})

export type FeedUrl = Static<typeof FeedUrlSchema>

export const FeedRulesSchema = Type.Union([
  Type.String({
    ref: 'FeedRules',
    description: 'Stringified JSON filter rules.',
    examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
  }),
  Type.Null(),
])

export type FeedRules = Static<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = Type.Boolean({ ref: 'FeedEnabledFlag' })

export type FeedEnabledFlag = Static<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = Type.Boolean({ ref: 'IsDefault' })

export type IsDefault = Static<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = Type.Union(
  [Type.Literal('1'), Type.Literal('csv'), Type.Literal('freetext'), Type.Literal('misp')],
  { ref: 'FeedSourceFormat' },
)

export type FeedSourceFormat = Static<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = Type.Boolean({
  ref: 'FeedFixedEvent',
  description: 'target_event option might be considered',
})

export type FeedFixedEvent = Static<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = Type.Boolean({
  ref: 'FeedDeltaMergeFlag',
  description: 'Merge attributes (only add new attribute, remove revoked attributes)',
})

export type FeedDeltaMergeFlag = Static<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = Type.Boolean({
  ref: 'FeedOverrideIDSFlag',
  description: 'The IDS flags will be set to Off for this feed',
})

export type FeedOverrideIDSFlag = Static<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = Type.Union([
  Type.String({
    ref: 'FeedSettings',
    examples: [
      '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
    ],
  }),
  Type.Null(),
])

export type FeedSettings = Static<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = Type.Union([Type.Literal('local'), Type.Literal('network')], {
  ref: 'FeedInputSource',
  description:
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
})

export type FeedInputSource = Static<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = Type.Boolean({
  ref: 'FeedDeleteLocalFileFlag',
  description: 'The IDS flags will be set to Off for this feed',
})

export type FeedDeleteLocalFileFlag = Static<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = Type.Boolean({
  ref: 'FeedLookupVisibleFlag',
  description: 'The lookup will not be visible in the feed correlation',
})

export type FeedLookupVisibleFlag = Static<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = Type.Union([
  Type.String({
    ref: 'FeedHeaders',
    description: 'Headers to be passed with the requests. All separated by \n',
    examples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'],
  }),
  Type.Null(),
])

export type FeedHeaders = Static<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = Type.Boolean({
  ref: 'FeedCachingEnabledFlag',
  description: 'The feed is cached',
})

export type FeedCachingEnabledFlag = Static<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = Type.Boolean({
  ref: 'FeedForceToIDSFlag',
  description: 'The IDS flags will be set to On for this feed',
})

export type FeedForceToIDSFlag = Static<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = Type.Union([
  Type.Union([TimestampSchema, Type.Boolean()], { ref: 'FeedCacheTimestamp' }),
  Type.Null(),
])

export type FeedCacheTimestamp = Static<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = Type.Object(
  {
    name: Type.Optional(FeedNameSchema),
    provider: Type.Optional(FeedProviderSchema),
    url: Type.Optional(FeedUrlSchema),
    rules: Type.Optional(FeedRulesSchema),
    enabled: Type.Optional(FeedEnabledFlagSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    tag_id: Type.Optional(TagIdSchema),
    default: Type.Optional(IsDefaultSchema),
    source_format: Type.Optional(FeedSourceFormatSchema),
    fixed_event: Type.Optional(FeedFixedEventSchema),
    delta_merge: Type.Optional(FeedDeltaMergeFlagSchema),
    event_id: Type.Optional(EventIdSchema),
    publish: Type.Optional(PublishedFlagSchema),
    override_ids: Type.Optional(FeedOverrideIDSFlagSchema),
    settings: Type.Optional(FeedSettingsSchema),
    input_source: Type.Optional(FeedInputSourceSchema),
    delete_local_file: Type.Optional(FeedDeleteLocalFileFlagSchema),
    lookup_visible: Type.Optional(FeedLookupVisibleFlagSchema),
    headers: Type.Optional(FeedHeadersSchema),
    caching_enabled: Type.Optional(FeedCachingEnabledFlagSchema),
    force_to_ids: Type.Optional(FeedForceToIDSFlagSchema),
    orgc_id: Type.Optional(OrganisationIdSchema),
    cache_timestamp: Type.Optional(FeedCacheTimestampSchema),
  },
  { ref: 'FeedNoId' },
)

export type FeedNoId = Static<typeof FeedNoIdSchema>

export const FeedSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(FeedIdSchema) }), FeedNoIdSchema],
  { ref: 'Feed' },
)

export type Feed = Static<typeof FeedSchema>

export const ExtendedEventSchema = Type.Cyclic(
  {
    ExtendedEventSchema: Type.Intersect([
      EventSchema,
      Type.Object({
        Feed: Type.Optional(FeedSchema),
        Org: Type.Optional(EventOrganisationSchema),
        Orgc: Type.Optional(EventOrganisationSchema),
        Attribute: Type.Optional(AttributeListSchema),
        ShadowAttribute: Type.Optional(AttributeListSchema),
        RelatedEvent: Type.Optional(
          Type.Array(Type.Object({ Event: Type.Optional(Type.Ref('ExtendedEventSchema')) })),
        ),
        Galaxy: Type.Optional(Type.Array(GalaxySchema)),
        Object: Type.Optional(Type.Array(ObjectSchema)),
        EventReport: Type.Optional(Type.Array(EventReportSchema)),
        Tag: Type.Optional(TagListSchema),
      }),
    ]),
  },
  'ExtendedEventSchema',
  { ref: 'ExtendedEvent' },
)

export type ExtendedEvent = Static<typeof ExtendedEventSchema>

export const EditedEventSchema = Type.Object(
  {
    Event: Type.Optional(
      Type.Intersect([
        ExtendedEventSchema,
        Type.Object({
          event_creator_email: Type.Optional(Type.String({ format: 'email' })),
          Galaxy: Type.Optional(Type.Array(GalaxySchema)),
          Object: Type.Optional(Type.Array(ObjectSchema)),
          EventReport: Type.Optional(Type.Array(EventReportSchema)),
          Tag: Type.Optional(Type.Array(TagSchema)),
        }),
      ]),
    ),
  },
  { ref: 'EditedEvent' },
)

export type EditedEvent = Static<typeof EditedEventSchema>

export const SlimEventSchema = Type.Object(
  {
    id: EventIdSchema,
    timestamp: TimestampSchema,
    sighting_timestamp: TimestampSchema,
    published: PublishedFlagSchema,
    uuid: UUIDSchema,
    orgc_uuid: Type.Optional(UUIDSchema),
  },
  { ref: 'SlimEvent' },
)

export type SlimEvent = Static<typeof SlimEventSchema>

export const EventListSchema = Type.Array(EventSchema, { ref: 'EventList' })

export type EventList = Static<typeof EventListSchema>

export const ExtendedEventListSchema = Type.Array(ExtendedEventSchema, { ref: 'ExtendedEventList' })

export type ExtendedEventList = Static<typeof ExtendedEventListSchema>

export const SlimEventListSchema = Type.Array(SlimEventSchema, { ref: 'SlimEventList' })

export type SlimEventList = Static<typeof SlimEventListSchema>

export const EventRestSearchListSchema = Type.Array(
  Type.Object({ Event: Type.Optional(Type.Intersect([ExtendedEventSchema, SlimEventSchema])) }),
  { ref: 'EventRestSearchList' },
)

export type EventRestSearchList = Static<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = Type.String({
  ref: 'ObjectRelation',
  maxLength: 255,
  examples: ['sensor'],
})

export type ObjectRelation = Static<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({
      Event: Type.Optional(
        Type.Object({
          id: Type.Optional(EventIdSchema),
          info: Type.Optional(EventInfoSchema),
          org_id: Type.Optional(OrganisationIdSchema),
          orgc_id: Type.Optional(OrganisationIdSchema),
        }),
      ),
    }),
  ],
  { ref: 'ExtendedObject' },
)

export type ExtendedObject = Static<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = Type.String({
  ref: 'ObjectTemplateId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type ObjectTemplateId = Static<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = Type.Object(
  { Object: Type.Optional(ObjectSchema) },
  { ref: 'ObjectRestSearchList' },
)

export type ObjectRestSearchList = Static<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = Type.Optional(
  Type.Boolean({
    ref: 'IncludeAllTagsRestSearchFilter',
    description: 'Include also exportable tags',
    default: false,
  }),
)

export type IncludeAllTagsRestSearchFilter = Static<typeof IncludeAllTagsRestSearchFilterSchema>

export const AllowProposalBlockingRestSearchFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'AllowProposalBlockingRestSearchFlag',
    description:
      'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
    default: false,
  }),
)

export type AllowProposalBlockingRestSearchFlag = Static<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = Type.Union([
  Type.Boolean({
    ref: 'MetadataRestSearchFilter',
    description:
      'Will only return the metadata of the given query scope, contained data is omitted.',
  }),
  Type.Null(),
])

export type MetadataRestSearchFilter = Static<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = Type.Literal('json', {
  ref: 'ObjectsRestSearchReturnFormat',
  description: 'Format of the response payload',
})

export type ObjectsRestSearchReturnFormat = Static<typeof ObjectsRestSearchReturnFormatSchema>

export const ObjectRestSearchFilterSchema = Type.Object(
  {
    page: Type.Optional(PageSearchFilterSchema),
    limit: Type.Optional(LimitSearchFilterSchema),
    quickFilter: Type.Optional(SearchAllRestSearchFilterSchema),
    searchall: Type.Optional(SearchAllRestSearchFilterSchema),
    timestamp: Type.Optional(TimestampSchema),
    object_name: Type.Optional(ObjectNameSchema),
    object_template_uuid: Type.Optional(UUIDSchema),
    object_template_version: Type.Optional(ObjectTemplateVersionSchema),
    eventid: Type.Optional(EventIdSchema),
    eventinfo: Type.Optional(EventInfoSchema),
    ignore: Type.Optional(
      Type.Boolean({
        description: 'If true matches both true and false values for `to_ids` and `published`',
        default: false,
      }),
    ),
    from: Type.Optional(DateRestSearchFilterSchema),
    to: Type.Optional(DateRestSearchFilterSchema),
    date: Type.Optional(DateRestSearchFilterSchema),
    tags: Type.Optional(TagsRestSearchFilterSchema),
    last: Type.Optional(LastRestSearchFilterSchema),
    event_timestamp: Type.Optional(TimestampSchema),
    publish_timestamp: Type.Optional(TimestampSchema),
    org: Type.Optional(Type.Union([OrganisationIdSchema, OrganisationNameSchema])),
    uuid: Type.Optional(UUIDSchema),
    value: Type.Optional(AttributeValueSchema),
    type: Type.Optional(AttributeTypeSchema),
    category: Type.Optional(AttributeCategorySchema),
    object_relation: Type.Optional(ObjectRelationRestSearchFilterSchema),
    attribute_timestamp: Type.Optional(TimestampSchema),
    first_seen: Type.Optional(NullableMicroTimestampSchema),
    last_seen: Type.Optional(NullableMicroTimestampSchema),
    comment: Type.Optional(AttributeCommentSchema),
    to_ids: Type.Optional(ToIDSRestSearchFlagSchema),
    published: Type.Optional(PublishedFlagSchema),
    deleted: Type.Optional(SoftDeletedFlagSchema),
    withAttachments: Type.Optional(WithAttachmentsRestSearchFilterSchema),
    enforceWarninglist: Type.Optional(EnforceWarninglistRestSearchFilterSchema),
    includeAllTags: Type.Optional(IncludeAllTagsRestSearchFilterSchema),
    includeEventUuid: Type.Optional(IncludeEventUUIDRestSearchFlagSchema),
    include_event_uuid: Type.Optional(IncludeEventUUIDRestSearchFlagSchema),
    includeEventTags: Type.Optional(IncludeEventTagsRestSearchFlagSchema),
    includeProposals: Type.Optional(IncludeProposalsRestSearchFlagSchema),
    includeWarninglistHits: Type.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
    includeContext: Type.Optional(IncludeContextRestSearchFlagSchema),
    includeSightings: Type.Optional(IncludeContextRestSearchFlagSchema),
    includeSightingdb: Type.Optional(IncludeSightingDbRestSearchFlagSchema),
    includeCorrelations: Type.Optional(IncludeCorrelationsRestSearchFlagSchema),
    includeDecayScore: Type.Optional(IncludeDecayScoreRestSearchFlagSchema),
    includeFullModel: Type.Optional(IncludeFullModelRestSearchFlagSchema),
    allow_proposal_blocking: Type.Optional(AllowProposalBlockingRestSearchFlagSchema),
    metadata: Type.Optional(MetadataRestSearchFilterSchema),
    attackGalaxy: Type.Optional(AttackGalaxyRestSearchFilterSchema),
    excludeDecayed: Type.Optional(ExcludeDecayedRestSearchFlagSchema),
    decayingModel: Type.Optional(DecayingModelRestSearchFilterSchema),
    modelOverrides: Type.Optional(DecayingModelParametersSchema),
    score: Type.Optional(DecayingModelScoreRestSearchFilterSchema),
    returnFormat: Type.Optional(ObjectsRestSearchReturnFormatSchema),
  },
  { ref: 'ObjectRestSearchFilter' },
)

export type ObjectRestSearchFilter = Static<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = Type.String({
  ref: 'SightingId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type SightingId = Static<typeof SightingIdSchema>

export const SightingSchema = Type.Object(
  {
    id: Type.Optional(SightingIdSchema),
    attribute_id: Type.Optional(AttributeIdSchema),
    event_id: Type.Optional(EventIdSchema),
    org_id: Type.Optional(OrganisationIdSchema),
    date_sighting: Type.Optional(TimestampSchema),
    uuid: Type.Optional(UUIDSchema),
    source: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    attribute_uuid: Type.Optional(UUIDSchema),
    Organisation: Type.Optional(
      Type.Object({
        id: Type.Optional(OrganisationIdSchema),
        uuid: Type.Optional(UUIDSchema),
        name: Type.Optional(OrganisationNameSchema),
      }),
    ),
  },
  { ref: 'Sighting' },
)

export type Sighting = Static<typeof SightingSchema>

export const GalaxyClusterIdSchema = Type.String({
  ref: 'GalaxyClusterId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type GalaxyClusterId = Static<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = Type.String({
  ref: 'GalaxyClusterValue',
  maxLength: 65535,
  examples: ['Brute Force - T1110'],
})

export type GalaxyClusterValue = Static<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = Type.String({
  ref: 'GalaxyClusterType',
  maxLength: 255,
  examples: ['mitre-enterprise-attack-attack-pattern'],
})

export type GalaxyClusterType = Static<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = Type.String({
  ref: 'GalaxyClusterDescription',
  maxLength: 65535,
  examples: [
    'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
  ],
})

export type GalaxyClusterDescription = Static<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = Type.String({
  ref: 'GalaxyClusterSource',
  maxLength: 255,
  examples: ['https://github.com/mitre/cti'],
})

export type GalaxyClusterSource = Static<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = Type.Array(Type.String({ examples: ['MITRE'] }), {
  ref: 'GalaxyClusterAuthors',
})

export type GalaxyClusterAuthors = Static<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = Type.Union([
  Type.String({ ref: 'GalaxyClusterVersion', maxLength: 255, examples: ['1'] }),
  Type.Null(),
])

export type GalaxyClusterVersion = Static<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = Type.String({
  ref: 'GalaxyElementId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type GalaxyElementId = Static<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = Type.String({
  ref: 'GalaxyElementKey',
  maxLength: 255,
  examples: ['categories'],
})

export type GalaxyElementKey = Static<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = Type.String({
  ref: 'GalaxyElementValue',
  maxLength: 65535,
  examples: ['Military'],
})

export type GalaxyElementValue = Static<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = Type.Object(
  {
    id: Type.Optional(GalaxyElementIdSchema),
    galaxy_cluster_id: Type.Optional(GalaxyClusterIdSchema),
    key: Type.Optional(GalaxyElementKeySchema),
    value: Type.Optional(GalaxyElementValueSchema),
  },
  { ref: 'GalaxyElement' },
)

export type GalaxyElement = Static<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = Type.Array(GalaxyElementSchema, { ref: 'GalaxyElementList' })

export type GalaxyElementList = Static<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = Type.Array(GalaxyElementSchema, {
  ref: 'GalaxyClusterRelationList',
})

export type GalaxyClusterRelationList = Static<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = Type.Object(
  {
    uuid: Type.Optional(UUIDSchema),
    collection_uuid: Type.Optional(UUIDSchema),
    type: Type.Optional(GalaxyClusterTypeSchema),
    value: Type.Optional(GalaxyClusterValueSchema),
    tag_name: Type.Optional(TagNameSchema),
    description: Type.Optional(GalaxyClusterDescriptionSchema),
    galaxy_id: Type.Optional(GalaxyIdSchema),
    source: Type.Optional(GalaxyClusterSourceSchema),
    authors: Type.Optional(GalaxyClusterAuthorsSchema),
    version: Type.Optional(GalaxyClusterVersionSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    org_id: Type.Optional(OrganisationIdSchema),
    orgc_id: Type.Optional(OrganisationIdSchema),
    default: Type.Optional(IsDefaultSchema),
    locked: Type.Optional(IsLockedSchema),
    extends_uuid: Type.Optional(ExtendsUUIDSchema),
    extends_version: Type.Optional(GalaxyClusterVersionSchema),
    published: Type.Optional(PublishedFlagSchema),
    deleted: Type.Optional(SoftDeletedFlagSchema),
    GalaxyElement: Type.Optional(Type.Array(GalaxyElementSchema)),
  },
  { ref: 'GalaxyClusterNoId' },
)

export type GalaxyClusterNoId = Static<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = Type.Intersect(
  [
    GalaxyClusterNoIdSchema,
    Type.Object({ Galaxy: Type.Optional(Type.Object({ uuid: Type.Optional(UUIDSchema) })) }),
  ],
  { ref: 'GalaxyClusterNoIdWithGalaxy' },
)

export type GalaxyClusterNoIdWithGalaxy = Static<typeof GalaxyClusterNoIdWithGalaxySchema>

export const GalaxyClusterSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(GalaxyClusterIdSchema) }), GalaxyClusterNoIdSchema],
  {
    ref: 'GalaxyCluster',
    description:
      'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  },
)

export type GalaxyCluster = Static<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = Type.Union([
  Type.String({ ref: 'OrganisationType', maxLength: 255, examples: ['ADMIN'] }),
  Type.Null(),
])

export type OrganisationType = Static<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = Type.Object(
  {
    name: Type.Optional(OrganisationNameSchema),
    date_created: Type.Optional(Type.String({ examples: ['2021-06-14 14:29:19'] })),
    date_modified: Type.Optional(Type.String({ examples: ['2021-06-14 14:29:19'] })),
    description: Type.Optional(Type.String()),
    type: Type.Optional(OrganisationTypeSchema),
    nationality: Type.Optional(Type.String()),
    sector: Type.Optional(Type.String()),
    created_by: Type.Optional(UserIdSchema),
    uuid: Type.Optional(Type.String()),
    contacts: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    local: Type.Optional(Type.Boolean()),
    restricted_to_domain: Type.Optional(Type.Array(Type.String())),
    landingpage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user_count: Type.Optional(
      Type.Union([Type.String({ pattern: '^\\d+$', examples: ['3'] }), Type.Null()]),
    ),
    created_by_email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'OrganisationNoId' },
)

export type OrganisationNoId = Static<typeof OrganisationNoIdSchema>

export const OrganisationSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(OrganisationIdSchema) }), OrganisationNoIdSchema],
  { ref: 'Organisation' },
)

export type Organisation = Static<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = Type.Intersect(
  [
    GalaxyClusterSchema,
    Type.Object({
      Galaxy: Type.Optional(GalaxySchema),
      GalaxyClusterRelation: Type.Optional(GalaxyClusterRelationListSchema),
      Org: Type.Optional(OrganisationSchema),
      Orgc: Type.Optional(OrganisationSchema),
      tag_count: Type.Optional(Type.Integer()),
      tag_id: Type.Optional(TagIdSchema),
    }),
  ],
  { ref: 'ExtendedGalaxyCluster', description: "A galaxy cluster with all it's details." },
)

export type ExtendedGalaxyCluster = Static<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = Type.Object({
  Galaxy: Type.Optional(GalaxySchema),
  GalaxyCluster: Type.Optional(Type.Array(GalaxyClusterSchema)),
})

export type ExtendedGalaxy = Static<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = Type.Object(
  {
    name: Type.Optional(GalaxyNameSchema),
    type: Type.Optional(GalaxyTypeSchema),
    authors: Type.Optional(GalaxyClusterAuthorsSchema),
    version: Type.Optional(Type.Union([Type.Boolean(), GalaxyClusterVersionSchema])),
    uuid: Type.Optional(UUIDSchema),
    source: Type.Optional(GalaxyClusterSourceSchema),
    values: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(GalaxyClusterDescriptionSchema),
          uuid: Type.Optional(UUIDSchema),
          value: Type.Optional(GalaxyClusterValueSchema),
          extends_uuid: Type.Optional(ExtendsUUIDSchema),
          extends_Version: Type.Optional(GalaxyClusterVersionSchema),
          meta: Type.Optional(
            Type.Object(
              {},
              {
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
              },
            ),
          ),
        }),
      ),
    ),
  },
  {
    ref: 'GalaxyMispFormat',
    description: 'Galaxy and clusters representation in misp-galaxy format.',
  },
)

export type GalaxyMispFormat = Static<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = Type.String({
  ref: 'GalaxyValueSearchFilter',
  description:
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
  examples: ['botnet'],
})

export type GalaxyValueSearchFilter = Static<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = Type.Object(
  { GalaxyCluster: Type.Optional(GalaxyClusterNoIdWithGalaxySchema) },
  { ref: 'ImportGalaxyClusterItem' },
)

export type ImportGalaxyClusterItem = Static<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = Type.String({
  ref: 'TagCollectionId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type TagCollectionId = Static<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = Type.String({
  ref: 'TaxonomyId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type TaxonomyId = Static<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = Type.String({ ref: 'TaxonomyNamespace', examples: ['tlp'] })

export type TaxonomyNamespace = Static<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = Type.String({
  ref: 'TaxonomyDescription',
  examples: [
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
  ],
})

export type TaxonomyDescription = Static<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = Type.String({
  ref: 'TaxonomyVersion',
  pattern: '^\\d+$',
  examples: ['5'],
})

export type TaxonomyVersion = Static<typeof TaxonomyVersionSchema>

export const TaxonomySchema = Type.Object(
  {
    id: Type.Optional(TaxonomyIdSchema),
    namespace: Type.Optional(TaxonomyNamespaceSchema),
    description: Type.Optional(TaxonomyDescriptionSchema),
    version: Type.Optional(TaxonomyVersionSchema),
    enabled: Type.Optional(Type.Boolean()),
    exclusive: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'Taxonomy' },
)

export type Taxonomy = Static<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = Type.String({
  ref: 'TaxonomyPredicateId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type TaxonomyPredicateId = Static<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = Type.String({
  ref: 'TaxonomyPredicateValue',
  examples: ['white'],
})

export type TaxonomyPredicateValue = Static<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = Type.String({
  ref: 'TaxonomyPredicateExpanded',
  examples: ['(TLP:WHITE) Information can be shared publicly in accordance with the law.'],
})

export type TaxonomyPredicateExpanded = Static<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = Type.String({
  ref: 'TaxonomyPredicateDescription',
  examples: [
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
  ],
})

export type TaxonomyPredicateDescription = Static<typeof TaxonomyPredicateDescriptionSchema>

export const TaxonomyPredicateSchema = Type.Object(
  {
    id: Type.Optional(TaxonomyPredicateIdSchema),
    taxonomy_id: Type.Optional(TaxonomyIdSchema),
    value: Type.Optional(TaxonomyPredicateValueSchema),
    expanded: Type.Optional(TaxonomyPredicateExpandedSchema),
    colour: Type.Optional(Type.String({ examples: ['#ffffff'] })),
    description: Type.Optional(TaxonomyPredicateDescriptionSchema),
    exclusive: Type.Optional(Type.Boolean()),
    numerical_value: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'TaxonomyPredicate' },
)

export type TaxonomyPredicate = Static<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = Type.Object(
  {
    Tag: Type.Optional(TagSchema),
    Taxonomy: Type.Optional(TaxonomySchema),
    TaxonomyPredicate: Type.Optional(TaxonomyPredicateSchema),
    GalaxyCluster: Type.Optional(GalaxyClusterSchema),
  },
  { ref: 'ExtendedTag' },
)

export type ExtendedTag = Static<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = Type.Object(
  {
    value: Type.Optional(TaxonomyPredicateValueSchema),
    expanded: Type.Optional(TaxonomyPredicateExpandedSchema),
  },
  { ref: 'TaxonomyPredicateExport' },
)

export type TaxonomyPredicateExport = Static<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ examples: ['spam'] })),
    expanded: Type.Optional(Type.String({ examples: ['spam'] })),
    description: Type.Optional(
      Type.String({
        examples: [
          'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
        ],
      }),
    ),
  },
  { ref: 'TaxonomyEntryExport' },
)

export type TaxonomyEntryExport = Static<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = Type.Object(
  {
    predicate: Type.Optional(TaxonomyPredicateValueSchema),
    entry: Type.Optional(Type.Array(TaxonomyEntryExportSchema)),
  },
  { ref: 'TaxonomyValueExport' },
)

export type TaxonomyValueExport = Static<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = Type.Object(
  {
    tag: Type.Optional(TagNameSchema),
    expanded: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    exclusive_predicate: Type.Optional(Type.Boolean()),
    existing_tag: Type.Optional(Type.Boolean()),
  },
  { ref: 'TaxonomyEntry' },
)

export type TaxonomyEntry = Static<typeof TaxonomyEntrySchema>

export const ServerIdSchema = Type.String({
  ref: 'ServerId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type ServerId = Static<typeof ServerIdSchema>

export const RoleIdSchema = Type.String({
  ref: 'RoleId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['3'],
})

export type RoleId = Static<typeof RoleIdSchema>

export const UserNoIdSchema = Type.Object(
  {
    org_id: Type.Optional(OrganisationIdSchema),
    server_id: Type.Optional(ServerIdSchema),
    email: Type.Optional(Type.String({ format: 'email' })),
    autoalert: Type.Optional(Type.Boolean()),
    authkey: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 40,
          maxLength: 40,
          description:
            'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
          examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'],
        }),
        Type.Null(),
      ]),
    ),
    invited_by: Type.Optional(UserIdSchema),
    gpgkey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certif_public: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nids_sid: Type.Optional(
      Type.String({ pattern: '^\\d+$', maxLength: 10, examples: ['4000000'] }),
    ),
    termsaccepted: Type.Optional(Type.Boolean()),
    newsread: Type.Optional(TimestampSchema),
    role_id: Type.Optional(RoleIdSchema),
    change_pw: Type.Optional(
      Type.Union([Type.Literal('0'), Type.Literal('1')], {
        description: 'Password change required.',
      }),
    ),
    contactalert: Type.Optional(Type.Boolean()),
    disabled: Type.Optional(Type.Boolean()),
    expiration: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    current_login: Type.Optional(TimestampSchema),
    last_login: Type.Optional(TimestampSchema),
    force_logout: Type.Optional(Type.Boolean()),
    date_created: Type.Optional(TimestampSchema),
    date_modified: Type.Optional(TimestampSchema),
  },
  { ref: 'UserNoId' },
)

export type UserNoId = Static<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = Type.Intersect(
  [
    UserNoIdSchema,
    Type.Object({ events: Type.Optional(Type.Number()), attributes: Type.Optional(Type.Number()) }),
  ],
  { ref: 'ExtendedTaxonomyEntry' },
)

export type ExtendedTaxonomyEntry = Static<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = Type.Object(
  {
    widget: Type.Optional(Type.String({ examples: ['MispStatusWidget'] })),
    position: Type.Optional(
      Type.Object({
        x: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['0'] })),
        y: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['0'] })),
        width: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['2'] })),
        height: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['2'] })),
      }),
    ),
  },
  { ref: 'DashboardUserSetting' },
)

export type DashboardUserSetting = Static<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = Type.Object(
  {},
  {
    ref: 'PublishAlertFilterUserSetting',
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
  },
)

export type PublishAlertFilterUserSetting = Static<typeof PublishAlertFilterUserSettingSchema>

export const DashboardAccessUserSettingSchema = Type.Boolean({ ref: 'DashboardAccessUserSetting' })

export type DashboardAccessUserSetting = Static<typeof DashboardAccessUserSettingSchema>

export const HomepageUserSettingSchema = Type.Object(
  { path: Type.Optional(Type.String({ examples: ['/events/index'] })) },
  { ref: 'HomepageUserSetting' },
)

export type HomepageUserSetting = Static<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = Type.Object(
  {},
  {
    ref: 'DefaultRestSearchParametersUserSetting',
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
  },
)

export type DefaultRestSearchParametersUserSetting = Static<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = Type.Object(
  {},
  {
    ref: 'TagNumericalValueOverrideUserSetting',
    examples: [[{ "false-positive:risk='medium'": 99 }]],
  },
)

export type TagNumericalValueOverrideUserSetting = Static<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = Type.Array(
  Type.String({ examples: ['clusters'] }),
  { ref: 'EventIndexHideColumnsUserSetting' },
)

export type EventIndexHideColumnsUserSetting = Static<typeof EventIndexHideColumnsUserSettingSchema>

export const UserSettingIdSchema = Type.String({
  ref: 'UserSettingId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type UserSettingId = Static<typeof UserSettingIdSchema>

export const UserSettingNameSchema = Type.Union(
  [
    Type.Literal('publish_alert_filter'),
    Type.Literal('dashboard_access'),
    Type.Literal('dashboard'),
    Type.Literal('homepage'),
    Type.Literal('default_restsearch_parameters'),
    Type.Literal('tag_numerical_value_override'),
    Type.Literal('event_index_hide_columns'),
  ],
  { ref: 'UserSettingName' },
)

export type UserSettingName = Static<typeof UserSettingNameSchema>

export const UserSettingSchema = Type.Object(
  {
    id: Type.Optional(UserSettingIdSchema),
    setting: Type.Optional(UserSettingNameSchema),
    value: Type.Optional(
      Type.Union([
        DashboardUserSettingSchema,
        PublishAlertFilterUserSettingSchema,
        DashboardAccessUserSettingSchema,
        HomepageUserSettingSchema,
        DefaultRestSearchParametersUserSettingSchema,
        TagNumericalValueOverrideUserSettingSchema,
        EventIndexHideColumnsUserSettingSchema,
      ]),
    ),
    user_id: Type.Optional(UserIdSchema),
    timestamp: Type.Optional(TimestampSchema),
  },
  { ref: 'UserSetting' },
)

export type UserSetting = Static<typeof UserSettingSchema>

export const ViewUserSettingsSchema = Type.Object(
  {
    publish_alert_filter: Type.Optional(PublishAlertFilterUserSettingSchema),
    dashboard_access: Type.Optional(DashboardAccessUserSettingSchema),
    dashboard: Type.Optional(Type.Array(DashboardUserSettingSchema)),
    homepage: Type.Optional(HomepageUserSettingSchema),
    default_restsearch_parameters: Type.Optional(DefaultRestSearchParametersUserSettingSchema),
    tag_numerical_value_override: Type.Optional(TagNumericalValueOverrideUserSettingSchema),
    event_index_hide_columns: Type.Optional(EventIndexHideColumnsUserSettingSchema),
  },
  { ref: 'ViewUserSettings' },
)

export type ViewUserSettings = Static<typeof ViewUserSettingsSchema>

export const UserSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(UserIdSchema) }), UserNoIdSchema],
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const RoleNameSchema = Type.String({
  ref: 'RoleName',
  maxLength: 255,
  examples: ['ORGNAME'],
})

export type RoleName = Static<typeof RoleNameSchema>

export const RoleSchema = Type.Object(
  {
    id: Type.Optional(RoleIdSchema),
    name: Type.Optional(RoleNameSchema),
    perm_add: Type.Optional(Type.Boolean()),
    perm_modify: Type.Optional(Type.Boolean()),
    perm_modify_org: Type.Optional(Type.Boolean()),
    perm_publish: Type.Optional(Type.Boolean()),
    perm_delegate: Type.Optional(Type.Boolean()),
    perm_sync: Type.Optional(Type.Boolean()),
    perm_admin: Type.Optional(Type.Boolean()),
    perm_audit: Type.Optional(Type.Boolean()),
    perm_auth: Type.Optional(Type.Boolean()),
    perm_site_admin: Type.Optional(Type.Boolean()),
    perm_regexp_access: Type.Optional(Type.Boolean()),
    perm_tagger: Type.Optional(Type.Boolean()),
    perm_template: Type.Optional(Type.Boolean()),
    perm_sharing_group: Type.Optional(Type.Boolean()),
    perm_tag_editor: Type.Optional(Type.Boolean()),
    perm_sighting: Type.Optional(Type.Boolean()),
    perm_object_template: Type.Optional(Type.Boolean()),
    perm_publish_zmq: Type.Optional(Type.Boolean()),
    perm_publish_kafka: Type.Optional(Type.Boolean()),
    perm_decaying: Type.Optional(Type.Boolean()),
    perm_galaxy_editor: Type.Optional(Type.Boolean()),
    default_role: Type.Optional(Type.Boolean()),
    memory_limit: Type.Optional(Type.Union([Type.String({ pattern: '^\\d+$|^$' }), Type.Null()])),
    max_execution_time: Type.Optional(
      Type.Union([Type.String({ pattern: '^\\d+$|^$' }), Type.Null()]),
    ),
    restricted_to_site_admin: Type.Optional(Type.Boolean()),
    enforce_rate_limit: Type.Optional(Type.Boolean()),
    rate_limit_count: Type.Optional(Type.String({ pattern: '^\\d+$' })),
    permission: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['3'] })),
    permission_description: Type.Optional(Type.String({ examples: ['publish'] })),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const ExtendedUserSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      User: Type.Optional(UserSchema),
      Role: Type.Optional(RoleSchema),
      UserSetting: Type.Optional(ViewUserSettingsSchema),
    }),
  ],
  { ref: 'ExtendedUser' },
)

export type ExtendedUser = Static<typeof ExtendedUserSchema>

export const UserListItemSchema = Type.Object(
  {
    User: Type.Optional(UserSchema),
    Role: Type.Optional(RoleSchema),
    Organisation: Type.Optional(
      Type.Object({
        id: Type.Optional(OrganisationIdSchema),
        name: Type.Optional(OrganisationNameSchema),
      }),
    ),
  },
  { ref: 'UserListItem' },
)

export type UserListItem = Static<typeof UserListItemSchema>

export const UserListSchema = Type.Array(UserListItemSchema, { ref: 'UserList' })

export type UserList = Static<typeof UserListSchema>

export const OrganisationListItemSchema = Type.Object(
  { Organisation: Type.Optional(OrganisationSchema) },
  { ref: 'OrganisationListItem' },
)

export type OrganisationListItem = Static<typeof OrganisationListItemSchema>

export const OrganisationListSchema = Type.Array(OrganisationListItemSchema, {
  ref: 'OrganisationList',
})

export type OrganisationList = Static<typeof OrganisationListSchema>

export const ServerNameSchema = Type.String({
  ref: 'ServerName',
  maxLength: 255,
  examples: ['Phishing Server'],
})

export type ServerName = Static<typeof ServerNameSchema>

export const AuthKeyRawSchema = Type.String({
  ref: 'AuthKeyRaw',
  minLength: 40,
  maxLength: 40,
  examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'],
})

export type AuthKeyRaw = Static<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = Type.Object(
  {
    name: Type.Optional(ServerNameSchema),
    url: Type.Optional(Type.String({ examples: ['https://misppriv.circl.lu'] })),
    authkey: Type.Optional(AuthKeyRawSchema),
    org_id: Type.Optional(OrganisationIdSchema),
    push: Type.Optional(Type.Boolean()),
    pull: Type.Optional(Type.Boolean()),
    push_sightings: Type.Optional(Type.Boolean()),
    push_galaxy_clusters: Type.Optional(Type.Boolean()),
    pull_galaxy_clusters: Type.Optional(Type.Boolean()),
    lastpulledid: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^\\d+$', maxLength: 10, examples: ['12345'] }),
        Type.Null(),
      ]),
    ),
    lastpushedid: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^\\d+$', maxLength: 10, examples: ['12345'] }),
        Type.Null(),
      ]),
    ),
    organization: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remote_org_id: Type.Optional(OrganisationIdSchema),
    publish_without_email: Type.Optional(Type.Boolean()),
    unpublish_event: Type.Optional(Type.Boolean()),
    self_signed: Type.Optional(Type.Boolean()),
    pull_rules: Type.Optional(
      Type.String({
        description: 'Stringified JSON rules for pulling events from this server.',
        examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
      }),
    ),
    push_rules: Type.Optional(
      Type.String({
        description: 'Stringified JSON rules for pushing events from this server.',
        examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'],
      }),
    ),
    cert_file: Type.Optional(
      Type.Union([Type.String({ description: 'Base64 encoded certificate' }), Type.Null()]),
    ),
    client_cert_file: Type.Optional(
      Type.Union([Type.String({ description: 'Base64 encoded client certificate' }), Type.Null()]),
    ),
    internal: Type.Optional(Type.Boolean()),
    skip_proxy: Type.Optional(Type.Boolean()),
    caching_enabled: Type.Optional(Type.Boolean()),
    priority: Type.Optional(
      Type.Union([Type.String({ pattern: '^\\d+$', maxLength: 10, examples: ['1'] }), Type.Null()]),
    ),
    cache_timestamp: Type.Optional(Type.Boolean()),
  },
  { ref: 'ServerNoId' },
)

export type ServerNoId = Static<typeof ServerNoIdSchema>

export const ServerSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(ServerIdSchema) }), ServerNoIdSchema],
  { ref: 'Server' },
)

export type Server = Static<typeof ServerSchema>

export const ServerListItemSchema = Type.Object(
  {
    Server: Type.Optional(ServerSchema),
    Organisation: Type.Optional(OrganisationSchema),
    RemoteOrg: Type.Optional(OrganisationSchema),
    User: Type.Optional(Type.Array(UserSchema)),
  },
  { ref: 'ServerListItem' },
)

export type ServerListItem = Static<typeof ServerListItemSchema>

export const ServerListSchema = Type.Array(ServerListItemSchema, { ref: 'ServerList' })

export type ServerList = Static<typeof ServerListSchema>

export const PhpServerSettingSchema = Type.Object(
  {
    explanation: Type.Optional(
      Type.String({
        examples: [
          'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
        ],
      }),
    ),
    recommended: Type.Optional(Type.Union([Type.Integer({ examples: [300] }), Type.String()])),
    unit: Type.Optional(Type.String({ examples: ['seconds'] })),
    value: Type.Optional(Type.Union([Type.Integer({ examples: [300] }), Type.String()])),
  },
  { ref: 'PhpServerSetting' },
)

export type PhpServerSetting = Static<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = Type.Object(
  {
    version: Type.Optional(Type.String({ examples: ['1.2.0.11'] })),
    expected: Type.Optional(Type.String({ examples: ['>1.2.0.9'] })),
    status: Type.Optional(Type.Integer({ minimum: 0, examples: [1] })),
  },
  { ref: 'ServerPackageVersion' },
)

export type ServerPackageVersion = Static<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = Type.Object(
  {
    used: Type.Optional(Type.String({ examples: ['207.63MB'] })),
    reclaimable: Type.Optional(Type.String({ examples: ['5MB'] })),
    table: Type.Optional(Type.String({ examples: ['attributes'] })),
  },
  { ref: 'DatabaseTableDiagnostics' },
)

export type DatabaseTableDiagnostics = Static<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = Type.Object(
  {
    level: Type.Optional(Type.Integer({ examples: [0] })),
    value: Type.Optional(Type.Union([Type.String(), Type.Boolean(), Type.Number()])),
    errorMessage: Type.Optional(
      Type.Union([
        Type.String({
          examples: [
            'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
          ],
        }),
        Type.Null(),
      ]),
    ),
    test: Type.Optional(
      Type.Union([
        Type.Union([Type.String({ examples: ['testBaseURL'] }), Type.Boolean()]),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('string'), Type.Literal('boolean'), Type.Literal('numeric')], {
        examples: ['string'],
      }),
    ),
    null: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    subGroup: Type.Optional(Type.Union([Type.String({ examples: ['Enrichment'] }), Type.Null()])),
    cli_only: Type.Optional(Type.Union([Type.Integer({ examples: [1] }), Type.Null()])),
    redacted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    optionsSource: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    afterHook: Type.Optional(
      Type.Union([Type.String({ examples: ['cleanCacheFiles'] }), Type.Null()]),
    ),
    error: Type.Optional(Type.Union([Type.Integer({ examples: [1] }), Type.Null()])),
    tab: Type.Optional(Type.String({ examples: ['MISP'] })),
    setting: Type.Optional(Type.String({ examples: ['MISP.baseurl'] })),
    options: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Object({}),
          Type.String(),
          Type.Array(Type.String()),
          Type.Array(Type.Object({})),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MispSetting' },
)

export type MispSetting = Static<typeof MispSettingSchema>

export const WorkerSchema = Type.Object(
  {
    pid: Type.Optional(Type.Integer({ examples: [1233] })),
    user: Type.Optional(Type.String({ examples: ['www-data'] })),
    alive: Type.Optional(Type.Boolean()),
    correct_user: Type.Optional(Type.Boolean()),
    ok: Type.Optional(Type.Boolean()),
  },
  { ref: 'Worker' },
)

export type Worker = Static<typeof WorkerSchema>

export const WorkersStatusSchema = Type.Object(
  {
    ok: Type.Optional(Type.Boolean()),
    workers: Type.Optional(Type.Array(WorkerSchema)),
    jobCount: Type.Optional(Type.Union([Type.Integer({ examples: [0] }), Type.Null()])),
  },
  { ref: 'WorkersStatus' },
)

export type WorkersStatus = Static<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = Type.Object(
  {
    input: Type.Optional(
      Type.String({
        examples: ['cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1'],
      }),
    ),
    output: Type.Optional(Type.Array(Type.String({ examples: ['Updated 1 path from the index'] }))),
    status: Type.Optional(Type.Integer({ examples: [0] })),
  },
  { ref: 'UpdateServerResultItem' },
)

export type UpdateServerResultItem = Static<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = Type.String({
  ref: 'WarninglistId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['3'],
})

export type WarninglistId = Static<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['1234'] })),
    value: Type.Optional(Type.String({ examples: ['10.128.0.0/24'] })),
    warninglist_id: Type.Optional(WarninglistIdSchema),
  },
  { ref: 'WarninglistEntry' },
)

export type WarninglistEntry = Static<typeof WarninglistEntrySchema>

export const WarninglistSchema = Type.Object(
  {
    id: Type.Optional(WarninglistIdSchema),
    name: Type.Optional(Type.String({ examples: ['List of known domains to know external IP'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('cidr'),
          Type.Literal('hostname'),
          Type.Literal('substring'),
          Type.Literal('string'),
          Type.Literal('regex'),
        ],
        { examples: ['cidr'] },
      ),
    ),
    description: Type.Optional(Type.String()),
    version: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['10'] })),
    enabled: Type.Optional(Type.Boolean()),
    warninglist_entry_count: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['1234'] })),
    valid_attributes: Type.Optional(
      Type.String({
        description: 'List of comma separated warninglist types.',
        examples: ['domain, hostname, domain|ip, uri, url'],
      }),
    ),
    WarninglistEntry: Type.Optional(Type.Array(WarninglistEntrySchema)),
  },
  { ref: 'Warninglist' },
)

export type Warninglist = Static<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = Type.Union(
  [WarninglistIdSchema, Type.Array(WarninglistIdSchema)],
  { ref: 'WarninglistsIdFilter' },
)

export type WarninglistsIdFilter = Static<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = Type.Union(
  [
    Type.String({ examples: ['%search term%'] }),
    Type.Array(Type.String({ examples: ['%search term%'] })),
  ],
  { ref: 'WarninglistsNameFilter' },
)

export type WarninglistsNameFilter = Static<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = Type.String({
  ref: 'NoticelistId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['3'],
})

export type NoticelistId = Static<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['1234'] })),
    noticelist_id: Type.Optional(NoticelistIdSchema),
    data: Type.Optional(
      Type.Object({
        scope: Type.Optional(Type.Array(Type.String({ examples: ['attribute'] }))),
        field: Type.Optional(Type.Array(Type.String({ examples: ['category'] }))),
        value: Type.Optional(Type.Array(Type.String({ examples: ['Person'] }))),
        tags: Type.Optional(Type.Array(TagNameSchema)),
        message: Type.Optional(
          Type.Object({
            en: Type.Optional(
              Type.String({
                examples: [
                  'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
  },
  { ref: 'NoticelistEntry' },
)

export type NoticelistEntry = Static<typeof NoticelistEntrySchema>

export const NoticelistSchema = Type.Object(
  {
    id: Type.Optional(NoticelistIdSchema),
    name: Type.Optional(Type.String({ examples: ['List of known domains to know external IP'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('cidr'),
          Type.Literal('hostname'),
          Type.Literal('substring'),
          Type.Literal('string'),
          Type.Literal('regex'),
        ],
        { examples: ['cidr'] },
      ),
    ),
    description: Type.Optional(Type.String()),
    version: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['10'] })),
    enabled: Type.Optional(Type.Boolean()),
    warninglist_entry_count: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['1234'] })),
    valid_attributes: Type.Optional(
      Type.String({
        description: 'List of comma separated warninglist types.',
        examples: ['domain, hostname, domain|ip, uri, url'],
      }),
    ),
    NoticelistEntry: Type.Optional(Type.Array(NoticelistEntrySchema)),
  },
  { ref: 'Noticelist' },
)

export type Noticelist = Static<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = Type.Union([
  Type.String({
    ref: 'SharingGroupServerId',
    pattern: '^\\d+$|^$',
    maxLength: 10,
    examples: ['1'],
  }),
  Type.Null(),
])

export type SharingGroupServerId = Static<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = Type.Union([
  Type.String({
    ref: 'SharingGroupOrganisationId',
    pattern: '^\\d+$|^$',
    maxLength: 10,
    examples: ['1'],
  }),
  Type.Null(),
])

export type SharingGroupOrganisationId = Static<typeof SharingGroupOrganisationIdSchema>

export const SharingGroupNameSchema = Type.String({
  ref: 'SharingGroupName',
  maxLength: 255,
  examples: ['Banking Sharing Group'],
})

export type SharingGroupName = Static<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = Type.String({
  ref: 'SharingGroupDescription',
  maxLength: 65535,
  examples: ['Banking Institutions of X Sharing Group'],
})

export type SharingGroupDescription = Static<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = Type.String({
  ref: 'SharingGroupReleasability',
  maxLength: 65535,
})

export type SharingGroupReleasability = Static<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = Type.Union([
  Type.String({
    ref: 'SharingGroupBlueprintId',
    pattern: '^\\d+$|^$',
    maxLength: 10,
    examples: ['1'],
  }),
  Type.Null(),
])

export type SharingGroupBlueprintId = Static<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = Type.Object(
  {
    uuid: Type.Optional(UUIDSchema),
    name: Type.Optional(SharingGroupNameSchema),
    description: Type.Optional(SharingGroupDescriptionSchema),
    releasability: Type.Optional(SharingGroupReleasabilitySchema),
    local: Type.Optional(Type.Boolean()),
    active: Type.Optional(Type.Boolean()),
    org_count: Type.Optional(Type.String({ pattern: '^\\d+$', examples: ['6'] })),
  },
  { ref: 'SlimSharingGroupNoId' },
)

export type SlimSharingGroupNoId = Static<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(SharingGroupIdSchema) }), SlimSharingGroupNoIdSchema],
  { ref: 'SlimSharingGroup' },
)

export type SlimSharingGroup = Static<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = Type.Intersect(
  [
    SlimSharingGroupNoIdSchema,
    Type.Object({
      organisation_uuid: Type.Optional(UUIDSchema),
      org_id: Type.Optional(OrganisationIdSchema),
      sync_user_id: Type.Optional(UserIdSchema),
      created: Type.Optional(Type.String({ format: 'date-time' })),
      modified: Type.Optional(Type.String({ format: 'date-time' })),
      roaming: Type.Optional(Type.Boolean()),
    }),
  ],
  { ref: 'SharingGroupNoId' },
)

export type SharingGroupNoId = Static<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(SharingGroupIdSchema) }), SharingGroupNoIdSchema],
  { ref: 'SharingGroup' },
)

export type SharingGroup = Static<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = Type.Object(
  {
    id: Type.Optional(SharingGroupOrganisationIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    org_id: Type.Optional(OrganisationIdSchema),
    extend: Type.Optional(Type.Boolean()),
    Organisation: Type.Optional(
      Type.Object({
        id: Type.Optional(OrganisationIdSchema),
        name: Type.Optional(OrganisationNameSchema),
        uuid: Type.Optional(UUIDSchema),
      }),
    ),
  },
  { ref: 'SharingGroupOrganisation' },
)

export type SharingGroupOrganisation = Static<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = Type.Object(
  {
    all_orgs: Type.Optional(Type.Boolean()),
    server_id: Type.Optional(ServerIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    Server: Type.Optional(
      Type.Object({ id: Type.Optional(ServerIdSchema), name: Type.Optional(ServerNameSchema) }),
    ),
  },
  { ref: 'SharingGroupServer' },
)

export type SharingGroupServer = Static<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = Type.Object(
  {
    SharingGroup: Type.Optional(SlimSharingGroupSchema),
    Organisation: Type.Optional(
      Type.Object({
        id: Type.Optional(OrganisationIdSchema),
        name: Type.Optional(OrganisationNameSchema),
        uuid: Type.Optional(UUIDSchema),
      }),
    ),
    SharingGroupOrg: Type.Optional(Type.Array(SharingGroupOrganisationSchema)),
    SharingGroupServer: Type.Optional(Type.Array(SharingGroupServerSchema)),
    editable: Type.Optional(Type.Boolean()),
    deletable: Type.Optional(Type.Boolean()),
  },
  { ref: 'SharingGroupListItem' },
)

export type SharingGroupListItem = Static<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    rules: Type.Optional(
      Type.String({
        description:
          'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
        examples: [
          '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
        ],
      }),
    ),
  },
  { ref: 'SharingGroupBlueprintEdit' },
)

export type SharingGroupBlueprintEdit = Static<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = Type.Object(
  {
    SharingGroupBlueprint: Type.Optional(
      Type.Intersect([
        SharingGroupBlueprintEditSchema,
        Type.Object({ sharing_group_id: Type.Optional(SharingGroupIntIdSchema) }),
      ]),
    ),
  },
  { ref: 'SharingGroupBlueprintAdd' },
)

export type SharingGroupBlueprintAdd = Static<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = Type.Object(
  {
    id: Type.Optional(SharingGroupBlueprintIdSchema),
    uuid: Type.Optional(UUIDSchema),
    name: Type.Optional(Type.String()),
    timestamp: Type.Optional(TimestampSchema),
    user_id: Type.Optional(UserIdSchema),
    org_id: Type.Optional(OrganisationIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
    rules: Type.Optional(
      Type.String({
        examples: [
          '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
        ],
      }),
    ),
  },
  { ref: 'FullSharingGroupBlueprint' },
)

export type FullSharingGroupBlueprint = Static<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = Type.Union(
  [
    Type.Literal('accept'),
    Type.Literal('accept_delegation'),
    Type.Literal('acceptRegistrations'),
    Type.Literal('add'),
    Type.Literal('admin_email'),
    Type.Literal('attachTags'),
    Type.Literal('auth'),
    Type.Literal('auth_fail'),
    Type.Literal('blocklisted'),
    Type.Literal('captureRelations'),
    Type.Literal('change_pw'),
    Type.Literal('delete'),
    Type.Literal('disable'),
    Type.Literal('discard'),
    Type.Literal('discardRegistrations'),
    Type.Literal('edit'),
    Type.Literal('email'),
    Type.Literal('enable'),
    Type.Literal('enrichment'),
    Type.Literal('error'),
    Type.Literal('export'),
    Type.Literal('fetchEvent'),
    Type.Literal('file_upload'),
    Type.Literal('galaxy'),
    Type.Literal('include_formula'),
    Type.Literal('login'),
    Type.Literal('login_fail'),
    Type.Literal('logout'),
    Type.Literal('merge'),
    Type.Literal('pruneUpdateLogs'),
    Type.Literal('publish'),
    Type.Literal('publish_sightings'),
    Type.Literal('publish alert'),
    Type.Literal('pull'),
    Type.Literal('purge_events'),
    Type.Literal('push'),
    Type.Literal('registration'),
    Type.Literal('registration_error'),
    Type.Literal('remove_dead_workers'),
    Type.Literal('request'),
    Type.Literal('request_delegation'),
    Type.Literal('reset_auth_key'),
    Type.Literal('send_mail'),
    Type.Literal('security'),
    Type.Literal('serverSettingsEdit'),
    Type.Literal('tag'),
    Type.Literal('undelete'),
    Type.Literal('update'),
    Type.Literal('update_database'),
    Type.Literal('update_db_worker'),
    Type.Literal('upgrade_24'),
    Type.Literal('upload_sample'),
    Type.Literal('version_warning'),
    Type.Literal('warning'),
    Type.Literal('wipe_default'),
  ],
  { ref: 'LogActionType' },
)

export type LogActionType = Static<typeof LogActionTypeSchema>

export const LogIdSchema = Type.String({
  ref: 'LogId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type LogId = Static<typeof LogIdSchema>

export const LogTitleSchema = Type.String({
  ref: 'LogTitle',
  examples: ['Attribute (448272) from Event (1): Other/text foo'],
})

export type LogTitle = Static<typeof LogTitleSchema>

export const LogChangeSchema = Type.String({ ref: 'LogChange', examples: ['name () => (ORGNAME)'] })

export type LogChange = Static<typeof LogChangeSchema>

export const LogDescriptionSchema = Type.String({
  ref: 'LogDescription',
  examples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'],
})

export type LogDescription = Static<typeof LogDescriptionSchema>

export const ModelNameSchema = Type.Union(
  [
    Type.Literal('AdminSetting'),
    Type.Literal('Allowedlist'),
    Type.Literal('AttachmentScan'),
    Type.Literal('Attribute'),
    Type.Literal('AttributeTag'),
    Type.Literal('AuditLog'),
    Type.Literal('AuthKey'),
    Type.Literal('Bruteforce'),
    Type.Literal('Cerebrate'),
    Type.Literal('Community'),
    Type.Literal('CorrelationExclusion'),
    Type.Literal('Correlation'),
    Type.Literal('Dashboard'),
    Type.Literal('DecayingModelMapping'),
    Type.Literal('DecayingModel'),
    Type.Literal('EventBlocklist'),
    Type.Literal('EventDelegation'),
    Type.Literal('EventGraph'),
    Type.Literal('EventLock'),
    Type.Literal('Event'),
    Type.Literal('EventReport'),
    Type.Literal('EventTag'),
    Type.Literal('FavouriteTag'),
    Type.Literal('Feed'),
    Type.Literal('FuzzyCorrelateSsdeep'),
    Type.Literal('GalaxyClusterBlocklist'),
    Type.Literal('GalaxyCluster'),
    Type.Literal('GalaxyClusterRelation'),
    Type.Literal('GalaxyClusterRelationTag'),
    Type.Literal('GalaxyElement'),
    Type.Literal('Galaxy'),
    Type.Literal('Inbox'),
    Type.Literal('Job'),
    Type.Literal('Log'),
    Type.Literal('MispObject'),
    Type.Literal('Module'),
    Type.Literal('News'),
    Type.Literal('NoticelistEntry'),
    Type.Literal('Noticelist'),
    Type.Literal('NotificationLog'),
    Type.Literal('ObjectReference'),
    Type.Literal('ObjectRelationship'),
    Type.Literal('ObjectTemplateElement'),
    Type.Literal('ObjectTemplate'),
    Type.Literal('Organisation'),
    Type.Literal('OrgBlocklist'),
    Type.Literal('Post'),
    Type.Literal('Regexp'),
    Type.Literal('RestClientHistory'),
    Type.Literal('Role'),
    Type.Literal('Server'),
    Type.Literal('ShadowAttribute'),
    Type.Literal('SharingGroupOrg'),
    Type.Literal('SharingGroup'),
    Type.Literal('SharingGroupServer'),
    Type.Literal('SightingdbOrg'),
    Type.Literal('Sightingdb'),
    Type.Literal('Sighting'),
    Type.Literal('TagCollection'),
    Type.Literal('TagCollectionTag'),
    Type.Literal('Tag'),
    Type.Literal('Task'),
    Type.Literal('TaxonomyEntry'),
    Type.Literal('Taxonomy'),
    Type.Literal('TaxonomyPredicate'),
    Type.Literal('TemplateElementAttribute'),
    Type.Literal('TemplateElementFile'),
    Type.Literal('TemplateElement'),
    Type.Literal('TemplateElementText'),
    Type.Literal('Template'),
    Type.Literal('TemplateTag'),
    Type.Literal('Thread'),
    Type.Literal('ThreatLevel'),
    Type.Literal('User'),
    Type.Literal('UserSetting'),
    Type.Literal('WarninglistEntry'),
    Type.Literal('Warninglist'),
    Type.Literal('WarninglistType'),
  ],
  { ref: 'ModelName' },
)

export type ModelName = Static<typeof ModelNameSchema>

export const ModelIdSchema = Type.String({
  ref: 'ModelId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type ModelId = Static<typeof ModelIdSchema>

export const LogSchema = Type.Object(
  {
    id: Type.Optional(LogIdSchema),
    title: Type.Optional(LogTitleSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    model: Type.Optional(ModelNameSchema),
    model_id: Type.Optional(ModelIdSchema),
    action: Type.Optional(LogActionTypeSchema),
    user_id: Type.Optional(UserIdSchema),
    change: Type.Optional(LogChangeSchema),
    email: Type.Optional(Type.String({ format: 'email' })),
    org: Type.Optional(OrganisationNameSchema),
    description: Type.Optional(LogDescriptionSchema),
    ip: Type.Optional(Type.String({ examples: ['10.0.0.10'] })),
  },
  { ref: 'Log' },
)

export type Log = Static<typeof LogSchema>

export const EnrichModulesListSchema = Type.Object(
  {
    reversedns: Type.Optional(Type.Boolean()),
    sigma_syntax_validator: Type.Optional(Type.Boolean()),
    ods_enrich: Type.Optional(Type.Boolean()),
    recordedfuture: Type.Optional(Type.Boolean()),
    eupi: Type.Optional(Type.Boolean()),
    docx_enrich: Type.Optional(Type.Boolean()),
    passivetotal: Type.Optional(Type.Boolean()),
    abuseipdb: Type.Optional(Type.Boolean()),
    ransomcoindb: Type.Optional(Type.Boolean()),
    domaintools: Type.Optional(Type.Boolean()),
    crowdstrike_falcon: Type.Optional(Type.Boolean()),
    google_safe_browsing: Type.Optional(Type.Boolean()),
    geoip_country: Type.Optional(Type.Boolean()),
    joesandbox_query: Type.Optional(Type.Boolean()),
    crowdsec: Type.Optional(Type.Boolean()),
    geoip_asn: Type.Optional(Type.Boolean()),
    rbl: Type.Optional(Type.Boolean()),
    yeti: Type.Optional(Type.Boolean()),
    ocr_enrich: Type.Optional(Type.Boolean()),
    onyphe: Type.Optional(Type.Boolean()),
    odt_enrich: Type.Optional(Type.Boolean()),
    socialscan: Type.Optional(Type.Boolean()),
    sophoslabs_intelix: Type.Optional(Type.Boolean()),
    mmdb_lookup: Type.Optional(Type.Boolean()),
    vmray_submit: Type.Optional(Type.Boolean()),
    trustar_enrich: Type.Optional(Type.Boolean()),
    ipinfo: Type.Optional(Type.Boolean()),
    backscatter_io: Type.Optional(Type.Boolean()),
    ipasn: Type.Optional(Type.Boolean()),
    urlscan: Type.Optional(Type.Boolean()),
    threatcrowd: Type.Optional(Type.Boolean()),
    html_to_markdown: Type.Optional(Type.Boolean()),
    yara_query: Type.Optional(Type.Boolean()),
    sigma_queries: Type.Optional(Type.Boolean()),
    xforceexchange: Type.Optional(Type.Boolean()),
    whois: Type.Optional(Type.Boolean()),
    pdf_enrich: Type.Optional(Type.Boolean()),
    threatfox: Type.Optional(Type.Boolean()),
    clamav: Type.Optional(Type.Boolean()),
    vmware_nsx: Type.Optional(Type.Boolean()),
    'sigmf-expand': Type.Optional(Type.Boolean()),
    urlhaus: Type.Optional(Type.Boolean()),
    stix2_pattern_syntax_validator: Type.Optional(Type.Boolean()),
    censys_enrich: Type.Optional(Type.Boolean()),
    variotdbs: Type.Optional(Type.Boolean()),
    joesandbox_submit: Type.Optional(Type.Boolean()),
    virustotal_public: Type.Optional(Type.Boolean()),
    macaddress_io: Type.Optional(Type.Boolean()),
    mcafee_insights_enrich: Type.Optional(Type.Boolean()),
    countrycode: Type.Optional(Type.Boolean()),
    shodan: Type.Optional(Type.Boolean()),
    dnsdb_query: Type.Optional(Type.Boolean()),
    greynoise: Type.Optional(Type.Boolean()),
    xlsx_enrich: Type.Optional(Type.Boolean()),
    lastline_submit: Type.Optional(Type.Boolean()),
    assemblyline_submit: Type.Optional(Type.Boolean()),
    hashlookup: Type.Optional(Type.Boolean()),
    apivoid: Type.Optional(Type.Boolean()),
    lastline_query: Type.Optional(Type.Boolean()),
    eql: Type.Optional(Type.Boolean()),
    cuckoo_submit: Type.Optional(Type.Boolean()),
    hyasinsight: Type.Optional(Type.Boolean()),
    assemblyline_query: Type.Optional(Type.Boolean()),
    circl_passivedns: Type.Optional(Type.Boolean()),
    securitytrails: Type.Optional(Type.Boolean()),
    hashdd: Type.Optional(Type.Boolean()),
    geoip_city: Type.Optional(Type.Boolean()),
    qrcode: Type.Optional(Type.Boolean()),
    sourcecache: Type.Optional(Type.Boolean()),
    threatminer: Type.Optional(Type.Boolean()),
    cytomic_orion: Type.Optional(Type.Boolean()),
    iprep: Type.Optional(Type.Boolean()),
    qintel_qsentry: Type.Optional(Type.Boolean()),
    wiki: Type.Optional(Type.Boolean()),
    cve: Type.Optional(Type.Boolean()),
    btc_scam_check: Type.Optional(Type.Boolean()),
    whoisfreaks: Type.Optional(Type.Boolean()),
    google_search: Type.Optional(Type.Boolean()),
    malwarebazaar: Type.Optional(Type.Boolean()),
    intel471: Type.Optional(Type.Boolean()),
    btc_steroids: Type.Optional(Type.Boolean()),
    mwdb: Type.Optional(Type.Boolean()),
    dbl_spamhaus: Type.Optional(Type.Boolean()),
    onyphe_full: Type.Optional(Type.Boolean()),
    ipqs_fraud_and_risk_scoring: Type.Optional(Type.Boolean()),
    farsight_passivedns: Type.Optional(Type.Boolean()),
    cve_advanced: Type.Optional(Type.Boolean()),
    cpe: Type.Optional(Type.Boolean()),
    'passive-ssh': Type.Optional(Type.Boolean()),
    vulners: Type.Optional(Type.Boolean()),
    yara_syntax_validator: Type.Optional(Type.Boolean()),
    jinja_template_rendering: Type.Optional(Type.Boolean()),
    virustotal: Type.Optional(Type.Boolean()),
    macvendors: Type.Optional(Type.Boolean()),
    vulndb: Type.Optional(Type.Boolean()),
    circl_passivessl: Type.Optional(Type.Boolean()),
    dns: Type.Optional(Type.Boolean()),
    otx: Type.Optional(Type.Boolean()),
    bgpranking: Type.Optional(Type.Boolean()),
    extract_url_components: Type.Optional(Type.Boolean()),
    'intelmq_eventdb.experimental': Type.Optional(Type.Boolean()),
    apiosintds: Type.Optional(Type.Boolean()),
    pptx_enrich: Type.Optional(Type.Boolean()),
    hibp: Type.Optional(Type.Boolean()),
  },
  { ref: 'EnrichModulesList', additionalProperties: false },
)

export type EnrichModulesList = Static<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = Type.String({
  ref: 'MicroTimestamp',
  pattern: '^\\d+$',
  examples: ['1581984000000000'],
})

export type MicroTimestamp = Static<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = Type.Boolean({
  ref: 'ExtendingRestSearchFlag',
  description:
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
})

export type ExtendingRestSearchFlag = Static<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = Type.Boolean({
  ref: 'ExtendedRestSearchFlag',
  description:
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
})

export type ExtendedRestSearchFlag = Static<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = Type.Optional(
  Type.Union([Type.Literal(0), Type.Literal(1)], { ref: 'Local', default: 0 }),
)

export type Local = Static<typeof LocalSchema>

export const IsReadOnlySchema = Type.Boolean({ ref: 'IsReadOnly' })

export type IsReadOnly = Static<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = Type.Union([
  Type.String({
    ref: 'SortSearchField',
    description: 'Field to be used to sort the result',
    examples: ['timestamp'],
  }),
  Type.Null(),
])

export type SortSearchField = Static<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = Type.Optional(
  Type.Union([
    Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
      ref: 'DirectionSearchField',
      description: 'Sort direction of the result',
      default: 'asc',
    }),
    Type.Null(),
  ]),
)

export type DirectionSearchField = Static<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = Type.Array(DateRestSearchFilterSchema, {
  ref: 'DateIntervalRestSearchFilter',
  minItems: 2,
  maxItems: 2,
  description: 'Interval described by two dates',
})

export type DateIntervalRestSearchFilter = Static<typeof DateIntervalRestSearchFilterSchema>

export const ExcludeLocalTagsRestSearchFilterSchema = Type.Union([
  Type.Boolean({
    ref: 'ExcludeLocalTagsRestSearchFilter',
    description: 'Exclude local tags from the export',
  }),
  Type.Null(),
])

export type ExcludeLocalTagsRestSearchFilter = Static<typeof ExcludeLocalTagsRestSearchFilterSchema>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilter = Static<typeof ModelOverridesRestSearchFilterSchema>

export const EventsRestSearchReturnFormatSchema = Type.Union(
  [
    Type.Literal('json'),
    Type.Literal('xml'),
    Type.Literal('csv'),
    Type.Literal('text'),
    Type.Literal('stix'),
    Type.Literal('stix2'),
    Type.Literal('stix-json'),
    Type.Literal('attack'),
    Type.Literal('attack-sightings'),
    Type.Literal('cache'),
    Type.Literal('count'),
    Type.Literal('hashes'),
    Type.Literal('netfilter'),
    Type.Literal('opendata'),
    Type.Literal('openioc'),
    Type.Literal('rpz'),
    Type.Literal('snort'),
    Type.Literal('suricata'),
    Type.Literal('yara'),
    Type.Literal('yara-json'),
  ],
  { ref: 'EventsRestSearchReturnFormat', description: 'Format of the response payload' },
)

export type EventsRestSearchReturnFormat = Static<typeof EventsRestSearchReturnFormatSchema>

export const AuthKeyIdSchema = Type.String({
  ref: 'AuthKeyId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type AuthKeyId = Static<typeof AuthKeyIdSchema>

export const AuthKeySchema = Type.Object(
  {
    id: Type.Optional(AuthKeyIdSchema),
    uuid: Type.Optional(UUIDSchema),
    authkey_start: Type.Optional(Type.String({ maxLength: 4 })),
    authkey_end: Type.Optional(Type.String({ maxLength: 4 })),
    created: Type.Optional(TimestampSchema),
    expiration: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', examples: ['1970-01-01 00:00:00'] }),
        Type.Null(),
      ]),
    ),
    read_only: Type.Optional(IsReadOnlySchema),
    user_id: Type.Optional(UserIdSchema),
    comment: Type.Optional(Type.String()),
    allowed_ips: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
        Type.Null(),
      ]),
    ),
    last_used: Type.Optional(NullableTimestampSchema),
  },
  { ref: 'AuthKey' },
)

export type AuthKey = Static<typeof AuthKeySchema>

export const ApiErrorSchema = Type.Object(
  { name: Type.String(), message: Type.String(), url: Type.String({ examples: ['/attributes'] }) },
  { ref: 'ApiError' },
)

export type ApiError = Static<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = Type.Object(
  {
    name: Type.String({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
    message: Type.String({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
    url: Type.String({ examples: ['/attributes'] }),
  },
  { ref: 'UnauthorizedApiError' },
)

export type UnauthorizedApiError = Static<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = Type.Object(
  {
    name: Type.String({ examples: ['Invalid attribute'] }),
    message: Type.String({ examples: ['Invalid attribute'] }),
    url: Type.String({ examples: ['/attributes/1234'] }),
  },
  { ref: 'NotFoundApiError' },
)

export type NotFoundApiError = Static<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = Type.Object(
  {
    name: Type.String({ examples: ['Invalid user'] }),
    message: Type.String({ examples: ['Invalid user'] }),
    url: Type.String({ examples: ['/users/totp_delete/1'] }),
  },
  { ref: 'NotFoundUserTotpDeleteError' },
)

export type NotFoundUserTotpDeleteError = Static<typeof NotFoundUserTotpDeleteErrorSchema>

export const CollectionIdSchema = Type.String({
  ref: 'CollectionId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type CollectionId = Static<typeof CollectionIdSchema>

export const CollectionElementIdSchema = Type.String({
  ref: 'CollectionElementId',
  pattern: '^\\d+$',
  maxLength: 10,
  examples: ['12345'],
})

export type CollectionElementId = Static<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = Type.Union(
  [
    Type.Literal('campaign'),
    Type.Literal('intrusion_set'),
    Type.Literal('named_threat'),
    Type.Literal('other'),
    Type.Literal('research'),
  ],
  { ref: 'CollectionType' },
)

export type CollectionType = Static<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = Type.String({
  ref: 'CollectionDescription',
  maxLength: 16777215,
  examples: ['This is a dummy description, for a collection about Aiur.'],
})

export type CollectionDescription = Static<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = Type.Object(
  {
    type: Type.Optional(CollectionTypeSchema),
    name: Type.Optional(Type.String({ maxLength: 191, examples: ['APT Campaign Collection'] })),
    description: Type.Optional(CollectionDescriptionSchema),
    distribution: Type.Optional(DistributionLevelIdSchema),
    sharing_group_id: Type.Optional(SharingGroupIdSchema),
  },
  { ref: 'BaseCollection' },
)

export type BaseCollection = Static<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(CollectionIdSchema),
      org_id: Type.Optional(OrganisationIdSchema),
      orgc_id: Type.Optional(OrganisationIdSchema),
      uuid: Type.Optional(UUIDSchema),
      created: Type.Optional(Type.String({ examples: ['2024-03-19 11:10:24'] })),
      modified: Type.Optional(Type.String({ examples: ['2024-03-19 11:10:24'] })),
      user_id: Type.Optional(UserIdSchema),
    }),
    BaseCollectionSchema,
  ],
  { ref: 'CollectionAddEdit' },
)

export type CollectionAddEdit = Static<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(CollectionIdSchema),
      org_id: Type.Optional(OrganisationIdSchema),
      orgc_id: Type.Optional(OrganisationIdSchema),
      uuid: Type.Optional(UUIDSchema),
      created: Type.Optional(Type.String({ examples: ['2024-03-19 11:10:24'] })),
      modified: Type.Optional(Type.String({ examples: ['2024-03-19 11:10:24'] })),
      Org: Type.Optional(EventOrganisationSchema),
      Orgc: Type.Optional(EventOrganisationSchema),
    }),
    BaseCollectionSchema,
  ],
  { ref: 'CollectionFullNoElements' },
)

export type CollectionFullNoElements = Static<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = Type.String({
  ref: 'CollectionElementDescription',
  maxLength: 16777215,
  examples: ['This is a dummy description, for a collection element.'],
})

export type CollectionElementDescription = Static<typeof CollectionElementDescriptionSchema>

export const CollectionElementSchema = Type.Object(
  {
    id: Type.Optional(CollectionElementIdSchema),
    uuid: Type.Optional(UUIDSchema),
    collection_id: Type.Optional(CollectionIdSchema),
    element_uuid: Type.Optional(UUIDSchema),
    element_type: Type.Optional(Type.Union([Type.Literal('Event'), Type.Literal('GalaxyCluster')])),
    description: Type.Optional(CollectionElementDescriptionSchema),
  },
  { ref: 'CollectionElement' },
)

export type CollectionElement = Static<typeof CollectionElementSchema>

export const CollectionElementListSchema = Type.Array(CollectionElementSchema, {
  ref: 'CollectionElementList',
})

export type CollectionElementList = Static<typeof CollectionElementListSchema>

export const CollectionFullSchema = Type.Intersect(
  [
    Type.Object({ CollectionElement: Type.Optional(CollectionElementListSchema) }),
    CollectionFullNoElementsSchema,
  ],
  { ref: 'CollectionFull' },
)

export type CollectionFull = Static<typeof CollectionFullSchema>

export const EventIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([EventIdSchema, UUIDSchema])),
)
export const AttributeIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([AttributeIdSchema, UUIDSchema])),
)
export const TagIdParameterParamsSchema = resolver(toStandardSchemaV1(TagIdSchema))
export const LocalParameterParamsSchema = resolver(toStandardSchemaV1(IsLocalSchema))
export const TagSearchTermParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['%tlp%'] })),
)
export const GalaxyIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([GalaxyIdSchema, UUIDSchema])),
)
export const GalaxyClusterIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([GalaxyClusterIdSchema, UUIDSchema])),
)
export const UserIdParameterParamsSchema = resolver(toStandardSchemaV1(UserIdSchema))
export const FirstTimeResetParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('0'), Type.Literal('1')])),
)
export const OrganisationIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([OrganisationIdSchema, UUIDSchema])),
)
export const ServerIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([ServerIdSchema, UUIDSchema])),
)
export const PullTechniqueParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('full'),
      Type.Literal('incremental'),
      Type.Literal('pull_relevant_clusters'),
    ]),
  ),
)
export const PushTechniqueParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('full'), Type.Literal('incremental')])),
)
export const WorkerTypeParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('default'),
      Type.Literal('email'),
      Type.Literal('scheduler'),
      Type.Literal('cache'),
      Type.Literal('prio'),
      Type.Literal('update'),
    ]),
  ),
)
export const WorkerPidParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^\\d+$' })),
)
export const SettingNameParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['MISP.background_jobs'] })),
)
export const SharingGroupIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([SharingGroupIdSchema, UUIDSchema])),
)
export const SharingGroupBlueprintIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([SharingGroupIdSchema, UUIDSchema])),
)
export const SharingGroupServerIdParameterParamsSchema = resolver(
  toStandardSchemaV1(SharingGroupServerIdSchema),
)
export const FeedIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([FeedIdSchema, UUIDSchema])),
)
export const WarninglistIdParameterParamsSchema = resolver(toStandardSchemaV1(WarninglistIdSchema))
export const NoticelistIdParameterParamsSchema = resolver(toStandardSchemaV1(NoticelistIdSchema))
export const SightingIdParameterParamsSchema = resolver(toStandardSchemaV1(SightingIdSchema))
export const CacheFeedsScopeParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('all'), Type.Literal('csv'), Type.Literal('freetext')]),
  ),
)
export const AttachTargetIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema])),
)
export const AttachTargetTypeParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('event'), Type.Literal('attribute'), Type.Literal('tag_collection')]),
  ),
)
export const AttributeStatisticsContextParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('type'), Type.Literal('category')], { default: 'type' }),
    ),
  ),
)
export const AttributeStatisticsPercentageParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ObjectIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([ObjectIdSchema, UUIDSchema])),
)
export const HardDeleteParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('0'), Type.Literal('1')])),
)
export const ObjectTemplateIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([ObjectTemplateIdSchema, UUIDSchema])),
)
export const AuthKeyIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([AuthKeyIdSchema, UUIDSchema])),
)
export const UserSettingIdParameterParamsSchema = resolver(toStandardSchemaV1(UserSettingIdSchema))
export const UserSettingNameParameterParamsSchema = resolver(
  toStandardSchemaV1(UserSettingNameSchema),
)
export const TaxonomyIdParameterParamsSchema = resolver(toStandardSchemaV1(TaxonomyIdSchema))
export const EventReportIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([EventReportIdSchema, UUIDSchema])),
)
export const AnalystDataIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([AnalystDataIDSchema, UUIDSchema])),
)
export const AnalystDataTypeParameterParamsSchema = resolver(
  toStandardSchemaV1(AnalystDataTypeSchema),
)
export const AnalystDataObjectUUIDParameterParamsSchema = resolver(toStandardSchemaV1(UUIDSchema))
export const AnalystDataObjectTypeParameterParamsSchema = resolver(
  toStandardSchemaV1(AnalystObjectTypeSchema),
)
export const CollectionIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([CollectionIdSchema, UUIDSchema])),
)

export const XResultCountHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const XExportModuleUsedHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('json'),
      Type.Literal('xml'),
      Type.Literal('csv'),
      Type.Literal('text'),
      Type.Literal('download'),
      Type.Literal('stix'),
      Type.Literal('stix2'),
      Type.Literal('stix-json'),
      Type.Literal('attack'),
      Type.Literal('attack-sightings'),
      Type.Literal('cache'),
      Type.Literal('count'),
      Type.Literal('hashes'),
      Type.Literal('netfilter'),
      Type.Literal('opendata'),
      Type.Literal('openioc'),
      Type.Literal('rpz'),
      Type.Literal('snort'),
      Type.Literal('suricata'),
      Type.Literal('yara'),
      Type.Literal('yara-json'),
    ]),
  ),
)
export const XResponseFormatHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('json'),
      Type.Literal('xml'),
      Type.Literal('csv'),
      Type.Literal('text'),
      Type.Literal('download'),
      Type.Literal('stix'),
      Type.Literal('stix2'),
      Type.Literal('stix-json'),
      Type.Literal('attack'),
      Type.Literal('attack-sightings'),
      Type.Literal('cache'),
      Type.Literal('count'),
      Type.Literal('hashes'),
      Type.Literal('netfilter'),
      Type.Literal('opendata'),
      Type.Literal('openioc'),
      Type.Literal('rpz'),
      Type.Literal('snort'),
      Type.Literal('suricata'),
      Type.Literal('yara'),
      Type.Literal('yara-json'),
    ]),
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
        toStandardSchemaV1(
          Type.Object({
            orgc_name: Type.Optional(
              Type.Union([OrganisationNameSchema, Type.Array(OrganisationNameSchema)]),
            ),
          }),
        ),
      ),
    },
  },
}
export const AddAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AttributeNoIdSchema)) } },
}
export const AddCollectionRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([Type.Object({ uuid: Type.Optional(UUIDSchema) }), BaseCollectionSchema]),
        ),
      ),
    },
  },
}
export const EditAttributeRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AttributeSchema)) } },
}
export const RestSearchAttributesRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AttributeRestSearchFilterSchema)) },
  },
}
export const AddEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventNoIdSchema)) } },
}
export const EditEventRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventNoIdSchema)) } },
}
export const SearchCollectionsRequestRequestBody = {
  required: false,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            'Collection.uuid': Type.Optional(
              Type.String({ maxLength: 36, examples: ['c99506a6-%'] }),
            ),
            'Collection.type': Type.Optional(Type.String({ examples: ['campaign%'] })),
            'Collection.name': Type.Optional(
              Type.String({ maxLength: 191, examples: ['APT Campaign%'] }),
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
        toStandardSchemaV1(
          Type.Object({
            page: Type.Optional(PageSearchFilterSchema),
            limit: Type.Optional(LimitSearchFilterSchema),
            sort: Type.Optional(SortSearchFieldSchema),
            direction: Type.Optional(DirectionSearchFieldSchema),
            minimal: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
                  default: false,
                }),
                Type.Null(),
              ]),
            ),
            attribute: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Filter events matching the given string with attributes values',
                  examples: ['covert channel'],
                }),
                Type.Null(),
              ]),
            ),
            eventid: Type.Optional(EventIdSchema),
            datefrom: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'date',
                  description: 'Event creation date is greater or equal',
                  examples: ['2021-03-05'],
                }),
                Type.Null(),
              ]),
            ),
            dateuntil: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'date',
                  description: 'Event creation date is less or equal',
                  examples: ['2021-03-05'],
                }),
                Type.Null(),
              ]),
            ),
            org: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Filter events by matching the creator organisation name',
                  examples: ['CIRCL'],
                }),
                Type.Null(),
              ]),
            ),
            eventinfo: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Filter events by matching the event info text',
                  examples: ['Phishing campaign'],
                }),
                Type.Null(),
              ]),
            ),
            tag: Type.Optional(TagNameSchema),
            tags: Type.Optional(
              Type.Union([
                Type.Array(TagNameSchema, {
                  description:
                    'Filter events by matching *any* of the event tags of a given list of tag names',
                  examples: [['tlp:amber', 'cycat:scope="exploit"']],
                }),
                Type.Null(),
              ]),
            ),
            distribution: Type.Optional(DistributionLevelIdSchema),
            sharinggroup: Type.Optional(SharingGroupIdSchema),
            analysis: Type.Optional(AnalysisLevelIdSchema),
            threatlevel: Type.Optional(ThreatLevelIdSchema),
            extending: Type.Optional(ExtendingRestSearchFlagSchema),
            extended: Type.Optional(ExtendedRestSearchFlagSchema),
            email: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'email',
                  description: 'Filter events by matching the event creator user email',
                  examples: ['admin@admin.test'],
                }),
                Type.Null(),
              ]),
            ),
            hasproposal: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
                  examples: ['1'],
                }),
                Type.Null(),
              ]),
            ),
            timestamp: Type.Optional(
              Type.Union([
                Type.String({ description: 'Event timestamp greater or equal', examples: ['1'] }),
                Type.Null(),
              ]),
            ),
            publish_timestamp: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Event publish timestamp greater or equal',
                  examples: ['1'],
                }),
                Type.Null(),
              ]),
            ),
            searchDatefrom: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
                  examples: ['2020-01-20'],
                }),
                Type.Null(),
              ]),
            ),
            searchDateuntil: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
                  examples: ['2020-01-20'],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
      ),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            page: Type.Optional(PageSearchFilterSchema),
            limit: Type.Optional(LimitSearchFilterSchema),
            value: Type.Optional(AttributeValueSchema),
            type: Type.Optional(AttributeTypeSchema),
            category: Type.Optional(AttributeCategorySchema),
            org: Type.Optional(Type.Union([OrganisationIdSchema, OrganisationNameSchema])),
            tags: Type.Optional(TagsRestSearchFilterSchema),
            event_tags: Type.Optional(TagsRestSearchFilterSchema),
            searchall: Type.Optional(SearchAllRestSearchFilterSchema),
            from: Type.Optional(DateRestSearchFilterSchema),
            to: Type.Optional(DateRestSearchFilterSchema),
            last: Type.Optional(LastRestSearchFilterSchema),
            eventid: Type.Optional(EventIdSchema),
            withAttachments: Type.Optional(WithAttachmentsRestSearchFilterSchema),
            sharinggroup: Type.Optional(SharingGroupIDRestSearchFilterSchema),
            metadata: Type.Optional(MetadataRestSearchFilterSchema),
            uuid: Type.Optional(UUIDSchema),
            publish_timestamp: Type.Optional(TimestampSchema),
            timestamp: Type.Optional(TimestampSchema),
            published: Type.Optional(PublishedFlagSchema),
            enforceWarninglist: Type.Optional(EnforceWarninglistRestSearchFilterSchema),
            sgReferenceOnly: Type.Optional(
              Type.Boolean({ description: 'Will only return the sharing group ID' }),
            ),
            requested_attributes: Type.Optional(RequestedAttributesRestSearchFilterSchema),
            includeContext: Type.Optional(IncludeContextRestSearchFlagSchema),
            headerless: Type.Optional(HeaderlessRestSearchFlagSchema),
            includeWarninglistHits: Type.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
            attackGalaxy: Type.Optional(AttackGalaxyRestSearchFilterSchema),
            to_ids: Type.Optional(ToIDSSchema),
            deleted: Type.Optional(SoftDeletedFlagValuesToIncludeSchema),
            excludeLocalTags: Type.Optional(ExcludeLocalTagsRestSearchFilterSchema),
            date: Type.Optional(DateRestSearchFilterSchema),
            includeSightingdb: Type.Optional(IncludeSightingDbRestSearchFlagSchema),
            tag: Type.Optional(TagNameSchema),
            object_relation: Type.Optional(ObjectRelationRestSearchFilterSchema),
            threat_level_id: Type.Optional(ThreatLevelIdSchema),
            extending: Type.Optional(ExtendingRestSearchFlagSchema),
            extended: Type.Optional(ExtendedRestSearchFlagSchema),
            returnFormat: Type.Optional(EventsRestSearchReturnFormatSchema),
          }),
        ),
      ),
    },
  },
}
export const EnrichEventRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(EnrichModulesListSchema)) },
  },
}
export const EnrichAttributeRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(EnrichModulesListSchema)) },
  },
}
export const SearchGalaxyRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ value: Type.Optional(GalaxyValueSearchFilterSchema) })),
      ),
    },
  },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ImportGalaxyClusterItemSchema))),
    },
  },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Galaxy: Type.Optional(
              Type.Object({
                default: Type.Optional(
                  Type.Boolean({
                    description:
                      'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                  }),
                ),
                custom: Type.Optional(
                  Type.Boolean({
                    description:
                      'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                  }),
                ),
                distribution: Type.Optional(
                  Type.Union([DistributionLevelIdSchema, Type.Array(DistributionLevelIdSchema)], {
                    description:
                      'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                  }),
                ),
                format: Type.Optional(
                  Type.Union([Type.Literal('default'), Type.Literal('misp-galaxy')], {
                    description:
                      'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                  }),
                ),
                download: Type.Optional(
                  Type.Boolean({
                    description:
                      'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                  }),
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
        toStandardSchemaV1(
          Type.Object({
            Galaxy: Type.Optional(
              Type.Object({
                target_id: Type.Optional(
                  Type.Integer({
                    description: 'Target galaxy cluster to attach.',
                    examples: [1235],
                  }),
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
        toStandardSchemaV1(
          Type.Object({
            context: Type.Optional(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('default'),
                Type.Literal('org'),
                Type.Literal('deleted'),
              ]),
            ),
            searchall: Type.Optional(
              Type.String({
                description:
                  'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
                examples: ['botnet'],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const AddGalaxyClusterRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GalaxyClusterSchema)) } },
}
export const EditGalaxyClusterRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GalaxyClusterSchema)) } },
}
export const AddUserRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserNoIdSchema)) } },
}
export const EditUserRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
}
export const AddOrganisationRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrganisationNoIdSchema)) } },
}
export const EditOrganisationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(OrganisationNameSchema),
            type: Type.Optional(OrganisationTypeSchema),
            nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            sector: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            contacts: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            local: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
            restricted_to_domain: Type.Optional(
              Type.Union([Type.Array(Type.String()), Type.Null()]),
            ),
          }),
        ),
      ),
    },
  },
}
export const AddServerRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServerNoIdSchema)) } },
}
export const EditServerRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServerSchema)) } },
}
export const EditServerSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            value: Type.Optional(
              Type.Union([Type.String(), Type.Boolean(), Type.Number(), Type.Object({})]),
            ),
          }),
        ),
      ),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(ServerNameSchema),
            url: Type.Optional(Type.String({ examples: ['https://misppriv.circl.lu'] })),
            uuid: Type.Optional(UUIDSchema),
            authkey: Type.Optional(AuthKeyRawSchema),
            Organisation: Type.Optional(
              Type.Object({ name: Type.Optional(OrganisationNameSchema) }),
            ),
          }),
        ),
      ),
    },
  },
}
export const AddSharingGroupRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SharingGroupNoIdSchema)) } },
}
export const EditSharingGroupRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SharingGroupSchema)) } },
}
export const AddSharingGroupBlueprintRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SharingGroupBlueprintAddSchema)) },
  },
}
export const EditSharingGroupBlueprintRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ SharingGroupBlueprint: Type.Optional(SharingGroupBlueprintEditSchema) }),
        ),
      ),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(FeedNameSchema),
            provider: Type.Optional(FeedProviderSchema),
            url: Type.Optional(FeedUrlSchema),
            rules: Type.Optional(FeedRulesSchema),
            enabled: Type.Optional(FeedEnabledFlagSchema),
            distribution: Type.Optional(DistributionLevelIdSchema),
            sharing_group_id: Type.Optional(SharingGroupIdSchema),
            tag_id: Type.Optional(TagIdSchema),
            source_format: Type.Optional(FeedSourceFormatSchema),
            fixed_event: Type.Optional(FeedFixedEventSchema),
            delta_merge: Type.Optional(FeedDeltaMergeFlagSchema),
            event_id: Type.Optional(EventIdSchema),
            publish: Type.Optional(PublishedFlagSchema),
            override_ids: Type.Optional(FeedOverrideIDSFlagSchema),
            input_source: Type.Optional(FeedInputSourceSchema),
            delete_local_file: Type.Optional(FeedDeleteLocalFileFlagSchema),
            lookup_visible: Type.Optional(FeedLookupVisibleFlagSchema),
            headers: Type.Optional(FeedHeadersSchema),
            caching_enabled: Type.Optional(FeedCachingEnabledFlagSchema),
            force_to_ids: Type.Optional(FeedForceToIDSFlagSchema),
            orgc_id: Type.Optional(OrganisationIdSchema),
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
        toStandardSchemaV1(
          Type.Object({
            id: Type.Optional(FeedIdSchema),
            name: Type.Optional(FeedNameSchema),
            provider: Type.Optional(FeedProviderSchema),
            url: Type.Optional(FeedUrlSchema),
            rules: Type.Optional(FeedRulesSchema),
            enabled: Type.Optional(FeedEnabledFlagSchema),
            distribution: Type.Optional(DistributionLevelIdSchema),
            sharing_group_id: Type.Optional(SharingGroupIdSchema),
            tag_id: Type.Optional(TagIdSchema),
            source_format: Type.Optional(FeedSourceFormatSchema),
            fixed_event: Type.Optional(FeedFixedEventSchema),
            delta_merge: Type.Optional(FeedDeltaMergeFlagSchema),
            event_id: Type.Optional(EventIdSchema),
            publish: Type.Optional(PublishedFlagSchema),
            override_ids: Type.Optional(FeedOverrideIDSFlagSchema),
            input_source: Type.Optional(FeedInputSourceSchema),
            delete_local_file: Type.Optional(FeedDeleteLocalFileFlagSchema),
            lookup_visible: Type.Optional(FeedLookupVisibleFlagSchema),
            headers: Type.Optional(FeedHeadersSchema),
            caching_enabled: Type.Optional(FeedCachingEnabledFlagSchema),
            force_to_ids: Type.Optional(FeedForceToIDSFlagSchema),
            orgc_id: Type.Optional(OrganisationIdSchema),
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
        toStandardSchemaV1(
          Type.Object({
            value: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Search term to be used to match warninglists name, description or type.',
                }),
                Type.Null(),
              ]),
            ),
            enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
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
        toStandardSchemaV1(
          Type.Object({
            id: Type.Optional(WarninglistsIdFilterSchema),
            name: Type.Optional(WarninglistsNameFilterSchema),
            enabled: Type.Optional(Type.Boolean()),
          }),
        ),
      ),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(Type.String({ examples: ['10.128.0.2'] })))),
    },
  },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Noticelist: Type.Optional(
              Type.Object({
                data: Type.Optional(
                  Type.Integer({
                    description: 'Id of the noticelist to enable/disable.',
                    examples: [1],
                  }),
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ObjectRestSearchFilterSchema)) },
  },
}
export const AddObjectRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Attribute: Type.Optional(
              Type.Array(
                Type.Object({
                  category: Type.Optional(AttributeCategorySchema),
                  value: Type.Optional(AttributeValueSchema),
                  to_ids: Type.Optional(ToIDSSchema),
                  disable_correlation: Type.Optional(DisableCorrelationFlagSchema),
                  distribution: Type.Optional(DistributionLevelIdSchema),
                  comment: Type.Optional(AttributeCommentSchema),
                  object_relation: Type.Optional(ObjectRelationSchema),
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
        toStandardSchemaV1(
          Type.Object({
            values: Type.Optional(Type.Array(AttributeValueSchema)),
            timestamp: Type.Optional(NullableTimestampSchema),
            filters: Type.Optional(AttributeRestSearchFilterSchema),
          }),
        ),
      ),
    },
  },
}
export const AddTagRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagNoIdSchema)) } },
}
export const EditTagRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagNoIdSchema)) } },
}
export const GetLogsRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            page: Type.Optional(PageSearchFilterSchema),
            limit: Type.Optional(LimitSearchFilterSchema),
            id: Type.Optional(LogIdSchema),
            title: Type.Optional(LogTitleSchema),
            created: Type.Optional(
              Type.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
            ),
            model: Type.Optional(ModelNameSchema),
            model_id: Type.Optional(ModelIdSchema),
            action: Type.Optional(LogActionTypeSchema),
            user_id: Type.Optional(UserIdSchema),
            change: Type.Optional(
              Type.String({
                description: 'Text search for log change property',
                examples: ['%name () => (ORGNAME)%'],
              }),
            ),
            email: Type.Optional(Type.String({ format: 'email' })),
            org: Type.Optional(
              Type.String({
                description: 'Text search for log organisation name property',
                examples: ['ORG_%'],
              }),
            ),
            description: Type.Optional(
              Type.String({
                description: 'Text search for log change property',
                examples: ['%updated by User%'],
              }),
            ),
            ip: Type.Optional(Type.String({ description: 'Text search for log ip property' })),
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
        toStandardSchemaV1(
          Type.Object({
            page: Type.Optional(PageSearchFilterSchema),
            limit: Type.Optional(LimitSearchFilterSchema),
            id: Type.Optional(AuthKeyIdSchema),
            uuid: Type.Optional(UUIDSchema),
            authkey_start: Type.Optional(
              Type.String({
                description: 'Search term matching the first 4 characters of the authkey',
              }),
            ),
            authkey_end: Type.Optional(
              Type.String({
                description: 'Search term matching the last 4 characters of the authkey',
              }),
            ),
            created: Type.Optional(DateRestSearchFilterSchema),
            expiration: Type.Optional(DateRestSearchFilterSchema),
            read_only: Type.Optional(IsReadOnlySchema),
            user_id: Type.Optional(UserIdSchema),
            comment: Type.Optional(Type.String()),
            allowed_ips: Type.Optional(
              Type.String({
                description: 'Stringified JSON array of the IP addresses.',
                examples: ['["127.0.0.1","127.0.0.2"]'],
              }),
            ),
            last_used: Type.Optional(DateRestSearchFilterSchema),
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
        toStandardSchemaV1(
          Type.Object({
            uuid: Type.Optional(UUIDSchema),
            read_only: Type.Optional(IsReadOnlySchema),
            user_id: Type.Optional(UserIdSchema),
            comment: Type.Optional(Type.String()),
            allowed_ips: Type.Optional(
              Type.Union([
                Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(
          Type.Object({
            read_only: Type.Optional(IsReadOnlySchema),
            comment: Type.Optional(Type.String()),
            allowed_ips: Type.Optional(
              Type.Union([
                Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(
          Type.Object({
            id: Type.Optional(UserSettingIdSchema),
            setting: Type.Optional(UserSettingNameSchema),
            user_id: Type.Optional(UserIdSchema),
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
        toStandardSchemaV1(
          Type.Union([
            DashboardUserSettingSchema,
            PublishAlertFilterUserSettingSchema,
            DashboardAccessUserSettingSchema,
            HomepageUserSettingSchema,
            DefaultRestSearchParametersUserSettingSchema,
            TagNumericalValueOverrideUserSettingSchema,
            EventIndexHideColumnsUserSettingSchema,
          ]),
        ),
      ),
    },
  },
}
export const AddEventReportRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventReportNoIdSchema)) } },
}
export const ImportFromURLEventReportRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            url: Type.Optional(
              Type.String({ examples: ['https://domain.example/blogpost/123.pdf'] }),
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
        toStandardSchemaV1(
          Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
        ),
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
        toStandardSchemaV1(
          Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
        ),
      ),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            message: Type.Optional(Type.String({ examples: ['Analyst Note deleted.'] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
          ),
        ),
      ),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema])),
      ),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Attribute: Type.Optional(AttributeSchema) })),
      ),
    },
  },
}
export const AttributeListResponseResponse = {
  description: 'A list of attributes',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AttributeListSchema)) } },
}
export const DeleteAttributeResponseResponse = {
  description: 'Delete attribute response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            message: Type.Optional(Type.String({ examples: ['Attribute deleted.'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the tag was successfully added, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Present if the tag was successfully added',
                  examples: ['Tag added.'],
                }),
                Type.Null(),
              ]),
            ),
            check_publish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            errors: Type.Optional(
              Type.Union([Type.String({ examples: ['Tag could not be added.'] }), Type.Null()]),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the tag was successfully removed, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Present if the tag was successfully added',
                  examples: ['Tag removed.'],
                }),
                Type.Null(),
              ]),
            ),
            check_publish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            errors: Type.Optional(
              Type.Union([Type.String({ examples: ['Tag could not be added.'] }), Type.Null()]),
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
        toStandardSchemaV1(
          Type.Object({
            response: Type.Optional(
              Type.Object({ Attribute: Type.Optional(AttributeRestSearchListSchema) }),
            ),
          }),
        ),
      ),
    },
  },
}
export const AttributeStatisticsResponseResponse = {
  description: 'Attribute statistics response',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AttributeStatisticsResponseSchema)) },
  },
}
export const DescribeAttributeTypesResponseResponse = {
  description: 'Describe attribute categories and types response',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DescribeAttributeTypesResponseSchema)),
    },
  },
}
export const EnrichAttributeResponseResponse = {
  description: 'Enrich attribute response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: 'Present and `true` if the attribute was successfully enriched.',
              }),
            ),
            success: Type.Optional(
              Type.Boolean({ description: 'Status message of the operation.' }),
            ),
            name: Type.Optional(Type.String({ examples: ['Job queued (job ID: 1).'] })),
            message: Type.Optional(Type.String({ examples: ['Job queued (job ID: 1).'] })),
            url: Type.Optional(Type.String({ examples: ['/attributes/enrich/1'] })),
          }),
        ),
      ),
    },
  },
}
export const AddEventResponseResponse = {
  description: 'A freshly created event',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EditedEventSchema)) } },
}
export const EditEventResponseResponse = {
  description: 'A freshly updated event',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EditedEventSchema)) } },
}
export const DeleteEventResponseResponse = {
  description: 'Delete event response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the event was successfully deleted, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: '`true` if the event was successfully deleted, `false` if it failed',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.String({ examples: ['Event deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['Could not delete Event'] })),
            url: Type.Optional(Type.String({ examples: ['/events/delete/1'] })),
            errors: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Only present if an error occurred when deleting the event',
                  examples: ['Event was not deleted.'],
                }),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the event was successfully deleted, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: '`true` if the event was successfully deleted, `false` if it failed',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.String({ examples: ['Event report 1 soft deleted.'] })),
            message: Type.Optional(
              Type.String({
                examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
              }),
            ),
            url: Type.Optional(Type.String({ examples: ['/eventReport/delete/1'] })),
            errors: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Only present if an error occurred when deleting the event',
                  examples: ['Event Report was not deleted.'],
                }),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the event was successfully deleted, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: '`true` if the event was successfully deleted, `false` if it failed',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.String({ examples: ['Event report 1 restored.'] })),
            message: Type.Optional(
              Type.String({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/eventReport/restore/1'] })),
            errors: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Only present if an error occurred when deleting the event',
                  examples: ['Event Report was not restored.'],
                }),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description:
                  '`true` if the event report was successfully created, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    '`true` if the event report was successfully created, `false` if it failed',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.String({ examples: ['Event report imported'] })),
            message: Type.Optional(Type.String({ examples: ['Report downloaded and created'] })),
            url: Type.Optional(Type.String({ examples: ['/eventReport/importReportFromUrl/1'] })),
            errors: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Only present if an error occurred when deleting the event',
                  examples: [
                    'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
                  ],
                }),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the tag was successfully added, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Present if the tag was successfully added',
                  examples: ['Tag added.'],
                }),
                Type.Null(),
              ]),
            ),
            check_publish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            errors: Type.Optional(
              Type.Union([Type.String({ examples: ['Tag could not be added.'] }), Type.Null()]),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: '`true` if the tag was successfully removed, `false` if it failed',
              }),
            ),
            success: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Present if the tag was successfully added',
                  examples: ['Tag removed.'],
                }),
                Type.Null(),
              ]),
            ),
            check_publish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            errors: Type.Optional(
              Type.Union([Type.String({ examples: ['Tag could not be added.'] }), Type.Null()]),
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ExtendedEventListSchema)) },
  },
}
export const ExtendedEventResponseResponse = {
  description: 'An event with extended properties',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Event: Type.Optional(ExtendedEventSchema) })),
      ),
    },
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
      schema: resolver(
        toStandardSchemaV1(Type.Object({ response: Type.Optional(EventRestSearchListSchema) })),
      ),
    },
  },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Publish'] })),
            message: Type.Optional(Type.String({ examples: ['Job queued'] })),
            url: Type.Optional(Type.String({ examples: ['https://misp.local/events/alert/1'] })),
            id: Type.Optional(Type.String({ pattern: '^\\d+$' })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Event unpublished.'] })),
            message: Type.Optional(Type.String({ examples: ['Event unpublished.'] })),
            url: Type.Optional(Type.String({ examples: ['/events/unpublish/1'] })),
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
      schema: resolver(
        toStandardSchemaV1(Type.Object({ EventReport: Type.Optional(EventReportSchema) })),
      ),
    },
  },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.Object({ EventReport: Type.Optional(EventReportSchema) })),
        ),
      ),
    },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: 'Present and `true` if the event was successfully enriched.',
              }),
            ),
            success: Type.Optional(
              Type.Boolean({ description: 'Status message of the operation.' }),
            ),
            name: Type.Optional(Type.String({ examples: ['enrichEvent'] })),
            message: Type.Optional(Type.String({ examples: ['enrichEvent'] })),
            url: Type.Optional(Type.String({ examples: ['/events/enrichEvent/1'] })),
            data: Type.Optional(
              Type.String({
                examples: ['#1 attributes have been created during the enrichment process.'],
              }),
            ),
            id: Type.Optional(Type.String({ examples: ['1'] })),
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
      schema: resolver(
        toStandardSchemaV1(Type.Array(Type.Object({ Galaxy: Type.Optional(GalaxySchema) }))),
      ),
    },
  },
}
export const ExtendedGalaxyResponseResponse = {
  description: 'A extended galaxy response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExtendedGalaxySchema)) } },
}
export const UpdateGalaxiesResponseResponse = {
  description: 'Update galaxies response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Present and `true` if the galaxies were successfully updated.',
                }),
                Type.Null(),
              ]),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Present and `true` if the galaxies were successfully updated.',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.String({ examples: ['Galaxies updated.'] })),
            message: Type.Optional(Type.String({ examples: ['Galaxies updated.'] })),
            url: Type.Optional(Type.String({ examples: ['/galaxies/update'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Present and `true` if the galaxy was successfully removed.',
                }),
                Type.Null(),
              ]),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Present and `true` if the galaxy was successfully removed.',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.String({ examples: ['Galaxy deleted'] })),
            message: Type.Optional(Type.String({ examples: ['Galaxy deleted'] })),
            url: Type.Optional(Type.String({ examples: ['/galaxies/delete'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Present and `true` if the galaxy was successfully imported.',
                }),
                Type.Null(),
              ]),
            ),
            success: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Present and `true` if the galaxy was successfully imported.',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.String({
                examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
              }),
            ),
            message: Type.Optional(
              Type.String({
                examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
              }),
            ),
            url: Type.Optional(Type.String({ examples: ['/galaxies/import'] })),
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
      schema: resolver(
        toStandardSchemaV1(Type.Union([Type.Array(GalaxyClusterSchema), GalaxyMispFormatSchema])),
      ),
    },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(
              Type.Boolean({
                description: 'Present and `true` if the galaxy cluster was successfully attached.',
              }),
            ),
            success: Type.Optional(
              Type.String({
                description: 'Status message of the operation.',
                examples: ['Cluster attached.'],
              }),
            ),
            check_publish: Type.Optional(Type.Boolean()),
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
      schema: resolver(
        toStandardSchemaV1(Type.Object({ GalaxyCluster: Type.Optional(GalaxyClusterSchema) })),
      ),
    },
  },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ GalaxyCluster: Type.Optional(ExtendedGalaxyClusterSchema) }),
        ),
      ),
    },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.Object({ GalaxyCluster: Type.Optional(GalaxyClusterSchema) })),
        ),
      ),
    },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            message: Type.Optional(
              Type.String({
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['GalaxyCluster unpublished'] })),
            message: Type.Optional(Type.String({ examples: ['GalaxyCluster unpublished'] })),
            url: Type.Optional(Type.String({ examples: ['/galaxy_clusters/publish/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Galaxy cluster successfully soft deleted.'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Galaxy cluster successfully soft deleted.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/galaxy_clusters/delete/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['GalaxyCluster restored'] })),
            message: Type.Optional(Type.String({ examples: ['GalaxyCluster restored'] })),
            url: Type.Optional(Type.String({ examples: ['/galaxy_clusters/restore/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.String({ examples: ['New credentials sent.'] })),
          }),
        ),
      ),
    },
  },
}
export const UserResponseResponse = {
  description: 'User response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
}
export const UserListResponseResponse = {
  description: 'User list response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
}
export const ExtendedUserResponseResponse = {
  description: 'Extended user response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExtendedUserSchema)) } },
}
export const DeleteUserResponseResponse = {
  description: 'Delete user response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['User deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['User deleted.'] })),
            url: Type.Optional(Type.String({ examples: ['/admin/users/delete/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['User TOTP deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['User TOTP deleted.'] })),
            url: Type.Optional(Type.String({ examples: ['/users/totp_delete/1'] })),
            id: Type.Optional(Type.String({ examples: ['1'] })),
          }),
        ),
      ),
    },
  },
}
export const OrganisationResponseResponse = {
  description: 'Organisation list response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrganisationSchema)) } },
}
export const OrganisationListResponseResponse = {
  description: 'Organisation list response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrganisationListSchema)) } },
}
export const DeleteOrganisationResponseResponse = {
  description: 'Delete organisation response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Organisation deleted'] })),
            message: Type.Optional(Type.String({ examples: ['Organisation deleted'] })),
            url: Type.Optional(Type.String({ examples: ['/admin/organisations/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ Server: Type.Optional(ServerSchema) }))),
    },
  },
}
export const ServerListResponseResponse = {
  description: 'Server list response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServerListSchema)) } },
}
export const DeleteServerResponseResponse = {
  description: 'Delete server response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Server deleted'] })),
            message: Type.Optional(Type.String({ examples: ['Server deleted'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/delete/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Pull queued for background execution. Job ID: 1'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Pull queued for background execution. Job ID: 1'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/servers/pull/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Push queued for background execution. Job ID: 1'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Push queued for background execution. Job ID: 1'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/servers/push/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            version: Type.Optional(Type.String({ examples: ['2.4.142'] })),
            perm_sync: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            perm_sighting: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            perm_galaxy_editor: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            request_encoding: Type.Optional(
              Type.Array(Type.Union([Type.Literal('gzip'), Type.Literal('br')])),
            ),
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
        toStandardSchemaV1(
          Type.Object({ version: Type.Optional(Type.String({ examples: ['2.4.142'] })) }),
        ),
      ),
    },
  },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            version: Type.Optional(
              Type.Object({
                current: Type.Optional(Type.String({ examples: ['v2.4.142'] })),
                newest: Type.Optional(Type.String({ examples: ['v2.4.142'] })),
                upToDate: Type.Optional(Type.String({ examples: ['same'] })),
              }),
            ),
            phpSettings: Type.Optional(
              Type.Object({
                max_execution_time: Type.Optional(PhpServerSettingSchema),
                memory_limit: Type.Optional(PhpServerSettingSchema),
                upload_max_filesize: Type.Optional(PhpServerSettingSchema),
                post_max_size: Type.Optional(PhpServerSettingSchema),
              }),
            ),
            gpgStatus: Type.Optional(Type.String({ examples: ['FAIL: Failed to load GnuPG'] })),
            proxyStatus: Type.Optional(
              Type.String({ examples: ['not configured (so not tested)'] }),
            ),
            zmqStatus: Type.Optional(Type.Integer({ examples: [1] })),
            stix: Type.Optional(
              Type.Object({
                operational: Type.Optional(Type.Integer({ examples: [1] })),
                stix: Type.Optional(ServerPackageVersionSchema),
                cybox: Type.Optional(ServerPackageVersionSchema),
                mixbox: Type.Optional(ServerPackageVersionSchema),
                maec: Type.Optional(ServerPackageVersionSchema),
                stix2: Type.Optional(ServerPackageVersionSchema),
                pymisp: Type.Optional(ServerPackageVersionSchema),
              }),
            ),
            moduleStatus: Type.Optional(
              Type.Object({
                Enrichment: Type.Optional(Type.Integer({ examples: [1] })),
                Import: Type.Optional(Type.Integer({ examples: [1] })),
                Export: Type.Optional(Type.Integer({ examples: [1] })),
                Cortex: Type.Optional(Type.Integer({ examples: [1] })),
              }),
            ),
            writeableDirs: Type.Optional(
              Type.Object(
                {},
                {
                  examples: [
                    {
                      '/tmp': 0,
                      '/var/www/MISP/app/tmp': 0,
                      '/var/www/MISP/app/files': 0,
                      '/var/www/MISP/app/files/scripts/tmp': 0,
                    },
                  ],
                },
              ),
            ),
            writeableFiles: Type.Optional(
              Type.Object(
                {},
                {
                  examples: [
                    { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
                  ],
                },
              ),
            ),
            readableFiles: Type.Optional(
              Type.Object({}, { examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] }),
            ),
            dbDiagnostics: Type.Optional(
              Type.Object(
                {},
                {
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
                },
              ),
            ),
            dbSchemaDiagnostics: Type.Optional(
              Type.Object({
                dataSource: Type.Optional(Type.String({ examples: ['Database/Mysql'] })),
                actual_db_version: Type.Optional(
                  Type.String({ pattern: '^\\d+$', examples: ['68'] }),
                ),
                checked_table_column: Type.Optional(
                  Type.Array(Type.String({ examples: ['column_name'] })),
                ),
                diagnostic: Type.Optional(Type.Object({})),
                diagnostic_index: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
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
                      },
                    ),
                    Type.Array(Type.Object({}), { examples: [[]] }),
                  ]),
                ),
                expected_db_version: Type.Optional(
                  Type.String({ pattern: '^\\d+$', examples: ['70'] }),
                ),
                error: Type.Optional(Type.String()),
                update_locked: Type.Optional(Type.Boolean()),
                remaining_lock_time: Type.Optional(Type.Number({ examples: [0] })),
                update_fail_number_reached: Type.Optional(Type.Boolean()),
                indexes: Type.Optional(
                  Type.Object({}, { examples: [{ admin_settings: { id: true, setting: false } }] }),
                ),
                columnPerTable: Type.Optional(
                  Type.Object({}, { examples: [{ admin_settings: ['id', 'setting', 'value'] }] }),
                ),
              }),
            ),
            redisInfo: Type.Optional(
              Type.Object(
                {},
                {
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
                },
              ),
            ),
            finalSettings: Type.Optional(Type.Array(MispSettingSchema)),
            extensions: Type.Optional(
              Type.Object({
                cli: Type.Optional(
                  Type.Object({ phpversion: Type.Optional(Type.String({ examples: ['7.4.3'] })) }),
                ),
                extensions: Type.Optional(
                  Type.Object(
                    {},
                    {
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
                    },
                  ),
                ),
              }),
            ),
            workers: Type.Optional(
              Type.Object({
                cache: Type.Optional(WorkersStatusSchema),
                default: Type.Optional(WorkersStatusSchema),
                email: Type.Optional(WorkersStatusSchema),
                prio: Type.Optional(WorkersStatusSchema),
                update: Type.Optional(WorkersStatusSchema),
                scheduler: Type.Optional(WorkersStatusSchema),
                proc_accessible: Type.Optional(Type.Boolean()),
                controls: Type.Optional(Type.Boolean()),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Worker start signal sent'] })),
            message: Type.Optional(Type.String({ examples: ['Worker start signal sent'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/startWorker/email'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Worker stop signal sent'] })),
            message: Type.Optional(Type.String({ examples: ['Worker stop signal sent'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/startWorker/1234'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Killing workers.'] })),
            message: Type.Optional(Type.String({ examples: ['Killing workers.'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/killAllWorkers'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Restarting workers.'] })),
            message: Type.Optional(Type.String({ examples: ['Restarting workers.'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/restartWorkers'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Restarting workers.'] })),
            message: Type.Optional(Type.String({ examples: ['Restarting workers.'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/restartDeadWorkers'] })),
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
        toStandardSchemaV1(
          Type.Object({
            cache: Type.Optional(WorkersStatusSchema),
            default: Type.Optional(WorkersStatusSchema),
            email: Type.Optional(WorkersStatusSchema),
            prio: Type.Optional(WorkersStatusSchema),
            update: Type.Optional(WorkersStatusSchema),
            scheduler: Type.Optional(WorkersStatusSchema),
            proc_accessible: Type.Optional(Type.Boolean()),
            controls: Type.Optional(Type.Boolean()),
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
        toStandardSchemaV1(
          Type.Object({
            results: Type.Optional(
              Type.Array(
                Type.Union([
                  UpdateServerResultItemSchema,
                  Type.String({ examples: ['Update failed, you are not on branch'] }),
                ]),
              ),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Galaxy: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
              Noticelist: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
              Warninglist: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
              Taxonomy: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
              ObjectTemplate: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
              ObjectRelationship: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
            }),
            Type.Object({
              message: Type.Optional(
                Type.String({ examples: ['Server updateJSON job queued. Job ID: 181'] }),
              ),
            }),
          ]),
        ),
      ),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Server caching job initiated.'] })),
            message: Type.Optional(Type.String({ examples: ['Server caching job initiated.'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/cache'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Server: Type.Optional(
              Type.Object({
                url: Type.Optional(Type.String({ examples: ['https://misppriv.circl.lu'] })),
                uuid: Type.Optional(UUIDSchema),
                authkey: Type.Optional(AuthKeyRawSchema),
                Organisation: Type.Optional(
                  Type.Object({
                    name: Type.Optional(OrganisationNameSchema),
                    uuid: Type.Optional(UUIDSchema),
                  }),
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
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ uuid: Type.Optional(UUIDSchema) }))),
    },
  },
}
export const GetServerSettingResponseResponse = {
  description: 'Get setting response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MispSettingSchema)) } },
}
export const EditServerSettingResponseResponse = {
  description: 'Edit setting response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Field updated'] })),
            message: Type.Optional(Type.String({ examples: ['Field updated'] })),
            url: Type.Optional(Type.String({ examples: ['/servers/serverSettingsEdit'] })),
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
        toStandardSchemaV1(
          Type.Object({
            SharingGroup: Type.Optional(SharingGroupSchema),
            Organisation: Type.Optional(OrganisationSchema),
            SharingGroupOrg: Type.Optional(Type.Array(SharingGroupOrganisationSchema)),
            SharingGroupServer: Type.Optional(Type.Array(SharingGroupServerSchema)),
            editable: Type.Optional(Type.Boolean()),
            deletable: Type.Optional(Type.Boolean()),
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
        toStandardSchemaV1(
          Type.Object({ SharingGroupBlueprint: Type.Optional(FullSharingGroupBlueprintSchema) }),
        ),
      ),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Organisation: Type.Optional(
                Type.Object({
                  id: Type.Optional(OrganisationIdSchema),
                  uuid: Type.Optional(UUIDSchema),
                  name: Type.Optional(Type.String({ examples: ['Axiom'] })),
                  sector: Type.Optional(Type.String({ examples: ['Esports'] })),
                  type: Type.Optional(Type.String({ examples: ['Commercial'] })),
                  nationality: Type.Optional(Type.String({ examples: ['South Korea'] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({ SharingGroupBlueprint: Type.Optional(FullSharingGroupBlueprintSchema) }),
          ),
        ),
      ),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Invalid SharingGroupBlueprint.'] })),
            message: Type.Optional(Type.String({ examples: ['Invalid SharingGroupBlueprint.'] })),
            url: Type.Optional(
              Type.String({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean({ examples: [true] })),
            success: Type.Optional(Type.Boolean({ examples: [true] })),
            name: Type.Optional(Type.String({ examples: ['SharingGroupBlueprint deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['SharingGroupBlueprint deleted.'] })),
            url: Type.Optional(
              Type.String({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean({ examples: [true] })),
            success: Type.Optional(Type.Boolean({ examples: [true] })),
            name: Type.Optional(Type.String({ examples: ['Sharing group detached.'] })),
            message: Type.Optional(Type.String({ examples: ['Sharing group detached.'] })),
            url: Type.Optional(
              Type.String({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean({ examples: [true] })),
            success: Type.Optional(Type.Boolean({ examples: [true] })),
            name: Type.Optional(
              Type.String({
                examples: [
                  'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
                ],
              }),
            ),
            message: Type.Optional(
              Type.String({
                examples: [
                  'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
                ],
              }),
            ),
            url: Type.Optional(
              Type.String({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ response: Type.Optional(Type.Array(SharingGroupListItemSchema)) }),
        ),
      ),
    },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['SharingGroup deleted'] })),
            message: Type.Optional(Type.String({ examples: ['SharingGroup deleted'] })),
            url: Type.Optional(Type.String({ examples: ['/sharing_groups/delete/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Organisation added to the sharing group.'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Organisation added to the sharing group.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/sharing_groups/addOrg'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Organisation removed from the sharing group.'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Organisation removed from the sharing group.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/sharing_groups/removeOrg'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Server added to the sharing group.'] })),
            message: Type.Optional(
              Type.String({ examples: ['Server added to the sharing group.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/sharing_groups/addServer'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Server removed from the sharing group.'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Server removed from the sharing group.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/sharing_groups/removeServer'] })),
          }),
        ),
      ),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(Type.Object({ Feed: Type.Optional(FeedSchema) }))),
      ),
    },
  },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ Feed: Type.Optional(FeedSchema) }))),
    },
  },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Feed enabled.'] })),
            message: Type.Optional(Type.String({ examples: ['Feed enabled.'] })),
            url: Type.Optional(Type.String({ examples: ['/feeds/enable/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Feed disabled.'] })),
            message: Type.Optional(Type.String({ examples: ['Feed disabled.'] })),
            url: Type.Optional(Type.String({ examples: ['/feeds/disable/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Feed caching job initiated.'] })),
            message: Type.Optional(Type.String({ examples: ['Feed caching job initiated.'] })),
            url: Type.Optional(Type.String({ examples: ['/feeds/cacheFeed'] })),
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
        toStandardSchemaV1(
          Type.Object({
            result: Type.Optional(
              Type.String({ examples: ['Pull queued for background execution.'] }),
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
        toStandardSchemaV1(
          Type.Object({
            result: Type.Optional(
              Type.String({ examples: ['Pull queued for background execution.'] }),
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
        toStandardSchemaV1(
          Type.Object({
            Warninglists: Type.Optional(
              Type.Array(Type.Object({ Warninglist: Type.Optional(WarninglistSchema) })),
            ),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.String({ examples: ['1 warninglist(s) disabled'] })),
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
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Warninglist: Type.Optional(WarninglistSchema) })),
      ),
    },
  },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {},
            {
              examples: [
                { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
              ],
            },
          ),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            name: Type.Optional(
              Type.String({ examples: ['Successfully updated 1 warninglists.'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Successfully updated 1 warninglists.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/warninglists/update'] })),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.Object({ Noticelist: Type.Optional(NoticelistSchema) })),
        ),
      ),
    },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Noticelist: Type.Optional(NoticelistSchema) })),
      ),
    },
  },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Noticelist enabled.'] })),
            message: Type.Optional(Type.String({ examples: ['Noticelist enabled.'] })),
            url: Type.Optional(Type.String({ examples: ['/noticelists/toggleEnable/1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Successfully updated 1 noticelists.'] })),
            message: Type.Optional(
              Type.String({ examples: ['Successfully updated 1 noticelists.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/noticelists/update'] })),
          }),
        ),
      ),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ Object: Type.Optional(ObjectSchema) }))),
    },
  },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Object: Type.Optional(ExtendedObjectSchema) })),
      ),
    },
  },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Object deleted'] })),
            message: Type.Optional(Type.String({ examples: ['Object deleted'] })),
            url: Type.Optional(Type.String({ examples: ['/objects/delete/1'] })),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ response: Type.Optional(Type.Array(ObjectRestSearchListSchema)) }),
        ),
      ),
    },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SightingSchema))) },
  },
}
export const SightingResponseResponse = {
  description: 'Add sighting response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SightingSchema)) } },
}
export const DeleteSightingResponseResponse = {
  description: 'Delete sighting response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Sighting successfully deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['Sighting successfully deleted.'] })),
            url: Type.Optional(Type.String({ examples: ['/sightings/delete/1'] })),
          }),
        ),
      ),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ Tag: Type.Optional(TagListSchema) }))),
    },
  },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Tag deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['Tag deleted.'] })),
            url: Type.Optional(
              Type.String({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ Tag: Type.Optional(TagSchema) }))),
    },
  },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ExtendedTagSchema))) },
  },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(Type.Object({ Log: Type.Optional(LogSchema) }))),
      ),
    },
  },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              AuthKey: Type.Optional(AuthKeySchema),
              User: Type.Optional(
                Type.Object({
                  id: Type.Optional(UserIdSchema),
                  email: Type.Optional(Type.String({ format: 'email' })),
                }),
              ),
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
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ AuthKey: Type.Optional(AuthKeySchema) }))),
    },
  },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            AuthKey: Type.Optional(AuthKeySchema),
            User: Type.Optional(
              Type.Object({
                id: Type.Optional(UserIdSchema),
                org_id: Type.Optional(Type.Union([OrganisationIdSchema, Type.Null()])),
                email: Type.Optional(Type.Union([Type.String({ format: 'email' }), Type.Null()])),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['AuthKey deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['AuthKey deleted.'] })),
            url: Type.Optional(Type.String({ examples: ['/auth_keys/delete/1234'] })),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.Object({ UserSetting: Type.Optional(UserSettingSchema) })),
        ),
      ),
    },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ UserSetting: Type.Optional(UserSettingSchema) })),
      ),
    },
  },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Setting deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['Setting deleted.'] })),
            url: Type.Optional(Type.String({ examples: ['/user_settings/delete/1234'] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Taxonomy: Type.Optional(TaxonomySchema),
              total_count: Type.Optional(
                Type.Integer({ description: 'Amount of related tags to this taxonomy.' }),
              ),
              current_count: Type.Optional(
                Type.Integer({ description: 'Amount of active related tags to this taxonomy.' }),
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
        toStandardSchemaV1(
          Type.Object({
            Taxonomy: Type.Optional(TaxonomySchema),
            entries: Type.Optional(Type.Array(TaxonomyEntrySchema)),
          }),
        ),
      ),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Taxonomy enabled'] })),
            message: Type.Optional(Type.String({ examples: ['Taxonomy enabled'] })),
            url: Type.Optional(Type.String({ examples: ['/taxonomies/enable/1234'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Taxonomy disabled'] })),
            message: Type.Optional(Type.String({ examples: ['Taxonomy disabled'] })),
            url: Type.Optional(Type.String({ examples: ['/taxonomies/disabled/1234'] })),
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
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(
              Type.String({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
            ),
            message: Type.Optional(
              Type.String({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
            ),
            url: Type.Optional(Type.String({ examples: ['/taxonomies/update'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Taxonomy: Type.Optional(TaxonomySchema),
            entries: Type.Optional(Type.Array(ExtendedTaxonomyEntrySchema)),
          }),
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
        toStandardSchemaV1(
          Type.Object({
            namespace: Type.Optional(TaxonomyNamespaceSchema),
            description: Type.Optional(TaxonomyDescriptionSchema),
            version: Type.Optional(Type.Integer()),
            exclusive: Type.Optional(Type.Boolean()),
            predicates: Type.Optional(Type.Array(TaxonomyPredicateExportSchema)),
            values: Type.Optional(Type.Array(TaxonomyValueExportSchema)),
          }),
        ),
      ),
    },
  },
}
export const ApiErrorResponseResponse = {
  description: 'Unexpected API error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
}
export const NotFoundApiErrorResponseResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundApiErrorSchema)) } },
}
export const NotFoundUserTotpDeleteResponseResponse = {
  description: 'The specified resource was not found',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotFoundUserTotpDeleteErrorSchema)) },
  },
}
export const UnauthorizedApiErrorResponseResponse = {
  description:
    'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedApiErrorSchema)) },
  },
}
export const AddCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Collection: Type.Optional(CollectionAddEditSchema) })),
      ),
    },
  },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Collection: Type.Optional(CollectionAddEditSchema) })),
      ),
    },
  },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ Collection: Type.Optional(CollectionFullSchema) })),
      ),
    },
  },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.Object({ Collection: Type.Optional(CollectionFullNoElementsSchema) })),
        ),
      ),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            saved: Type.Optional(Type.Boolean()),
            success: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String({ examples: ['Collection deleted.'] })),
            message: Type.Optional(Type.String({ examples: ['Collection deleted.'] })),
            url: Type.Optional(Type.String({ examples: ['/collections/delete/1'] })),
            id: Type.Optional(ModelIdSchema),
          }),
        ),
      ),
    },
  },
}
