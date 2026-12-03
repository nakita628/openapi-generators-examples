import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const TimestampSchemaSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ' })

export type TimestampSchema = Schema.Schema.Type<typeof TimestampSchemaSchema>

export const PatientAuthPurposeSchema = Schema.Literals(['LINK', 'KYC', 'KYC_AND_LINK']).annotate({
  description: 'what is the purpose of user auth',
})

export type PatientAuthPurpose = Schema.Schema.Type<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: [100005] }),
  type: Schema.Literals(['HIP', 'HIU']),
}).annotate({ description: 'identification of requester' })

export type PatientAuthRequester = Schema.Schema.Type<typeof PatientAuthRequesterSchema>

export const AccessTokenValiditySchema = Schema.Struct({
  expiry: TimestampSchemaSchema,
  limit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of times, the token can be used',
    jsonSchemaExamples: ['1'],
  }),
  purpose: PatientAuthPurposeSchema,
  requester: PatientAuthRequesterSchema,
})

export type AccessTokenValidity = Schema.Schema.Type<typeof AccessTokenValiditySchema>

export const AuthConfirmIdentifierTypeSchema = Schema.Literal('MOBILE')

export type AuthConfirmIdentifierType = Schema.Schema.Type<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = Schema.Struct({
  type: AuthConfirmIdentifierTypeSchema,
  value: Schema.String.annotate({ jsonSchemaExamples: ['+919800083232'] }),
})

export type AuthConfirmIdentifier = Schema.Schema.Type<typeof AuthConfirmIdentifierSchema>

export const AuthMetaSchema = Schema.Struct({
  expiry: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2019-12-30T12:01:55Z'] }),
  ),
  hint: Schema.optionalKey(Schema.String),
})

export type AuthMeta = Schema.Schema.Type<typeof AuthMetaSchema>

export const AuthenticationModeSchema = Schema.Literals([
  'MOBILE_OTP',
  'DIRECT',
  'DEMOGRAPHICS',
  'AADHAAR_OTP',
]).annotate({
  description:
    'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
})

export type AuthenticationMode = Schema.Schema.Type<typeof AuthenticationModeSchema>

export const CareContextDefinitionSchema = Schema.Struct({
  careContextReference: Schema.String.annotate({ jsonSchemaExamples: ['Episode1'] }),
  patientReference: Schema.String.annotate({ jsonSchemaExamples: ['batman@tmh'] }),
})

export type CareContextDefinition = Schema.Schema.Type<typeof CareContextDefinitionSchema>

export const CertificateOrKeyGetSchemaSchema = Schema.Struct({
  alg: Schema.optionalKey(Schema.String),
  e: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  kty: Schema.optionalKey(Schema.String),
  n: Schema.optionalKey(Schema.String),
  use: Schema.optionalKey(Schema.String),
  x5c: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'A PKIX certificate [RFC5280]' })),
  ),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
})

export type CertificateOrKeyGetSchema = Schema.Schema.Type<typeof CertificateOrKeyGetSchemaSchema>

export const CertsSchema = Schema.Struct({
  keys: Schema.optionalKey(Schema.Array(CertificateOrKeyGetSchemaSchema)),
})

export type Certs = Schema.Schema.Type<typeof CertsSchema>

export const ConsentAcknowledgementSchema = Schema.Struct({
  consentId: Schema.String.annotate({ jsonSchemaExamples: ['<consent-artefact-id>'] }),
  status: Schema.Literals(['OK', 'UNKNOWN']),
})

export type ConsentAcknowledgement = Schema.Schema.Type<typeof ConsentAcknowledgementSchema>

export const ConsentArtefactReferenceSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['<consent-artefact-id>'] }),
})

export type ConsentArtefactReference = Schema.Schema.Type<typeof ConsentArtefactReferenceSchema>

export const OrganizationRepresentationSchema = Schema.Struct({ id: Schema.String })

export type OrganizationRepresentation = Schema.Schema.Type<typeof OrganizationRepresentationSchema>

export const HITypeEnumSchema = Schema.Literals([
  'OPConsultation',
  'Prescription',
  'DischargeSummary',
  'DiagnosticReport',
])

export type HITypeEnum = Schema.Schema.Type<typeof HITypeEnumSchema>

export const ConsentManagerPatientIDSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel@ndhm'] }),
})

export type ConsentManagerPatientID = Schema.Schema.Type<typeof ConsentManagerPatientIDSchema>

export const PermissionSchema = Schema.Struct({
  accessMode: Schema.Literals(['VIEW', 'STORE', 'QUERY', 'STREAM']),
  dataEraseAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dateRange: Schema.Struct({
    from: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  frequency: Schema.Struct({
    repeats: Schema.Number.check(Schema.isInt()),
    unit: Schema.Literals(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR']),
    value: Schema.Number.check(Schema.isInt()),
  }),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const UsePurposeSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'From the fixed set, documented at refUri' }),
  refUri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  text: Schema.String,
})

export type UsePurpose = Schema.Schema.Type<typeof UsePurposeSchema>

export const RequesterSchema = Schema.Struct({
  identifier: Schema.optionalKey(
    Schema.Struct({
      system: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://www.mciindia.org'] }),
      ),
      type: Schema.String.annotate({ jsonSchemaExamples: ['REGNO'] }),
      value: Schema.String.annotate({ jsonSchemaExamples: ['MH1001'] }),
    }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Dr. Manju'] }),
})

export type Requester = Schema.Schema.Type<typeof RequesterSchema>

export const ConsentStatusSchema = Schema.Literals([
  'GRANTED',
  'EXPIRED',
  'DENIED',
  'REQUESTED',
  'REVOKED',
])

export type ConsentStatus = Schema.Schema.Type<typeof ConsentStatusSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Literals([1000, 10001]),
  message: Schema.String,
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const RequestReferenceSchema = Schema.Struct({
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'the requestId that was passed',
  }),
})

export type RequestReference = Schema.Schema.Type<typeof RequestReferenceSchema>

export const ConsentArtefactResponseSchema = Schema.Struct({
  consent: Schema.optionalKey(
    Schema.Struct({
      consentDetail: Schema.Struct({
        careContexts: Schema.Array(
          Schema.Struct({
            careContextReference: Schema.String.annotate({ jsonSchemaExamples: ['Episode1'] }),
            patientReference: Schema.String.annotate({
              jsonSchemaExamples: ['hinapatel79@hospital'],
            }),
          }),
        ),
        consentId: Schema.String.check(Schema.isUUID()),
        consentManager: (() => {
          const M0 = OrganizationRepresentationSchema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        hiTypes: Schema.Array(HITypeEnumSchema),
        hip: (() => {
          const M0 = OrganizationRepresentationSchema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        hiu: (() => {
          const M0 = OrganizationRepresentationSchema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        patient: ConsentManagerPatientIDSchema,
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        requester: RequesterSchema,
        schemaVersion: Schema.optionalKey(Schema.String),
      }),
      signature: Schema.String.annotate({
        jsonSchemaExamples: ['Signature of CM as defined in W3C standards; Base64 encoded'],
      }),
      status: ConsentStatusSchema,
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ConsentArtefactResponse = Schema.Schema.Type<typeof ConsentArtefactResponseSchema>

export const ConsentFetchRequestSchema = Schema.Struct({
  consentId: Schema.String,
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type ConsentFetchRequest = Schema.Schema.Type<typeof ConsentFetchRequestSchema>

export const ConsentRequestSchema = Schema.Struct({
  consent: Schema.StructWithRest(
    Schema.Struct({
      careContexts: Schema.optionalKey(Schema.Array(CareContextDefinitionSchema)),
      hiTypes: Schema.Array(HITypeEnumSchema),
      hip: Schema.optionalKey(
        (() => {
          const M0 = OrganizationRepresentationSchema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      hiu: (() => {
        const M0 = OrganizationRepresentationSchema
        const M1 = Schema.Unknown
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
      patient: (() => {
        const M0 = ConsentManagerPatientIDSchema
        const M1 = Schema.Unknown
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
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      requester: RequesterSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['consentNotificationUrl'].every((key) => key in input))),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request.',
    jsonSchemaExamples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequest = Schema.Schema.Type<typeof ConsentRequestSchema>

export const ConsentRequestInitResponseSchema = Schema.Struct({
  consentRequest: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'id of the consent-request created',
        jsonSchemaExamples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
      }),
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestInitResponse = Schema.Schema.Type<typeof ConsentRequestInitResponseSchema>

export const ConsentRequestStatusRequestSchema = Schema.Struct({
  consentRequestId: Schema.String,
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestStatusRequest = Schema.Schema.Type<
  typeof ConsentRequestStatusRequestSchema
>

export const EntryContentSchema = Schema.Struct({
  careContextReference: Schema.String.annotate({
    description: 'care context reference number.',
    jsonSchemaExamples: ['RVH1008'],
  }),
  checksum: Schema.String.annotate({
    description: 'Md5 checksum of the content before encryption',
  }),
  content: Schema.String.annotate({
    description: 'Encrypted content',
    jsonSchemaExamples: ['Encrypted content of data packaged in FHIR bundle'],
  }),
  media: Schema.Literal('application/fhir+json').annotate({
    description: 'mimetype of the content.',
  }),
})

export type EntryContent = Schema.Schema.Type<typeof EntryContentSchema>

export const EntryLinkSchema = Schema.Struct({
  careContextReference: Schema.String.annotate({
    description: 'care context reference number.',
    jsonSchemaExamples: ['NCC1701'],
  }),
  checksum: Schema.String.annotate({
    description: 'Md5 checksum of the content before encryption',
  }),
  link: Schema.String.annotate({
    description: 'Encrypted content',
    jsonSchemaExamples: ['https://data-from.net/sa2321afaf12e13'],
  }),
  media: Schema.Literal('application/fhir+json').annotate({
    description: 'mimetype of the content.',
  }),
})

export type EntryLink = Schema.Schema.Type<typeof EntryLinkSchema>

export const KeyObjectSchema = Schema.Struct({
  expiry: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  keyValue: Schema.String,
  parameters: Schema.String.annotate({ jsonSchemaExamples: ['Curve25519/32byte random key'] }),
})

export type KeyObject = Schema.Schema.Type<typeof KeyObjectSchema>

export const KeyMaterialSchema = Schema.Struct({
  cryptoAlg: Schema.String.annotate({ jsonSchemaExamples: ['ECDH'] }),
  curve: Schema.String.annotate({ jsonSchemaExamples: ['Curve25519'] }),
  dhPublicKey: KeyObjectSchema,
  nonce: Schema.String.annotate({ jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
})

export type KeyMaterial = Schema.Schema.Type<typeof KeyMaterialSchema>

export const DataNotificationSchema = Schema.Struct({
  entries: Schema.Array(Schema.Union([EntryContentSchema, EntryLinkSchema])),
  keyMaterial: KeyMaterialSchema,
  pageCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages.',
  }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page number.' }),
  transactionId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Transaction Id issued when data requested.',
  }),
})

export type DataNotification = Schema.Schema.Type<typeof DataNotificationSchema>

export const DateRangeSchema = Schema.Struct({
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const ErrorResponseSchema = Schema.Struct({ error: Schema.optionalKey(ErrorSchema) })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = Schema.Struct({
  careContext: CareContextDefinitionSchema,
  hiTypes: Schema.Array(HITypeEnumSchema),
})

export type EventCategoryDetail = Schema.Schema.Type<typeof EventCategoryDetailSchema>

export const ConsentSchema = Schema.Struct({ id: Schema.String })

export type Consent = Schema.Schema.Type<typeof ConsentSchema>

export const UuidSchemaSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'],
})

export type UuidSchema = Schema.Schema.Type<typeof UuidSchemaSchema>

export const HIRequestSchema = Schema.Struct({
  hiRequest: Schema.Struct({
    consent: ConsentSchema,
    dataPushUrl: Schema.String,
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIRequest = Schema.Schema.Type<typeof HIRequestSchema>

export const HIUConsentNotificationEventSchema = Schema.Struct({
  notification: Schema.Struct({
    consentArtefacts: Schema.optionalKey(
      Schema.Array(ConsentArtefactReferenceSchema).annotate({
        description:
          'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
      }),
    ),
    consentRequestId: Schema.String.annotate({ jsonSchemaExamples: ['<consent-request-id>'] }),
    status: ConsentStatusSchema,
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationEvent = Schema.Schema.Type<
  typeof HIUConsentNotificationEventSchema
>

export const HIUConsentNotificationResponseSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(Schema.Array(ConsentAcknowledgementSchema)),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationResponse = Schema.Schema.Type<
  typeof HIUConsentNotificationResponseSchema
>

export const HIUConsentRequestStatusSchema = Schema.Struct({
  consentRequest: Schema.optionalKey(
    Schema.Struct({
      consentArtefacts: Schema.Array(ConsentArtefactReferenceSchema),
      id: Schema.String.annotate({ jsonSchemaExamples: ['<consent-request-id>'] }),
      status: ConsentStatusSchema,
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentRequestStatus = Schema.Schema.Type<typeof HIUConsentRequestStatusSchema>

export const HIUHealthInformationRequestResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  hiRequest: Schema.optionalKey(
    Schema.Struct({
      sessionStatus: Schema.Literals(['REQUESTED', 'ACKNOWLEDGED']),
      transactionId: UuidSchemaSchema,
    }),
  ),
  requestId: UuidSchemaSchema,
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUHealthInformationRequestResponse = Schema.Schema.Type<
  typeof HIUHealthInformationRequestResponseSchema
>

export const SubscriptionCategorySchema = Schema.Literal('LINK')

export type SubscriptionCategory = Schema.Schema.Type<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = Schema.Struct({
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SubscriptionPeriod = Schema.Schema.Type<typeof SubscriptionPeriodSchema>

export const HIUSubscriptionContextSchema = Schema.Struct({
  categories: Schema.Array(SubscriptionCategorySchema),
  hip: Schema.optionalKey(OrganizationRepresentationSchema),
  period: SubscriptionPeriodSchema,
})

export type HIUSubscriptionContext = Schema.Schema.Type<typeof HIUSubscriptionContextSchema>

export const HIUSubscriptionSchema = Schema.Struct({
  hiu: OrganizationRepresentationSchema,
  id: Schema.String.annotate({ jsonSchemaExamples: ['subscription Id'] }),
  patient: ConsentManagerPatientIDSchema,
  sources: Schema.Array(HIUSubscriptionContextSchema),
})

export type HIUSubscription = Schema.Schema.Type<typeof HIUSubscriptionSchema>

export const HIUSubscriptionEventContentSchema = Schema.Struct({
  context: Schema.Array(EventCategoryDetailSchema),
  hip: OrganizationRepresentationSchema,
  patient: ConsentManagerPatientIDSchema,
})

export type HIUSubscriptionEventContent = Schema.Schema.Type<
  typeof HIUSubscriptionEventContentSchema
>

export const HIUSubscriptionNotificationSchema = Schema.Struct({
  event: Schema.Struct({
    category: SubscriptionCategorySchema,
    content: HIUSubscriptionEventContentSchema,
    id: UuidSchemaSchema,
    published: TimestampSchemaSchema,
    subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['subscription Id'] }),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotification = Schema.Schema.Type<
  typeof HIUSubscriptionNotificationSchema
>

export const HIUSubscriptionNotificationAcknowledgmentSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(
    Schema.Struct({
      eventId: Schema.String.annotate({ jsonSchemaExamples: ['subscription event Id'] }),
      status: Schema.Literal('OK'),
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotificationAcknowledgment = Schema.Schema.Type<
  typeof HIUSubscriptionNotificationAcknowledgmentSchema
>

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(
    Schema.Struct({
      status: Schema.Literal('OK'),
      subscriptionRequestId: Schema.String.annotate({ jsonSchemaExamples: ['subscription Id'] }),
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestNotificationAcknowledgement = Schema.Schema.Type<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
>

export const HIUSubscriptionRequestReceiptSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  subscriptionRequest: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'id of the consent-request created',
        jsonSchemaExamples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
      }),
    }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestReceipt = Schema.Schema.Type<
  typeof HIUSubscriptionRequestReceiptSchema
>

export const HealthInformationNotificationSchema = Schema.Struct({
  notification: Schema.Struct({
    consentId: UuidSchemaSchema,
    doneAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    notifier: Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['tmh'] }),
      type: Schema.Literals(['HIU', 'HIP']),
    }),
    statusNotification: Schema.Struct({
      hipId: Schema.String.annotate({ jsonSchemaExamples: ['max'] }),
      sessionStatus: Schema.Literals(['TRANSFERRED', 'FAILED']),
      statusResponses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            careContextReference: Schema.String,
            description: Schema.optionalKey(Schema.String),
            hiStatus: Schema.Literals(['DELIVERED', 'OK', 'ERRORED']).annotate({
              jsonSchemaExamples: ['OK'],
            }),
          }),
        ),
      ),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request.',
    jsonSchemaExamples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type HealthInformationNotification = Schema.Schema.Type<
  typeof HealthInformationNotificationSchema
>

export const HeartbeatResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  status: Schema.Literals(['UP', 'DOWN']),
  timestamp: TimestampSchemaSchema,
})

export type HeartbeatResponse = Schema.Schema.Type<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = Schema.Literals([
  'MOBILE',
  'MR',
  'NDHM_HEALTH_NUMBER',
  'HEALTH_ID',
])

export type IdentifierType = Schema.Schema.Type<typeof IdentifierTypeSchema>

export const IdentifierSchema = Schema.Struct({
  type: Schema.optionalKey(IdentifierTypeSchema),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+919800083232'] })),
})

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const OpenIdConfigurationSchema = Schema.Struct({
  jwks_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://ncg-gateway/certs'],
    }),
  ),
})

export type OpenIdConfiguration = Schema.Schema.Type<typeof OpenIdConfigurationSchema>

export const PatientAddressSchema = Schema.Struct({
  district: Schema.optionalKey(Schema.String),
  line: Schema.optionalKey(Schema.String),
  pincode: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
})

export type PatientAddress = Schema.Schema.Type<typeof PatientAddressSchema>

export const PatientGenderSchema = Schema.Literals(['M', 'F', 'O', 'U'])

export type PatientGender = Schema.Schema.Type<typeof PatientGenderSchema>

export const PatientDemographicSchema = Schema.Struct({
  dateOfBirth: Schema.String.annotate({
    description: 'date of birth in YYYY-MM-DD format.',
    jsonSchemaExamples: ['1972-02-29'],
  }),
  gender: PatientGenderSchema,
  identifier: Schema.optionalKey(AuthConfirmIdentifierSchema),
  name: Schema.String.annotate({ jsonSchemaExamples: ['janki das'] }),
}).annotate({
  description:
    'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
})

export type PatientDemographic = Schema.Schema.Type<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = Schema.Struct({
  credential: Schema.Struct({
    authCode: Schema.optionalKey(Schema.String),
    demographic: Schema.optionalKey(PatientDemographicSchema),
  }).annotate({
    description: 'note, demographic details are only required for demographic auth at this point.',
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
  transactionId: Schema.String,
})

export type PatientAuthConfirmRequest = Schema.Schema.Type<typeof PatientAuthConfirmRequestSchema>

export const PatientDemographicResponseSchema = Schema.Struct({
  address: Schema.optionalKey(PatientAddressSchema),
  gender: PatientGenderSchema,
  id: Schema.String.annotate({
    description: 'PHR Identifier of patient at consent manager',
    jsonSchemaExamples: ['<patient-id>@<consent-manager-id>'],
  }),
  identifiers: Schema.optionalKey(Schema.Array(IdentifierSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Hina Patel'] }),
  yearOfBirth: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2000] }),
})

export type PatientDemographicResponse = Schema.Schema.Type<typeof PatientDemographicResponseSchema>

export const PatientAuthConfirmResponseSchema = Schema.Struct({
  auth: Schema.optionalKey(
    Schema.Struct({
      accessToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'access token for initialization of subsequent action.',
        }),
      ),
      patient: Schema.optionalKey(PatientDemographicResponseSchema),
      validity: Schema.optionalKey(AccessTokenValiditySchema),
    }).annotate({
      description:
        'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthConfirmResponse = Schema.Schema.Type<typeof PatientAuthConfirmResponseSchema>

export const PatientAuthInitRequestSchema = Schema.Struct({
  query: Schema.Struct({
    authMode: Schema.optionalKey(AuthenticationModeSchema),
    id: Schema.String.annotate({
      description: 'id  of the patient understood by the CM',
      jsonSchemaExamples: ['hinapatel@ndhm'],
    }),
    purpose: PatientAuthPurposeSchema,
    requester: Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: [100005] }),
      type: Schema.Literals(['HIP', 'HIU']),
    }).annotate({ description: 'identification of requester' }),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitRequest = Schema.Schema.Type<typeof PatientAuthInitRequestSchema>

export const PatientAuthInitResponseSchema = Schema.Struct({
  auth: Schema.optionalKey(
    Schema.Struct({
      meta: Schema.optionalKey(AuthMetaSchema),
      mode: AuthenticationModeSchema,
      transactionId: Schema.String,
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitResponse = Schema.Schema.Type<typeof PatientAuthInitResponseSchema>

export const PatientAuthModeQueryRequestSchema = Schema.Struct({
  query: Schema.Struct({
    id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel79@ndhm'] }),
    purpose: PatientAuthPurposeSchema,
    requester: Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['100005'] }),
      type: Schema.Literals(['HIP', 'HIU']),
    }),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryRequest = Schema.Schema.Type<
  typeof PatientAuthModeQueryRequestSchema
>

export const PatientAuthModeQueryResponseSchema = Schema.Struct({
  auth: Schema.optionalKey(
    Schema.Struct({
      modes: Schema.Array(AuthenticationModeSchema),
      purpose: PatientAuthPurposeSchema,
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryResponse = Schema.Schema.Type<
  typeof PatientAuthModeQueryResponseSchema
>

export const PatientAuthNotificationSchema = Schema.StructWithRest(
  Schema.Struct({
    auth: Schema.optionalKey(
      Schema.Struct({
        accessToken: Schema.optionalKey(
          Schema.String.annotate({
            description: 'access token for initialization of subsequent action.',
          }),
        ),
        patient: Schema.optionalKey(PatientDemographicResponseSchema),
        status: Schema.Literals(['GRANTED', 'DENIED']),
        transactionId: Schema.String.annotate({ description: 'transaction id for auth session' }),
        validity: Schema.optionalKey(AccessTokenValiditySchema),
      }).annotate({
        description:
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      }),
    ),
    requestId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'a nonce, unique for each HTTP request',
      jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['transactionId'].every((key) => key in input)))

export type PatientAuthNotification = Schema.Schema.Type<typeof PatientAuthNotificationSchema>

export const PatientAuthNotificationAcknowledgementSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(Schema.Struct({ status: Schema.Literal('OK') })),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthNotificationAcknowledgement = Schema.Schema.Type<
  typeof PatientAuthNotificationAcknowledgementSchema
>

export const PatientIdentificationRequestSchema = Schema.Struct({
  query: Schema.Struct({
    patient: Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel79@ndhm'] }),
    }),
    requester: Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: [100005] }),
      type: Schema.Literals(['HIU', 'HIP']),
    }),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationRequest = Schema.Schema.Type<
  typeof PatientIdentificationRequestSchema
>

export const PatientIdentificationResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  patient: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel79@ndhm'] }),
      name: Schema.String.annotate({ jsonSchemaExamples: ['Hina Patel'] }),
    }),
  ),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationResponse = Schema.Schema.Type<
  typeof PatientIdentificationResponseSchema
>

export const SessionRequestSchema = Schema.Struct({
  clientId: Schema.String,
  clientSecret: Schema.String,
})

export type SessionRequest = Schema.Schema.Type<typeof SessionRequestSchema>

export const SessionResponseSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
      ],
    }),
  ),
  expiresIn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'In Minutes',
      jsonSchemaExamples: [1800],
    }),
  ),
  refreshExpiresIn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'In Minutes',
      jsonSchemaExamples: [1800],
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
      ],
    }),
  ),
  tokenType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bearer'] })),
})

export type SessionResponse = Schema.Schema.Type<typeof SessionResponseSchema>

export const SubscriptionStatusSchema = Schema.Literals(['GRANTED', 'DENIED'])

export type SubscriptionStatus = Schema.Schema.Type<typeof SubscriptionStatusSchema>

export const SubscriptionApprovalNotificationSchema = Schema.Struct({
  notification: Schema.Struct({
    status: SubscriptionStatusSchema,
    subscription: Schema.optionalKey(HIUSubscriptionSchema),
    subscriptionRequestId: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['request id of the subscription'] }),
    ),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionApprovalNotification = Schema.Schema.Type<
  typeof SubscriptionApprovalNotificationSchema
>

export const SubscriptionRequestSchema = Schema.Struct({
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request.',
    jsonSchemaExamples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
  }),
  subscription: Schema.Struct({
    categories: Schema.Array(SubscriptionCategorySchema),
    hips: Schema.optionalKey(Schema.Array(OrganizationRepresentationSchema)),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionRequest = Schema.Schema.Type<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ConsentRequestIdParamsSchema = Schema.String.check(Schema.isUUID())
export const LinkRefNumberParamsSchema = UuidSchemaSchema
export const XCMIDParamsSchema = Schema.String
export const XHIPIDParamsSchema = Schema.String
export const XHIUIDParamsSchema = Schema.String
export const XOriginIDParamsSchema = Schema.String
export const AuthorizationParamsSchema = Schema.String

export const getV05WellKnownOpenidConfigurationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OpenIdConfigurationSchema),
})

export const getV05CertsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CertsSchema),
})

export const postV05ConsentRequestsInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConsentRequestSchema),
})

export const postV05ConsentRequestsOnInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConsentRequestInitResponseSchema),
})

export const postV05ConsentRequestsOnStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUConsentRequestStatusSchema),
})

export const postV05ConsentRequestsStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConsentRequestStatusRequestSchema),
})

export const postV05ConsentsFetchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConsentFetchRequestSchema),
})

export const postV05ConsentsHiuNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUConsentNotificationEventSchema),
})

export const postV05ConsentsHiuOnNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUConsentNotificationResponseSchema),
})

export const postV05ConsentsOnFetchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConsentArtefactResponseSchema),
})

export const postV05HealthInformationCmRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIRequestSchema),
})

export const postV05HealthInformationHiuOnRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUHealthInformationRequestResponseSchema),
})

export const postV05HealthInformationNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HealthInformationNotificationSchema),
})

export const postV05HealthInformationTransferHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(DataNotificationSchema),
})

export const getV05HeartbeatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HeartbeatResponseSchema),
})

export const postV05PatientsFindHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientIdentificationRequestSchema),
})

export const postV05PatientsOnFindHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(PatientIdentificationResponseSchema),
})

export const postV05SessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SessionRequestSchema),
  response: Schema.toStandardSchemaV1(SessionResponseSchema),
})

export const postV05SubscriptionRequestsCmInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionRequestSchema),
})

export const postV05SubscriptionRequestsHiuNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionApprovalNotificationSchema),
})

export const postV05SubscriptionRequestsHiuOnInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUSubscriptionRequestReceiptSchema),
})

export const postV05SubscriptionRequestsHiuOnNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUSubscriptionRequestNotificationAcknowledgementSchema),
})

export const postV05SubscriptionsHiuNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUSubscriptionNotificationSchema),
})

export const postV05SubscriptionsHiuOnNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIUSubscriptionNotificationAcknowledgmentSchema),
})

export const postV05UsersAuthConfirmHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthConfirmRequestSchema),
})

export const postV05UsersAuthFetchModesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthModeQueryRequestSchema),
})

export const postV05UsersAuthInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthInitRequestSchema),
})

export const postV05UsersAuthNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'x-hip-id': Schema.String,
      'x-hiu-id': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthNotificationSchema),
})

export const postV05UsersAuthOnConfirmHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'x-hip-id': Schema.String,
      'x-hiu-id': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthConfirmResponseSchema),
})

export const postV05UsersAuthOnFetchModesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'x-hip-id': Schema.String,
      'x-hiu-id': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthModeQueryResponseSchema),
})

export const postV05UsersAuthOnInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'x-hip-id': Schema.String,
      'x-hiu-id': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthInitResponseSchema),
})

export const postV05UsersAuthOnNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientAuthNotificationAcknowledgementSchema),
})
