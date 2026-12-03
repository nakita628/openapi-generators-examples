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

export const CareContextSchema = Schema.Struct({ referenceNumber: Schema.String })

export type CareContext = Schema.Schema.Type<typeof CareContextSchema>

export const CareContextRepresentationSchema = Schema.Struct({
  display: Schema.String,
  referenceNumber: Schema.String,
})

export type CareContextRepresentation = Schema.Schema.Type<typeof CareContextRepresentationSchema>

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

export const ConsentManagerPatientIDSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel79@ndhm'] }),
})

export type ConsentManagerPatientID = Schema.Schema.Type<typeof ConsentManagerPatientIDSchema>

export const ConsentStatusSchema = Schema.Literals([
  'GRANTED',
  'EXPIRED',
  'DENIED',
  'REQUESTED',
  'REVOKED',
])

export type ConsentStatus = Schema.Schema.Type<typeof ConsentStatusSchema>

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

export const ErrorSchema = Schema.Struct({
  code: Schema.Literals([1000, 10001]),
  message: Schema.String,
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({ error: Schema.optionalKey(ErrorSchema) })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const OrganizationReferenceSchema = Schema.Struct({ id: Schema.String })

export type OrganizationReference = Schema.Schema.Type<typeof OrganizationReferenceSchema>

export const HITypeEnumSchema = Schema.Literals([
  'OPConsultation',
  'Prescription',
  'DischargeSummary',
  'DiagnosticReport',
])

export type HITypeEnum = Schema.Schema.Type<typeof HITypeEnumSchema>

export const OrganizationRepresentationSchema = Schema.Struct({ id: Schema.String })

export type OrganizationRepresentation = Schema.Schema.Type<typeof OrganizationRepresentationSchema>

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
    repeats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    unit: Schema.optionalKey(Schema.Literals(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR'])),
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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

export const HIPConsentNotificationSchema = Schema.Struct({
  notification: Schema.Struct({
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
        const M0 = OrganizationReferenceSchema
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
      patient: ConsentManagerPatientIDSchema,
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      schemaVersion: Schema.optionalKey(Schema.String),
    }),
    consentId: Schema.String.check(Schema.isUUID()),
    signature: Schema.String.annotate({
      jsonSchemaExamples: ['Signature of CM as defined in W3C standards; Base64 encoded'],
    }),
    status: ConsentStatusSchema,
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type HIPConsentNotification = Schema.Schema.Type<typeof HIPConsentNotificationSchema>

export const RequestReferenceSchema = Schema.Struct({
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'the requestId that was passed',
  }),
})

export type RequestReference = Schema.Schema.Type<typeof RequestReferenceSchema>

export const HIPConsentNotificationResponseSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(ConsentAcknowledgementSchema),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPConsentNotificationResponse = Schema.Schema.Type<
  typeof HIPConsentNotificationResponseSchema
>

export const ConsentSchema = Schema.Struct({ id: Schema.String })

export type Consent = Schema.Schema.Type<typeof ConsentSchema>

export const UuidSchemaSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'],
})

export type UuidSchema = Schema.Schema.Type<typeof UuidSchemaSchema>

export const HIPHealthInformationRequestSchema = Schema.Struct({
  hiRequest: Schema.Struct({
    consent: ConsentSchema,
    dataPushUrl: Schema.String,
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type HIPHealthInformationRequest = Schema.Schema.Type<
  typeof HIPHealthInformationRequestSchema
>

export const HIPHealthInformationRequestAcknowledgementSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  hiRequest: Schema.optionalKey(
    Schema.Struct({
      sessionStatus: Schema.Literal('ACKNOWLEDGED'),
      transactionId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPHealthInformationRequestAcknowledgement = Schema.Schema.Type<
  typeof HIPHealthInformationRequestAcknowledgementSchema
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
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tmh'] })),
      type: Schema.optionalKey(Schema.Literals(['HIU', 'HIP'])),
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
  type: IdentifierTypeSchema,
  value: Schema.String.annotate({ jsonSchemaExamples: ['+919800083232'] }),
})

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const LinkConfirmationRequestSchema = Schema.Struct({
  confirmation: Schema.Struct({ linkRefNumber: Schema.String, token: Schema.String }),
  requestId: Schema.String.check(Schema.isUUID()),
  timestamp: TimestampSchemaSchema,
})

export type LinkConfirmationRequest = Schema.Schema.Type<typeof LinkConfirmationRequestSchema>

export const MetaSchema = Schema.Struct({
  communicationExpiry: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2019-12-30T12:01:55Z'] }),
  ),
  communicationHint: Schema.optionalKey(Schema.String),
  communicationMedium: Schema.Literals(['MOBILE', 'EMAIL']),
})

export type Meta = Schema.Schema.Type<typeof MetaSchema>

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
  name: Schema.String.annotate({ jsonSchemaExamples: ['Janki Das'] }),
}).annotate({
  description:
    'demographic details are only required for demographic auth at this point, in which case identifier.Type must be AADHAAR.',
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

export const PatientCareContextLinkSchema = Schema.Struct({
  accessToken: Schema.String.annotate({
    description: 'AccessToken fetched in the user auth process for the purpose specified',
  }),
  patient: Schema.Struct({
    careContexts: Schema.Array(CareContextRepresentationSchema),
    display: Schema.String,
    referenceNumber: Schema.String.annotate({
      description: 'patient reference id at HIP',
      jsonSchemaExamples: ['TMH-PUID-001'],
    }),
  }),
})

export type PatientCareContextLink = Schema.Schema.Type<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = Schema.Struct({
  link: PatientCareContextLinkSchema,
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type PatientCareContextLinkRequest = Schema.Schema.Type<
  typeof PatientCareContextLinkRequestSchema
>

export const PatientCareContextLinkResponseSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(Schema.Struct({ status: Schema.Literal('SUCCESS') })),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientCareContextLinkResponse = Schema.Schema.Type<
  typeof PatientCareContextLinkResponseSchema
>

export const PatientDiscoveryRequestSchema = Schema.Struct({
  patient: Schema.Struct({
    gender: Schema.Literals(['M', 'F', 'O', 'U']),
    id: Schema.String.annotate({
      description: 'Identifier of patient at consent manager',
      jsonSchemaExamples: ['<patient-id>@<consent-manager-id>'],
    }),
    name: Schema.String.annotate({ jsonSchemaExamples: ['chandler bing'] }),
    unverifiedIdentifiers: Schema.optionalKey(Schema.Array(IdentifierSchema)),
    verifiedIdentifiers: Schema.Array(IdentifierSchema),
    yearOfBirth: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2000] }),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request.',
    jsonSchemaExamples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
  }),
  timestamp: TimestampSchemaSchema,
  transactionId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'correlation-Id for patient discovery and subsequent care context linkage',
  }),
})

export type PatientDiscoveryRequest = Schema.Schema.Type<typeof PatientDiscoveryRequestSchema>

export const PatientRepresentationSchema = Schema.Struct({
  careContexts: Schema.Array(CareContextRepresentationSchema),
  display: Schema.String,
  matchedBy: Schema.optionalKey(Schema.Array(IdentifierTypeSchema)),
  referenceNumber: Schema.String,
})

export type PatientRepresentation = Schema.Schema.Type<typeof PatientRepresentationSchema>

export const PatientDiscoveryResultSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  patient: Schema.optionalKey(PatientRepresentationSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: Schema.String.check(Schema.isUUID()),
})

export type PatientDiscoveryResult = Schema.Schema.Type<typeof PatientDiscoveryResultSchema>

export const PatientLinkReferenceRequestSchema = Schema.Struct({
  patient: Schema.Struct({
    careContexts: Schema.Array(CareContextSchema),
    id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel79@ndhm'] }),
    referenceNumber: Schema.String.annotate({ jsonSchemaExamples: ['TMH-PUID-001'] }),
  }),
  requestId: Schema.String.check(Schema.isUUID()),
  timestamp: TimestampSchemaSchema,
  transactionId: Schema.String.check(Schema.isUUID()),
})

export type PatientLinkReferenceRequest = Schema.Schema.Type<
  typeof PatientLinkReferenceRequestSchema
>

export const PatientLinkReferenceResultSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  link: Schema.optionalKey(
    Schema.Struct({
      authenticationType: Schema.Literals(['DIRECT', 'MEDIATED']),
      meta: Schema.optionalKey(MetaSchema),
      referenceNumber: Schema.String,
    }),
  ),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type PatientLinkReferenceResult = Schema.Schema.Type<typeof PatientLinkReferenceResultSchema>

export const PatientLinkResultSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  patient: Schema.optionalKey(
    Schema.Struct({
      careContexts: Schema.Array(CareContextRepresentationSchema),
      display: Schema.String,
      referenceNumber: Schema.String,
    }),
  ),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientLinkResult = Schema.Schema.Type<typeof PatientLinkResultSchema>

export const PatientSMSNotifcationRequestSchema = Schema.Struct({
  notification: Schema.Struct({
    careContextInfo: Schema.String.annotate({
      description: 'Information about care context or visit for which the SMS is being sent.',
      jsonSchemaExamples: ['X-Ray on 22nd Dec'],
    }),
    deeplinkUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          "A link pointing to digital health records of the patient. PHR App's deeplink will be sent in SMS if this field is not provided.",
        jsonSchemaExamples: ['https://link.to.health.records/ (Optional)'],
      }),
    ),
    hip: Schema.Struct({
      id: Schema.String.annotate({
        description: 'Registered id of the HIP.',
        jsonSchemaExamples: ['HIP_001'],
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name of the HIP(Hospital). Hospital's name will be fetched from registry if not provided.",
          jsonSchemaExamples: ['Max Healthcare (Optional)'],
        }),
      ),
    }),
    phoneNo: Schema.String.annotate({
      description: 'Phone number of the receiver with country code',
      jsonSchemaExamples: ['+91-9999999999'],
    }),
    receiverName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Name of the reciever/patient. Receiver's name will not be sent if not provided.",
        jsonSchemaExamples: ['Ramesh Singh (Optional)'],
      }),
    ),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type PatientSMSNotifcationRequest = Schema.Schema.Type<
  typeof PatientSMSNotifcationRequestSchema
>

export const PatientSMSNotifcationResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  status: Schema.optionalKey(Schema.Literals(['ACKNOWLEDGED', 'ERRORED'])),
  timestamp: TimestampSchemaSchema,
})

export type PatientSMSNotifcationResponse = Schema.Schema.Type<
  typeof PatientSMSNotifcationResponseSchema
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

export const ShareProfileAcknowledgementSchema = Schema.Struct({
  healthId: Schema.String.annotate({ jsonSchemaExamples: ['<username>@<suffix>'] }),
  status: Schema.Literals(['SUCCESS', 'FAILURE']),
})

export type ShareProfileAcknowledgement = Schema.Schema.Type<
  typeof ShareProfileAcknowledgementSchema
>

export const ShareProfileRequestSchema = Schema.Struct({
  patient: Schema.Struct({
    hipCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'additional details about HIP retrieved after scanning QR.',
        jsonSchemaExamples: ['12345 (CounterId)'],
      }),
    ),
    userDemographics: Schema.Struct({
      address: Schema.optionalKey(PatientAddressSchema),
      dayOfBirth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      gender: PatientGenderSchema,
      healthId: Schema.String.annotate({ jsonSchemaExamples: ['<username>@<suffix>'] }),
      healthIdNumber: Schema.String.annotate({ jsonSchemaExamples: ['1111-1111-1111-11'] }),
      identifiers: Schema.optionalKey(Schema.Array(IdentifierSchema)),
      monthOfBirth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      name: Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
      yearOfBirth: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2000] }),
    }),
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request.',
    jsonSchemaExamples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
  }),
  timestamp: TimestampSchemaSchema,
})

export type ShareProfileRequest = Schema.Schema.Type<typeof ShareProfileRequestSchema>

export const ShareProfileResultSchema = Schema.Struct({
  acknowledgement: ShareProfileAcknowledgementSchema,
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ShareProfileResult = Schema.Schema.Type<typeof ShareProfileResultSchema>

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

export const postV05CareContextsDiscoverHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientDiscoveryRequestSchema),
})

export const postV05CareContextsOnDiscoverHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientDiscoveryResultSchema),
})

export const getV05CertsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CertsSchema),
})

export const postV05ConsentsHipNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIPConsentNotificationSchema),
})

export const postV05ConsentsHipOnNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIPConsentNotificationResponseSchema),
})

export const postV05HealthInformationHipOnRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIPHealthInformationRequestAcknowledgementSchema),
})

export const postV05HealthInformationHipRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(HIPHealthInformationRequestSchema),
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

export const postV05LinksLinkAddContextsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientCareContextLinkRequestSchema),
})

export const postV05LinksLinkConfirmHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(LinkConfirmationRequestSchema),
})

export const postV05LinksLinkInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientLinkReferenceRequestSchema),
})

export const postV05LinksLinkOnAddContextsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientCareContextLinkResponseSchema),
})

export const postV05LinksLinkOnConfirmHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientLinkResultSchema),
})

export const postV05LinksLinkOnInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientLinkReferenceResultSchema),
})

export const postV05PatientsProfileOnShareHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ShareProfileResultSchema),
})

export const postV05PatientsProfileShareHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ShareProfileRequestSchema),
})

export const postV05PatientsSmsNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientSMSNotifcationRequestSchema),
})

export const postV05PatientsSmsOnNotifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatientSMSNotifcationResponseSchema),
})

export const postV05SessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SessionRequestSchema),
  response: Schema.toStandardSchemaV1(SessionResponseSchema),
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
