import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AuthConfirmIdentifierTypeSchema = Type.Literal('MOBILE', {
  ref: 'AuthConfirmIdentifierType',
})

export type AuthConfirmIdentifierType = Static<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = Type.Object(
  { type: AuthConfirmIdentifierTypeSchema, value: Type.String({ examples: ['+919800083232'] }) },
  { ref: 'AuthConfirmIdentifier' },
)

export type AuthConfirmIdentifier = Static<typeof AuthConfirmIdentifierSchema>

export const AuthenticationModeSchema = Type.Union(
  [
    Type.Literal('MOBILE_OTP'),
    Type.Literal('DIRECT'),
    Type.Literal('DEMOGRAPHICS'),
    Type.Literal('AADHAAR_OTP'),
  ],
  {
    ref: 'AuthenticationMode',
    description:
      'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
  },
)

export type AuthenticationMode = Static<typeof AuthenticationModeSchema>

export const CareContextDefinitionSchema = Type.Object(
  {
    careContextReference: Type.String({ examples: ['Episode1'] }),
    patientReference: Type.String({ examples: ['batman@tmh'] }),
  },
  { ref: 'CareContextDefinition' },
)

export type CareContextDefinition = Static<typeof CareContextDefinitionSchema>

export const CareContextRepresentationSchema = Type.Object(
  { display: Type.String(), referenceNumber: Type.String() },
  { ref: 'CareContextRepresentation' },
)

export type CareContextRepresentation = Static<typeof CareContextRepresentationSchema>

export const ConsentAcknowledgementSchema = Type.Object(
  {
    consentId: Type.String({ examples: ['<consent-artefact-id>'] }),
    status: Type.Union([Type.Literal('OK'), Type.Literal('UNKNOWN')]),
  },
  { ref: 'ConsentAcknowledgement' },
)

export type ConsentAcknowledgement = Static<typeof ConsentAcknowledgementSchema>

export const TimestampSchemaSchema = Type.String({
  ref: 'TimestampSchema',
  format: 'date-time',
  description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
})

export type TimestampSchema = Static<typeof TimestampSchemaSchema>

export const ConsentFetchRequestSchema = Type.Object(
  {
    consentId: Type.String(),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'ConsentFetchRequest' },
)

export type ConsentFetchRequest = Static<typeof ConsentFetchRequestSchema>

export const ConsentManagerPatientIDSchema = Type.Object(
  { id: Type.String({ examples: ['hinapatel79@ndhm'] }) },
  { ref: 'ConsentManagerPatientID' },
)

export type ConsentManagerPatientID = Static<typeof ConsentManagerPatientIDSchema>

export const HITypeEnumSchema = Type.Union(
  [
    Type.Literal('OPConsultation'),
    Type.Literal('Prescription'),
    Type.Literal('DischargeSummary'),
    Type.Literal('DiagnosticReport'),
  ],
  { ref: 'HITypeEnum' },
)

export type HITypeEnum = Static<typeof HITypeEnumSchema>

export const OrganizationRepresentationSchema = Type.Object(
  { id: Type.String() },
  { ref: 'OrganizationRepresentation' },
)

export type OrganizationRepresentation = Static<typeof OrganizationRepresentationSchema>

export const PermissionSchema = Type.Object(
  {
    accessMode: Type.Union([
      Type.Literal('VIEW'),
      Type.Literal('STORE'),
      Type.Literal('QUERY'),
      Type.Literal('STREAM'),
    ]),
    dataEraseAt: Type.String({ format: 'date-time' }),
    dateRange: Type.Object({
      from: Type.String({ format: 'date-time' }),
      to: Type.String({ format: 'date-time' }),
    }),
    frequency: Type.Object({
      repeats: Type.Optional(Type.Integer()),
      unit: Type.Optional(
        Type.Union([
          Type.Literal('HOUR'),
          Type.Literal('WEEK'),
          Type.Literal('DAY'),
          Type.Literal('MONTH'),
          Type.Literal('YEAR'),
        ]),
      ),
      value: Type.Optional(Type.Integer()),
    }),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const UsePurposeSchema = Type.Object(
  {
    code: Type.String({ description: 'From the fixed set, documented at refUri' }),
    refUri: Type.Optional(Type.String({ format: 'uri' })),
    text: Type.String(),
  },
  { ref: 'UsePurpose' },
)

export type UsePurpose = Static<typeof UsePurposeSchema>

export const RequesterSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.Object({
        system: Type.Optional(Type.String({ examples: ['https://www.mciindia.org'] })),
        type: Type.String({ examples: ['REGNO'] }),
        value: Type.String({ examples: ['MH1001'] }),
      }),
    ),
    name: Type.String({ examples: ['Dr. Manju'] }),
  },
  { ref: 'Requester' },
)

export type Requester = Static<typeof RequesterSchema>

export const ConsentRequestSchema = Type.Object(
  {
    consent: Type.Object({
      careContexts: Type.Optional(Type.Array(CareContextDefinitionSchema)),
      hiTypes: Type.Array(HITypeEnumSchema),
      hip: Type.Optional(Type.Intersect([OrganizationRepresentationSchema, Type.Any()])),
      hiu: Type.Intersect([OrganizationRepresentationSchema, Type.Any()]),
      patient: Type.Intersect([ConsentManagerPatientIDSchema, Type.Any()]),
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      requester: RequesterSchema,
      consentNotificationUrl: Type.Unknown(),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'ConsentRequest' },
)

export type ConsentRequest = Static<typeof ConsentRequestSchema>

export const ConsentRequestStatusRequestSchema = Type.Object(
  {
    consentRequestId: Type.String(),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'ConsentRequestStatusRequest' },
)

export type ConsentRequestStatusRequest = Static<typeof ConsentRequestStatusRequestSchema>

export const DateRangeSchema = Type.Object(
  { from: Type.String({ format: 'date-time' }), to: Type.String({ format: 'date-time' }) },
  { ref: 'DateRange' },
)

export type DateRange = Static<typeof DateRangeSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Union([Type.Literal(1000), Type.Literal(10001)]), message: Type.String() },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.Optional(ErrorSchema) },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const RequestReferenceSchema = Type.Object(
  { requestId: Type.String({ format: 'uuid', description: 'the requestId that was passed' }) },
  { ref: 'RequestReference' },
)

export type RequestReference = Static<typeof RequestReferenceSchema>

export const HIPConsentNotificationResponseSchema = Type.Object(
  {
    acknowledgement: Type.Optional(ConsentAcknowledgementSchema),
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIPConsentNotificationResponse' },
)

export type HIPConsentNotificationResponse = Static<typeof HIPConsentNotificationResponseSchema>

export const HIPHealthInformationRequestAcknowledgementSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    hiRequest: Type.Optional(
      Type.Object({
        sessionStatus: Type.Literal('ACKNOWLEDGED'),
        transactionId: Type.String({ format: 'uuid' }),
      }),
    ),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIPHealthInformationRequestAcknowledgement' },
)

export type HIPHealthInformationRequestAcknowledgement = Static<
  typeof HIPHealthInformationRequestAcknowledgementSchema
>

export const ConsentSchema = Type.Object({ id: Type.String() }, { ref: 'consent' })

export type Consent = Static<typeof ConsentSchema>

export const KeyObjectSchema = Type.Object(
  {
    expiry: Type.String({ format: 'date-time' }),
    keyValue: Type.String(),
    parameters: Type.String({ examples: ['Curve25519/32byte random key'] }),
  },
  { ref: 'KeyObject' },
)

export type KeyObject = Static<typeof KeyObjectSchema>

export const KeyMaterialSchema = Type.Object(
  {
    cryptoAlg: Type.String({ examples: ['ECDH'] }),
    curve: Type.String({ examples: ['Curve25519'] }),
    dhPublicKey: KeyObjectSchema,
    nonce: Type.String({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  },
  { ref: 'keyMaterial' },
)

export type KeyMaterial = Static<typeof KeyMaterialSchema>

export const UuidSchemaSchema = Type.String({
  ref: 'UuidSchema',
  format: 'uuid',
  examples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'],
})

export type UuidSchema = Static<typeof UuidSchemaSchema>

export const HIRequestSchema = Type.Object(
  {
    hiRequest: Type.Object({
      consent: ConsentSchema,
      dataPushUrl: Type.String(),
      dateRange: DateRangeSchema,
      keyMaterial: KeyMaterialSchema,
    }),
    requestId: UuidSchemaSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIRequest' },
)

export type HIRequest = Static<typeof HIRequestSchema>

export const HIUConsentNotificationResponseSchema = Type.Object(
  {
    acknowledgement: Type.Optional(Type.Array(ConsentAcknowledgementSchema)),
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUConsentNotificationResponse' },
)

export type HIUConsentNotificationResponse = Static<typeof HIUConsentNotificationResponseSchema>

export const HIUSubscriptionNotificationAcknowledgmentSchema = Type.Object(
  {
    acknowledgement: Type.Optional(
      Type.Object({
        eventId: Type.String({ examples: ['subscription event Id'] }),
        status: Type.Literal('OK'),
      }),
    ),
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUSubscriptionNotificationAcknowledgment' },
)

export type HIUSubscriptionNotificationAcknowledgment = Static<
  typeof HIUSubscriptionNotificationAcknowledgmentSchema
>

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = Type.Object(
  {
    acknowledgement: Type.Optional(
      Type.Object({
        status: Type.Literal('OK'),
        subscriptionRequestId: Type.String({ examples: ['subscription Id'] }),
      }),
    ),
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUSubscriptionRequestNotificationAcknowledgement' },
)

export type HIUSubscriptionRequestNotificationAcknowledgement = Static<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
>

export const HealthInformationNotificationSchema = Type.Object(
  {
    notification: Type.Object({
      consentId: UuidSchemaSchema,
      doneAt: Type.String({ format: 'date-time' }),
      notifier: Type.Object({
        id: Type.String({ examples: [100005] }),
        type: Type.Union([Type.Literal('HIU'), Type.Literal('HIP')]),
      }),
      statusNotification: Type.Object({
        hipId: Type.String({ examples: ['max'] }),
        sessionStatus: Type.Union([Type.Literal('TRANSFERRED'), Type.Literal('FAILED')]),
        statusResponses: Type.Optional(
          Type.Array(
            Type.Object({
              careContextReference: Type.String(),
              description: Type.Optional(Type.String()),
              hiStatus: Type.Union(
                [Type.Literal('DELIVERED'), Type.Literal('OK'), Type.Literal('ERRORED')],
                { examples: ['OK'] },
              ),
            }),
          ),
        ),
      }),
      transactionId: UuidSchemaSchema,
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HealthInformationNotification' },
)

export type HealthInformationNotification = Static<typeof HealthInformationNotificationSchema>

export const HeartbeatResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    status: Type.Optional(Type.Union([Type.Literal('UP'), Type.Literal('DOWN')])),
    timestamp: Type.Optional(TimestampSchemaSchema),
  },
  { ref: 'HeartbeatResponse' },
)

export type HeartbeatResponse = Static<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = Type.Union([Type.Literal('MOBILE'), Type.Literal('MR')], {
  ref: 'IdentifierType',
})

export type IdentifierType = Static<typeof IdentifierTypeSchema>

export const IdentifierSchema = Type.Object(
  { type: IdentifierTypeSchema, value: Type.String({ examples: ['+919800083232'] }) },
  { ref: 'Identifier' },
)

export type Identifier = Static<typeof IdentifierSchema>

export const MetaSchema = Type.Object(
  {
    communicationExpiry: Type.Optional(Type.String({ examples: ['2019-12-30T12:01:55Z'] })),
    communicationHint: Type.Optional(Type.String()),
    communicationMedium: Type.Union([Type.Literal('MOBILE'), Type.Literal('EMAIL')]),
  },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const PatientGenderSchema = Type.Union(
  [Type.Literal('M'), Type.Literal('F'), Type.Literal('O'), Type.Literal('U')],
  { ref: 'PatientGender' },
)

export type PatientGender = Static<typeof PatientGenderSchema>

export const PatientDemographicSchema = Type.Object(
  {
    dateOfBirth: Type.String({
      description: 'date of birth in YYYY-MM-DD format.',
      examples: ['1972-02-29'],
    }),
    gender: PatientGenderSchema,
    identifier: Type.Optional(AuthConfirmIdentifierSchema),
    name: Type.String({ examples: ['janki das'] }),
  },
  { ref: 'PatientDemographic', description: 'Demographic details must be same as registered' },
)

export type PatientDemographic = Static<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = Type.Object(
  {
    credential: Type.Object(
      {
        authCode: Type.Optional(Type.String()),
        demographic: Type.Optional(PatientDemographicSchema),
      },
      { description: 'note, demographic details are only required for demographic verfication.' },
    ),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
    transactionId: Type.String(),
  },
  { ref: 'PatientAuthConfirmRequest' },
)

export type PatientAuthConfirmRequest = Static<typeof PatientAuthConfirmRequestSchema>

export const PatientAuthPurposeSchema = Type.Union(
  [Type.Literal('LINK'), Type.Literal('KYC'), Type.Literal('KYC_AND_LINK')],
  { ref: 'PatientAuthPurpose', description: 'what is the purpose of user auth' },
)

export type PatientAuthPurpose = Static<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = Type.Object(
  {
    id: Type.String({ examples: [100005] }),
    type: Type.Union([Type.Literal('HIP'), Type.Literal('HIU')]),
  },
  { ref: 'PatientAuthRequester', description: 'identification of requester' },
)

export type PatientAuthRequester = Static<typeof PatientAuthRequesterSchema>

export const PatientAuthInitRequestSchema = Type.Object(
  {
    query: Type.Object({
      authMode: Type.Optional(AuthenticationModeSchema),
      id: Type.String({
        description: 'id  of the patient understood by the CM',
        examples: ['hinapatel@ndhm'],
      }),
      purpose: PatientAuthPurposeSchema,
      requester: PatientAuthRequesterSchema,
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientAuthInitRequest' },
)

export type PatientAuthInitRequest = Static<typeof PatientAuthInitRequestSchema>

export const PatientAuthModeQueryRequestSchema = Type.Object(
  {
    query: Type.Object({
      id: Type.String({ examples: ['hinapatel79@ndhm'] }),
      purpose: PatientAuthPurposeSchema,
      requester: Type.Object({
        id: Type.String({ examples: ['100005'] }),
        type: Type.Union([Type.Literal('HIP'), Type.Literal('HIU')]),
      }),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientAuthModeQueryRequest' },
)

export type PatientAuthModeQueryRequest = Static<typeof PatientAuthModeQueryRequestSchema>

export const PatientAuthNotificationAcknowledgementSchema = Type.Object(
  {
    acknowledgement: Type.Optional(Type.Object({ status: Type.Literal('OK') })),
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientAuthNotificationAcknowledgement' },
)

export type PatientAuthNotificationAcknowledgement = Static<
  typeof PatientAuthNotificationAcknowledgementSchema
>

export const PatientCareContextLinkSchema = Type.Object(
  {
    accessToken: Type.String({
      description: 'AccessToken fetched in the user auth process for the purpose specified',
    }),
    patient: Type.Object({
      careContexts: Type.Array(CareContextRepresentationSchema),
      display: Type.String(),
      referenceNumber: Type.String({
        description: 'patient reference id at HIP',
        examples: ['TMH-PUID-001'],
      }),
    }),
  },
  { ref: 'PatientCareContextLink' },
)

export type PatientCareContextLink = Static<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = Type.Object(
  {
    link: PatientCareContextLinkSchema,
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientCareContextLinkRequest' },
)

export type PatientCareContextLinkRequest = Static<typeof PatientCareContextLinkRequestSchema>

export const PatientRepresentationSchema = Type.Object(
  {
    careContexts: Type.Array(CareContextRepresentationSchema),
    display: Type.String(),
    matchedBy: Type.Optional(Type.Array(IdentifierTypeSchema)),
    referenceNumber: Type.String(),
  },
  { ref: 'PatientRepresentation' },
)

export type PatientRepresentation = Static<typeof PatientRepresentationSchema>

export const PatientDiscoveryResultSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    patient: Type.Optional(PatientRepresentationSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: Type.String({ format: 'uuid' }),
  },
  { ref: 'PatientDiscoveryResult' },
)

export type PatientDiscoveryResult = Static<typeof PatientDiscoveryResultSchema>

export const PatientIdentificationRequestSchema = Type.Object(
  {
    query: Type.Object({
      patient: Type.Object({ id: Type.String({ examples: ['hinapatel79@ndhm'] }) }),
      requester: Type.Object({
        id: Type.String({ examples: [100005] }),
        type: Type.Union([Type.Literal('HIU'), Type.Literal('HIP')]),
      }),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientIdentificationRequest' },
)

export type PatientIdentificationRequest = Static<typeof PatientIdentificationRequestSchema>

export const PatientLinkReferenceResultSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    link: Type.Optional(
      Type.Object({
        authenticationType: Type.Union([Type.Literal('DIRECT'), Type.Literal('MEDIATED')]),
        meta: Type.Optional(MetaSchema),
        referenceNumber: Type.String(),
      }),
    ),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: UuidSchemaSchema,
  },
  { ref: 'PatientLinkReferenceResult' },
)

export type PatientLinkReferenceResult = Static<typeof PatientLinkReferenceResultSchema>

export const PatientLinkResultSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    patient: Type.Optional(
      Type.Object({
        careContexts: Type.Array(CareContextRepresentationSchema),
        display: Type.String(),
        referenceNumber: Type.String(),
      }),
    ),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientLinkResult' },
)

export type PatientLinkResult = Static<typeof PatientLinkResultSchema>

export const ShareProfileAcknowledgementSchema = Type.Object(
  {
    healthId: Type.String({ examples: ['<username>@<suffix>'] }),
    status: Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')]),
  },
  { ref: 'ShareProfileAcknowledgement' },
)

export type ShareProfileAcknowledgement = Static<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileResultSchema = Type.Object(
  {
    acknowledgement: ShareProfileAcknowledgementSchema,
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'ShareProfileResult' },
)

export type ShareProfileResult = Static<typeof ShareProfileResultSchema>

export const SubscriptionCategorySchema = Type.Literal('LINK', { ref: 'SubscriptionCategory' })

export type SubscriptionCategory = Static<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = Type.Object(
  { from: Type.String({ format: 'date-time' }), to: Type.String({ format: 'date-time' }) },
  { ref: 'SubscriptionPeriod' },
)

export type SubscriptionPeriod = Static<typeof SubscriptionPeriodSchema>

export const SubscriptionRequestSchema = Type.Object(
  {
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
    subscription: Type.Object({
      categories: Type.Array(SubscriptionCategorySchema),
      hips: Type.Optional(Type.Array(OrganizationRepresentationSchema)),
      hiu: OrganizationRepresentationSchema,
      patient: ConsentManagerPatientIDSchema,
      period: SubscriptionPeriodSchema,
      purpose: UsePurposeSchema,
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'SubscriptionRequest' },
)

export type SubscriptionRequest = Static<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ConsentRequestIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const LinkRefNumberParamsSchema = resolver(toStandardSchemaV1(UuidSchemaSchema))
export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
