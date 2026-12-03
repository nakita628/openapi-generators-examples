import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AuthConfirmIdentifierTypeSchema = Schema.Literal('MOBILE').annotate({
  identifier: 'AuthConfirmIdentifierType',
})

export type AuthConfirmIdentifierType = Schema.Schema.Type<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = Schema.Struct({
  type: AuthConfirmIdentifierTypeSchema,
  value: Schema.String.annotate({ jsonSchemaExamples: ['+919800083232'] }),
}).annotate({ identifier: 'AuthConfirmIdentifier' })

export type AuthConfirmIdentifier = Schema.Schema.Type<typeof AuthConfirmIdentifierSchema>

export const AuthenticationModeSchema = Schema.Literals([
  'MOBILE_OTP',
  'DIRECT',
  'DEMOGRAPHICS',
  'AADHAAR_OTP',
])
  .annotate({
    description:
      'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
  })
  .annotate({ identifier: 'AuthenticationMode' })

export type AuthenticationMode = Schema.Schema.Type<typeof AuthenticationModeSchema>

export const CareContextDefinitionSchema = Schema.Struct({
  careContextReference: Schema.String.annotate({ jsonSchemaExamples: ['Episode1'] }),
  patientReference: Schema.String.annotate({ jsonSchemaExamples: ['batman@tmh'] }),
}).annotate({ identifier: 'CareContextDefinition' })

export type CareContextDefinition = Schema.Schema.Type<typeof CareContextDefinitionSchema>

export const CareContextRepresentationSchema = Schema.Struct({
  display: Schema.String,
  referenceNumber: Schema.String,
}).annotate({ identifier: 'CareContextRepresentation' })

export type CareContextRepresentation = Schema.Schema.Type<typeof CareContextRepresentationSchema>

export const ConsentAcknowledgementSchema = Schema.Struct({
  consentId: Schema.String.annotate({ jsonSchemaExamples: ['<consent-artefact-id>'] }),
  status: Schema.Literals(['OK', 'UNKNOWN']),
}).annotate({ identifier: 'ConsentAcknowledgement' })

export type ConsentAcknowledgement = Schema.Schema.Type<typeof ConsentAcknowledgementSchema>

export const TimestampSchemaSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({ description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ' })
  .annotate({ identifier: 'TimestampSchema' })

export type TimestampSchema = Schema.Schema.Type<typeof TimestampSchemaSchema>

export const ConsentFetchRequestSchema = Schema.Struct({
  consentId: Schema.String,
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'ConsentFetchRequest' })

export type ConsentFetchRequest = Schema.Schema.Type<typeof ConsentFetchRequestSchema>

export const ConsentManagerPatientIDSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['hinapatel79@ndhm'] }),
}).annotate({ identifier: 'ConsentManagerPatientID' })

export type ConsentManagerPatientID = Schema.Schema.Type<typeof ConsentManagerPatientIDSchema>

export const HITypeEnumSchema = Schema.Literals([
  'OPConsultation',
  'Prescription',
  'DischargeSummary',
  'DiagnosticReport',
]).annotate({ identifier: 'HITypeEnum' })

export type HITypeEnum = Schema.Schema.Type<typeof HITypeEnumSchema>

export const OrganizationRepresentationSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'OrganizationRepresentation',
})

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
}).annotate({ identifier: 'Permission' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const UsePurposeSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'From the fixed set, documented at refUri' }),
  refUri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  text: Schema.String,
}).annotate({ identifier: 'UsePurpose' })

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
}).annotate({ identifier: 'Requester' })

export type Requester = Schema.Schema.Type<typeof RequesterSchema>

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
}).annotate({ identifier: 'ConsentRequest' })

export type ConsentRequest = Schema.Schema.Type<typeof ConsentRequestSchema>

export const ConsentRequestStatusRequestSchema = Schema.Struct({
  consentRequestId: Schema.String,
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'ConsentRequestStatusRequest' })

export type ConsentRequestStatusRequest = Schema.Schema.Type<
  typeof ConsentRequestStatusRequestSchema
>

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
}).annotate({ identifier: 'DateRange' })

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Literals([1000, 10001]),
  message: Schema.String,
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const RequestReferenceSchema = Schema.Struct({
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'the requestId that was passed',
  }),
}).annotate({ identifier: 'RequestReference' })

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
}).annotate({ identifier: 'HIPConsentNotificationResponse' })

export type HIPConsentNotificationResponse = Schema.Schema.Type<
  typeof HIPConsentNotificationResponseSchema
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
}).annotate({ identifier: 'HIPHealthInformationRequestAcknowledgement' })

export type HIPHealthInformationRequestAcknowledgement = Schema.Schema.Type<
  typeof HIPHealthInformationRequestAcknowledgementSchema
>

export const ConsentSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'consent',
})

export type Consent = Schema.Schema.Type<typeof ConsentSchema>

export const KeyObjectSchema = Schema.Struct({
  expiry: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  keyValue: Schema.String,
  parameters: Schema.String.annotate({ jsonSchemaExamples: ['Curve25519/32byte random key'] }),
}).annotate({ identifier: 'KeyObject' })

export type KeyObject = Schema.Schema.Type<typeof KeyObjectSchema>

export const KeyMaterialSchema = Schema.Struct({
  cryptoAlg: Schema.String.annotate({ jsonSchemaExamples: ['ECDH'] }),
  curve: Schema.String.annotate({ jsonSchemaExamples: ['Curve25519'] }),
  dhPublicKey: KeyObjectSchema,
  nonce: Schema.String.annotate({ jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
}).annotate({ identifier: 'keyMaterial' })

export type KeyMaterial = Schema.Schema.Type<typeof KeyMaterialSchema>

export const UuidSchemaSchema = Schema.String.check(Schema.isUUID())
  .annotate({ jsonSchemaExamples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'] })
  .annotate({ identifier: 'UuidSchema' })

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
}).annotate({ identifier: 'HIRequest' })

export type HIRequest = Schema.Schema.Type<typeof HIRequestSchema>

export const HIUConsentNotificationResponseSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(Schema.Array(ConsentAcknowledgementSchema)),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'HIUConsentNotificationResponse' })

export type HIUConsentNotificationResponse = Schema.Schema.Type<
  typeof HIUConsentNotificationResponseSchema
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
}).annotate({ identifier: 'HIUSubscriptionNotificationAcknowledgment' })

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
}).annotate({ identifier: 'HIUSubscriptionRequestNotificationAcknowledgement' })

export type HIUSubscriptionRequestNotificationAcknowledgement = Schema.Schema.Type<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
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
      id: Schema.String.annotate({ jsonSchemaExamples: [100005] }),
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
}).annotate({ identifier: 'HealthInformationNotification' })

export type HealthInformationNotification = Schema.Schema.Type<
  typeof HealthInformationNotificationSchema
>

export const HeartbeatResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorSchema),
  status: Schema.optionalKey(Schema.Literals(['UP', 'DOWN'])),
  timestamp: Schema.optionalKey(TimestampSchemaSchema),
}).annotate({ identifier: 'HeartbeatResponse' })

export type HeartbeatResponse = Schema.Schema.Type<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = Schema.Literals(['MOBILE', 'MR']).annotate({
  identifier: 'IdentifierType',
})

export type IdentifierType = Schema.Schema.Type<typeof IdentifierTypeSchema>

export const IdentifierSchema = Schema.Struct({
  type: IdentifierTypeSchema,
  value: Schema.String.annotate({ jsonSchemaExamples: ['+919800083232'] }),
}).annotate({ identifier: 'Identifier' })

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const MetaSchema = Schema.Struct({
  communicationExpiry: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2019-12-30T12:01:55Z'] }),
  ),
  communicationHint: Schema.optionalKey(Schema.String),
  communicationMedium: Schema.Literals(['MOBILE', 'EMAIL']),
}).annotate({ identifier: 'Meta' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const PatientGenderSchema = Schema.Literals(['M', 'F', 'O', 'U']).annotate({
  identifier: 'PatientGender',
})

export type PatientGender = Schema.Schema.Type<typeof PatientGenderSchema>

export const PatientDemographicSchema = Schema.Struct({
  dateOfBirth: Schema.String.annotate({
    description: 'date of birth in YYYY-MM-DD format.',
    jsonSchemaExamples: ['1972-02-29'],
  }),
  gender: PatientGenderSchema,
  identifier: Schema.optionalKey(AuthConfirmIdentifierSchema),
  name: Schema.String.annotate({ jsonSchemaExamples: ['janki das'] }),
})
  .annotate({ description: 'Demographic details must be same as registered' })
  .annotate({ identifier: 'PatientDemographic' })

export type PatientDemographic = Schema.Schema.Type<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = Schema.Struct({
  credential: Schema.Struct({
    authCode: Schema.optionalKey(Schema.String),
    demographic: Schema.optionalKey(PatientDemographicSchema),
  }).annotate({
    description: 'note, demographic details are only required for demographic verfication.',
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
  transactionId: Schema.String,
}).annotate({ identifier: 'PatientAuthConfirmRequest' })

export type PatientAuthConfirmRequest = Schema.Schema.Type<typeof PatientAuthConfirmRequestSchema>

export const PatientAuthPurposeSchema = Schema.Literals(['LINK', 'KYC', 'KYC_AND_LINK'])
  .annotate({ description: 'what is the purpose of user auth' })
  .annotate({ identifier: 'PatientAuthPurpose' })

export type PatientAuthPurpose = Schema.Schema.Type<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: [100005] }),
  type: Schema.Literals(['HIP', 'HIU']),
})
  .annotate({ description: 'identification of requester' })
  .annotate({ identifier: 'PatientAuthRequester' })

export type PatientAuthRequester = Schema.Schema.Type<typeof PatientAuthRequesterSchema>

export const PatientAuthInitRequestSchema = Schema.Struct({
  query: Schema.Struct({
    authMode: Schema.optionalKey(AuthenticationModeSchema),
    id: Schema.String.annotate({
      description: 'id  of the patient understood by the CM',
      jsonSchemaExamples: ['hinapatel@ndhm'],
    }),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  }),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'PatientAuthInitRequest' })

export type PatientAuthInitRequest = Schema.Schema.Type<typeof PatientAuthInitRequestSchema>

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
}).annotate({ identifier: 'PatientAuthModeQueryRequest' })

export type PatientAuthModeQueryRequest = Schema.Schema.Type<
  typeof PatientAuthModeQueryRequestSchema
>

export const PatientAuthNotificationAcknowledgementSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(Schema.Struct({ status: Schema.Literal('OK') })),
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'PatientAuthNotificationAcknowledgement' })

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
}).annotate({ identifier: 'PatientCareContextLink' })

export type PatientCareContextLink = Schema.Schema.Type<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = Schema.Struct({
  link: PatientCareContextLinkSchema,
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'PatientCareContextLinkRequest' })

export type PatientCareContextLinkRequest = Schema.Schema.Type<
  typeof PatientCareContextLinkRequestSchema
>

export const PatientRepresentationSchema = Schema.Struct({
  careContexts: Schema.Array(CareContextRepresentationSchema),
  display: Schema.String,
  matchedBy: Schema.optionalKey(Schema.Array(IdentifierTypeSchema)),
  referenceNumber: Schema.String,
}).annotate({ identifier: 'PatientRepresentation' })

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
}).annotate({ identifier: 'PatientDiscoveryResult' })

export type PatientDiscoveryResult = Schema.Schema.Type<typeof PatientDiscoveryResultSchema>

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
}).annotate({ identifier: 'PatientIdentificationRequest' })

export type PatientIdentificationRequest = Schema.Schema.Type<
  typeof PatientIdentificationRequestSchema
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
}).annotate({ identifier: 'PatientLinkReferenceResult' })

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
}).annotate({ identifier: 'PatientLinkResult' })

export type PatientLinkResult = Schema.Schema.Type<typeof PatientLinkResultSchema>

export const ShareProfileAcknowledgementSchema = Schema.Struct({
  healthId: Schema.String.annotate({ jsonSchemaExamples: ['<username>@<suffix>'] }),
  status: Schema.Literals(['SUCCESS', 'FAILURE']),
}).annotate({ identifier: 'ShareProfileAcknowledgement' })

export type ShareProfileAcknowledgement = Schema.Schema.Type<
  typeof ShareProfileAcknowledgementSchema
>

export const ShareProfileResultSchema = Schema.Struct({
  acknowledgement: ShareProfileAcknowledgementSchema,
  error: Schema.optionalKey(ErrorSchema),
  requestId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'a nonce, unique for each HTTP request',
    jsonSchemaExamples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).annotate({ identifier: 'ShareProfileResult' })

export type ShareProfileResult = Schema.Schema.Type<typeof ShareProfileResultSchema>

export const SubscriptionCategorySchema = Schema.Literal('LINK').annotate({
  identifier: 'SubscriptionCategory',
})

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
}).annotate({ identifier: 'SubscriptionPeriod' })

export type SubscriptionPeriod = Schema.Schema.Type<typeof SubscriptionPeriodSchema>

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
}).annotate({ identifier: 'SubscriptionRequest' })

export type SubscriptionRequest = Schema.Schema.Type<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ConsentRequestIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const LinkRefNumberParamsSchema = resolver(Schema.toStandardSchemaV1(UuidSchemaSchema))
export const AuthorizationParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
