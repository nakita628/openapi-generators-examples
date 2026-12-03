import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AnalystDataIDSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type AnalystDataID = Schema.Schema.Type<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = Schema.Literals(['Note', 'Opinion', 'Relationship'])

export type AnalystDataType = Schema.Schema.Type<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = Schema.Literals([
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

export type AnalystObjectType = Schema.Schema.Type<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['john.doe@admin.test'],
})

export type AnalystDataAuthors = Schema.Schema.Type<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Provide more context'],
})

export type AnalystNoteNote = Schema.Schema.Type<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = Schema.String.annotate({
  description: 'RFC5646 Language code',
  jsonSchemaExamples: ['fr-BE'],
})

export type AnalystNoteLanguage = Schema.Schema.Type<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({
  description:
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
  jsonSchemaExamples: [70],
})

export type AnalystNoteOpinion = Schema.Schema.Type<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'],
})

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const DistributionLevelIdSchema = Schema.Literals(['0', '1', '2', '3', '4', '5']).annotate({
  description:
    'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
  jsonSchemaExamples: ['4'],
})

export type DistributionLevelId = Schema.Schema.Type<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupIntId = Schema.Schema.Type<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = Schema.NullOr(Schema.String.check(Schema.isUUID()))

export type SharingGroupUuidId = Schema.Schema.Type<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = Schema.Union([
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
])

export type SharingGroupId = Schema.Schema.Type<typeof SharingGroupIdSchema>

export const IsLockedSchema = Schema.Boolean

export type IsLocked = Schema.Schema.Type<typeof IsLockedSchema>

export const AnalystDataSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  object_uuid: Schema.optionalKey(UUIDSchema),
  object_type: Schema.optionalKey(AnalystObjectTypeSchema),
  authors: Schema.optionalKey(AnalystDataAuthorsSchema),
  org_uuid: Schema.optionalKey(UUIDSchema),
  orgc_uuid: Schema.optionalKey(UUIDSchema),
  created: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
  ),
  modified: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
  ),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  locked: Schema.optionalKey(IsLockedSchema),
})

export type AnalystData = Schema.Schema.Type<typeof AnalystDataSchema>

export const AnalystNoteSchema = (() => {
  const M0 = Schema.Struct({
    note: Schema.optionalKey(AnalystNoteNoteSchema),
    language: Schema.optionalKey(AnalystNoteLanguageSchema),
    note_type_name: Schema.optionalKey(Schema.Literal('Note')),
  })
  const M1 = AnalystDataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalystNote = Schema.Schema.Type<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = (() => {
  const M0 = Schema.Struct({
    comment: Schema.optionalKey(AnalystNoteNoteSchema),
    opinion: Schema.optionalKey(AnalystNoteOpinionSchema),
    note_type_name: Schema.optionalKey(Schema.Literal('Opinion')),
  })
  const M1 = AnalystDataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalystOpinion = Schema.Schema.Type<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = (() => {
  const M0 = Schema.Struct({
    related_object_uuid: Schema.optionalKey(UUIDSchema),
    related_object_type: Schema.optionalKey(AnalystObjectTypeSchema),
    relationship_type: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['related-to'] }),
    ),
    note_type_name: Schema.optionalKey(Schema.Literal('Relationship')),
  })
  const M1 = AnalystDataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalystRelationship = Schema.Schema.Type<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = Schema.Struct({
  Note: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  Opinion: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  Relationship: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ description: 'Minimal Analyst Data (notes, opinions and relationships).' })

export type MinimalAnalystData = Schema.Schema.Type<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = Schema.Array(Schema.Struct({}))
  .check(Schema.isMaxLength(0))
  .annotate({ description: 'Minimal Analyst Data' })

export type MinimalAnalystDataEmpty = Schema.Schema.Type<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type AttributeId = Schema.Schema.Type<typeof AttributeIdSchema>

export const AttributeTypeSchema = Schema.Literals([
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

export type AttributeType = Schema.Schema.Type<typeof AttributeTypeSchema>

export const AttributeValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 131071, {
    expected: 'a string of at most 131071 characters',
  }),
).annotate({ jsonSchemaExamples: ['127.0.0.1'] })

export type AttributeValue = Schema.Schema.Type<typeof AttributeValueSchema>

export const AttributeCategorySchema = Schema.Literals([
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

export type AttributeCategory = Schema.Schema.Type<typeof AttributeCategorySchema>

export const AttributeCommentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['logged source ip'] })

export type AttributeComment = Schema.Schema.Type<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUID = Schema.Schema.Type<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = Schema.String.annotate({
  description: 'base64 representation of the attachment',
})

export type AttributeAttachment = Schema.Schema.Type<typeof AttributeAttachmentSchema>

export const EventIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type EventId = Schema.Schema.Type<typeof EventIdSchema>

export const ObjectIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ObjectId = Schema.Schema.Type<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['sensor'] })

export type NullableObjectRelation = Schema.Schema.Type<typeof NullableObjectRelationSchema>

export const ToIDSSchema = Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true)))

export type ToIDS = Schema.Schema.Type<typeof ToIDSSchema>

export const NullableTimestampSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^\d+$|^$/)),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed('0')))
  .annotate({ jsonSchemaExamples: ['1617875568'] })

export type NullableTimestamp = Schema.Schema.Type<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type SoftDeletedFlag = Schema.Schema.Type<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type DisableCorrelationFlag = Schema.Schema.Type<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^\d+$|^$/)),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
  .annotate({ jsonSchemaExamples: ['1581984000000000'] })

export type NullableMicroTimestamp = Schema.Schema.Type<typeof NullableMicroTimestampSchema>

export const TagIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TagId = Schema.Schema.Type<typeof TagIdSchema>

export const TagNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['tlp:white'] })

export type TagName = Schema.Schema.Type<typeof TagNameSchema>

export const TagColourSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 7, {
    expected: 'a string of at most 7 characters',
  }),
).annotate({ jsonSchemaExamples: ['#ffffff'] })

export type TagColour = Schema.Schema.Type<typeof TagColourSchema>

export const IsExportableSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
)

export type IsExportable = Schema.Schema.Type<typeof IsExportableSchema>

export const OrganisationIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type OrganisationId = Schema.Schema.Type<typeof OrganisationIdSchema>

export const UserIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const HideTagFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type HideTagFlag = Schema.Schema.Type<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^\d+$/)),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TagNumericalValue = Schema.Schema.Type<typeof TagNumericalValueSchema>

export const IsGalaxySchema = Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true)))

export type IsGalaxy = Schema.Schema.Type<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
)

export type IsCustomGalaxy = Schema.Schema.Type<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = Schema.Number.check(Schema.isInt32()).pipe(
  Schema.withDecodingDefault(Effect.succeed(1)),
)

export type IsInherited = Schema.Schema.Type<typeof IsInheritedSchema>

export const TagNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(TagNameSchema),
  colour: Schema.optionalKey(TagColourSchema),
  exportable: Schema.optionalKey(IsExportableSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  user_id: Schema.optionalKey(UserIdSchema),
  hide_tag: Schema.optionalKey(HideTagFlagSchema),
  numerical_value: Schema.optionalKey(TagNumericalValueSchema),
  is_galaxy: Schema.optionalKey(IsGalaxySchema),
  is_custom_galaxy: Schema.optionalKey(IsCustomGalaxySchema),
  inherited: Schema.optionalKey(IsInheritedSchema),
})

export type TagNoId = Schema.Schema.Type<typeof TagNoIdSchema>

export const TagSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(TagIdSchema) })
  const M1 = TagNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const GalaxyIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type GalaxyId = Schema.Schema.Type<typeof GalaxyIdSchema>

export const GalaxyNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['Ransomware'] })

export type GalaxyName = Schema.Schema.Type<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['ransomware'] })

export type GalaxyType = Schema.Schema.Type<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Ransomware galaxy based on ...'] })

export type GalaxyDescription = Schema.Schema.Type<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['1'] })

export type GalaxyVersion = Schema.Schema.Type<typeof GalaxyVersionSchema>

export const IconSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['globe'] })

export type Icon = Schema.Schema.Type<typeof IconSchema>

export const GalaxyNamespaceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['misp'] })

export type GalaxyNamespace = Schema.Schema.Type<typeof GalaxyNamespaceSchema>

export const GalaxySchema = Schema.Struct({
  id: Schema.optionalKey(GalaxyIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(GalaxyNameSchema),
  type: Schema.optionalKey(GalaxyTypeSchema),
  description: Schema.optionalKey(GalaxyDescriptionSchema),
  version: Schema.optionalKey(GalaxyVersionSchema),
  icon: Schema.optionalKey(IconSchema),
  namespace: Schema.optionalKey(GalaxyNamespaceSchema),
  kill_chain_order: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      jsonSchemaExamples: [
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
})

export type Galaxy = Schema.Schema.Type<typeof GalaxySchema>

export const AttributeNoIdSchema = Schema.Struct({
  event_id: Schema.optionalKey(EventIdSchema),
  object_id: Schema.optionalKey(ObjectIdSchema),
  object_relation: Schema.optionalKey(NullableObjectRelationSchema),
  category: Schema.optionalKey(AttributeCategorySchema),
  type: Schema.optionalKey(AttributeTypeSchema),
  value: Schema.optionalKey(AttributeValueSchema),
  to_ids: Schema.optionalKey(ToIDSSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  timestamp: Schema.optionalKey(NullableTimestampSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  comment: Schema.optionalKey(AttributeCommentSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
  disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
  first_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  last_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  Tag: Schema.optionalKey(Schema.Array(TagSchema)),
  Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
})

export type AttributeNoId = Schema.Schema.Type<typeof AttributeNoIdSchema>

export const AttributeSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(AttributeIdSchema) })
  const M1 = AttributeNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const DecayingModelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d+$/),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Phishing model'] }),
  ),
})

export type DecayingModel = Schema.Schema.Type<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = Schema.Struct({
  lifetime: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [3] }),
  ),
  decay_speed: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [2.3] }),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [30] }),
  ),
  default_base_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [80] }),
  ),
  base_score_config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        {
          'estimative-language:confidence-in-analytic-judgment': 0.25,
          'estimative-language:likelihood-probability': 0.25,
          'phishing:psychological-acceptability': 0.25,
          'phishing:state': 0.2,
        },
      ],
    }),
  ),
})

export type DecayingModelParameters = Schema.Schema.Type<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d+$/),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Phishing model'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 65535, {
        expected: 'a string of at most 65535 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Simple model to rapidly decay phishing website.'] }),
  ),
  parameters: Schema.optionalKey(DecayingModelParametersSchema),
  attribute_types: Schema.optionalKey(Schema.Array(AttributeTypeSchema)),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  all_orgs: Schema.optionalKey(Schema.Boolean),
  ref: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: ['https://arxiv.org/abs/1902.03914'] }),
    ),
  ),
  formula: Schema.optionalKey(Schema.Literal('Polynomial')),
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
  default: Schema.optionalKey(Schema.Boolean),
  isEditable: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Present if the `includeFullModel` flag was set to *true* in the rest search request',
})

export type FullDecayingModel = Schema.Schema.Type<typeof FullDecayingModelSchema>

export const DecayScoreSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [10.5] }),
  ),
  base_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [80] }),
  ),
  decayed: Schema.optionalKey(Schema.Boolean),
  DecayingModel: Schema.optionalKey(Schema.Union([DecayingModelSchema, FullDecayingModelSchema])),
})

export type DecayScore = Schema.Schema.Type<typeof DecayScoreSchema>

export const DecayScoreListSchema = Schema.Array(DecayScoreSchema)

export type DecayScoreList = Schema.Schema.Type<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = (() => {
  const M0 = AttributeSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(AttributeAttachmentSchema),
    event_uuid: Schema.optionalKey(UUIDSchema),
    decay_score: Schema.optionalKey(DecayScoreListSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedAttribute = Schema.Schema.Type<typeof ExtendedAttributeSchema>

export const AttributeListSchema = Schema.Array(AttributeSchema)

export type AttributeList = Schema.Schema.Type<typeof AttributeListSchema>

export const EventInfoSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['logged source ip'] })

export type EventInfo = Schema.Schema.Type<typeof EventInfoSchema>

export const PublishedFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type PublishedFlag = Schema.Schema.Type<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = Schema.Literals(['0', '1', '2']).annotate({
  description:
    'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
})

export type AnalysisLevelId = Schema.Schema.Type<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['321'],
})

export type EventAttributeCount = Schema.Schema.Type<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = Schema.Boolean

export type EventProposalEmailLock = Schema.Schema.Type<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = Schema.Literals(['1', '2', '3', '4']).annotate({
  description:
    'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
})

export type ThreatLevelId = Schema.Schema.Type<typeof ThreatLevelIdSchema>

export const TimestampSchema = Schema.String.check(Schema.isPattern(/^\d+$/))
  .pipe(Schema.withDecodingDefault(Effect.succeed('0')))
  .annotate({ jsonSchemaExamples: ['1617875568'] })

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const ExtendsUUIDSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] })

export type ExtendsUUID = Schema.Schema.Type<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = Schema.Struct({
  org_id: Schema.optionalKey(OrganisationIdSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  info: Schema.optionalKey(EventInfoSchema),
  orgc_id: Schema.optionalKey(OrganisationIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1991-01-15'] })),
  published: Schema.optionalKey(PublishedFlagSchema),
  analysis: Schema.optionalKey(AnalysisLevelIdSchema),
  attribute_count: Schema.optionalKey(EventAttributeCountSchema),
  timestamp: Schema.optionalKey(NullableTimestampSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  proposal_email_lock: Schema.optionalKey(EventProposalEmailLockSchema),
  locked: Schema.optionalKey(IsLockedSchema),
  threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
  publish_timestamp: Schema.optionalKey(TimestampSchema),
  sighting_timestamp: Schema.optionalKey(TimestampSchema),
  disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
  extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
  event_creator_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
})

export type EventNoId = Schema.Schema.Type<typeof EventNoIdSchema>

export const EventSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(EventIdSchema) })
  const M1 = EventNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ObjectNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 131071, {
    expected: 'a string of at most 131071 characters',
  }),
).annotate({ jsonSchemaExamples: ['ail-leak'] })

export type ObjectName = Schema.Schema.Type<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = Schema.String

export type ObjectMetaCategory = Schema.Schema.Type<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = Schema.String

export type ObjectDescription = Schema.Schema.Type<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['1'],
})

export type ObjectTemplateVersion = Schema.Schema.Type<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = Schema.Struct({
  id: Schema.optionalKey(ObjectIdSchema),
  name: Schema.optionalKey(ObjectNameSchema),
  'meta-category': Schema.optionalKey(ObjectMetaCategorySchema),
  description: Schema.optionalKey(ObjectDescriptionSchema),
  template_uuid: Schema.optionalKey(UUIDSchema),
  template_version: Schema.optionalKey(ObjectTemplateVersionSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  comment: Schema.optionalKey(Schema.String),
  deleted: Schema.optionalKey(Schema.Boolean),
  first_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  last_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  Attribute: Schema.optionalKey(Schema.Array(AttributeSchema)),
})

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const TagListSchema = Schema.Array(TagSchema)

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = (() => {
  const M0 = ExtendedAttributeSchema
  const M1 = Schema.Struct({
    Event: Schema.optionalKey(EventSchema),
    Object: Schema.optionalKey(ObjectSchema),
    Tag: Schema.optionalKey(TagListSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttributeRestSearchListItem = Schema.Schema.Type<
  typeof AttributeRestSearchListItemSchema
>

export const AttributeRestSearchListSchema = Schema.Array(AttributeRestSearchListItemSchema)

export type AttributeRestSearchList = Schema.Schema.Type<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = Schema.Struct({}).annotate({
  description:
    'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
  jsonSchemaExamples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]],
})

export type AttributeStatisticsResponse = Schema.Schema.Type<
  typeof AttributeStatisticsResponseSchema
>

export const DescribeAttributeTypesResponseSchema = Schema.Struct({
  sane_defaults: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        {
          md5: { default_category: 'Payload delivery', to_ids: 1 },
          pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
        },
      ],
    }),
  ),
  types: Schema.optionalKey(Schema.Array(AttributeTypeSchema)),
  categories: Schema.optionalKey(Schema.Array(AttributeCategorySchema)),
  category_type_mappings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        {
          'Internal reference': ['text', 'link', 'comment', 'other'],
          'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
        },
      ],
    }),
  ),
}).annotate({
  description: 'Lists available attribute types, default categories and category-type mappings.',
})

export type DescribeAttributeTypesResponse = Schema.Schema.Type<
  typeof DescribeAttributeTypesResponseSchema
>

export const PageSearchFilterSchema = Schema.NullOr(
  Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
)

export type PageSearchFilter = Schema.Schema.Type<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = Schema.NullOr(
  Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
).annotate({
  description:
    "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
})

export type LimitSearchFilter = Schema.Schema.Type<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['ORGNAME'] })

export type OrganisationName = Schema.Schema.Type<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = Schema.NullOr(
  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['tlp:amber'] })),
)

export type TagsRestSearchFilter = Schema.Schema.Type<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = Schema.String.annotate({
  description:
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
  jsonSchemaExamples: ['malware'],
})

export type SearchAllRestSearchFilter = Schema.Schema.Type<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
})

export type DateRestSearchFilter = Schema.Schema.Type<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = Schema.NullOr(
  Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
).annotate({
  description:
    'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
})

export type LastRestSearchFilter = Schema.Schema.Type<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Extends the response with the base64 representation of the attachment, if there is one',
})

export type WithAttachmentsRestSearchFilter = Schema.Schema.Type<
  typeof WithAttachmentsRestSearchFilterSchema
>

export const EnforceWarninglistRestSearchFilterSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Should the warning list be enforced. Adds blocked field for matching attributes',
})

export type EnforceWarninglistRestSearchFilter = Schema.Schema.Type<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = Schema.NullOr(Schema.Boolean)

export type ToIDSRestSearchFlag = Schema.Schema.Type<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
})

export type SoftDeletedFlagValuesToInclude = Schema.Schema.Type<
  typeof SoftDeletedFlagValuesToIncludeSchema
>

export const SharingGroupIDRestSearchFilterSchema = Schema.NullOr(Schema.Unknown).annotate({
  description: 'Sharing group ID(s), either as single string or list of IDs',
})

export type SharingGroupIDRestSearchFilter = Schema.Schema.Type<
  typeof SharingGroupIDRestSearchFilterSchema
>

export const DecayingModelRestSearchFilterSchema = Schema.String.annotate({
  description: 'Specify the decaying model from which the decaying score should be calculated',
})

export type DecayingModelRestSearchFilter = Schema.Schema.Type<
  typeof DecayingModelRestSearchFilterSchema
>

export const DecayingModelScoreRestSearchFilterSchema = Schema.String.annotate({
  description: 'An alias to override on-the-fly the threshold of the decaying model',
})

export type DecayingModelScoreRestSearchFilter = Schema.Schema.Type<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include matching eventUuids in the response' })

export type IncludeEventUUIDRestSearchFlag = Schema.Schema.Type<
  typeof IncludeEventUUIDRestSearchFlagSchema
>

export const IncludeEventTagsRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include tags of matching events in the response' })

export type IncludeEventTagsRestSearchFlag = Schema.Schema.Type<
  typeof IncludeEventTagsRestSearchFlagSchema
>

export const IncludeProposalsRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include proposals of matching events in the response' })

export type IncludeProposalsRestSearchFlag = Schema.Schema.Type<
  typeof IncludeProposalsRestSearchFlagSchema
>

export const RequestedAttributesRestSearchFilterSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['id'] }),
).annotate({ description: 'List of properties that will be selected in the CSV export' })

export type RequestedAttributesRestSearchFilter = Schema.Schema.Type<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Adds events context fields in the CSV export',
})

export type IncludeContextRestSearchFlag = Schema.Schema.Type<
  typeof IncludeContextRestSearchFlagSchema
>

export const HeaderlessRestSearchFlagSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Removes header in the CSV export',
})

export type HeaderlessRestSearchFlag = Schema.Schema.Type<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = Schema.NullOr(Schema.Boolean)

export type IncludeWarninglistHitsRestSearchFlag = Schema.Schema.Type<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = Schema.NullOr(Schema.String).annotate({
  jsonSchemaExamples: ['mitre-attack'],
})

export type AttackGalaxyRestSearchFilter = Schema.Schema.Type<
  typeof AttackGalaxyRestSearchFilterSchema
>

export const ObjectRelationRestSearchFilterSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Filter by the attribute object relation value',
  jsonSchemaExamples: ['filepath'],
})

export type ObjectRelationRestSearchFilter = Schema.Schema.Type<
  typeof ObjectRelationRestSearchFilterSchema
>

export const IncludeSightingDbRestSearchFlagSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Extend response with Sightings DB results if the module is enabled',
})

export type IncludeSightingDbRestSearchFlag = Schema.Schema.Type<
  typeof IncludeSightingDbRestSearchFlagSchema
>

export const IncludeCorrelationsRestSearchFlagSchema = Schema.NullOr(Schema.Boolean)

export type IncludeCorrelationsRestSearchFlag = Schema.Schema.Type<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include all enabled decaying score' })

export type IncludeDecayScoreRestSearchFlag = Schema.Schema.Type<
  typeof IncludeDecayScoreRestSearchFlagSchema
>

export const IncludeFullModelRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include all model information of matching events in the response' })

export type IncludeFullModelRestSearchFlag = Schema.Schema.Type<
  typeof IncludeFullModelRestSearchFlagSchema
>

export const ExcludeDecayedRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Should the decayed elements by excluded' })

export type ExcludeDecayedRestSearchFlag = Schema.Schema.Type<
  typeof ExcludeDecayedRestSearchFlagSchema
>

export const AttributesRestSearchReturnFormatSchema = Schema.Literals([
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
]).annotate({ description: 'Format of the response payload' })

export type AttributesRestSearchReturnFormat = Schema.Schema.Type<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = Schema.Struct({
  page: Schema.optionalKey(PageSearchFilterSchema),
  limit: Schema.optionalKey(LimitSearchFilterSchema),
  value: Schema.optionalKey(AttributeValueSchema),
  value1: Schema.optionalKey(AttributeValueSchema),
  value2: Schema.optionalKey(AttributeValueSchema),
  type: Schema.optionalKey(AttributeTypeSchema),
  category: Schema.optionalKey(AttributeCategorySchema),
  org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
  tags: Schema.optionalKey(TagsRestSearchFilterSchema),
  searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
  from: Schema.optionalKey(DateRestSearchFilterSchema),
  to: Schema.optionalKey(DateRestSearchFilterSchema),
  last: Schema.optionalKey(LastRestSearchFilterSchema),
  eventid: Schema.optionalKey(EventIdSchema),
  withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  publish_timestamp: Schema.optionalKey(TimestampSchema),
  published: Schema.optionalKey(PublishedFlagSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
  attribute_timestamp: Schema.optionalKey(TimestampSchema),
  enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
  to_ids: Schema.optionalKey(ToIDSRestSearchFlagSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagValuesToIncludeSchema),
  event_timestamp: Schema.optionalKey(TimestampSchema),
  threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
  eventinfo: Schema.optionalKey(Schema.String.annotate({ description: 'Quick event description' })),
  sharinggroup: Schema.optionalKey(SharingGroupIDRestSearchFilterSchema),
  decayingModel: Schema.optionalKey(DecayingModelRestSearchFilterSchema),
  score: Schema.optionalKey(DecayingModelScoreRestSearchFilterSchema),
  first_seen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    }),
  ),
  last_seen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    }),
  ),
  includeEventUuid: Schema.optionalKey(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: Schema.optionalKey(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: Schema.optionalKey(IncludeProposalsRestSearchFlagSchema),
  requested_attributes: Schema.optionalKey(RequestedAttributesRestSearchFilterSchema),
  includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
  headerless: Schema.optionalKey(HeaderlessRestSearchFlagSchema),
  includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
  attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
  object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
  includeSightings: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: Schema.optionalKey(IncludeCorrelationsRestSearchFlagSchema),
  modelOverrides: Schema.optionalKey(DecayingModelParametersSchema),
  includeDecayScore: Schema.optionalKey(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: Schema.optionalKey(IncludeFullModelRestSearchFlagSchema),
  excludeDecayed: Schema.optionalKey(ExcludeDecayedRestSearchFlagSchema),
  returnFormat: Schema.optionalKey(AttributesRestSearchReturnFormatSchema),
})

export type AttributeRestSearchFilter = Schema.Schema.Type<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = Schema.Struct({
  id: Schema.optionalKey(OrganisationIdSchema),
  name: Schema.optionalKey(OrganisationNameSchema),
  uuid: Schema.optionalKey(UUIDSchema),
})

export type EventOrganisation = Schema.Schema.Type<typeof EventOrganisationSchema>

export const EventTagIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type EventTagId = Schema.Schema.Type<typeof EventTagIdSchema>

export const IsLocalSchema = Schema.Boolean

export type IsLocal = Schema.Schema.Type<typeof IsLocalSchema>

export const EventTagSchema = Schema.Struct({
  id: Schema.optionalKey(EventTagIdSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  tag_id: Schema.optionalKey(TagIdSchema),
  local: Schema.optionalKey(IsLocalSchema),
  Tag: Schema.optionalKey(TagSchema),
})

export type EventTag = Schema.Schema.Type<typeof EventTagSchema>

export const EventTagListSchema = Schema.Array(EventTagSchema)

export type EventTagList = Schema.Schema.Type<typeof EventTagListSchema>

export const EventReportIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type EventReportId = Schema.Schema.Type<typeof EventReportIdSchema>

export const EventReportNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Report of the incident'] })

export type EventReportName = Schema.Schema.Type<typeof EventReportNameSchema>

export const EventReportValueSchema = Schema.String

export type EventReportValue = Schema.Schema.Type<typeof EventReportValueSchema>

export const EventReportNoIdSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  name: Schema.optionalKey(EventReportNameSchema),
  content: Schema.optionalKey(EventReportValueSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  timestamp: Schema.optionalKey(NullableTimestampSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
})

export type EventReportNoId = Schema.Schema.Type<typeof EventReportNoIdSchema>

export const EventReportSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(EventReportIdSchema) })
  const M1 = EventReportNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EventReport = Schema.Schema.Type<typeof EventReportSchema>

export const FeedIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type FeedId = Schema.Schema.Type<typeof FeedIdSchema>

export const FeedNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['CIRCL OSINT Feed'] })

export type FeedName = Schema.Schema.Type<typeof FeedNameSchema>

export const FeedProviderSchema = Schema.String.annotate({ jsonSchemaExamples: ['CIRCL'] })

export type FeedProvider = Schema.Schema.Type<typeof FeedProviderSchema>

export const FeedUrlSchema = Schema.String.annotate({
  jsonSchemaExamples: ['https://www.circl.lu/doc/misp/feed-osint'],
})

export type FeedUrl = Schema.Schema.Type<typeof FeedUrlSchema>

export const FeedRulesSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Stringified JSON filter rules.',
  jsonSchemaExamples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
})

export type FeedRules = Schema.Schema.Type<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = Schema.Boolean

export type FeedEnabledFlag = Schema.Schema.Type<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = Schema.Boolean

export type IsDefault = Schema.Schema.Type<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = Schema.Literals(['1', 'csv', 'freetext', 'misp'])

export type FeedSourceFormat = Schema.Schema.Type<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = Schema.Boolean.annotate({
  description: 'target_event option might be considered',
})

export type FeedFixedEvent = Schema.Schema.Type<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = Schema.Boolean.annotate({
  description: 'Merge attributes (only add new attribute, remove revoked attributes)',
})

export type FeedDeltaMergeFlag = Schema.Schema.Type<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = Schema.Boolean.annotate({
  description: 'The IDS flags will be set to Off for this feed',
})

export type FeedOverrideIDSFlag = Schema.Schema.Type<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = Schema.NullOr(Schema.String).annotate({
  jsonSchemaExamples: [
    '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
  ],
})

export type FeedSettings = Schema.Schema.Type<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = Schema.Literals(['local', 'network']).annotate({
  description:
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
})

export type FeedInputSource = Schema.Schema.Type<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = Schema.Boolean.annotate({
  description: 'The IDS flags will be set to Off for this feed',
})

export type FeedDeleteLocalFileFlag = Schema.Schema.Type<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = Schema.Boolean.annotate({
  description: 'The lookup will not be visible in the feed correlation',
})

export type FeedLookupVisibleFlag = Schema.Schema.Type<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Headers to be passed with the requests. All separated by \n',
  jsonSchemaExamples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'],
})

export type FeedHeaders = Schema.Schema.Type<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = Schema.Boolean.annotate({
  description: 'The feed is cached',
})

export type FeedCachingEnabledFlag = Schema.Schema.Type<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = Schema.Boolean.annotate({
  description: 'The IDS flags will be set to On for this feed',
})

export type FeedForceToIDSFlag = Schema.Schema.Type<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = Schema.NullOr(
  Schema.Union([TimestampSchema, Schema.Boolean]),
)

export type FeedCacheTimestamp = Schema.Schema.Type<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(FeedNameSchema),
  provider: Schema.optionalKey(FeedProviderSchema),
  url: Schema.optionalKey(FeedUrlSchema),
  rules: Schema.optionalKey(FeedRulesSchema),
  enabled: Schema.optionalKey(FeedEnabledFlagSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  tag_id: Schema.optionalKey(TagIdSchema),
  default: Schema.optionalKey(IsDefaultSchema),
  source_format: Schema.optionalKey(FeedSourceFormatSchema),
  fixed_event: Schema.optionalKey(FeedFixedEventSchema),
  delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  publish: Schema.optionalKey(PublishedFlagSchema),
  override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
  settings: Schema.optionalKey(FeedSettingsSchema),
  input_source: Schema.optionalKey(FeedInputSourceSchema),
  delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
  lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
  headers: Schema.optionalKey(FeedHeadersSchema),
  caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
  force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
  orgc_id: Schema.optionalKey(OrganisationIdSchema),
  cache_timestamp: Schema.optionalKey(FeedCacheTimestampSchema),
})

export type FeedNoId = Schema.Schema.Type<typeof FeedNoIdSchema>

export const FeedSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(FeedIdSchema) })
  const M1 = FeedNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Feed = Schema.Schema.Type<typeof FeedSchema>

type ExtendedEventType = Schema.Schema.Type<typeof EventSchema> & {
  Feed?: Schema.Schema.Type<typeof FeedSchema>
  Org?: Schema.Schema.Type<typeof EventOrganisationSchema>
  Orgc?: Schema.Schema.Type<typeof EventOrganisationSchema>
  Attribute?: Schema.Schema.Type<typeof AttributeListSchema>
  ShadowAttribute?: Schema.Schema.Type<typeof AttributeListSchema>
  RelatedEvent?: readonly { Event?: ExtendedEventType }[]
  Galaxy?: readonly Schema.Schema.Type<typeof GalaxySchema>[]
  Object?: readonly Schema.Schema.Type<typeof ObjectSchema>[]
  EventReport?: readonly Schema.Schema.Type<typeof EventReportSchema>[]
  Tag?: Schema.Schema.Type<typeof TagListSchema>
}

export const ExtendedEventSchema: Schema.Codec<ExtendedEventType, unknown> = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    Feed: Schema.optionalKey(FeedSchema),
    Org: Schema.optionalKey(EventOrganisationSchema),
    Orgc: Schema.optionalKey(EventOrganisationSchema),
    Attribute: Schema.optionalKey(AttributeListSchema),
    ShadowAttribute: Schema.optionalKey(AttributeListSchema),
    RelatedEvent: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ Event: Schema.optionalKey(Schema.suspend(() => ExtendedEventSchema)) }),
      ),
    ),
    Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
    Object: Schema.optionalKey(Schema.Array(ObjectSchema)),
    EventReport: Schema.optionalKey(Schema.Array(EventReportSchema)),
    Tag: Schema.optionalKey(TagListSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedEvent = Schema.Schema.Type<typeof ExtendedEventSchema>

export const EditedEventSchema = Schema.Struct({
  Event: Schema.optionalKey(
    (() => {
      const M0 = ExtendedEventSchema
      const M1 = Schema.Struct({
        event_creator_email: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
        Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
        Object: Schema.optionalKey(Schema.Array(ObjectSchema)),
        EventReport: Schema.optionalKey(Schema.Array(EventReportSchema)),
        Tag: Schema.optionalKey(Schema.Array(TagSchema)),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type EditedEvent = Schema.Schema.Type<typeof EditedEventSchema>

export const SlimEventSchema = Schema.Struct({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: Schema.optionalKey(UUIDSchema),
})

export type SlimEvent = Schema.Schema.Type<typeof SlimEventSchema>

export const EventListSchema = Schema.Array(EventSchema)

export type EventList = Schema.Schema.Type<typeof EventListSchema>

export const ExtendedEventListSchema = Schema.Array(ExtendedEventSchema)

export type ExtendedEventList = Schema.Schema.Type<typeof ExtendedEventListSchema>

export const SlimEventListSchema = Schema.Array(SlimEventSchema)

export type SlimEventList = Schema.Schema.Type<typeof SlimEventListSchema>

export const EventRestSearchListSchema = Schema.Array(
  Schema.Struct({
    Event: Schema.optionalKey(
      (() => {
        const M0 = ExtendedEventSchema
        const M1 = SlimEventSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  }),
)

export type EventRestSearchList = Schema.Schema.Type<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['sensor'] })

export type ObjectRelation = Schema.Schema.Type<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    Event: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(EventIdSchema),
        info: Schema.optionalKey(EventInfoSchema),
        org_id: Schema.optionalKey(OrganisationIdSchema),
        orgc_id: Schema.optionalKey(OrganisationIdSchema),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedObject = Schema.Schema.Type<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ObjectTemplateId = Schema.Schema.Type<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = Schema.Struct({
  Object: Schema.optionalKey(ObjectSchema),
})

export type ObjectRestSearchList = Schema.Schema.Type<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include also exportable tags' })

export type IncludeAllTagsRestSearchFilter = Schema.Schema.Type<
  typeof IncludeAllTagsRestSearchFilterSchema
>

export const AllowProposalBlockingRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
})

export type AllowProposalBlockingRestSearchFlag = Schema.Schema.Type<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Will only return the metadata of the given query scope, contained data is omitted.',
})

export type MetadataRestSearchFilter = Schema.Schema.Type<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = Schema.Literal('json').annotate({
  description: 'Format of the response payload',
})

export type ObjectsRestSearchReturnFormat = Schema.Schema.Type<
  typeof ObjectsRestSearchReturnFormatSchema
>

export const ObjectRestSearchFilterSchema = Schema.Struct({
  page: Schema.optionalKey(PageSearchFilterSchema),
  limit: Schema.optionalKey(LimitSearchFilterSchema),
  quickFilter: Schema.optionalKey(SearchAllRestSearchFilterSchema),
  searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
  object_name: Schema.optionalKey(ObjectNameSchema),
  object_template_uuid: Schema.optionalKey(UUIDSchema),
  object_template_version: Schema.optionalKey(ObjectTemplateVersionSchema),
  eventid: Schema.optionalKey(EventIdSchema),
  eventinfo: Schema.optionalKey(EventInfoSchema),
  ignore: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true matches both true and false values for `to_ids` and `published`',
  }),
  from: Schema.optionalKey(DateRestSearchFilterSchema),
  to: Schema.optionalKey(DateRestSearchFilterSchema),
  date: Schema.optionalKey(DateRestSearchFilterSchema),
  tags: Schema.optionalKey(TagsRestSearchFilterSchema),
  last: Schema.optionalKey(LastRestSearchFilterSchema),
  event_timestamp: Schema.optionalKey(TimestampSchema),
  publish_timestamp: Schema.optionalKey(TimestampSchema),
  org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
  uuid: Schema.optionalKey(UUIDSchema),
  value: Schema.optionalKey(AttributeValueSchema),
  type: Schema.optionalKey(AttributeTypeSchema),
  category: Schema.optionalKey(AttributeCategorySchema),
  object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
  attribute_timestamp: Schema.optionalKey(TimestampSchema),
  first_seen: Schema.optionalKey(NullableMicroTimestampSchema),
  last_seen: Schema.optionalKey(NullableMicroTimestampSchema),
  comment: Schema.optionalKey(AttributeCommentSchema),
  to_ids: Schema.optionalKey(ToIDSRestSearchFlagSchema),
  published: Schema.optionalKey(PublishedFlagSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
  withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
  enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
  includeAllTags: Schema.optionalKey(IncludeAllTagsRestSearchFilterSchema),
  includeEventUuid: Schema.optionalKey(IncludeEventUUIDRestSearchFlagSchema),
  include_event_uuid: Schema.optionalKey(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: Schema.optionalKey(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: Schema.optionalKey(IncludeProposalsRestSearchFlagSchema),
  includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
  includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
  includeSightings: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
  includeSightingdb: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: Schema.optionalKey(IncludeCorrelationsRestSearchFlagSchema),
  includeDecayScore: Schema.optionalKey(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: Schema.optionalKey(IncludeFullModelRestSearchFlagSchema),
  allow_proposal_blocking: Schema.optionalKey(AllowProposalBlockingRestSearchFlagSchema),
  metadata: Schema.optionalKey(MetadataRestSearchFilterSchema),
  attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
  excludeDecayed: Schema.optionalKey(ExcludeDecayedRestSearchFlagSchema),
  decayingModel: Schema.optionalKey(DecayingModelRestSearchFilterSchema),
  modelOverrides: Schema.optionalKey(DecayingModelParametersSchema),
  score: Schema.optionalKey(DecayingModelScoreRestSearchFilterSchema),
  returnFormat: Schema.optionalKey(ObjectsRestSearchReturnFormatSchema),
})

export type ObjectRestSearchFilter = Schema.Schema.Type<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type SightingId = Schema.Schema.Type<typeof SightingIdSchema>

export const SightingSchema = Schema.Struct({
  id: Schema.optionalKey(SightingIdSchema),
  attribute_id: Schema.optionalKey(AttributeIdSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  date_sighting: Schema.optionalKey(TimestampSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  source: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  attribute_uuid: Schema.optionalKey(UUIDSchema),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      uuid: Schema.optionalKey(UUIDSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
    }),
  ),
})

export type Sighting = Schema.Schema.Type<typeof SightingSchema>

export const GalaxyClusterIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type GalaxyClusterId = Schema.Schema.Type<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Brute Force - T1110'] })

export type GalaxyClusterValue = Schema.Schema.Type<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['mitre-enterprise-attack-attack-pattern'] })

export type GalaxyClusterType = Schema.Schema.Type<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({
  jsonSchemaExamples: [
    'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
  ],
})

export type GalaxyClusterDescription = Schema.Schema.Type<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['https://github.com/mitre/cti'] })

export type GalaxyClusterSource = Schema.Schema.Type<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['MITRE'] }),
)

export type GalaxyClusterAuthors = Schema.Schema.Type<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type GalaxyClusterVersion = Schema.Schema.Type<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type GalaxyElementId = Schema.Schema.Type<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['categories'] })

export type GalaxyElementKey = Schema.Schema.Type<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Military'] })

export type GalaxyElementValue = Schema.Schema.Type<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = Schema.Struct({
  id: Schema.optionalKey(GalaxyElementIdSchema),
  galaxy_cluster_id: Schema.optionalKey(GalaxyClusterIdSchema),
  key: Schema.optionalKey(GalaxyElementKeySchema),
  value: Schema.optionalKey(GalaxyElementValueSchema),
})

export type GalaxyElement = Schema.Schema.Type<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = Schema.Array(GalaxyElementSchema)

export type GalaxyElementList = Schema.Schema.Type<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = Schema.Array(GalaxyElementSchema)

export type GalaxyClusterRelationList = Schema.Schema.Type<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  collection_uuid: Schema.optionalKey(UUIDSchema),
  type: Schema.optionalKey(GalaxyClusterTypeSchema),
  value: Schema.optionalKey(GalaxyClusterValueSchema),
  tag_name: Schema.optionalKey(TagNameSchema),
  description: Schema.optionalKey(GalaxyClusterDescriptionSchema),
  galaxy_id: Schema.optionalKey(GalaxyIdSchema),
  source: Schema.optionalKey(GalaxyClusterSourceSchema),
  authors: Schema.optionalKey(GalaxyClusterAuthorsSchema),
  version: Schema.optionalKey(GalaxyClusterVersionSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  orgc_id: Schema.optionalKey(OrganisationIdSchema),
  default: Schema.optionalKey(IsDefaultSchema),
  locked: Schema.optionalKey(IsLockedSchema),
  extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
  extends_version: Schema.optionalKey(GalaxyClusterVersionSchema),
  published: Schema.optionalKey(PublishedFlagSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
  GalaxyElement: Schema.optionalKey(Schema.Array(GalaxyElementSchema)),
})

export type GalaxyClusterNoId = Schema.Schema.Type<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = (() => {
  const M0 = GalaxyClusterNoIdSchema
  const M1 = Schema.Struct({
    Galaxy: Schema.optionalKey(Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GalaxyClusterNoIdWithGalaxy = Schema.Schema.Type<
  typeof GalaxyClusterNoIdWithGalaxySchema
>

export const GalaxyClusterSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(GalaxyClusterIdSchema) })
  const M1 = GalaxyClusterNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
})

export type GalaxyCluster = Schema.Schema.Type<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['ADMIN'] })

export type OrganisationType = Schema.Schema.Type<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(OrganisationNameSchema),
  date_created: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-06-14 14:29:19'] }),
  ),
  date_modified: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-06-14 14:29:19'] }),
  ),
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(OrganisationTypeSchema),
  nationality: Schema.optionalKey(Schema.String),
  sector: Schema.optionalKey(Schema.String),
  created_by: Schema.optionalKey(UserIdSchema),
  uuid: Schema.optionalKey(Schema.String),
  contacts: Schema.optionalKey(Schema.NullOr(Schema.String)),
  local: Schema.optionalKey(Schema.Boolean),
  restricted_to_domain: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    ),
  ),
  landingpage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user_count: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
      jsonSchemaExamples: ['3'],
    }),
  ),
  created_by_email: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type OrganisationNoId = Schema.Schema.Type<typeof OrganisationNoIdSchema>

export const OrganisationSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(OrganisationIdSchema) })
  const M1 = OrganisationNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Organisation = Schema.Schema.Type<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = (() => {
  const M0 = GalaxyClusterSchema
  const M1 = Schema.Struct({
    Galaxy: Schema.optionalKey(GalaxySchema),
    GalaxyClusterRelation: Schema.optionalKey(GalaxyClusterRelationListSchema),
    Org: Schema.optionalKey(OrganisationSchema),
    Orgc: Schema.optionalKey(OrganisationSchema),
    tag_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tag_id: Schema.optionalKey(TagIdSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: "A galaxy cluster with all it's details." })

export type ExtendedGalaxyCluster = Schema.Schema.Type<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = Schema.Struct({
  Galaxy: Schema.optionalKey(GalaxySchema),
  GalaxyCluster: Schema.optionalKey(Schema.Array(GalaxyClusterSchema)),
}).annotate({ description: "A galaxy with it's galaxy cluster details." })

export type ExtendedGalaxy = Schema.Schema.Type<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = Schema.Struct({
  name: Schema.optionalKey(GalaxyNameSchema),
  type: Schema.optionalKey(GalaxyTypeSchema),
  authors: Schema.optionalKey(GalaxyClusterAuthorsSchema),
  version: Schema.optionalKey(Schema.Union([Schema.Boolean, GalaxyClusterVersionSchema])),
  uuid: Schema.optionalKey(UUIDSchema),
  source: Schema.optionalKey(GalaxyClusterSourceSchema),
  values: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(GalaxyClusterDescriptionSchema),
        uuid: Schema.optionalKey(UUIDSchema),
        value: Schema.optionalKey(GalaxyClusterValueSchema),
        extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
        extends_Version: Schema.optionalKey(GalaxyClusterVersionSchema),
        meta: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Each Galaxy element associated to this cluster represents a key-value property.',
            jsonSchemaExamples: [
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
}).annotate({ description: 'Galaxy and clusters representation in misp-galaxy format.' })

export type GalaxyMispFormat = Schema.Schema.Type<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = Schema.String.annotate({
  description:
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
  jsonSchemaExamples: ['botnet'],
})

export type GalaxyValueSearchFilter = Schema.Schema.Type<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = Schema.Struct({
  GalaxyCluster: Schema.optionalKey(GalaxyClusterNoIdWithGalaxySchema),
})

export type ImportGalaxyClusterItem = Schema.Schema.Type<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TagCollectionId = Schema.Schema.Type<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TaxonomyId = Schema.Schema.Type<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = Schema.String.annotate({ jsonSchemaExamples: ['tlp'] })

export type TaxonomyNamespace = Schema.Schema.Type<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
  ],
})

export type TaxonomyDescription = Schema.Schema.Type<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['5'],
})

export type TaxonomyVersion = Schema.Schema.Type<typeof TaxonomyVersionSchema>

export const TaxonomySchema = Schema.Struct({
  id: Schema.optionalKey(TaxonomyIdSchema),
  namespace: Schema.optionalKey(TaxonomyNamespaceSchema),
  description: Schema.optionalKey(TaxonomyDescriptionSchema),
  version: Schema.optionalKey(TaxonomyVersionSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  exclusive: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type Taxonomy = Schema.Schema.Type<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TaxonomyPredicateId = Schema.Schema.Type<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = Schema.String.annotate({
  jsonSchemaExamples: ['white'],
})

export type TaxonomyPredicateValue = Schema.Schema.Type<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    '(TLP:WHITE) Information can be shared publicly in accordance with the law.',
  ],
})

export type TaxonomyPredicateExpanded = Schema.Schema.Type<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
  ],
})

export type TaxonomyPredicateDescription = Schema.Schema.Type<
  typeof TaxonomyPredicateDescriptionSchema
>

export const TaxonomyPredicateSchema = Schema.Struct({
  id: Schema.optionalKey(TaxonomyPredicateIdSchema),
  taxonomy_id: Schema.optionalKey(TaxonomyIdSchema),
  value: Schema.optionalKey(TaxonomyPredicateValueSchema),
  expanded: Schema.optionalKey(TaxonomyPredicateExpandedSchema),
  colour: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#ffffff'] })),
  description: Schema.optionalKey(TaxonomyPredicateDescriptionSchema),
  exclusive: Schema.optionalKey(Schema.Boolean),
  numerical_value: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TaxonomyPredicate = Schema.Schema.Type<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = Schema.Struct({
  Tag: Schema.optionalKey(TagSchema),
  Taxonomy: Schema.optionalKey(TaxonomySchema),
  TaxonomyPredicate: Schema.optionalKey(TaxonomyPredicateSchema),
  GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema),
})

export type ExtendedTag = Schema.Schema.Type<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = Schema.Struct({
  value: Schema.optionalKey(TaxonomyPredicateValueSchema),
  expanded: Schema.optionalKey(TaxonomyPredicateExpandedSchema),
})

export type TaxonomyPredicateExport = Schema.Schema.Type<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['spam'] })),
  expanded: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['spam'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
      ],
    }),
  ),
})

export type TaxonomyEntryExport = Schema.Schema.Type<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = Schema.Struct({
  predicate: Schema.optionalKey(TaxonomyPredicateValueSchema),
  entry: Schema.optionalKey(Schema.Array(TaxonomyEntryExportSchema)),
})

export type TaxonomyValueExport = Schema.Schema.Type<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = Schema.Struct({
  tag: Schema.optionalKey(TagNameSchema),
  expanded: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  exclusive_predicate: Schema.optionalKey(Schema.Boolean),
  existing_tag: Schema.optionalKey(Schema.Boolean),
})

export type TaxonomyEntry = Schema.Schema.Type<typeof TaxonomyEntrySchema>

export const ServerIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ServerId = Schema.Schema.Type<typeof ServerIdSchema>

export const RoleIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type RoleId = Schema.Schema.Type<typeof RoleIdSchema>

export const UserNoIdSchema = Schema.Struct({
  org_id: Schema.optionalKey(OrganisationIdSchema),
  server_id: Schema.optionalKey(ServerIdSchema),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  autoalert: Schema.optionalKey(Schema.Boolean),
  authkey: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 40, {
          expected: 'a string of 40 characters',
        }),
      ),
    ).annotate({
      description:
        'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      jsonSchemaExamples: ['894c8d095180c7ea28789092e96ca6424199aa4f'],
    }),
  ),
  invited_by: Schema.optionalKey(UserIdSchema),
  gpgkey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certif_public: Schema.optionalKey(Schema.NullOr(Schema.String)),
  nids_sid: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d+$/),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['4000000'] }),
  ),
  termsaccepted: Schema.optionalKey(Schema.Boolean),
  newsread: Schema.optionalKey(TimestampSchema),
  role_id: Schema.optionalKey(RoleIdSchema),
  change_pw: Schema.optionalKey(
    Schema.Literals(['0', '1']).annotate({ description: 'Password change required.' }),
  ),
  contactalert: Schema.optionalKey(Schema.Boolean),
  disabled: Schema.optionalKey(Schema.Boolean),
  expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  current_login: Schema.optionalKey(TimestampSchema),
  last_login: Schema.optionalKey(TimestampSchema),
  force_logout: Schema.optionalKey(Schema.Boolean),
  date_created: Schema.optionalKey(TimestampSchema),
  date_modified: Schema.optionalKey(TimestampSchema),
})

export type UserNoId = Schema.Schema.Type<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = (() => {
  const M0 = UserNoIdSchema
  const M1 = Schema.Struct({
    events: Schema.optionalKey(Schema.Number),
    attributes: Schema.optionalKey(Schema.Number),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedTaxonomyEntry = Schema.Schema.Type<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = Schema.Struct({
  widget: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MispStatusWidget'] })),
  position: Schema.optionalKey(
    Schema.Struct({
      x: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['0'] }),
      ),
      y: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['0'] }),
      ),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['2'] }),
      ),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['2'] }),
      ),
    }),
  ),
})

export type DashboardUserSetting = Schema.Schema.Type<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [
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

export type PublishAlertFilterUserSetting = Schema.Schema.Type<
  typeof PublishAlertFilterUserSettingSchema
>

export const DashboardAccessUserSettingSchema = Schema.Boolean

export type DashboardAccessUserSetting = Schema.Schema.Type<typeof DashboardAccessUserSettingSchema>

export const HomepageUserSettingSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/events/index'] })),
})

export type HomepageUserSetting = Schema.Schema.Type<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [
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

export type DefaultRestSearchParametersUserSetting = Schema.Schema.Type<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [[{ "false-positive:risk='medium'": 99 }]],
})

export type TagNumericalValueOverrideUserSetting = Schema.Schema.Type<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['clusters'] }),
)

export type EventIndexHideColumnsUserSetting = Schema.Schema.Type<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type UserSettingId = Schema.Schema.Type<typeof UserSettingIdSchema>

export const UserSettingNameSchema = Schema.Literals([
  'publish_alert_filter',
  'dashboard_access',
  'dashboard',
  'homepage',
  'default_restsearch_parameters',
  'tag_numerical_value_override',
  'event_index_hide_columns',
])

export type UserSettingName = Schema.Schema.Type<typeof UserSettingNameSchema>

export const UserSettingSchema = Schema.Struct({
  id: Schema.optionalKey(UserSettingIdSchema),
  setting: Schema.optionalKey(UserSettingNameSchema),
  value: Schema.optionalKey(
    Schema.Union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ]),
  ),
  user_id: Schema.optionalKey(UserIdSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
})

export type UserSetting = Schema.Schema.Type<typeof UserSettingSchema>

export const ViewUserSettingsSchema = Schema.Struct({
  publish_alert_filter: Schema.optionalKey(PublishAlertFilterUserSettingSchema),
  dashboard_access: Schema.optionalKey(DashboardAccessUserSettingSchema),
  dashboard: Schema.optionalKey(Schema.Array(DashboardUserSettingSchema)),
  homepage: Schema.optionalKey(HomepageUserSettingSchema),
  default_restsearch_parameters: Schema.optionalKey(DefaultRestSearchParametersUserSettingSchema),
  tag_numerical_value_override: Schema.optionalKey(TagNumericalValueOverrideUserSettingSchema),
  event_index_hide_columns: Schema.optionalKey(EventIndexHideColumnsUserSettingSchema),
})

export type ViewUserSettings = Schema.Schema.Type<typeof ViewUserSettingsSchema>

export const UserSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(UserIdSchema) })
  const M1 = UserNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type User = Schema.Schema.Type<typeof UserSchema>

export const RoleNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['ORGNAME'] })

export type RoleName = Schema.Schema.Type<typeof RoleNameSchema>

export const RoleSchema = Schema.Struct({
  id: Schema.optionalKey(RoleIdSchema),
  name: Schema.optionalKey(RoleNameSchema),
  perm_add: Schema.optionalKey(Schema.Boolean),
  perm_modify: Schema.optionalKey(Schema.Boolean),
  perm_modify_org: Schema.optionalKey(Schema.Boolean),
  perm_publish: Schema.optionalKey(Schema.Boolean),
  perm_delegate: Schema.optionalKey(Schema.Boolean),
  perm_sync: Schema.optionalKey(Schema.Boolean),
  perm_admin: Schema.optionalKey(Schema.Boolean),
  perm_audit: Schema.optionalKey(Schema.Boolean),
  perm_auth: Schema.optionalKey(Schema.Boolean),
  perm_site_admin: Schema.optionalKey(Schema.Boolean),
  perm_regexp_access: Schema.optionalKey(Schema.Boolean),
  perm_tagger: Schema.optionalKey(Schema.Boolean),
  perm_template: Schema.optionalKey(Schema.Boolean),
  perm_sharing_group: Schema.optionalKey(Schema.Boolean),
  perm_tag_editor: Schema.optionalKey(Schema.Boolean),
  perm_sighting: Schema.optionalKey(Schema.Boolean),
  perm_object_template: Schema.optionalKey(Schema.Boolean),
  perm_publish_zmq: Schema.optionalKey(Schema.Boolean),
  perm_publish_kafka: Schema.optionalKey(Schema.Boolean),
  perm_decaying: Schema.optionalKey(Schema.Boolean),
  perm_galaxy_editor: Schema.optionalKey(Schema.Boolean),
  default_role: Schema.optionalKey(Schema.Boolean),
  memory_limit: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$|^$/))),
  ),
  max_execution_time: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$|^$/))),
  ),
  restricted_to_site_admin: Schema.optionalKey(Schema.Boolean),
  enforce_rate_limit: Schema.optionalKey(Schema.Boolean),
  rate_limit_count: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
  permission: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['3'] }),
  ),
  permission_description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['publish'] }),
  ),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const ExtendedUserSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    User: Schema.optionalKey(UserSchema),
    Role: Schema.optionalKey(RoleSchema),
    UserSetting: Schema.optionalKey(ViewUserSettingsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedUser = Schema.Schema.Type<typeof ExtendedUserSchema>

export const UserListItemSchema = Schema.Struct({
  User: Schema.optionalKey(UserSchema),
  Role: Schema.optionalKey(RoleSchema),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
    }),
  ),
})

export type UserListItem = Schema.Schema.Type<typeof UserListItemSchema>

export const UserListSchema = Schema.Array(UserListItemSchema)

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const OrganisationListItemSchema = Schema.Struct({
  Organisation: Schema.optionalKey(OrganisationSchema),
})

export type OrganisationListItem = Schema.Schema.Type<typeof OrganisationListItemSchema>

export const OrganisationListSchema = Schema.Array(OrganisationListItemSchema)

export type OrganisationList = Schema.Schema.Type<typeof OrganisationListSchema>

export const ServerNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['Phishing Server'] })

export type ServerName = Schema.Schema.Type<typeof ServerNameSchema>

export const AuthKeyRawSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 40, { expected: 'a string of 40 characters' }),
).annotate({ jsonSchemaExamples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] })

export type AuthKeyRaw = Schema.Schema.Type<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(ServerNameSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
  ),
  authkey: Schema.optionalKey(AuthKeyRawSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  push: Schema.optionalKey(Schema.Boolean),
  pull: Schema.optionalKey(Schema.Boolean),
  push_sightings: Schema.optionalKey(Schema.Boolean),
  push_galaxy_clusters: Schema.optionalKey(Schema.Boolean),
  pull_galaxy_clusters: Schema.optionalKey(Schema.Boolean),
  lastpulledid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^\d+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  lastpushedid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^\d+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  organization: Schema.optionalKey(Schema.NullOr(Schema.String)),
  remote_org_id: Schema.optionalKey(OrganisationIdSchema),
  publish_without_email: Schema.optionalKey(Schema.Boolean),
  unpublish_event: Schema.optionalKey(Schema.Boolean),
  self_signed: Schema.optionalKey(Schema.Boolean),
  pull_rules: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stringified JSON rules for pulling events from this server.',
      jsonSchemaExamples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
    }),
  ),
  push_rules: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stringified JSON rules for pushing events from this server.',
      jsonSchemaExamples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'],
    }),
  ),
  cert_file: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Base64 encoded certificate' }),
  ),
  client_cert_file: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Base64 encoded client certificate' }),
  ),
  internal: Schema.optionalKey(Schema.Boolean),
  skip_proxy: Schema.optionalKey(Schema.Boolean),
  caching_enabled: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^\d+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['1'] }),
  ),
  cache_timestamp: Schema.optionalKey(Schema.Boolean),
})

export type ServerNoId = Schema.Schema.Type<typeof ServerNoIdSchema>

export const ServerSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(ServerIdSchema) })
  const M1 = ServerNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Server = Schema.Schema.Type<typeof ServerSchema>

export const ServerListItemSchema = Schema.Struct({
  Server: Schema.optionalKey(ServerSchema),
  Organisation: Schema.optionalKey(OrganisationSchema),
  RemoteOrg: Schema.optionalKey(OrganisationSchema),
  User: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type ServerListItem = Schema.Schema.Type<typeof ServerListItemSchema>

export const ServerListSchema = Schema.Array(ServerListItemSchema)

export type ServerList = Schema.Schema.Type<typeof ServerListSchema>

export const PhpServerSettingSchema = Schema.Struct({
  explanation: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
      ],
    }),
  ),
  recommended: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [300] }),
      Schema.String,
    ]),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['seconds'] })),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [300] }),
      Schema.String,
    ]),
  ),
})

export type PhpServerSetting = Schema.Schema.Type<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.2.0.11'] })),
  expected: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['>1.2.0.9'] })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ServerPackageVersion = Schema.Schema.Type<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = Schema.Struct({
  used: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['207.63MB'] })),
  reclaimable: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5MB'] })),
  table: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['attributes'] })),
})

export type DatabaseTableDiagnostics = Schema.Schema.Type<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = Schema.Struct({
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  value: Schema.optionalKey(Schema.Union([Schema.String, Schema.Boolean, Schema.Number])),
  errorMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: [
        'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
      ],
    }),
  ),
  test: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.String.annotate({ jsonSchemaExamples: ['testBaseURL'] }),
        Schema.Boolean,
      ]),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['string', 'boolean', 'numeric']).annotate({ jsonSchemaExamples: ['string'] }),
  ),
  null: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  subGroup: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Enrichment'] }),
  ),
  cli_only: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [1] }),
  ),
  redacted: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  optionsSource: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  afterHook: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['cleanCacheFiles'] }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [1] }),
  ),
  tab: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MISP'] })),
  setting: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MISP.baseurl'] })),
  options: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Struct({}),
        Schema.String,
        Schema.Array(Schema.String),
        Schema.Array(Schema.Struct({})),
      ]),
    ),
  ),
})

export type MispSetting = Schema.Schema.Type<typeof MispSettingSchema>

export const WorkerSchema = Schema.Struct({
  pid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1233] }),
  ),
  user: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www-data'] })),
  alive: Schema.optionalKey(Schema.Boolean),
  correct_user: Schema.optionalKey(Schema.Boolean),
  ok: Schema.optionalKey(Schema.Boolean),
})

export type Worker = Schema.Schema.Type<typeof WorkerSchema>

export const WorkersStatusSchema = Schema.Struct({
  ok: Schema.optionalKey(Schema.Boolean),
  workers: Schema.optionalKey(Schema.Array(WorkerSchema)),
  jobCount: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [0] }),
  ),
})

export type WorkersStatus = Schema.Schema.Type<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1',
      ],
    }),
  ),
  output: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Updated 1 path from the index'] })),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
})

export type UpdateServerResultItem = Schema.Schema.Type<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type WarninglistId = Schema.Schema.Type<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.128.0.0/24'] })),
  warninglist_id: Schema.optionalKey(WarninglistIdSchema),
})

export type WarninglistEntry = Schema.Schema.Type<typeof WarninglistEntrySchema>

export const WarninglistSchema = Schema.Struct({
  id: Schema.optionalKey(WarninglistIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['List of known domains to know external IP'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['cidr', 'hostname', 'substring', 'string', 'regex']).annotate({
      jsonSchemaExamples: ['cidr'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['10'] }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  warninglist_entry_count: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  valid_attributes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of comma separated warninglist types.',
      jsonSchemaExamples: ['domain, hostname, domain|ip, uri, url'],
    }),
  ),
  WarninglistEntry: Schema.optionalKey(Schema.Array(WarninglistEntrySchema)),
})

export type Warninglist = Schema.Schema.Type<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = Schema.Union([
  WarninglistIdSchema,
  Schema.Array(WarninglistIdSchema),
])

export type WarninglistsIdFilter = Schema.Schema.Type<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = Schema.Union([
  Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] }),
  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] })),
])

export type WarninglistsNameFilter = Schema.Schema.Type<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type NoticelistId = Schema.Schema.Type<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  noticelist_id: Schema.optionalKey(NoticelistIdSchema),
  data: Schema.optionalKey(
    Schema.Struct({
      scope: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['attribute'] })),
      ),
      field: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['category'] })),
      ),
      value: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Person'] })),
      ),
      tags: Schema.optionalKey(Schema.Array(TagNameSchema)),
      message: Schema.optionalKey(
        Schema.Struct({
          en: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
})

export type NoticelistEntry = Schema.Schema.Type<typeof NoticelistEntrySchema>

export const NoticelistSchema = Schema.Struct({
  id: Schema.optionalKey(NoticelistIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['List of known domains to know external IP'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['cidr', 'hostname', 'substring', 'string', 'regex']).annotate({
      jsonSchemaExamples: ['cidr'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['10'] }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  warninglist_entry_count: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  valid_attributes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of comma separated warninglist types.',
      jsonSchemaExamples: ['domain, hostname, domain|ip, uri, url'],
    }),
  ),
  NoticelistEntry: Schema.optionalKey(Schema.Array(NoticelistEntrySchema)),
})

export type Noticelist = Schema.Schema.Type<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupServerId = Schema.Schema.Type<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupOrganisationId = Schema.Schema.Type<typeof SharingGroupOrganisationIdSchema>

export const SharingGroupNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['Banking Sharing Group'] })

export type SharingGroupName = Schema.Schema.Type<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Banking Institutions of X Sharing Group'] })

export type SharingGroupDescription = Schema.Schema.Type<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
)

export type SharingGroupReleasability = Schema.Schema.Type<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupBlueprintId = Schema.Schema.Type<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(SharingGroupNameSchema),
  description: Schema.optionalKey(SharingGroupDescriptionSchema),
  releasability: Schema.optionalKey(SharingGroupReleasabilitySchema),
  local: Schema.optionalKey(Schema.Boolean),
  active: Schema.optionalKey(Schema.Boolean),
  org_count: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['6'] }),
  ),
})

export type SlimSharingGroupNoId = Schema.Schema.Type<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(SharingGroupIdSchema) })
  const M1 = SlimSharingGroupNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SlimSharingGroup = Schema.Schema.Type<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = (() => {
  const M0 = SlimSharingGroupNoIdSchema
  const M1 = Schema.Struct({
    organisation_uuid: Schema.optionalKey(UUIDSchema),
    org_id: Schema.optionalKey(OrganisationIdSchema),
    sync_user_id: Schema.optionalKey(UserIdSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    roaming: Schema.optionalKey(Schema.Boolean),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SharingGroupNoId = Schema.Schema.Type<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(SharingGroupIdSchema) })
  const M1 = SharingGroupNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SharingGroup = Schema.Schema.Type<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = Schema.Struct({
  id: Schema.optionalKey(SharingGroupOrganisationIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  extend: Schema.optionalKey(Schema.Boolean),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
      uuid: Schema.optionalKey(UUIDSchema),
    }),
  ),
})

export type SharingGroupOrganisation = Schema.Schema.Type<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = Schema.Struct({
  all_orgs: Schema.optionalKey(Schema.Boolean),
  server_id: Schema.optionalKey(ServerIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  Server: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(ServerIdSchema),
      name: Schema.optionalKey(ServerNameSchema),
    }),
  ),
})

export type SharingGroupServer = Schema.Schema.Type<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = Schema.Struct({
  SharingGroup: Schema.optionalKey(SlimSharingGroupSchema),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
      uuid: Schema.optionalKey(UUIDSchema),
    }),
  ),
  SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
  SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
  editable: Schema.optionalKey(Schema.Boolean),
  deletable: Schema.optionalKey(Schema.Boolean),
})

export type SharingGroupListItem = Schema.Schema.Type<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  rules: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
      jsonSchemaExamples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    }),
  ),
})

export type SharingGroupBlueprintEdit = Schema.Schema.Type<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = Schema.Struct({
  SharingGroupBlueprint: Schema.optionalKey(
    (() => {
      const M0 = SharingGroupBlueprintEditSchema
      const M1 = Schema.Struct({ sharing_group_id: Schema.optionalKey(SharingGroupIntIdSchema) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type SharingGroupBlueprintAdd = Schema.Schema.Type<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = Schema.Struct({
  id: Schema.optionalKey(SharingGroupBlueprintIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(TimestampSchema),
  user_id: Schema.optionalKey(UserIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  rules: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    }),
  ),
})

export type FullSharingGroupBlueprint = Schema.Schema.Type<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = Schema.Literals([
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

export type LogActionType = Schema.Schema.Type<typeof LogActionTypeSchema>

export const LogIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type LogId = Schema.Schema.Type<typeof LogIdSchema>

export const LogTitleSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Attribute (448272) from Event (1): Other/text foo'],
})

export type LogTitle = Schema.Schema.Type<typeof LogTitleSchema>

export const LogChangeSchema = Schema.String.annotate({
  jsonSchemaExamples: ['name () => (ORGNAME)'],
})

export type LogChange = Schema.Schema.Type<typeof LogChangeSchema>

export const LogDescriptionSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'],
})

export type LogDescription = Schema.Schema.Type<typeof LogDescriptionSchema>

export const ModelNameSchema = Schema.Literals([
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

export type ModelName = Schema.Schema.Type<typeof ModelNameSchema>

export const ModelIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ModelId = Schema.Schema.Type<typeof ModelIdSchema>

export const LogSchema = Schema.Struct({
  id: Schema.optionalKey(LogIdSchema),
  title: Schema.optionalKey(LogTitleSchema),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  model: Schema.optionalKey(ModelNameSchema),
  model_id: Schema.optionalKey(ModelIdSchema),
  action: Schema.optionalKey(LogActionTypeSchema),
  user_id: Schema.optionalKey(UserIdSchema),
  change: Schema.optionalKey(LogChangeSchema),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  org: Schema.optionalKey(OrganisationNameSchema),
  description: Schema.optionalKey(LogDescriptionSchema),
  ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.10'] })),
})

export type Log = Schema.Schema.Type<typeof LogSchema>

export const EnrichModulesListSchema = Schema.StructWithRest(
  Schema.Struct({
    reversedns: Schema.optionalKey(Schema.Boolean),
    sigma_syntax_validator: Schema.optionalKey(Schema.Boolean),
    ods_enrich: Schema.optionalKey(Schema.Boolean),
    recordedfuture: Schema.optionalKey(Schema.Boolean),
    eupi: Schema.optionalKey(Schema.Boolean),
    docx_enrich: Schema.optionalKey(Schema.Boolean),
    passivetotal: Schema.optionalKey(Schema.Boolean),
    abuseipdb: Schema.optionalKey(Schema.Boolean),
    ransomcoindb: Schema.optionalKey(Schema.Boolean),
    domaintools: Schema.optionalKey(Schema.Boolean),
    crowdstrike_falcon: Schema.optionalKey(Schema.Boolean),
    google_safe_browsing: Schema.optionalKey(Schema.Boolean),
    geoip_country: Schema.optionalKey(Schema.Boolean),
    joesandbox_query: Schema.optionalKey(Schema.Boolean),
    crowdsec: Schema.optionalKey(Schema.Boolean),
    geoip_asn: Schema.optionalKey(Schema.Boolean),
    rbl: Schema.optionalKey(Schema.Boolean),
    yeti: Schema.optionalKey(Schema.Boolean),
    ocr_enrich: Schema.optionalKey(Schema.Boolean),
    onyphe: Schema.optionalKey(Schema.Boolean),
    odt_enrich: Schema.optionalKey(Schema.Boolean),
    socialscan: Schema.optionalKey(Schema.Boolean),
    sophoslabs_intelix: Schema.optionalKey(Schema.Boolean),
    mmdb_lookup: Schema.optionalKey(Schema.Boolean),
    vmray_submit: Schema.optionalKey(Schema.Boolean),
    trustar_enrich: Schema.optionalKey(Schema.Boolean),
    ipinfo: Schema.optionalKey(Schema.Boolean),
    backscatter_io: Schema.optionalKey(Schema.Boolean),
    ipasn: Schema.optionalKey(Schema.Boolean),
    urlscan: Schema.optionalKey(Schema.Boolean),
    threatcrowd: Schema.optionalKey(Schema.Boolean),
    html_to_markdown: Schema.optionalKey(Schema.Boolean),
    yara_query: Schema.optionalKey(Schema.Boolean),
    sigma_queries: Schema.optionalKey(Schema.Boolean),
    xforceexchange: Schema.optionalKey(Schema.Boolean),
    whois: Schema.optionalKey(Schema.Boolean),
    pdf_enrich: Schema.optionalKey(Schema.Boolean),
    threatfox: Schema.optionalKey(Schema.Boolean),
    clamav: Schema.optionalKey(Schema.Boolean),
    vmware_nsx: Schema.optionalKey(Schema.Boolean),
    'sigmf-expand': Schema.optionalKey(Schema.Boolean),
    urlhaus: Schema.optionalKey(Schema.Boolean),
    stix2_pattern_syntax_validator: Schema.optionalKey(Schema.Boolean),
    censys_enrich: Schema.optionalKey(Schema.Boolean),
    variotdbs: Schema.optionalKey(Schema.Boolean),
    joesandbox_submit: Schema.optionalKey(Schema.Boolean),
    virustotal_public: Schema.optionalKey(Schema.Boolean),
    macaddress_io: Schema.optionalKey(Schema.Boolean),
    mcafee_insights_enrich: Schema.optionalKey(Schema.Boolean),
    countrycode: Schema.optionalKey(Schema.Boolean),
    shodan: Schema.optionalKey(Schema.Boolean),
    dnsdb_query: Schema.optionalKey(Schema.Boolean),
    greynoise: Schema.optionalKey(Schema.Boolean),
    xlsx_enrich: Schema.optionalKey(Schema.Boolean),
    lastline_submit: Schema.optionalKey(Schema.Boolean),
    assemblyline_submit: Schema.optionalKey(Schema.Boolean),
    hashlookup: Schema.optionalKey(Schema.Boolean),
    apivoid: Schema.optionalKey(Schema.Boolean),
    lastline_query: Schema.optionalKey(Schema.Boolean),
    eql: Schema.optionalKey(Schema.Boolean),
    cuckoo_submit: Schema.optionalKey(Schema.Boolean),
    hyasinsight: Schema.optionalKey(Schema.Boolean),
    assemblyline_query: Schema.optionalKey(Schema.Boolean),
    circl_passivedns: Schema.optionalKey(Schema.Boolean),
    securitytrails: Schema.optionalKey(Schema.Boolean),
    hashdd: Schema.optionalKey(Schema.Boolean),
    geoip_city: Schema.optionalKey(Schema.Boolean),
    qrcode: Schema.optionalKey(Schema.Boolean),
    sourcecache: Schema.optionalKey(Schema.Boolean),
    threatminer: Schema.optionalKey(Schema.Boolean),
    cytomic_orion: Schema.optionalKey(Schema.Boolean),
    iprep: Schema.optionalKey(Schema.Boolean),
    qintel_qsentry: Schema.optionalKey(Schema.Boolean),
    wiki: Schema.optionalKey(Schema.Boolean),
    cve: Schema.optionalKey(Schema.Boolean),
    btc_scam_check: Schema.optionalKey(Schema.Boolean),
    whoisfreaks: Schema.optionalKey(Schema.Boolean),
    google_search: Schema.optionalKey(Schema.Boolean),
    malwarebazaar: Schema.optionalKey(Schema.Boolean),
    intel471: Schema.optionalKey(Schema.Boolean),
    btc_steroids: Schema.optionalKey(Schema.Boolean),
    mwdb: Schema.optionalKey(Schema.Boolean),
    dbl_spamhaus: Schema.optionalKey(Schema.Boolean),
    onyphe_full: Schema.optionalKey(Schema.Boolean),
    ipqs_fraud_and_risk_scoring: Schema.optionalKey(Schema.Boolean),
    farsight_passivedns: Schema.optionalKey(Schema.Boolean),
    cve_advanced: Schema.optionalKey(Schema.Boolean),
    cpe: Schema.optionalKey(Schema.Boolean),
    'passive-ssh': Schema.optionalKey(Schema.Boolean),
    vulners: Schema.optionalKey(Schema.Boolean),
    yara_syntax_validator: Schema.optionalKey(Schema.Boolean),
    jinja_template_rendering: Schema.optionalKey(Schema.Boolean),
    virustotal: Schema.optionalKey(Schema.Boolean),
    macvendors: Schema.optionalKey(Schema.Boolean),
    vulndb: Schema.optionalKey(Schema.Boolean),
    circl_passivessl: Schema.optionalKey(Schema.Boolean),
    dns: Schema.optionalKey(Schema.Boolean),
    otx: Schema.optionalKey(Schema.Boolean),
    bgpranking: Schema.optionalKey(Schema.Boolean),
    extract_url_components: Schema.optionalKey(Schema.Boolean),
    'intelmq_eventdb.experimental': Schema.optionalKey(Schema.Boolean),
    apiosintds: Schema.optionalKey(Schema.Boolean),
    pptx_enrich: Schema.optionalKey(Schema.Boolean),
    hibp: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'reversedns',
        'sigma_syntax_validator',
        'ods_enrich',
        'recordedfuture',
        'eupi',
        'docx_enrich',
        'passivetotal',
        'abuseipdb',
        'ransomcoindb',
        'domaintools',
        'crowdstrike_falcon',
        'google_safe_browsing',
        'geoip_country',
        'joesandbox_query',
        'crowdsec',
        'geoip_asn',
        'rbl',
        'yeti',
        'ocr_enrich',
        'onyphe',
        'odt_enrich',
        'socialscan',
        'sophoslabs_intelix',
        'mmdb_lookup',
        'vmray_submit',
        'trustar_enrich',
        'ipinfo',
        'backscatter_io',
        'ipasn',
        'urlscan',
        'threatcrowd',
        'html_to_markdown',
        'yara_query',
        'sigma_queries',
        'xforceexchange',
        'whois',
        'pdf_enrich',
        'threatfox',
        'clamav',
        'vmware_nsx',
        'sigmf-expand',
        'urlhaus',
        'stix2_pattern_syntax_validator',
        'censys_enrich',
        'variotdbs',
        'joesandbox_submit',
        'virustotal_public',
        'macaddress_io',
        'mcafee_insights_enrich',
        'countrycode',
        'shodan',
        'dnsdb_query',
        'greynoise',
        'xlsx_enrich',
        'lastline_submit',
        'assemblyline_submit',
        'hashlookup',
        'apivoid',
        'lastline_query',
        'eql',
        'cuckoo_submit',
        'hyasinsight',
        'assemblyline_query',
        'circl_passivedns',
        'securitytrails',
        'hashdd',
        'geoip_city',
        'qrcode',
        'sourcecache',
        'threatminer',
        'cytomic_orion',
        'iprep',
        'qintel_qsentry',
        'wiki',
        'cve',
        'btc_scam_check',
        'whoisfreaks',
        'google_search',
        'malwarebazaar',
        'intel471',
        'btc_steroids',
        'mwdb',
        'dbl_spamhaus',
        'onyphe_full',
        'ipqs_fraud_and_risk_scoring',
        'farsight_passivedns',
        'cve_advanced',
        'cpe',
        'passive-ssh',
        'vulners',
        'yara_syntax_validator',
        'jinja_template_rendering',
        'virustotal',
        'macvendors',
        'vulndb',
        'circl_passivessl',
        'dns',
        'otx',
        'bgpranking',
        'extract_url_components',
        'intelmq_eventdb.experimental',
        'apiosintds',
        'pptx_enrich',
        'hibp',
      ].includes(key),
    ),
  ),
)

export type EnrichModulesList = Schema.Schema.Type<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['1581984000000000'],
})

export type MicroTimestamp = Schema.Schema.Type<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = Schema.Boolean.annotate({
  description:
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
})

export type ExtendingRestSearchFlag = Schema.Schema.Type<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = Schema.Boolean.annotate({
  description:
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
})

export type ExtendedRestSearchFlag = Schema.Schema.Type<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = Schema.Literals([0, 1]).pipe(
  Schema.withDecodingDefault(Effect.succeed(0)),
)

export type Local = Schema.Schema.Type<typeof LocalSchema>

export const IsReadOnlySchema = Schema.Boolean

export type IsReadOnly = Schema.Schema.Type<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Field to be used to sort the result',
  jsonSchemaExamples: ['timestamp'],
})

export type SortSearchField = Schema.Schema.Type<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = Schema.NullOr(Schema.Literals(['asc', 'desc']))
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'Sort direction of the result' })

export type DirectionSearchField = Schema.Schema.Type<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = Schema.Array(DateRestSearchFilterSchema)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({ description: 'Interval described by two dates' })

export type DateIntervalRestSearchFilter = Schema.Schema.Type<
  typeof DateIntervalRestSearchFilterSchema
>

export const ExcludeLocalTagsRestSearchFilterSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Exclude local tags from the export',
})

export type ExcludeLocalTagsRestSearchFilter = Schema.Schema.Type<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilter = Schema.Schema.Type<
  typeof ModelOverridesRestSearchFilterSchema
>

export const EventsRestSearchReturnFormatSchema = Schema.Literals([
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
]).annotate({ description: 'Format of the response payload' })

export type EventsRestSearchReturnFormat = Schema.Schema.Type<
  typeof EventsRestSearchReturnFormatSchema
>

export const AuthKeyIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type AuthKeyId = Schema.Schema.Type<typeof AuthKeyIdSchema>

export const AuthKeySchema = Schema.Struct({
  id: Schema.optionalKey(AuthKeyIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  authkey_start: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ),
  ),
  authkey_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(TimestampSchema),
  expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['1970-01-01 00:00:00'] }),
  ),
  read_only: Schema.optionalKey(IsReadOnlySchema),
  user_id: Schema.optionalKey(UserIdSchema),
  comment: Schema.optionalKey(Schema.String),
  allowed_ips: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.annotate({ description: 'IP address', jsonSchemaExamples: ['127.0.0.1'] }),
      ),
    ),
  ),
  last_used: Schema.optionalKey(NullableTimestampSchema),
})

export type AuthKey = Schema.Schema.Type<typeof AuthKeySchema>

export const ApiErrorSchema = Schema.Struct({
  name: Schema.String,
  message: Schema.String,
  url: Schema.String.annotate({ jsonSchemaExamples: ['/attributes'] }),
})

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = Schema.Struct({
  name: Schema.String.annotate({
    jsonSchemaExamples: [
      'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
    ],
  }),
  message: Schema.String.annotate({
    jsonSchemaExamples: [
      'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
    ],
  }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['/attributes'] }),
})

export type UnauthorizedApiError = Schema.Schema.Type<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Invalid attribute'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['Invalid attribute'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['/attributes/1234'] }),
})

export type NotFoundApiError = Schema.Schema.Type<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Invalid user'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['Invalid user'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['/users/totp_delete/1'] }),
})

export type NotFoundUserTotpDeleteError = Schema.Schema.Type<
  typeof NotFoundUserTotpDeleteErrorSchema
>

export const CollectionIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type CollectionId = Schema.Schema.Type<typeof CollectionIdSchema>

export const CollectionElementIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type CollectionElementId = Schema.Schema.Type<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = Schema.Literals([
  'campaign',
  'intrusion_set',
  'named_threat',
  'other',
  'research',
])

export type CollectionType = Schema.Schema.Type<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 16777215, {
    expected: 'a string of at most 16777215 characters',
  }),
).annotate({ jsonSchemaExamples: ['This is a dummy description, for a collection about Aiur.'] })

export type CollectionDescription = Schema.Schema.Type<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = Schema.Struct({
  type: Schema.optionalKey(CollectionTypeSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 191, {
        expected: 'a string of at most 191 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['APT Campaign Collection'] }),
  ),
  description: Schema.optionalKey(CollectionDescriptionSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
})

export type BaseCollection = Schema.Schema.Type<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(CollectionIdSchema),
    org_id: Schema.optionalKey(OrganisationIdSchema),
    orgc_id: Schema.optionalKey(OrganisationIdSchema),
    uuid: Schema.optionalKey(UUIDSchema),
    created: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    modified: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    user_id: Schema.optionalKey(UserIdSchema),
  })
  const M1 = BaseCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionAddEdit = Schema.Schema.Type<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(CollectionIdSchema),
    org_id: Schema.optionalKey(OrganisationIdSchema),
    orgc_id: Schema.optionalKey(OrganisationIdSchema),
    uuid: Schema.optionalKey(UUIDSchema),
    created: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    modified: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    Org: Schema.optionalKey(EventOrganisationSchema),
    Orgc: Schema.optionalKey(EventOrganisationSchema),
  })
  const M1 = BaseCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionFullNoElements = Schema.Schema.Type<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 16777215, {
    expected: 'a string of at most 16777215 characters',
  }),
).annotate({ jsonSchemaExamples: ['This is a dummy description, for a collection element.'] })

export type CollectionElementDescription = Schema.Schema.Type<
  typeof CollectionElementDescriptionSchema
>

export const CollectionElementSchema = Schema.Struct({
  id: Schema.optionalKey(CollectionElementIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  collection_id: Schema.optionalKey(CollectionIdSchema),
  element_uuid: Schema.optionalKey(UUIDSchema),
  element_type: Schema.optionalKey(Schema.Literals(['Event', 'GalaxyCluster'])),
  description: Schema.optionalKey(CollectionElementDescriptionSchema),
})

export type CollectionElement = Schema.Schema.Type<typeof CollectionElementSchema>

export const CollectionElementListSchema = Schema.Array(CollectionElementSchema)

export type CollectionElementList = Schema.Schema.Type<typeof CollectionElementListSchema>

export const CollectionFullSchema = (() => {
  const M0 = Schema.Struct({ CollectionElement: Schema.optionalKey(CollectionElementListSchema) })
  const M1 = CollectionFullNoElementsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionFull = Schema.Schema.Type<typeof CollectionFullSchema>

export const EventIdParameterParamsSchema = Schema.Union([EventIdSchema, UUIDSchema])
export const AttributeIdParameterParamsSchema = Schema.Union([AttributeIdSchema, UUIDSchema])
export const TagIdParameterParamsSchema = TagIdSchema
export const LocalParameterParamsSchema = IsLocalSchema
export const TagSearchTermParameterParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['%tlp%'],
})
export const GalaxyIdParameterParamsSchema = Schema.Union([GalaxyIdSchema, UUIDSchema])
export const GalaxyClusterIdParameterParamsSchema = Schema.Union([
  GalaxyClusterIdSchema,
  UUIDSchema,
])
export const UserIdParameterParamsSchema = UserIdSchema
export const FirstTimeResetParameterParamsSchema = Schema.Literals(['0', '1'])
export const OrganisationIdParameterParamsSchema = Schema.Union([OrganisationIdSchema, UUIDSchema])
export const ServerIdParameterParamsSchema = Schema.Union([ServerIdSchema, UUIDSchema])
export const PullTechniqueParameterParamsSchema = Schema.Literals([
  'full',
  'incremental',
  'pull_relevant_clusters',
])
export const PushTechniqueParameterParamsSchema = Schema.Literals(['full', 'incremental'])
export const WorkerTypeParameterParamsSchema = Schema.Literals([
  'default',
  'email',
  'scheduler',
  'cache',
  'prio',
  'update',
])
export const WorkerPidParameterParamsSchema = Schema.String.check(Schema.isPattern(/^\d+$/))
export const SettingNameParameterParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['MISP.background_jobs'],
})
export const SharingGroupIdParameterParamsSchema = Schema.Union([SharingGroupIdSchema, UUIDSchema])
export const SharingGroupBlueprintIdParameterParamsSchema = Schema.Union([
  SharingGroupIdSchema,
  UUIDSchema,
])
export const SharingGroupServerIdParameterParamsSchema = SharingGroupServerIdSchema
export const FeedIdParameterParamsSchema = Schema.Union([FeedIdSchema, UUIDSchema])
export const WarninglistIdParameterParamsSchema = WarninglistIdSchema
export const NoticelistIdParameterParamsSchema = NoticelistIdSchema
export const SightingIdParameterParamsSchema = SightingIdSchema
export const CacheFeedsScopeParameterParamsSchema = Schema.Literals(['all', 'csv', 'freetext'])
export const AttachTargetIdParameterParamsSchema = Schema.Union([
  EventIdSchema,
  AttributeIdSchema,
  TagCollectionIdSchema,
])
export const AttachTargetTypeParameterParamsSchema = Schema.Literals([
  'event',
  'attribute',
  'tag_collection',
])
export const AttributeStatisticsContextParameterParamsSchema = Schema.Literals([
  'type',
  'category',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('type')))
export const AttributeStatisticsPercentageParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const ObjectIdParameterParamsSchema = Schema.Union([ObjectIdSchema, UUIDSchema])
export const HardDeleteParameterParamsSchema = Schema.Literals(['0', '1'])
export const ObjectTemplateIdParameterParamsSchema = Schema.Union([
  ObjectTemplateIdSchema,
  UUIDSchema,
])
export const AuthKeyIdParameterParamsSchema = Schema.Union([AuthKeyIdSchema, UUIDSchema])
export const UserSettingIdParameterParamsSchema = UserSettingIdSchema
export const UserSettingNameParameterParamsSchema = UserSettingNameSchema
export const TaxonomyIdParameterParamsSchema = TaxonomyIdSchema
export const EventReportIdParameterParamsSchema = Schema.Union([EventReportIdSchema, UUIDSchema])
export const AnalystDataIdParameterParamsSchema = Schema.Union([AnalystDataIDSchema, UUIDSchema])
export const AnalystDataTypeParameterParamsSchema = AnalystDataTypeSchema
export const AnalystDataObjectUUIDParameterParamsSchema = UUIDSchema
export const AnalystDataObjectTypeParameterParamsSchema = AnalystObjectTypeSchema
export const CollectionIdParameterParamsSchema = Schema.Union([CollectionIdSchema, UUIDSchema])

export const XResultCountHeaderSchema = Schema.Number.check(Schema.isInt())
export const XExportModuleUsedHeaderSchema = Schema.Literals([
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
export const XResponseFormatHeaderSchema = Schema.Literals([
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
      schema: Schema.Struct({
        orgc_name: Schema.optionalKey(
          Schema.Union([OrganisationNameSchema, Schema.Array(OrganisationNameSchema)]),
        ),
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
      schema: (() => {
        const M0 = Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })
        const M1 = BaseCollectionSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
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
      schema: Schema.Struct({
        'Collection.uuid': Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['c99506a6-%'] }),
        ),
        'Collection.type': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['campaign%'] }),
        ),
        'Collection.name': Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 191, {
              expected: 'a string of at most 191 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['APT Campaign%'] }),
        ),
      }),
    },
  },
}
export const SearchEventRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: Schema.Struct({
        page: Schema.optionalKey(PageSearchFilterSchema),
        limit: Schema.optionalKey(LimitSearchFilterSchema),
        sort: Schema.optionalKey(SortSearchFieldSchema),
        direction: Schema.optionalKey(DirectionSearchFieldSchema),
        minimal: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
          .annotate({
            description:
              'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
          }),
        attribute: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Filter events matching the given string with attributes values',
            jsonSchemaExamples: ['covert channel'],
          }),
        ),
        eventid: Schema.optionalKey(EventIdSchema),
        datefrom: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({
            description: 'Event creation date is greater or equal',
            jsonSchemaExamples: ['2021-03-05'],
          }),
        ),
        dateuntil: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({
            description: 'Event creation date is less or equal',
            jsonSchemaExamples: ['2021-03-05'],
          }),
        ),
        org: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Filter events by matching the creator organisation name',
            jsonSchemaExamples: ['CIRCL'],
          }),
        ),
        eventinfo: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Filter events by matching the event info text',
            jsonSchemaExamples: ['Phishing campaign'],
          }),
        ),
        tag: Schema.optionalKey(TagNameSchema),
        tags: Schema.optionalKey(
          Schema.NullOr(Schema.Array(TagNameSchema)).annotate({
            description:
              'Filter events by matching *any* of the event tags of a given list of tag names',
            jsonSchemaExamples: [['tlp:amber', 'cycat:scope="exploit"']],
          }),
        ),
        distribution: Schema.optionalKey(DistributionLevelIdSchema),
        sharinggroup: Schema.optionalKey(SharingGroupIdSchema),
        analysis: Schema.optionalKey(AnalysisLevelIdSchema),
        threatlevel: Schema.optionalKey(ThreatLevelIdSchema),
        extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
        extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
        email: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({
            description: 'Filter events by matching the event creator user email',
            jsonSchemaExamples: ['admin@admin.test'],
          }),
        ),
        hasproposal: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
            jsonSchemaExamples: ['1'],
          }),
        ),
        timestamp: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Event timestamp greater or equal',
            jsonSchemaExamples: ['1'],
          }),
        ),
        publish_timestamp: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Event publish timestamp greater or equal',
            jsonSchemaExamples: ['1'],
          }),
        ),
        searchDatefrom: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
            jsonSchemaExamples: ['2020-01-20'],
          }),
        ),
        searchDateuntil: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
            jsonSchemaExamples: ['2020-01-20'],
          }),
        ),
      }),
    },
  },
}
export const RestSearchEventsRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: Schema.Struct({
        page: Schema.optionalKey(PageSearchFilterSchema),
        limit: Schema.optionalKey(LimitSearchFilterSchema),
        value: Schema.optionalKey(AttributeValueSchema),
        type: Schema.optionalKey(AttributeTypeSchema),
        category: Schema.optionalKey(AttributeCategorySchema),
        org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
        tags: Schema.optionalKey(TagsRestSearchFilterSchema),
        event_tags: Schema.optionalKey(TagsRestSearchFilterSchema),
        searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
        from: Schema.optionalKey(DateRestSearchFilterSchema),
        to: Schema.optionalKey(DateRestSearchFilterSchema),
        last: Schema.optionalKey(LastRestSearchFilterSchema),
        eventid: Schema.optionalKey(EventIdSchema),
        withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
        sharinggroup: Schema.optionalKey(SharingGroupIDRestSearchFilterSchema),
        metadata: Schema.optionalKey(MetadataRestSearchFilterSchema),
        uuid: Schema.optionalKey(UUIDSchema),
        publish_timestamp: Schema.optionalKey(TimestampSchema),
        timestamp: Schema.optionalKey(TimestampSchema),
        published: Schema.optionalKey(PublishedFlagSchema),
        enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
        sgReferenceOnly: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Will only return the sharing group ID' }),
        ),
        requested_attributes: Schema.optionalKey(RequestedAttributesRestSearchFilterSchema),
        includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
        headerless: Schema.optionalKey(HeaderlessRestSearchFlagSchema),
        includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
        attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
        to_ids: Schema.optionalKey(ToIDSSchema),
        deleted: Schema.optionalKey(SoftDeletedFlagValuesToIncludeSchema),
        excludeLocalTags: Schema.optionalKey(ExcludeLocalTagsRestSearchFilterSchema),
        date: Schema.optionalKey(DateRestSearchFilterSchema),
        includeSightingdb: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
        tag: Schema.optionalKey(TagNameSchema),
        object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
        threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
        extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
        extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
        returnFormat: Schema.optionalKey(EventsRestSearchReturnFormatSchema),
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
      schema: Schema.Struct({ value: Schema.optionalKey(GalaxyValueSearchFilterSchema) }),
    },
  },
}
export const ImportGalaxyClusterRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: Schema.Array(ImportGalaxyClusterItemSchema) } },
}
export const ExportGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Galaxy: Schema.optionalKey(
          Schema.Struct({
            default: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              }),
            ),
            custom: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              }),
            ),
            distribution: Schema.optionalKey(
              Schema.Union([
                DistributionLevelIdSchema,
                Schema.Array(DistributionLevelIdSchema),
              ]).annotate({
                description:
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
              }),
            ),
            format: Schema.optionalKey(
              Schema.Literals(['default', 'misp-galaxy']).annotate({
                description:
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
              }),
            ),
            download: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
              }),
            ),
          }),
        ),
      }),
    },
  },
}
export const AttachGalaxyClusterRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Galaxy: Schema.optionalKey(
          Schema.Struct({
            target_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Target galaxy cluster to attach.',
                jsonSchemaExamples: [1235],
              }),
            ),
          }),
        ),
      }),
    },
  },
}
export const SearchGalaxyClustersRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        context: Schema.optionalKey(Schema.Literals(['all', 'default', 'org', 'deleted'])),
        searchall: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            jsonSchemaExamples: ['botnet'],
          }),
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
      schema: Schema.Struct({
        name: Schema.optionalKey(OrganisationNameSchema),
        type: Schema.optionalKey(OrganisationTypeSchema),
        nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
        sector: Schema.optionalKey(Schema.NullOr(Schema.String)),
        contacts: Schema.optionalKey(Schema.NullOr(Schema.String)),
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        local: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        restricted_to_domain: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
        ),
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
      schema: Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Boolean, Schema.Number, Schema.Struct({})]),
        ),
      }),
    },
  },
}
export const ImportServerRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(ServerNameSchema),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
        ),
        uuid: Schema.optionalKey(UUIDSchema),
        authkey: Schema.optionalKey(AuthKeyRawSchema),
        Organisation: Schema.optionalKey(
          Schema.Struct({ name: Schema.optionalKey(OrganisationNameSchema) }),
        ),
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
      schema: Schema.Struct({
        SharingGroupBlueprint: Schema.optionalKey(SharingGroupBlueprintEditSchema),
      }),
    },
  },
}
export const AddFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(FeedNameSchema),
        provider: Schema.optionalKey(FeedProviderSchema),
        url: Schema.optionalKey(FeedUrlSchema),
        rules: Schema.optionalKey(FeedRulesSchema),
        enabled: Schema.optionalKey(FeedEnabledFlagSchema),
        distribution: Schema.optionalKey(DistributionLevelIdSchema),
        sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
        tag_id: Schema.optionalKey(TagIdSchema),
        source_format: Schema.optionalKey(FeedSourceFormatSchema),
        fixed_event: Schema.optionalKey(FeedFixedEventSchema),
        delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
        event_id: Schema.optionalKey(EventIdSchema),
        publish: Schema.optionalKey(PublishedFlagSchema),
        override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
        input_source: Schema.optionalKey(FeedInputSourceSchema),
        delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
        lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
        headers: Schema.optionalKey(FeedHeadersSchema),
        caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
        force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
        orgc_id: Schema.optionalKey(OrganisationIdSchema),
      }),
    },
  },
}
export const EditFeedRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        id: Schema.optionalKey(FeedIdSchema),
        name: Schema.optionalKey(FeedNameSchema),
        provider: Schema.optionalKey(FeedProviderSchema),
        url: Schema.optionalKey(FeedUrlSchema),
        rules: Schema.optionalKey(FeedRulesSchema),
        enabled: Schema.optionalKey(FeedEnabledFlagSchema),
        distribution: Schema.optionalKey(DistributionLevelIdSchema),
        sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
        tag_id: Schema.optionalKey(TagIdSchema),
        source_format: Schema.optionalKey(FeedSourceFormatSchema),
        fixed_event: Schema.optionalKey(FeedFixedEventSchema),
        delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
        event_id: Schema.optionalKey(EventIdSchema),
        publish: Schema.optionalKey(PublishedFlagSchema),
        override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
        input_source: Schema.optionalKey(FeedInputSourceSchema),
        delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
        lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
        headers: Schema.optionalKey(FeedHeadersSchema),
        caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
        force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
        orgc_id: Schema.optionalKey(OrganisationIdSchema),
      }),
    },
  },
}
export const WarninglistsSearchRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.Struct({
        value: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Search term to be used to match warninglists name, description or type.',
          }),
        ),
        enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      }),
    },
  },
}
export const WarninglistsToggleEnableRequestRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.Struct({
        id: Schema.optionalKey(WarninglistsIdFilterSchema),
        name: Schema.optionalKey(WarninglistsNameFilterSchema),
        enabled: Schema.optionalKey(Schema.Boolean),
      }),
    },
  },
}
export const WarninglistCheckValuesRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10.128.0.2'] })),
    },
  },
}
export const ToggleEnableNoticelistRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Noticelist: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Id of the noticelist to enable/disable.',
                jsonSchemaExamples: [1],
              }),
            ),
          }),
        ),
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
      schema: Schema.Struct({
        Attribute: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              category: Schema.optionalKey(AttributeCategorySchema),
              value: Schema.optionalKey(AttributeValueSchema),
              to_ids: Schema.optionalKey(ToIDSSchema),
              disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
              distribution: Schema.optionalKey(DistributionLevelIdSchema),
              comment: Schema.optionalKey(AttributeCommentSchema),
              object_relation: Schema.optionalKey(ObjectRelationSchema),
            }),
          ),
        ),
      }),
    },
  },
}
export const AddSightingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        values: Schema.optionalKey(Schema.Array(AttributeValueSchema)),
        timestamp: Schema.optionalKey(NullableTimestampSchema),
        filters: Schema.optionalKey(AttributeRestSearchFilterSchema),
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
      schema: Schema.Struct({
        page: Schema.optionalKey(PageSearchFilterSchema),
        limit: Schema.optionalKey(LimitSearchFilterSchema),
        id: Schema.optionalKey(LogIdSchema),
        title: Schema.optionalKey(LogTitleSchema),
        created: Schema.optionalKey(
          Schema.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
        ),
        model: Schema.optionalKey(ModelNameSchema),
        model_id: Schema.optionalKey(ModelIdSchema),
        action: Schema.optionalKey(LogActionTypeSchema),
        user_id: Schema.optionalKey(UserIdSchema),
        change: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Text search for log change property',
            jsonSchemaExamples: ['%name () => (ORGNAME)%'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
        org: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Text search for log organisation name property',
            jsonSchemaExamples: ['ORG_%'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Text search for log change property',
            jsonSchemaExamples: ['%updated by User%'],
          }),
        ),
        ip: Schema.optionalKey(
          Schema.String.annotate({ description: 'Text search for log ip property' }),
        ),
      }),
    },
  },
}
export const GetAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        page: Schema.optionalKey(PageSearchFilterSchema),
        limit: Schema.optionalKey(LimitSearchFilterSchema),
        id: Schema.optionalKey(AuthKeyIdSchema),
        uuid: Schema.optionalKey(UUIDSchema),
        authkey_start: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Search term matching the first 4 characters of the authkey',
          }),
        ),
        authkey_end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Search term matching the last 4 characters of the authkey',
          }),
        ),
        created: Schema.optionalKey(DateRestSearchFilterSchema),
        expiration: Schema.optionalKey(DateRestSearchFilterSchema),
        read_only: Schema.optionalKey(IsReadOnlySchema),
        user_id: Schema.optionalKey(UserIdSchema),
        comment: Schema.optionalKey(Schema.String),
        allowed_ips: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Stringified JSON array of the IP addresses.',
            jsonSchemaExamples: ['["127.0.0.1","127.0.0.2"]'],
          }),
        ),
        last_used: Schema.optionalKey(DateRestSearchFilterSchema),
      }),
    },
  },
}
export const AddAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        uuid: Schema.optionalKey(UUIDSchema),
        read_only: Schema.optionalKey(IsReadOnlySchema),
        user_id: Schema.optionalKey(UserIdSchema),
        comment: Schema.optionalKey(Schema.String),
        allowed_ips: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.String.annotate({
                description: 'IP address',
                jsonSchemaExamples: ['127.0.0.1'],
              }),
            ),
          ),
        ),
      }),
    },
  },
}
export const EditAuthKeyRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        read_only: Schema.optionalKey(IsReadOnlySchema),
        comment: Schema.optionalKey(Schema.String),
        allowed_ips: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.String.annotate({
                description: 'IP address',
                jsonSchemaExamples: ['127.0.0.1'],
              }),
            ),
          ),
        ),
      }),
    },
  },
}
export const GetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        id: Schema.optionalKey(UserSettingIdSchema),
        setting: Schema.optionalKey(UserSettingNameSchema),
        user_id: Schema.optionalKey(UserIdSchema),
      }),
    },
  },
}
export const SetUserSettingRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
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
      schema: Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['https://domain.example/blogpost/123.pdf'],
          }),
        ),
      }),
    },
  },
}
export const AddAnalystDataRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    },
  },
}

export const AnalystDataResponseResponse = {
  description:
    'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  content: {
    'application/json': {
      schema: Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    },
  },
}
export const DeleteAnalystDataResponseResponse = {
  description: 'Delete analyst data response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Analyst Note deleted.'] }),
        ),
      }),
    },
  },
}
export const AnalystDataListResponseResponse = {
  description: 'A list of Analyst Data',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    },
  },
}
export const MinimalAnalystDataResponseResponse = {
  description:
    'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  content: {
    'application/json': {
      schema: Schema.Union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
    },
  },
}
export const AttributeResponseResponse = {
  description: 'An attribute',
  content: {
    'application/json': {
      schema: Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) }),
    },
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
      schema: Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Attribute deleted.'] }),
        ),
      }),
    },
  },
}
export const AddAttributeTagResponseResponse = {
  description: 'Add attribute tag response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the tag was successfully added, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Present if the tag was successfully added',
            jsonSchemaExamples: ['Tag added.'],
          }),
        ),
        check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['Tag could not be added.'],
          }),
        ),
      }),
    },
  },
}
export const RemoveAttributeTagResponseResponse = {
  description: 'Remove attribute tag response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the tag was successfully removed, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Present if the tag was successfully added',
            jsonSchemaExamples: ['Tag removed.'],
          }),
        ),
        check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['Tag could not be added.'],
          }),
        ),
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
      schema: Schema.Struct({
        response: Schema.optionalKey(
          Schema.Struct({ Attribute: Schema.optionalKey(AttributeRestSearchListSchema) }),
        ),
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
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Present and `true` if the attribute was successfully enriched.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Status message of the operation.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Job queued (job ID: 1).'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Job queued (job ID: 1).'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/attributes/enrich/1'] }),
        ),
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
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Event deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Could not delete Event'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/events/delete/1'] }),
        ),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Only present if an error occurred when deleting the event',
            jsonSchemaExamples: ['Event was not deleted.'],
          }),
        ),
      }),
    },
  },
}
export const DeleteEventReportResponseResponse = {
  description: 'Delete event report response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 soft deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/delete/1'] }),
        ),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Only present if an error occurred when deleting the event',
            jsonSchemaExamples: ['Event Report was not deleted.'],
          }),
        ),
      }),
    },
  },
}
export const RestoreEventReportResponseResponse = {
  description: 'Restore Event Report response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 restored.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Event Report 1 could not be restored. Reasons: Errors'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/restore/1'] }),
        ),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Only present if an error occurred when deleting the event',
            jsonSchemaExamples: ['Event Report was not restored.'],
          }),
        ),
      }),
    },
  },
}
export const EventReportImportFromUrlResponseResponse = {
  description: 'Import from URL Event Report response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Event report imported'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Report downloaded and created'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/importReportFromUrl/1'] }),
        ),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Only present if an error occurred when deleting the event',
            jsonSchemaExamples: [
              'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
            ],
          }),
        ),
      }),
    },
  },
}
export const AddEventTagResponseResponse = {
  description: 'Add event tag response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the tag was successfully added, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Present if the tag was successfully added',
            jsonSchemaExamples: ['Tag added.'],
          }),
        ),
        check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['Tag could not be added.'],
          }),
        ),
      }),
    },
  },
}
export const RemoveEventTagResponseResponse = {
  description: 'Remove event tag response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: '`true` if the tag was successfully removed, `false` if it failed',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Present if the tag was successfully added',
            jsonSchemaExamples: ['Tag removed.'],
          }),
        ),
        check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        errors: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['Tag could not be added.'],
          }),
        ),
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
    'application/json': {
      schema: Schema.Struct({ Event: Schema.optionalKey(ExtendedEventSchema) }),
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
      schema: Schema.Struct({ response: Schema.optionalKey(EventRestSearchListSchema) }),
    },
  },
}
export const PublishEventResponseResponse = {
  description: 'Publish event response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Publish'] })),
        message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Job queued'] })),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['https://misp.local/events/alert/1'] }),
        ),
        id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
      }),
    },
  },
}
export const UnpublishEventResponseResponse = {
  description: 'Unpublish event response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Event unpublished.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Event unpublished.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/events/unpublish/1'] }),
        ),
      }),
    },
  },
}
export const EventReportResponseResponse = {
  description: 'An Event Report',
  content: {
    'application/json': {
      schema: Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
    },
  },
}
export const EventReportListResponseResponse = {
  description: 'Get a list of Event Report',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) })),
    },
  },
}
export const EnrichEventResponseResponse = {
  description: 'Enrich event response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Present and `true` if the event was successfully enriched.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Status message of the operation.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['enrichEvent'] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['enrichEvent'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/events/enrichEvent/1'] }),
        ),
        data: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['#1 attributes have been created during the enrichment process.'],
          }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      }),
    },
  },
}
export const GalaxyListResponseResponse = {
  description: 'A list of galaxies',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Struct({ Galaxy: Schema.optionalKey(GalaxySchema) })),
    },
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
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Present and `true` if the galaxies were successfully updated.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Present and `true` if the galaxies were successfully updated.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Galaxies updated.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Galaxies updated.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/update'] }),
        ),
      }),
    },
  },
}
export const DeleteGalaxyResponseResponse = {
  description: 'Delete galaxy response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Present and `true` if the galaxy was successfully removed.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Present and `true` if the galaxy was successfully removed.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Galaxy deleted'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Galaxy deleted'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/delete'] }),
        ),
      }),
    },
  },
}
export const ImportGalaxyClusterResponseResponse = {
  description: 'Import galaxy cluster response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Present and `true` if the galaxy was successfully imported.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Present and `true` if the galaxy was successfully imported.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/import'] }),
        ),
      }),
    },
  },
}
export const ExportGalaxyClustersResponseResponse = {
  description: 'Export galaxy clusters response',
  content: {
    'application/json': {
      schema: Schema.Union([Schema.Array(GalaxyClusterSchema), GalaxyMispFormatSchema]),
    },
  },
}
export const AttachGalaxyClusterResponseResponse = {
  description: 'Attach galaxy cluster response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Present and `true` if the galaxy cluster was successfully attached.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Status message of the operation.',
            jsonSchemaExamples: ['Cluster attached.'],
          }),
        ),
        check_publish: Schema.optionalKey(Schema.Boolean),
      }),
    },
  },
}
export const GalaxyClusterResponseResponse = {
  description: 'Galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) }),
    },
  },
}
export const ExtendedGalaxyClusterResponseResponse = {
  description: 'Extended galaxy cluster by ID response',
  content: {
    'application/json': {
      schema: Schema.Struct({ GalaxyCluster: Schema.optionalKey(ExtendedGalaxyClusterSchema) }),
    },
  },
}
export const GalaxyClusterListResponseResponse = {
  description: 'Get galaxy clusters response',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) }),
      ),
    },
  },
}
export const PublishGalaxyClusterResponseResponse = {
  description: 'Publish galaxy cluster response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
          }),
        ),
      }),
    },
  },
}
export const UnpublishGalaxyClusterResponseResponse = {
  description: 'Unpublish galaxy cluster response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster unpublished'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster unpublished'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/publish/1'] }),
        ),
      }),
    },
  },
}
export const DeleteGalaxyClusterResponseResponse = {
  description: 'Delete galaxy cluster response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Galaxy cluster successfully soft deleted.'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Galaxy cluster successfully soft deleted.'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/delete/1'] }),
        ),
      }),
    },
  },
}
export const RestoreGalaxyClusterResponseResponse = {
  description: 'Restore galaxy cluster response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster restored'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster restored'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/restore/1'] }),
        ),
      }),
    },
  },
}
export const ResetUserPasswordResponseResponse = {
  description: 'Reset user password response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['New credentials sent.'] }),
        ),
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
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['User deleted.'] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['User deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/admin/users/delete/1'] }),
        ),
      }),
    },
  },
}
export const DeleteUserTotpResponseResponse = {
  description: 'Delete user TOTP response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['User TOTP deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['User TOTP deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/users/totp_delete/1'] }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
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
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Organisation deleted'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Organisation deleted'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/admin/organisations/delete/1'] }),
        ),
      }),
    },
  },
}
export const ServerResponseResponse = {
  description: 'Server response',
  content: {
    'application/json': { schema: Schema.Struct({ Server: Schema.optionalKey(ServerSchema) }) },
  },
}
export const ServerListResponseResponse = {
  description: 'Server list response',
  content: { 'application/json': { schema: ServerListSchema } },
}
export const DeleteServerResponseResponse = {
  description: 'Delete server response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server deleted'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server deleted'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/delete/1'] }),
        ),
      }),
    },
  },
}
export const PullServerResponseResponse = {
  description: 'Pull server response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Pull queued for background execution. Job ID: 1'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Pull queued for background execution. Job ID: 1'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/pull/1'] }),
        ),
      }),
    },
  },
}
export const PushServerResponseResponse = {
  description: 'Push server response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Push queued for background execution. Job ID: 1'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Push queued for background execution. Job ID: 1'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/push/1'] }),
        ),
      }),
    },
  },
}
export const ServerVersionResponseResponse = {
  description: 'Server version',
  content: {
    'application/json': {
      schema: Schema.Struct({
        version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.4.142'] })),
        perm_sync: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        perm_sighting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        perm_galaxy_editor: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        request_encoding: Schema.optionalKey(Schema.Array(Schema.Literals(['gzip', 'br']))),
      }),
    },
  },
}
export const ServerPyMISPVersionResponseResponse = {
  description: 'Server PyMISP version',
  content: {
    'application/json': {
      schema: Schema.Struct({
        version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.4.142'] })),
      }),
    },
  },
}
export const ServerSettingsResponseResponse = {
  description: 'Server settings and diagnostics',
  content: {
    'application/json': {
      schema: Schema.Struct({
        version: Schema.optionalKey(
          Schema.Struct({
            current: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['v2.4.142'] }),
            ),
            newest: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['v2.4.142'] }),
            ),
            upToDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['same'] })),
          }),
        ),
        phpSettings: Schema.optionalKey(
          Schema.Struct({
            max_execution_time: Schema.optionalKey(PhpServerSettingSchema),
            memory_limit: Schema.optionalKey(PhpServerSettingSchema),
            upload_max_filesize: Schema.optionalKey(PhpServerSettingSchema),
            post_max_size: Schema.optionalKey(PhpServerSettingSchema),
          }),
        ),
        gpgStatus: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['FAIL: Failed to load GnuPG'] }),
        ),
        proxyStatus: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['not configured (so not tested)'] }),
        ),
        zmqStatus: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        ),
        stix: Schema.optionalKey(
          Schema.Struct({
            operational: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            stix: Schema.optionalKey(ServerPackageVersionSchema),
            cybox: Schema.optionalKey(ServerPackageVersionSchema),
            mixbox: Schema.optionalKey(ServerPackageVersionSchema),
            maec: Schema.optionalKey(ServerPackageVersionSchema),
            stix2: Schema.optionalKey(ServerPackageVersionSchema),
            pymisp: Schema.optionalKey(ServerPackageVersionSchema),
          }),
        ),
        moduleStatus: Schema.optionalKey(
          Schema.Struct({
            Enrichment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            Import: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            Export: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            Cortex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
          }),
        ),
        writeableDirs: Schema.optionalKey(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              {
                '/tmp': 0,
                '/var/www/MISP/app/tmp': 0,
                '/var/www/MISP/app/files': 0,
                '/var/www/MISP/app/files/scripts/tmp': 0,
              },
            ],
          }),
        ),
        writeableFiles: Schema.optionalKey(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
            ],
          }),
        ),
        readableFiles: Schema.optionalKey(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }],
          }),
        ),
        dbDiagnostics: Schema.optionalKey(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        dbSchemaDiagnostics: Schema.optionalKey(
          Schema.Struct({
            dataSource: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Database/Mysql'] }),
            ),
            actual_db_version: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                jsonSchemaExamples: ['68'],
              }),
            ),
            checked_table_column: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['column_name'] })),
            ),
            diagnostic: Schema.optionalKey(Schema.Struct({})),
            diagnostic_index: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({}).annotate({
                  jsonSchemaExamples: [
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
                Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
              ]),
            ),
            expected_db_version: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                jsonSchemaExamples: ['70'],
              }),
            ),
            error: Schema.optionalKey(Schema.String),
            update_locked: Schema.optionalKey(Schema.Boolean),
            remaining_lock_time: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [0] }),
            ),
            update_fail_number_reached: Schema.optionalKey(Schema.Boolean),
            indexes: Schema.optionalKey(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [{ admin_settings: { id: true, setting: false } }],
              }),
            ),
            columnPerTable: Schema.optionalKey(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [{ admin_settings: ['id', 'setting', 'value'] }],
              }),
            ),
          }),
        ),
        redisInfo: Schema.optionalKey(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        finalSettings: Schema.optionalKey(Schema.Array(MispSettingSchema)),
        extensions: Schema.optionalKey(
          Schema.Struct({
            cli: Schema.optionalKey(
              Schema.Struct({
                phpversion: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['7.4.3'] }),
                ),
              }),
            ),
            extensions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [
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
        workers: Schema.optionalKey(
          Schema.Struct({
            cache: Schema.optionalKey(WorkersStatusSchema),
            default: Schema.optionalKey(WorkersStatusSchema),
            email: Schema.optionalKey(WorkersStatusSchema),
            prio: Schema.optionalKey(WorkersStatusSchema),
            update: Schema.optionalKey(WorkersStatusSchema),
            scheduler: Schema.optionalKey(WorkersStatusSchema),
            proc_accessible: Schema.optionalKey(Schema.Boolean),
            controls: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      }),
    },
  },
}
export const StartWorkerResponseResponse = {
  description: 'Start worker response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Worker start signal sent'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Worker start signal sent'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/startWorker/email'] }),
        ),
      }),
    },
  },
}
export const StopWorkerResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Worker stop signal sent'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Worker stop signal sent'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/startWorker/1234'] }),
        ),
      }),
    },
  },
}
export const KillAllWorkersResponseResponse = {
  description: 'Kill all workers response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Killing workers.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Killing workers.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/killAllWorkers'] }),
        ),
      }),
    },
  },
}
export const RestartWorkersResponseResponse = {
  description: 'Restart workers response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/restartWorkers'] }),
        ),
      }),
    },
  },
}
export const RestartDeadWorkersResponseResponse = {
  description: 'Restart dead workers response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/restartDeadWorkers'] }),
        ),
      }),
    },
  },
}
export const GetWorkersResponseResponse = {
  description: 'Stop worker response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        cache: Schema.optionalKey(WorkersStatusSchema),
        default: Schema.optionalKey(WorkersStatusSchema),
        email: Schema.optionalKey(WorkersStatusSchema),
        prio: Schema.optionalKey(WorkersStatusSchema),
        update: Schema.optionalKey(WorkersStatusSchema),
        scheduler: Schema.optionalKey(WorkersStatusSchema),
        proc_accessible: Schema.optionalKey(Schema.Boolean),
        controls: Schema.optionalKey(Schema.Boolean),
      }),
    },
  },
}
export const UpdateServerResponseResponse = {
  description: 'Update server response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        results: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              UpdateServerResultItemSchema,
              Schema.String.annotate({
                jsonSchemaExamples: ['Update failed, you are not on branch'],
              }),
            ]),
          ),
        ),
      }),
    },
  },
}
export const UpdateServerJSONResponseResponse = {
  description:
    'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Galaxy: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          Noticelist: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          Warninglist: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          Taxonomy: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          ObjectTemplate: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          ObjectRelationship: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        }),
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Server updateJSON job queued. Job ID: 181'],
            }),
          ),
        }),
      ]),
    },
  },
}
export const CacheServerResponseResponse = {
  description: 'Cache server response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server caching job initiated.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server caching job initiated.'] }),
        ),
        url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/servers/cache'] })),
      }),
    },
  },
}
export const CreateSyncResponseResponse = {
  description: 'Create server sync',
  content: {
    'application/json': {
      schema: Schema.Struct({
        Server: Schema.optionalKey(
          Schema.Struct({
            url: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
            ),
            uuid: Schema.optionalKey(UUIDSchema),
            authkey: Schema.optionalKey(AuthKeyRawSchema),
            Organisation: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(OrganisationNameSchema),
                uuid: Schema.optionalKey(UUIDSchema),
              }),
            ),
          }),
        ),
      }),
    },
  },
}
export const GetInstanceUUIDResponseResponse = {
  description: 'Get instance UUID response',
  content: {
    'application/json': { schema: Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) }) },
  },
}
export const GetServerSettingResponseResponse = {
  description: 'Get setting response',
  content: { 'application/json': { schema: MispSettingSchema } },
}
export const EditServerSettingResponseResponse = {
  description: 'Edit setting response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Field updated'] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Field updated'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/servers/serverSettingsEdit'] }),
        ),
      }),
    },
  },
}
export const SharingGroupResponseResponse = {
  description: 'Get sharing group response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        SharingGroup: Schema.optionalKey(SharingGroupSchema),
        Organisation: Schema.optionalKey(OrganisationSchema),
        SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
        SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
        editable: Schema.optionalKey(Schema.Boolean),
        deletable: Schema.optionalKey(Schema.Boolean),
      }),
    },
  },
}
export const SharingGroupBlueprintResponseResponse = {
  description: 'Sharing group blueprint response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema),
      }),
    },
  },
}
export const SharingGroupBlueprintViewOrgsResponseResponse = {
  description: 'Sharing group blueprint viewOrgs response',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Organisation: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(OrganisationIdSchema),
              uuid: Schema.optionalKey(UUIDSchema),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Axiom'] })),
              sector: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Esports'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Commercial'] }),
              ),
              nationality: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['South Korea'] }),
              ),
            }),
          ),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintIndexResponseResponse = {
  description: 'Sharing group blueprint index response',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema),
        }),
      ),
    },
  },
}
export const SharingGroupBlueprintNotFoundResponseResponse = {
  description: 'Response when no valid sharing group blueprint was found',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Invalid SharingGroupBlueprint.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Invalid SharingGroupBlueprint.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
          }),
        ),
      }),
    },
  },
}
export const SharingGroupBlueprintDeletedResponseResponse = {
  description: 'Response when sharing group blueprint was deleted successfully',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['SharingGroupBlueprint deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['SharingGroupBlueprint deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
          }),
        ),
      }),
    },
  },
}
export const SharingGroupBlueprintDetachedResponseResponse = {
  description: 'Response when sharing group was detached from a blueprint successfully',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Sharing group detached.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Sharing group detached.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
          }),
        ),
      }),
    },
  },
}
export const SharingGroupBlueprintExecutedResponseResponse = {
  description: 'Response when sharing group blueprint was executed successfully',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
          }),
        ),
      }),
    },
  },
}
export const SharingGroupListResponseResponse = {
  description: 'Get sharing groups response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        response: Schema.optionalKey(Schema.Array(SharingGroupListItemSchema)),
      }),
    },
  },
}
export const DeleteSharingGroupResponseResponse = {
  description: 'Delete sharing group response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['SharingGroup deleted'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['SharingGroup deleted'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/delete/1'] }),
        ),
      }),
    },
  },
}
export const AddOrganisationToSharingGroupResponseResponse = {
  description: 'Add organisation to a sharing group response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Organisation added to the sharing group.'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Organisation added to the sharing group.'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/addOrg'] }),
        ),
      }),
    },
  },
}
export const RemoveOrganisationFromSharingGroupResponseResponse = {
  description: 'Remove organisation from a sharing group response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Organisation removed from the sharing group.'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Organisation removed from the sharing group.'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/removeOrg'] }),
        ),
      }),
    },
  },
}
export const AddServerToSharingGroupResponseResponse = {
  description: 'Add server to a sharing group response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server added to the sharing group.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server added to the sharing group.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/addServer'] }),
        ),
      }),
    },
  },
}
export const RemoveServerFromSharingGroupResponseResponse = {
  description: 'Remove server from a sharing group response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Server removed from the sharing group.'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Server removed from the sharing group.'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/removeServer'] }),
        ),
      }),
    },
  },
}
export const FeedListResponseResponse = {
  description: 'Get feeds response',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })),
    },
  },
}
export const FeedResponseResponse = {
  description: 'Get feed response',
  content: {
    'application/json': { schema: Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) }) },
  },
}
export const EnableFeedResponseResponse = {
  description: 'Enable feed response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Feed enabled.'] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Feed enabled.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/feeds/enable/1'] }),
        ),
      }),
    },
  },
}
export const DisableFeedResponseResponse = {
  description: 'Disable feed response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Feed disabled.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Feed disabled.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/feeds/disable/1'] }),
        ),
      }),
    },
  },
}
export const CacheFeedsResponseResponse = {
  description: 'Cache feeds response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Feed caching job initiated.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Feed caching job initiated.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/feeds/cacheFeed'] }),
        ),
      }),
    },
  },
}
export const FetchFromFeedResponseResponse = {
  description: 'Fetch feed response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        result: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Pull queued for background execution.'] }),
        ),
      }),
    },
  },
}
export const FetchFromAllFeedsResponseResponse = {
  description: 'Fetch all feeds response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        result: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Pull queued for background execution.'] }),
        ),
      }),
    },
  },
}
export const WarninglistListResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        Warninglists: Schema.optionalKey(
          Schema.Array(Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) })),
        ),
      }),
    },
  },
}
export const WarninglistToggleEnabledResponseResponse = {
  description: 'Toggle enable warninglists response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['1 warninglist(s) disabled'] }),
        ),
      }),
    },
  },
}
export const WarninglistResponseResponse = {
  description: 'Get warninglists response',
  content: {
    'application/json': {
      schema: Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) }),
    },
  },
}
export const WarninglistMatchListResponseResponse = {
  description: 'List of values matching warninglists response',
  content: {
    'application/json': {
      schema: Schema.Struct({}).annotate({
        jsonSchemaExamples: [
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
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 warninglists.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 warninglists.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/warninglists/update'] }),
        ),
      }),
    },
  },
}
export const NoticelistListResponseResponse = {
  description: 'Get noticelists response',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Struct({ Noticelist: Schema.optionalKey(NoticelistSchema) })),
    },
  },
}
export const NoticelistResponseResponse = {
  description: 'Get noticelist response',
  content: {
    'application/json': {
      schema: Schema.Struct({ Noticelist: Schema.optionalKey(NoticelistSchema) }),
    },
  },
}
export const NoticelistToggleEnableResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Noticelist enabled.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Noticelist enabled.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/noticelists/toggleEnable/1'] }),
        ),
      }),
    },
  },
}
export const UpdateNoticelistsResponseResponse = {
  description: 'Toggle enable noticelist response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 noticelists.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 noticelists.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/noticelists/update'] }),
        ),
      }),
    },
  },
}
export const ObjectResponseResponse = {
  description: 'Object response',
  content: {
    'application/json': { schema: Schema.Struct({ Object: Schema.optionalKey(ObjectSchema) }) },
  },
}
export const ExtendedObjectResponseResponse = {
  description: 'Extended object response',
  content: {
    'application/json': {
      schema: Schema.Struct({ Object: Schema.optionalKey(ExtendedObjectSchema) }),
    },
  },
}
export const DeleteObjectResponseResponse = {
  description: 'Delete object response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Object deleted'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Object deleted'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/objects/delete/1'] }),
        ),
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
      schema: Schema.Struct({
        response: Schema.optionalKey(Schema.Array(ObjectRestSearchListSchema)),
      }),
    },
  },
}
export const SightingListResponseResponse = {
  description: 'Get sightings response',
  content: { 'application/json': { schema: Schema.Array(SightingSchema) } },
}
export const SightingResponseResponse = {
  description: 'Add sighting response',
  content: { 'application/json': { schema: SightingSchema } },
}
export const DeleteSightingResponseResponse = {
  description: 'Delete sighting response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Sighting successfully deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Sighting successfully deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/sightings/delete/1'] }),
        ),
      }),
    },
  },
}
export const TagListResponseResponse = {
  description: 'Tag list response',
  content: {
    'application/json': { schema: Schema.Struct({ Tag: Schema.optionalKey(TagListSchema) }) },
  },
}
export const TagResponseResponse = {
  description: 'Tag response',
  content: { 'application/json': { schema: TagSchema } },
}
export const DeleteTagResponseResponse = {
  description: 'Delete tag response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Tag deleted.'] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Tag deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['https://misppriv.circl.lu/tags/delete/1'],
          }),
        ),
      }),
    },
  },
}
export const EditTagResponseResponse = {
  description: 'Tag response',
  content: {
    'application/json': { schema: Schema.Struct({ Tag: Schema.optionalKey(TagSchema) }) },
  },
}
export const SearchTagResponseResponse = {
  description: 'Search tag response',
  content: { 'application/json': { schema: Schema.Array(ExtendedTagSchema) } },
}
export const GetLogsResponseResponse = {
  description: 'Get logs response',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Struct({ Log: Schema.optionalKey(LogSchema) })),
    },
  },
}
export const GetAuthKeysResponseResponse = {
  description: 'Get auth keys response',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          AuthKey: Schema.optionalKey(AuthKeySchema),
          User: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserIdSchema),
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ),
              ),
            }),
          ),
        }),
      ),
    },
  },
}
export const AddAuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': { schema: Schema.Struct({ AuthKey: Schema.optionalKey(AuthKeySchema) }) },
  },
}
export const AuthKeyResponseResponse = {
  description: 'Auth key response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        AuthKey: Schema.optionalKey(AuthKeySchema),
        User: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(UserIdSchema),
            org_id: Schema.optionalKey(Schema.NullOr(OrganisationIdSchema)),
            email: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ),
              ),
            ),
          }),
        ),
      }),
    },
  },
}
export const DeleteAuthKeyResponseResponse = {
  description: 'Delete auth key response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['AuthKey deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['AuthKey deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/auth_keys/delete/1234'] }),
        ),
      }),
    },
  },
}
export const GetUserSettingsResponseResponse = {
  description: 'Get user settings response',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) })),
    },
  },
}
export const UserSettingResponseResponse = {
  description: 'Get user setting response',
  content: {
    'application/json': {
      schema: Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
    },
  },
}
export const DeleteUserSettingResponseResponse = {
  description: 'Delete user setting response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Setting deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Setting deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/user_settings/delete/1234'] }),
        ),
      }),
    },
  },
}
export const GetTaxonomiesResponseResponse = {
  description: 'Get taxonomies response',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Taxonomy: Schema.optionalKey(TaxonomySchema),
          total_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Amount of related tags to this taxonomy.',
            }),
          ),
          current_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Amount of active related tags to this taxonomy.',
            }),
          ),
        }),
      ),
    },
  },
}
export const TaxonomiesResponseResponse = {
  description: 'Get taxonomy response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        Taxonomy: Schema.optionalKey(TaxonomySchema),
        entries: Schema.optionalKey(Schema.Array(TaxonomyEntrySchema)),
      }),
    },
  },
}
export const EnableTaxonomyResponseResponse = {
  description: 'Enable taxonomy response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy enabled'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy enabled'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/enable/1234'] }),
        ),
      }),
    },
  },
}
export const DisableTaxonomyResponseResponse = {
  description: 'Disable taxonomy response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy disabled'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy disabled'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/disabled/1234'] }),
        ),
      }),
    },
  },
}
export const UpdateTaxonomiesResponseResponse = {
  description: 'Update taxonomies response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Successfully updated 120 taxonomy libraries.'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Successfully updated 120 taxonomy libraries.'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/update'] }),
        ),
      }),
    },
  },
}
export const GetTaxonomyTagsResponseResponse = {
  description: 'Get taxonomy tags response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        Taxonomy: Schema.optionalKey(TaxonomySchema),
        entries: Schema.optionalKey(Schema.Array(ExtendedTaxonomyEntrySchema)),
      }),
    },
  },
}
export const ExportTaxonomyTagsResponseResponse = {
  description: 'Export taxonomy response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        namespace: Schema.optionalKey(TaxonomyNamespaceSchema),
        description: Schema.optionalKey(TaxonomyDescriptionSchema),
        version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        exclusive: Schema.optionalKey(Schema.Boolean),
        predicates: Schema.optionalKey(Schema.Array(TaxonomyPredicateExportSchema)),
        values: Schema.optionalKey(Schema.Array(TaxonomyValueExportSchema)),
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
      schema: Schema.Struct({ Collection: Schema.optionalKey(CollectionAddEditSchema) }),
    },
  },
}
export const EditCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: Schema.Struct({ Collection: Schema.optionalKey(CollectionAddEditSchema) }),
    },
  },
}
export const ViewCollectionResponseResponse = {
  description: 'A collection',
  content: {
    'application/json': {
      schema: Schema.Struct({ Collection: Schema.optionalKey(CollectionFullSchema) }),
    },
  },
}
export const CollectionListResponseResponse = {
  description: 'A list of collections',
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({ Collection: Schema.optionalKey(CollectionFullNoElementsSchema) }),
      ),
    },
  },
}
export const DeleteCollectionResponseResponse = {
  description: 'Delete collection response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        saved: Schema.optionalKey(Schema.Boolean),
        success: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Collection deleted.'] }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Collection deleted.'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/collections/delete/1'] }),
        ),
        id: Schema.optionalKey(ModelIdSchema),
      }),
    },
  },
}

export const postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
  },
)

export const postAnalystDataEditAnalystTypeAnalystDataIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      analystType: AnalystDataTypeSchema,
      analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  ),
})

export const deleteAnalystDataDeleteAnalystTypeAnalystDataIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      analystType: AnalystDataTypeSchema,
      analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Analyst Note deleted.'] }),
      ),
    }),
  ),
})

export const getAnalystDataIndexAnalystTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ analystType: AnalystDataTypeSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
  ),
})

export const getAnalystDataViewAnalystTypeAnalystDataIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      analystType: AnalystDataTypeSchema,
      analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  ),
})

export const postAnalystDataIndexMinimalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgc_name: Schema.optionalKey(
        Schema.Union([OrganisationNameSchema, Schema.Array(OrganisationNameSchema)]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
  ),
})

export const postAttributesRestSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AttributeRestSearchFilterSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.Struct({ Attribute: Schema.optionalKey(AttributeRestSearchListSchema) }),
      ),
    }),
  ),
})

export const postAttributesAddEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(AttributeNoIdSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) }),
  ),
})

export const putAttributesEditAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(AttributeSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) }),
  ),
})

export const deleteAttributesDeleteAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Attribute deleted.'] }),
      ),
    }),
  ),
})

export const postAttributesRestoreAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) }),
  ),
})

export const postAttributesAddTagAttributeIdTagIdLocalLocalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributeId: Schema.String,
      tagId: Schema.String,
      local: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attribute: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attribute ID when path param id is not set',
          jsonSchemaExamples: ['12'],
        }),
      ),
      attribute_ids: Schema.optionalKey(
        Schema.String.annotate({
          description: "JSON encoded array of attribute IDs when id is 'selected'",
          jsonSchemaExamples: ['["1","2"]'],
        }),
      ),
      tag: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
          jsonSchemaExamples: ['["tag","1","collection_1"]'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the tag was successfully added, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Present if the tag was successfully added',
          jsonSchemaExamples: ['Tag added.'],
        }),
      ),
      check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Tag could not be added.'] }),
      ),
    }),
  ),
})

export const postAttributesRemoveTagAttributeIdTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]),
      tagId: TagIdSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the tag was successfully removed, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Present if the tag was successfully added',
          jsonSchemaExamples: ['Tag removed.'],
        }),
      ),
      check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Tag could not be added.'] }),
      ),
    }),
  ),
})

export const getAttributesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AttributeListSchema),
})

export const getAttributesViewAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) }),
  ),
})

export const getAttributesGetAttributeByB64ValueBase64ValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      base64Value: Schema.String.annotate({ jsonSchemaExamples: ['MTkyLjE2OC4xLjE='] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AttributeSchema)),
})

export const getAttributesAttributeStatisticsContextPercentageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.Literals(['type', 'category']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('type')),
      ),
      percentage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeStatisticsResponseSchema),
})

export const getAttributesDescribeTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DescribeAttributeTypesResponseSchema),
})

export const postAttributesEnrichAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(EnrichModulesListSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Present and `true` if the attribute was successfully enriched.',
        }),
      ),
      success: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Status message of the operation.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Job queued (job ID: 1).'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Job queued (job ID: 1).'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/attributes/enrich/1'] }),
      ),
    }),
  ),
})

export const postCollectionsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })
      const M1 = BaseCollectionSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Collection: Schema.optionalKey(CollectionAddEditSchema) }),
  ),
})

export const postCollectionsEditCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(BaseCollectionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Collection: Schema.optionalKey(CollectionAddEditSchema) }),
  ),
})

export const deleteCollectionsDeleteCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Collection deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Collection deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/collections/delete/1'] }),
      ),
      id: Schema.optionalKey(ModelIdSchema),
    }),
  ),
})

export const getCollectionsViewCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Collection: Schema.optionalKey(CollectionFullSchema) }),
  ),
})

export const postCollectionsIndexFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ filter: Schema.Literals(['my_collections', 'org_collections']) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'Collection.uuid': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['c99506a6-%'] }),
      ),
      'Collection.type': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['campaign%'] }),
      ),
      'Collection.name': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 191, {
            expected: 'a string of at most 191 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['APT Campaign%'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ Collection: Schema.optionalKey(CollectionFullNoElementsSchema) })),
  ),
})

export const getEventReportsViewEventReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
  ),
})

export const postEventReportsAddEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(EventReportNoIdSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
  ),
})

export const postEventReportsEditEventReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
  ),
})

export const postEventReportsDeleteEventReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 soft deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/delete/1'] }),
      ),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Only present if an error occurred when deleting the event',
          jsonSchemaExamples: ['Event Report was not deleted.'],
        }),
      ),
    }),
  ),
})

export const postEventReportsDeleteEventReportIdHardDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]),
      hardDelete: Schema.Literals(['0', '1']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 soft deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/delete/1'] }),
      ),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Only present if an error occurred when deleting the event',
          jsonSchemaExamples: ['Event Report was not deleted.'],
        }),
      ),
    }),
  ),
})

export const postEventReportsRestoreEventReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 restored.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Event Report 1 could not be restored. Reasons: Errors'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/restore/1'] }),
      ),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Only present if an error occurred when deleting the event',
          jsonSchemaExamples: ['Event Report was not restored.'],
        }),
      ),
    }),
  ),
})

export const getEventReportsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) })),
  ),
})

export const postEventReportsImportReportFromUrlEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://domain.example/blogpost/123.pdf'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the event report was successfully created, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: '`true` if the event report was successfully created, `false` if it failed',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Event report imported'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Report downloaded and created'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/importReportFromUrl/1'] }),
      ),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Only present if an error occurred when deleting the event',
          jsonSchemaExamples: [
            'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
          ],
        }),
      ),
    }),
  ),
})

export const postEventsRestSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(PageSearchFilterSchema),
      limit: Schema.optionalKey(LimitSearchFilterSchema),
      value: Schema.optionalKey(AttributeValueSchema),
      type: Schema.optionalKey(AttributeTypeSchema),
      category: Schema.optionalKey(AttributeCategorySchema),
      org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
      tags: Schema.optionalKey(TagsRestSearchFilterSchema),
      event_tags: Schema.optionalKey(TagsRestSearchFilterSchema),
      searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
      from: Schema.optionalKey(DateRestSearchFilterSchema),
      to: Schema.optionalKey(DateRestSearchFilterSchema),
      last: Schema.optionalKey(LastRestSearchFilterSchema),
      eventid: Schema.optionalKey(EventIdSchema),
      withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
      sharinggroup: Schema.optionalKey(SharingGroupIDRestSearchFilterSchema),
      metadata: Schema.optionalKey(MetadataRestSearchFilterSchema),
      uuid: Schema.optionalKey(UUIDSchema),
      publish_timestamp: Schema.optionalKey(TimestampSchema),
      timestamp: Schema.optionalKey(TimestampSchema),
      published: Schema.optionalKey(PublishedFlagSchema),
      enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
      sgReferenceOnly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Will only return the sharing group ID' }),
      ),
      requested_attributes: Schema.optionalKey(RequestedAttributesRestSearchFilterSchema),
      includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
      headerless: Schema.optionalKey(HeaderlessRestSearchFlagSchema),
      includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
      attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
      to_ids: Schema.optionalKey(ToIDSSchema),
      deleted: Schema.optionalKey(SoftDeletedFlagValuesToIncludeSchema),
      excludeLocalTags: Schema.optionalKey(ExcludeLocalTagsRestSearchFilterSchema),
      date: Schema.optionalKey(DateRestSearchFilterSchema),
      includeSightingdb: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
      tag: Schema.optionalKey(TagNameSchema),
      object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
      threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
      extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
      extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
      returnFormat: Schema.optionalKey(EventsRestSearchReturnFormatSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(EventRestSearchListSchema) }),
  ),
})

export const postEventsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EventNoIdSchema),
  response: Schema.toStandardSchemaV1(EditedEventSchema),
})

export const putEventsEditEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(EventNoIdSchema),
  response: Schema.toStandardSchemaV1(EditedEventSchema),
})

export const deleteEventsDeleteEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Event deleted.'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Could not delete Event'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/events/delete/1'] })),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Only present if an error occurred when deleting the event',
          jsonSchemaExamples: ['Event was not deleted.'],
        }),
      ),
    }),
  ),
})

export const getEventsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ExtendedEventListSchema),
})

export const postEventsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(PageSearchFilterSchema),
      limit: Schema.optionalKey(LimitSearchFilterSchema),
      sort: Schema.optionalKey(SortSearchFieldSchema),
      direction: Schema.optionalKey(DirectionSearchFieldSchema),
      minimal: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
        .annotate({
          description:
            'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
        }),
      attribute: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Filter events matching the given string with attributes values',
          jsonSchemaExamples: ['covert channel'],
        }),
      ),
      eventid: Schema.optionalKey(EventIdSchema),
      datefrom: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'Event creation date is greater or equal',
          jsonSchemaExamples: ['2021-03-05'],
        }),
      ),
      dateuntil: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'Event creation date is less or equal',
          jsonSchemaExamples: ['2021-03-05'],
        }),
      ),
      org: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Filter events by matching the creator organisation name',
          jsonSchemaExamples: ['CIRCL'],
        }),
      ),
      eventinfo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Filter events by matching the event info text',
          jsonSchemaExamples: ['Phishing campaign'],
        }),
      ),
      tag: Schema.optionalKey(TagNameSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(TagNameSchema)).annotate({
          description:
            'Filter events by matching *any* of the event tags of a given list of tag names',
          jsonSchemaExamples: [['tlp:amber', 'cycat:scope="exploit"']],
        }),
      ),
      distribution: Schema.optionalKey(DistributionLevelIdSchema),
      sharinggroup: Schema.optionalKey(SharingGroupIdSchema),
      analysis: Schema.optionalKey(AnalysisLevelIdSchema),
      threatlevel: Schema.optionalKey(ThreatLevelIdSchema),
      extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
      extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
      email: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ).annotate({
          description: 'Filter events by matching the event creator user email',
          jsonSchemaExamples: ['admin@admin.test'],
        }),
      ),
      hasproposal: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
          jsonSchemaExamples: ['1'],
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Event timestamp greater or equal',
          jsonSchemaExamples: ['1'],
        }),
      ),
      publish_timestamp: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Event publish timestamp greater or equal',
          jsonSchemaExamples: ['1'],
        }),
      ),
      searchDatefrom: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
          jsonSchemaExamples: ['2020-01-20'],
        }),
      ),
      searchDateuntil: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
          jsonSchemaExamples: ['2020-01-20'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExtendedEventListSchema),
})

export const getEventsViewEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Event: Schema.optionalKey(ExtendedEventSchema) }),
  ),
})

export const postEventsPublishEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Publish'] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Job queued'] })),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://misp.local/events/alert/1'] }),
      ),
      id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
    }),
  ),
})

export const postEventsUnpublishEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Event unpublished.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Event unpublished.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/events/unpublish/1'] }),
      ),
    }),
  ),
})

export const postEventsAddTagEventIdTagIdLocalLocalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.Union([EventIdSchema, UUIDSchema]),
      tagId: TagIdSchema,
      local: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the tag was successfully added, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Present if the tag was successfully added',
          jsonSchemaExamples: ['Tag added.'],
        }),
      ),
      check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Tag could not be added.'] }),
      ),
    }),
  ),
})

export const postEventsRemoveTagEventIdTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true` if the tag was successfully removed, `false` if it failed',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Present if the tag was successfully added',
          jsonSchemaExamples: ['Tag removed.'],
        }),
      ),
      check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      errors: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Tag could not be added.'] }),
      ),
    }),
  ),
})

export const postEventsEnrichEventEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(EnrichModulesListSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Present and `true` if the event was successfully enriched.',
        }),
      ),
      success: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Status message of the operation.' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['enrichEvent'] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['enrichEvent'] })),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/events/enrichEvent/1'] }),
      ),
      data: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['#1 attributes have been created during the enrichment process.'],
        }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
})

export const getGalaxiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ Galaxy: Schema.optionalKey(GalaxySchema) })),
  ),
})

export const postGalaxiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(GalaxyValueSearchFilterSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ Galaxy: Schema.optionalKey(GalaxySchema) })),
  ),
})

export const getGalaxiesViewGalaxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(ExtendedGalaxySchema),
})

export const postGalaxiesUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Present and `true` if the galaxies were successfully updated.',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Present and `true` if the galaxies were successfully updated.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Galaxies updated.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Galaxies updated.'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/update'] })),
    }),
  ),
})

export const deleteGalaxiesDeleteGalaxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Present and `true` if the galaxy was successfully removed.',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Present and `true` if the galaxy was successfully removed.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Galaxy deleted'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Galaxy deleted'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/delete'] })),
    }),
  ),
})

export const postGalaxiesImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(ImportGalaxyClusterItemSchema)),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Present and `true` if the galaxy was successfully imported.',
        }),
      ),
      success: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Present and `true` if the galaxy was successfully imported.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
        }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/import'] })),
    }),
  ),
})

export const postGalaxiesExportGalaxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Galaxy: Schema.optionalKey(
        Schema.Struct({
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
            }),
          ),
          distribution: Schema.optionalKey(
            Schema.Union([
              DistributionLevelIdSchema,
              Schema.Array(DistributionLevelIdSchema),
            ]).annotate({
              description:
                'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['default', 'misp-galaxy']).annotate({
              description:
                'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
            }),
          ),
          download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(GalaxyClusterSchema), GalaxyMispFormatSchema]),
  ),
})

export const postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocalHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        attachTargetId: Schema.Union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: Schema.Literals(['event', 'attribute', 'tag_collection']),
        local: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        Galaxy: Schema.optionalKey(
          Schema.Struct({
            target_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Target galaxy cluster to attach.',
                jsonSchemaExamples: [1235],
              }),
            ),
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        saved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Present and `true` if the galaxy cluster was successfully attached.',
          }),
        ),
        success: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Status message of the operation.',
            jsonSchemaExamples: ['Cluster attached.'],
          }),
        ),
        check_publish: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  })

export const postGalaxyClustersAddGalaxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(GalaxyClusterSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) }),
  ),
})

export const putGalaxyClustersEditGalaxyClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(GalaxyClusterSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) }),
  ),
})

export const getGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) })),
  ),
})

export const postGalaxyClustersIndexGalaxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.optionalKey(Schema.Literals(['all', 'default', 'org', 'deleted'])),
      searchall: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
          jsonSchemaExamples: ['botnet'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) })),
  ),
})

export const getGalaxyClustersViewGalaxyClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ GalaxyCluster: Schema.optionalKey(ExtendedGalaxyClusterSchema) }),
  ),
})

export const postGalaxyClustersPublishGalaxyClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
        }),
      ),
    }),
  ),
})

export const postGalaxyClustersUnpublishGalaxyClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster unpublished'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster unpublished'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/publish/1'] }),
      ),
    }),
  ),
})

export const postGalaxyClustersDeleteGalaxyClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Galaxy cluster successfully soft deleted.'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Galaxy cluster successfully soft deleted.'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/delete/1'] }),
      ),
    }),
  ),
})

export const postGalaxyClustersRestoreGalaxyClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster restored'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster restored'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/restore/1'] }),
      ),
    }),
  ),
})

export const postUsersInitiatePasswordResetUserIdFirstTimeResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: UserIdSchema, firstTimeReset: Schema.Literals(['0', '1']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['New credentials sent.'] }),
      ),
    }),
  ),
})

export const deleteUsersTotpDeleteUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User TOTP deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User TOTP deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/users/totp_delete/1'] }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
})

export const postAdminUsersAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserNoIdSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putAdminUsersEditUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteAdminUsersDeleteUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['User deleted.'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/admin/users/delete/1'] }),
      ),
    }),
  ),
})

export const getAdminUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const getAdminUsersViewUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })),
  response: Schema.toStandardSchemaV1(ExtendedUserSchema),
})

export const postAdminOrganisationsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrganisationNoIdSchema),
  response: Schema.toStandardSchemaV1(OrganisationSchema),
})

export const putAdminOrganisationsEditOrganisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(OrganisationNameSchema),
      type: Schema.optionalKey(OrganisationTypeSchema),
      nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sector: Schema.optionalKey(Schema.NullOr(Schema.String)),
      contacts: Schema.optionalKey(Schema.NullOr(Schema.String)),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      local: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
      restricted_to_domain: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganisationSchema),
})

export const deleteAdminOrganisationsDeleteOrganisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Organisation deleted'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Organisation deleted'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/admin/organisations/delete/1'] }),
      ),
    }),
  ),
})

export const postAdminLogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(PageSearchFilterSchema),
      limit: Schema.optionalKey(LimitSearchFilterSchema),
      id: Schema.optionalKey(LogIdSchema),
      title: Schema.optionalKey(LogTitleSchema),
      created: Schema.optionalKey(
        Schema.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
      ),
      model: Schema.optionalKey(ModelNameSchema),
      model_id: Schema.optionalKey(ModelIdSchema),
      action: Schema.optionalKey(LogActionTypeSchema),
      user_id: Schema.optionalKey(UserIdSchema),
      change: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Text search for log change property',
          jsonSchemaExamples: ['%name () => (ORGNAME)%'],
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      org: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Text search for log organisation name property',
          jsonSchemaExamples: ['ORG_%'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Text search for log change property',
          jsonSchemaExamples: ['%updated by User%'],
        }),
      ),
      ip: Schema.optionalKey(
        Schema.String.annotate({ description: 'Text search for log ip property' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ Log: Schema.optionalKey(LogSchema) })),
  ),
})

export const getOrganisationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrganisationListSchema),
})

export const getOrganisationsViewOrganisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(OrganisationSchema),
})

export const postServersAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ServerNoIdSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Server: Schema.optionalKey(ServerSchema) })),
})

export const putServersEditServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(ServerSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Server: Schema.optionalKey(ServerSchema) })),
})

export const postServersDeleteServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Server deleted'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server deleted'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/delete/1'] }),
      ),
    }),
  ),
})

export const getServersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerListSchema),
})

export const getServersPullServerIdPullTechniqueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
      pullTechnique: Schema.Literals(['full', 'incremental', 'pull_relevant_clusters']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Pull queued for background execution. Job ID: 1'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Pull queued for background execution. Job ID: 1'],
        }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/servers/pull/1'] })),
    }),
  ),
})

export const getServersPushServerIdPushTechniqueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
      pushTechnique: Schema.Literals(['full', 'incremental']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Push queued for background execution. Job ID: 1'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Push queued for background execution. Job ID: 1'],
        }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/servers/push/1'] })),
    }),
  ),
})

export const getServersGetVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.4.142'] })),
      perm_sync: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      perm_sighting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      perm_galaxy_editor: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      request_encoding: Schema.optionalKey(Schema.Array(Schema.Literals(['gzip', 'br']))),
    }),
  ),
})

export const getServersGetPyMISPVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.4.142'] })),
    }),
  ),
})

export const getServersServerSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.Struct({
          current: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v2.4.142'] })),
          newest: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v2.4.142'] })),
          upToDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['same'] })),
        }),
      ),
      phpSettings: Schema.optionalKey(
        Schema.Struct({
          max_execution_time: Schema.optionalKey(PhpServerSettingSchema),
          memory_limit: Schema.optionalKey(PhpServerSettingSchema),
          upload_max_filesize: Schema.optionalKey(PhpServerSettingSchema),
          post_max_size: Schema.optionalKey(PhpServerSettingSchema),
        }),
      ),
      gpgStatus: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['FAIL: Failed to load GnuPG'] }),
      ),
      proxyStatus: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['not configured (so not tested)'] }),
      ),
      zmqStatus: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      stix: Schema.optionalKey(
        Schema.Struct({
          operational: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          stix: Schema.optionalKey(ServerPackageVersionSchema),
          cybox: Schema.optionalKey(ServerPackageVersionSchema),
          mixbox: Schema.optionalKey(ServerPackageVersionSchema),
          maec: Schema.optionalKey(ServerPackageVersionSchema),
          stix2: Schema.optionalKey(ServerPackageVersionSchema),
          pymisp: Schema.optionalKey(ServerPackageVersionSchema),
        }),
      ),
      moduleStatus: Schema.optionalKey(
        Schema.Struct({
          Enrichment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          Import: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          Export: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          Cortex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
      writeableDirs: Schema.optionalKey(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              '/tmp': 0,
              '/var/www/MISP/app/tmp': 0,
              '/var/www/MISP/app/files': 0,
              '/var/www/MISP/app/files/scripts/tmp': 0,
            },
          ],
        }),
      ),
      writeableFiles: Schema.optionalKey(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
          ],
        }),
      ),
      readableFiles: Schema.optionalKey(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }],
        }),
      ),
      dbDiagnostics: Schema.optionalKey(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
      dbSchemaDiagnostics: Schema.optionalKey(
        Schema.Struct({
          dataSource: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Database/Mysql'] }),
          ),
          actual_db_version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['68'] }),
          ),
          checked_table_column: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['column_name'] })),
          ),
          diagnostic: Schema.optionalKey(Schema.Struct({})),
          diagnostic_index: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [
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
              Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
            ]),
          ),
          expected_db_version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['70'] }),
          ),
          error: Schema.optionalKey(Schema.String),
          update_locked: Schema.optionalKey(Schema.Boolean),
          remaining_lock_time: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          ),
          update_fail_number_reached: Schema.optionalKey(Schema.Boolean),
          indexes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [{ admin_settings: { id: true, setting: false } }],
            }),
          ),
          columnPerTable: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [{ admin_settings: ['id', 'setting', 'value'] }],
            }),
          ),
        }),
      ),
      redisInfo: Schema.optionalKey(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
      finalSettings: Schema.optionalKey(Schema.Array(MispSettingSchema)),
      extensions: Schema.optionalKey(
        Schema.Struct({
          cli: Schema.optionalKey(
            Schema.Struct({
              phpversion: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['7.4.3'] }),
              ),
            }),
          ),
          extensions: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [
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
      workers: Schema.optionalKey(
        Schema.Struct({
          cache: Schema.optionalKey(WorkersStatusSchema),
          default: Schema.optionalKey(WorkersStatusSchema),
          email: Schema.optionalKey(WorkersStatusSchema),
          prio: Schema.optionalKey(WorkersStatusSchema),
          update: Schema.optionalKey(WorkersStatusSchema),
          scheduler: Schema.optionalKey(WorkersStatusSchema),
          proc_accessible: Schema.optionalKey(Schema.Boolean),
          controls: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
})

export const getServersGetWorkersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cache: Schema.optionalKey(WorkersStatusSchema),
      default: Schema.optionalKey(WorkersStatusSchema),
      email: Schema.optionalKey(WorkersStatusSchema),
      prio: Schema.optionalKey(WorkersStatusSchema),
      update: Schema.optionalKey(WorkersStatusSchema),
      scheduler: Schema.optionalKey(WorkersStatusSchema),
      proc_accessible: Schema.optionalKey(Schema.Boolean),
      controls: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postServersStartWorkerWorkerTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workerType: Schema.Literals(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Worker start signal sent'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Worker start signal sent'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/startWorker/email'] }),
      ),
    }),
  ),
})

export const postServersStopWorkerWorkerPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workerPid: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Worker stop signal sent'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Worker stop signal sent'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/startWorker/1234'] }),
      ),
    }),
  ),
})

export const postServersKillAllWorkersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Killing workers.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Killing workers.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/killAllWorkers'] }),
      ),
    }),
  ),
})

export const postServersRestartWorkersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/restartWorkers'] }),
      ),
    }),
  ),
})

export const postServersRestartDeadWorkersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/restartDeadWorkers'] }),
      ),
    }),
  ),
})

export const postServersUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            UpdateServerResultItemSchema,
            Schema.String.annotate({
              jsonSchemaExamples: ['Update failed, you are not on branch'],
            }),
          ]),
        ),
      ),
    }),
  ),
})

export const postServersUpdateJSONHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Galaxy: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        Noticelist: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        Warninglist: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        Taxonomy: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        ObjectTemplate: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        ObjectRelationship: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
      }),
      Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Server updateJSON job queued. Job ID: 181'],
          }),
        ),
      }),
    ]),
  ),
})

export const postServersCacheHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server caching job initiated.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server caching job initiated.'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/servers/cache'] })),
    }),
  ),
})

export const postServersCreateSyncHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Server: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
          ),
          uuid: Schema.optionalKey(UUIDSchema),
          authkey: Schema.optionalKey(AuthKeyRawSchema),
          Organisation: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(OrganisationNameSchema),
              uuid: Schema.optionalKey(UUIDSchema),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getServersGetInstanceUUIDHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })),
})

export const getServersGetSettingSettingNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MispSettingSchema),
})

export const postServersServerSettingsEditSettingNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Boolean, Schema.Number, Schema.Struct({})]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Field updated'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Field updated'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/servers/serverSettingsEdit'] }),
      ),
    }),
  ),
})

export const postServersImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(ServerNameSchema),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
      ),
      uuid: Schema.optionalKey(UUIDSchema),
      authkey: Schema.optionalKey(AuthKeyRawSchema),
      Organisation: Schema.optionalKey(
        Schema.Struct({ name: Schema.optionalKey(OrganisationNameSchema) }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Server: Schema.optionalKey(ServerSchema) })),
})

export const postSharingGroupsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SharingGroupNoIdSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharingGroup: Schema.optionalKey(SharingGroupSchema),
      Organisation: Schema.optionalKey(OrganisationSchema),
      SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
      SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
      editable: Schema.optionalKey(Schema.Boolean),
      deletable: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postSharingGroupsEditSharingGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(SharingGroupSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharingGroup: Schema.optionalKey(SharingGroupSchema),
      Organisation: Schema.optionalKey(OrganisationSchema),
      SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
      SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
      editable: Schema.optionalKey(Schema.Boolean),
      deletable: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteSharingGroupsDeleteSharingGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['SharingGroup deleted'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['SharingGroup deleted'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/delete/1'] }),
      ),
    }),
  ),
})

export const getSharingGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(Schema.Array(SharingGroupListItemSchema)) }),
  ),
})

export const getSharingGroupsViewSharingGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharingGroup: Schema.optionalKey(SharingGroupSchema),
      Organisation: Schema.optionalKey(OrganisationSchema),
      SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
      SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
      editable: Schema.optionalKey(Schema.Boolean),
      deletable: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postSharingGroupsAddOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
      organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Organisation added to the sharing group.'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Organisation added to the sharing group.'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/addOrg'] }),
      ),
    }),
  ),
})

export const postSharingGroupsRemoveOrgSharingGroupIdOrganisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
      organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Organisation removed from the sharing group.'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Organisation removed from the sharing group.'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/removeOrg'] }),
      ),
    }),
  ),
})

export const postSharingGroupsAddServerSharingGroupIdServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
      serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server added to the sharing group.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server added to the sharing group.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/addServer'] }),
      ),
    }),
  ),
})

export const postSharingGroupsRemoveServerSharingGroupServerIdServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingGroupServerId: SharingGroupServerIdSchema,
      serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server removed from the sharing group.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Server removed from the sharing group.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/removeServer'] }),
      ),
    }),
  ),
})

export const postSharingGroupBlueprintsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SharingGroupBlueprintAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema) }),
  ),
})

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['SharingGroupBlueprint deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['SharingGroupBlueprint deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
        }),
      ),
    }),
  ),
})

export const postSharingGroupBlueprintsDetachSharingGroupBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Sharing group detached.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Sharing group detached.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
        }),
      ),
    }),
  ),
})

export const postSharingGroupBlueprintsEditSharingGroupBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ SharingGroupBlueprint: Schema.optionalKey(SharingGroupBlueprintEditSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema) }),
  ),
})

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
          ],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
          ],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
        }),
      ),
    }),
  ),
})

export const getSharingGroupBlueprintsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({ SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema) }),
    ),
  ),
})

export const getSharingGroupBlueprintsViewSharingGroupBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema) }),
  ),
})

export const getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Organisation: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(OrganisationIdSchema),
            uuid: Schema.optionalKey(UUIDSchema),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Axiom'] })),
            sector: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Esports'] })),
            type: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Commercial'] }),
            ),
            nationality: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['South Korea'] }),
            ),
          }),
        ),
      }),
    ),
  ),
})

export const getFeedsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })),
  ),
})

export const getFeedsViewFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })),
})

export const postFeedsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(FeedNameSchema),
      provider: Schema.optionalKey(FeedProviderSchema),
      url: Schema.optionalKey(FeedUrlSchema),
      rules: Schema.optionalKey(FeedRulesSchema),
      enabled: Schema.optionalKey(FeedEnabledFlagSchema),
      distribution: Schema.optionalKey(DistributionLevelIdSchema),
      sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
      tag_id: Schema.optionalKey(TagIdSchema),
      source_format: Schema.optionalKey(FeedSourceFormatSchema),
      fixed_event: Schema.optionalKey(FeedFixedEventSchema),
      delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
      event_id: Schema.optionalKey(EventIdSchema),
      publish: Schema.optionalKey(PublishedFlagSchema),
      override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
      input_source: Schema.optionalKey(FeedInputSourceSchema),
      delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
      lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
      headers: Schema.optionalKey(FeedHeadersSchema),
      caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
      force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
      orgc_id: Schema.optionalKey(OrganisationIdSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })),
})

export const putFeedsEditFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(FeedIdSchema),
      name: Schema.optionalKey(FeedNameSchema),
      provider: Schema.optionalKey(FeedProviderSchema),
      url: Schema.optionalKey(FeedUrlSchema),
      rules: Schema.optionalKey(FeedRulesSchema),
      enabled: Schema.optionalKey(FeedEnabledFlagSchema),
      distribution: Schema.optionalKey(DistributionLevelIdSchema),
      sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
      tag_id: Schema.optionalKey(TagIdSchema),
      source_format: Schema.optionalKey(FeedSourceFormatSchema),
      fixed_event: Schema.optionalKey(FeedFixedEventSchema),
      delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
      event_id: Schema.optionalKey(EventIdSchema),
      publish: Schema.optionalKey(PublishedFlagSchema),
      override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
      input_source: Schema.optionalKey(FeedInputSourceSchema),
      delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
      lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
      headers: Schema.optionalKey(FeedHeadersSchema),
      caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
      force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
      orgc_id: Schema.optionalKey(OrganisationIdSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })),
})

export const postFeedsEnableFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Feed enabled.'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Feed enabled.'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/feeds/enable/1'] })),
    }),
  ),
})

export const postFeedsDisableFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Feed disabled.'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Feed disabled.'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/feeds/disable/1'] })),
    }),
  ),
})

export const postFeedsCacheFeedsCacheFeedsScopeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cacheFeedsScope: Schema.Literals(['all', 'csv', 'freetext']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Feed caching job initiated.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Feed caching job initiated.'] }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/feeds/cacheFeed'] })),
    }),
  ),
})

export const postFeedsFetchFromFeedFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Pull queued for background execution.'] }),
      ),
    }),
  ),
})

export const postFeedsFetchFromAllFeedsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Pull queued for background execution.'] }),
      ),
    }),
  ),
})

export const getWarninglistsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Warninglists: Schema.optionalKey(
        Schema.Array(Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) })),
      ),
    }),
  ),
})

export const postWarninglistsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Search term to be used to match warninglists name, description or type.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Warninglists: Schema.optionalKey(
        Schema.Array(Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) })),
      ),
    }),
  ),
})

export const postWarninglistsToggleEnableHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Union([
          WarninglistIdSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(WarninglistIdSchema)),
          ),
        ]),
      ),
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] })),
            ),
          ),
        ]),
      ),
      enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1 warninglist(s) disabled'] }),
      ),
    }),
  ),
})

export const getWarninglistsViewWarninglistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warninglistId: WarninglistIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) }),
  ),
})

export const postWarninglistsCheckValueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10.128.0.2'] })),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
      ],
    }),
  ),
})

export const postWarninglistsUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 warninglists.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 warninglists.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/warninglists/update'] }),
      ),
    }),
  ),
})

export const getNoticelistsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ Noticelist: Schema.optionalKey(NoticelistSchema) })),
  ),
})

export const getNoticelistsViewNoticelistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Noticelist: Schema.optionalKey(NoticelistSchema) }),
  ),
})

export const postNoticelistsToggleEnableNoticelistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Noticelist enabled.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Noticelist enabled.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/noticelists/toggleEnable/1'] }),
      ),
    }),
  ),
})

export const postNoticelistsUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 noticelists.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Successfully updated 1 noticelists.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/noticelists/update'] }),
      ),
    }),
  ),
})

export const postObjectsRestsearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ObjectRestSearchFilterSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(Schema.Array(ObjectRestSearchListSchema)) }),
  ),
})

export const postObjectsAddEventIdObjectTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.Union([EventIdSchema, UUIDSchema]),
      objectTemplateId: Schema.Union([ObjectTemplateIdSchema, UUIDSchema]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Attribute: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            category: Schema.optionalKey(AttributeCategorySchema),
            value: Schema.optionalKey(AttributeValueSchema),
            to_ids: Schema.optionalKey(ToIDSSchema),
            disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
            distribution: Schema.optionalKey(DistributionLevelIdSchema),
            comment: Schema.optionalKey(AttributeCommentSchema),
            object_relation: Schema.optionalKey(ObjectRelationSchema),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Object: Schema.optionalKey(ObjectSchema) })),
})

export const getObjectsViewObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.Union([ObjectIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ Object: Schema.optionalKey(ExtendedObjectSchema) }),
  ),
})

export const deleteObjectsDeleteObjectIdHardDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.Union([ObjectIdSchema, UUIDSchema]),
      hardDelete: Schema.Literals(['0', '1']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Object deleted'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Object deleted'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/objects/delete/1'] }),
      ),
    }),
  ),
})

export const getSightingsIndexEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SightingSchema)),
})

export const postSightingsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      values: Schema.optionalKey(Schema.Array(AttributeValueSchema)),
      timestamp: Schema.optionalKey(NullableTimestampSchema),
      filters: Schema.optionalKey(AttributeRestSearchFilterSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SightingSchema),
})

export const postSightingsAddAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(SightingSchema),
})

export const postSightingsDeleteSightingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sightingId: SightingIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Sighting successfully deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Sighting successfully deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/sightings/delete/1'] }),
      ),
    }),
  ),
})

export const getTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ Tag: Schema.optionalKey(TagListSchema) })),
})

export const getTagsViewTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const postTagsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagNoIdSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const postTagsDeleteTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Tag deleted.'] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Tag deleted.'] })),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu/tags/delete/1'] }),
      ),
    }),
  ),
})

export const postTagsEditTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
  json: Schema.toStandardSchemaV1(TagNoIdSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ Tag: Schema.optionalKey(TagSchema) })),
})

export const getTagsSearchTagSearchTermHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tagSearchTerm: Schema.String.annotate({ jsonSchemaExamples: ['%tlp%'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExtendedTagSchema)),
})

export const getAuthKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        AuthKey: Schema.optionalKey(AuthKeySchema),
        User: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
})

export const postAuthKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(PageSearchFilterSchema),
      limit: Schema.optionalKey(LimitSearchFilterSchema),
      id: Schema.optionalKey(AuthKeyIdSchema),
      uuid: Schema.optionalKey(UUIDSchema),
      authkey_start: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Search term matching the first 4 characters of the authkey',
        }),
      ),
      authkey_end: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Search term matching the last 4 characters of the authkey',
        }),
      ),
      created: Schema.optionalKey(DateRestSearchFilterSchema),
      expiration: Schema.optionalKey(DateRestSearchFilterSchema),
      read_only: Schema.optionalKey(IsReadOnlySchema),
      user_id: Schema.optionalKey(UserIdSchema),
      comment: Schema.optionalKey(Schema.String),
      allowed_ips: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Stringified JSON array of the IP addresses.',
          jsonSchemaExamples: ['["127.0.0.1","127.0.0.2"]'],
        }),
      ),
      last_used: Schema.optionalKey(DateRestSearchFilterSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        AuthKey: Schema.optionalKey(AuthKeySchema),
        User: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
})

export const postAuthKeysAddUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      uuid: Schema.optionalKey(UUIDSchema),
      read_only: Schema.optionalKey(IsReadOnlySchema),
      user_id: Schema.optionalKey(UserIdSchema),
      comment: Schema.optionalKey(Schema.String),
      allowed_ips: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.String.annotate({
              description: 'IP address',
              jsonSchemaExamples: ['127.0.0.1'],
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ AuthKey: Schema.optionalKey(AuthKeySchema) }),
  ),
})

export const getAuthKeysViewAuthKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      AuthKey: Schema.optionalKey(AuthKeySchema),
      User: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(UserIdSchema),
          org_id: Schema.optionalKey(Schema.NullOr(OrganisationIdSchema)),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postAuthKeysEditAuthKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      read_only: Schema.optionalKey(IsReadOnlySchema),
      comment: Schema.optionalKey(Schema.String),
      allowed_ips: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.String.annotate({
              description: 'IP address',
              jsonSchemaExamples: ['127.0.0.1'],
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      AuthKey: Schema.optionalKey(AuthKeySchema),
      User: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(UserIdSchema),
          org_id: Schema.optionalKey(Schema.NullOr(OrganisationIdSchema)),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const deleteAuthKeysDeleteAuthKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['AuthKey deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['AuthKey deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/auth_keys/delete/1234'] }),
      ),
    }),
  ),
})

export const getUserSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) })),
  ),
})

export const postUserSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(UserSettingIdSchema),
      setting: Schema.optionalKey(UserSettingNameSchema),
      user_id: Schema.optionalKey(UserIdSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) })),
  ),
})

export const getUserSettingsViewUserSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userSettingId: UserSettingIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
  ),
})

export const postUserSettingsSetSettingUserIdUserSettingNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
  ),
})

export const getUserSettingsGetSettingUserIdUserSettingNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
  ),
})

export const deleteUserSettingsDeleteUserSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userSettingId: UserSettingIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Setting deleted.'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Setting deleted.'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/user_settings/delete/1234'] }),
      ),
    }),
  ),
})

export const getTaxonomiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Taxonomy: Schema.optionalKey(TaxonomySchema),
        total_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Amount of related tags to this taxonomy.',
          }),
        ),
        current_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Amount of active related tags to this taxonomy.',
          }),
        ),
      }),
    ),
  ),
})

export const getTaxonomiesViewTaxonomyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Taxonomy: Schema.optionalKey(TaxonomySchema),
      entries: Schema.optionalKey(Schema.Array(TaxonomyEntrySchema)),
    }),
  ),
})

export const postTaxonomiesEnableTaxonomyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy enabled'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy enabled'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/enable/1234'] }),
      ),
    }),
  ),
})

export const postTaxonomiesDisableTaxonomyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy disabled'] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy disabled'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/disabled/1234'] }),
      ),
    }),
  ),
})

export const postTaxonomiesUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      saved: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Successfully updated 120 taxonomy libraries.'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Successfully updated 120 taxonomy libraries.'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/update'] }),
      ),
    }),
  ),
})

export const getTaxonomiesTaxonomyTagsTaxonomyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Taxonomy: Schema.optionalKey(TaxonomySchema),
      entries: Schema.optionalKey(Schema.Array(ExtendedTaxonomyEntrySchema)),
    }),
  ),
})

export const getTaxonomiesExportTaxonomyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(TaxonomyNamespaceSchema),
      description: Schema.optionalKey(TaxonomyDescriptionSchema),
      version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      exclusive: Schema.optionalKey(Schema.Boolean),
      predicates: Schema.optionalKey(Schema.Array(TaxonomyPredicateExportSchema)),
      values: Schema.optionalKey(Schema.Array(TaxonomyValueExportSchema)),
    }),
  ),
})
