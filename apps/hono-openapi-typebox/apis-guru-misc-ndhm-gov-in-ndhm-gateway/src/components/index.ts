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

export const TimestampSchemaSchema = Type.String({
  ref: 'TimestampSchema',
  format: 'date-time',
  description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
})

export type TimestampSchema = Static<typeof TimestampSchemaSchema>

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

export const AccessTokenValiditySchema = Type.Object(
  {
    expiry: TimestampSchemaSchema,
    limit: Type.Integer({ description: 'number of times, the token can be used', examples: ['1'] }),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  },
  { ref: 'AccessTokenValidity' },
)

export type AccessTokenValidity = Static<typeof AccessTokenValiditySchema>

export const AuthConfirmIdentifierTypeSchema = Type.Literal('MOBILE', {
  ref: 'AuthConfirmIdentifierType',
})

export type AuthConfirmIdentifierType = Static<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = Type.Object(
  { type: AuthConfirmIdentifierTypeSchema, value: Type.String({ examples: ['+919800083232'] }) },
  { ref: 'AuthConfirmIdentifier' },
)

export type AuthConfirmIdentifier = Static<typeof AuthConfirmIdentifierSchema>

export const AuthMetaSchema = Type.Object(
  {
    expiry: Type.Optional(Type.String({ examples: ['2019-12-30T12:01:55Z'] })),
    hint: Type.Optional(Type.String()),
  },
  { ref: 'AuthMeta' },
)

export type AuthMeta = Static<typeof AuthMetaSchema>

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

export const CareContextSchema = Type.Object(
  { referenceNumber: Type.String() },
  { ref: 'CareContext' },
)

export type CareContext = Static<typeof CareContextSchema>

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

export const CertificateOrKeyGetSchemaSchema = Type.Object(
  {
    alg: Type.Optional(Type.String()),
    e: Type.Optional(Type.String()),
    kid: Type.Optional(Type.String()),
    kty: Type.Optional(Type.String()),
    n: Type.Optional(Type.String()),
    use: Type.Optional(Type.String()),
    x5c: Type.Optional(Type.Array(Type.String({ description: 'A PKIX certificate [RFC5280]' }))),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
  },
  { ref: 'CertificateOrKeyGetSchema' },
)

export type CertificateOrKeyGetSchema = Static<typeof CertificateOrKeyGetSchemaSchema>

export const CertsSchema = Type.Object(
  { keys: Type.Optional(Type.Array(CertificateOrKeyGetSchemaSchema)) },
  { ref: 'Certs' },
)

export type Certs = Static<typeof CertsSchema>

export const ConsentAcknowledgementSchema = Type.Object(
  {
    consentId: Type.String({ examples: ['<consent-artefact-id>'] }),
    status: Type.Union([Type.Literal('OK'), Type.Literal('UNKNOWN')]),
  },
  { ref: 'ConsentAcknowledgement' },
)

export type ConsentAcknowledgement = Static<typeof ConsentAcknowledgementSchema>

export const ConsentArtefactReferenceSchema = Type.Object(
  { id: Type.String({ examples: ['<consent-artefact-id>'] }) },
  { ref: 'ConsentArtefactReference' },
)

export type ConsentArtefactReference = Static<typeof ConsentArtefactReferenceSchema>

export const OrganizationRepresentationSchema = Type.Object(
  { id: Type.String() },
  { ref: 'OrganizationRepresentation' },
)

export type OrganizationRepresentation = Static<typeof OrganizationRepresentationSchema>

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

export const ConsentManagerPatientIDSchema = Type.Object(
  { id: Type.Optional(Type.String({ examples: ['hinapatel79@ndhm'] })) },
  { ref: 'ConsentManagerPatientID' },
)

export type ConsentManagerPatientID = Static<typeof ConsentManagerPatientIDSchema>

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
      from: Type.Optional(Type.String({ format: 'date-time' })),
      to: Type.Optional(Type.String({ format: 'date-time' })),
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
        type: Type.Optional(Type.String({ examples: ['REGNO'] })),
        value: Type.Optional(Type.String({ examples: ['MH1001'] })),
      }),
    ),
    name: Type.String({ examples: ['Dr. Manju'] }),
  },
  { ref: 'Requester' },
)

export type Requester = Static<typeof RequesterSchema>

export const ConsentStatusSchema = Type.Union(
  [
    Type.Literal('GRANTED'),
    Type.Literal('EXPIRED'),
    Type.Literal('DENIED'),
    Type.Literal('REQUESTED'),
    Type.Literal('REVOKED'),
  ],
  { ref: 'ConsentStatus' },
)

export type ConsentStatus = Static<typeof ConsentStatusSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.Literal(1000), Type.Literal(10001)])),
    message: Type.Optional(Type.String()),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const RequestReferenceSchema = Type.Object(
  { requestId: Type.String({ format: 'uuid', description: 'the requestId that was passed' }) },
  { ref: 'RequestReference' },
)

export type RequestReference = Static<typeof RequestReferenceSchema>

export const ConsentArtefactResponseSchema = Type.Object(
  {
    consent: Type.Optional(
      Type.Object({
        consentDetail: Type.Object({
          careContexts: Type.Array(
            Type.Object({
              careContextReference: Type.String({ examples: ['Episode1'] }),
              patientReference: Type.String({ examples: ['hinapatel79@hospital'] }),
            }),
          ),
          consentId: Type.String({ format: 'uuid' }),
          consentManager: Type.Intersect([OrganizationRepresentationSchema, Type.Any()]),
          createdAt: Type.String({ format: 'date-time' }),
          hiTypes: Type.Array(HITypeEnumSchema),
          hip: Type.Intersect([OrganizationRepresentationSchema, Type.Any()]),
          hiu: Type.Intersect([OrganizationRepresentationSchema, Type.Any()]),
          patient: ConsentManagerPatientIDSchema,
          permission: PermissionSchema,
          purpose: UsePurposeSchema,
          requester: Type.Optional(RequesterSchema),
          schemaVersion: Type.Optional(Type.String()),
        }),
        signature: Type.String({
          examples: ['Signature of CM as defined in W3C standards; Base64 encoded'],
        }),
        status: ConsentStatusSchema,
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
  { ref: 'ConsentArtefactResponse' },
)

export type ConsentArtefactResponse = Static<typeof ConsentArtefactResponseSchema>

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

export const ConsentRequestInitResponseSchema = Type.Object(
  {
    consentRequest: Type.Optional(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'id of the consent-request created',
          examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
        }),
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
  { ref: 'ConsentRequestInitResponse' },
)

export type ConsentRequestInitResponse = Static<typeof ConsentRequestInitResponseSchema>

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

export const EndpointSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    connectionType: Type.Optional(Type.String()),
    use: Type.Optional(Type.String()),
  },
  { ref: 'Endpoint' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.Optional(ErrorSchema) },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = Type.Object(
  { careContext: CareContextDefinitionSchema, hiTypes: Type.Array(HITypeEnumSchema) },
  { ref: 'EventCategoryDetail' },
)

export type EventCategoryDetail = Static<typeof EventCategoryDetailSchema>

export const OrganizationReferenceSchema = Type.Object(
  { id: Type.String() },
  { ref: 'OrganizationReference' },
)

export type OrganizationReference = Static<typeof OrganizationReferenceSchema>

export const HIPConsentNotificationSchema = Type.Object(
  {
    notification: Type.Object({
      consentDetail: Type.Object({
        careContexts: Type.Array(
          Type.Object({
            careContextReference: Type.String({ examples: ['Episode1'] }),
            patientReference: Type.String({ examples: ['hinapatel79@hospital'] }),
          }),
        ),
        consentId: Type.String({ format: 'uuid' }),
        consentManager: Type.Intersect([OrganizationReferenceSchema, Type.Any()]),
        createdAt: Type.String({ format: 'date-time' }),
        hiTypes: Type.Array(HITypeEnumSchema),
        hip: Type.Intersect([OrganizationRepresentationSchema, Type.Any()]),
        patient: ConsentManagerPatientIDSchema,
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        schemaVersion: Type.Optional(Type.String()),
      }),
      consentId: Type.String({ format: 'uuid' }),
      signature: Type.String({
        examples: ['Signature of CM as defined in W3C standards; Base64 encoded'],
      }),
      status: ConsentStatusSchema,
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIPConsentNotification' },
)

export type HIPConsentNotification = Static<typeof HIPConsentNotificationSchema>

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

export const ConsentSchema = Type.Object({ id: Type.String() }, { ref: 'consent' })

export type Consent = Static<typeof ConsentSchema>

export const DateRangeSchema = Type.Object(
  { from: Type.String({ format: 'date-time' }), to: Type.String({ format: 'date-time' }) },
  { ref: 'dateRange' },
)

export type DateRange = Static<typeof DateRangeSchema>

export const KeyObjectSchema = Type.Object(
  {
    expiry: Type.String({ format: 'date-time' }),
    keyValue: Type.String(),
    parameters: Type.String({ examples: ['Curve25519/32byte random key'] }),
  },
  { ref: 'keyObject' },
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

export const HIPHIRequestSchema = Type.Object(
  {
    hiRequest: Type.Object({
      consent: ConsentSchema,
      dataPushUrl: Type.String(),
      dateRange: DateRangeSchema,
      keyMaterial: KeyMaterialSchema,
    }),
    requestId: UuidSchemaSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: UuidSchemaSchema,
  },
  { ref: 'HIPHIRequest' },
)

export type HIPHIRequest = Static<typeof HIPHIRequestSchema>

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

export const HIUConsentNotificationEventSchema = Type.Object(
  {
    notification: Type.Object({
      consentArtefacts: Type.Optional(
        Type.Array(ConsentArtefactReferenceSchema, {
          description:
            'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
        }),
      ),
      consentRequestId: Type.String({ examples: ['<consent-request-id>'] }),
      status: ConsentStatusSchema,
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUConsentNotificationEvent' },
)

export type HIUConsentNotificationEvent = Static<typeof HIUConsentNotificationEventSchema>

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

export const HIUConsentRequestStatusSchema = Type.Object(
  {
    consentRequest: Type.Optional(
      Type.Object({
        consentArtefacts: Type.Optional(Type.Array(ConsentArtefactReferenceSchema)),
        id: Type.String({ examples: ['<consent-request-id>'] }),
        status: ConsentStatusSchema,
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
  { ref: 'HIUConsentRequestStatus' },
)

export type HIUConsentRequestStatus = Static<typeof HIUConsentRequestStatusSchema>

export const HIUHealthInformationRequestResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    hiRequest: Type.Optional(
      Type.Object({
        sessionStatus: Type.Union([Type.Literal('REQUESTED'), Type.Literal('ACKNOWLEDGED')]),
        transactionId: UuidSchemaSchema,
      }),
    ),
    requestId: UuidSchemaSchema,
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUHealthInformationRequestResponse' },
)

export type HIUHealthInformationRequestResponse = Static<
  typeof HIUHealthInformationRequestResponseSchema
>

export const SubscriptionCategorySchema = Type.Literal('LINK', { ref: 'SubscriptionCategory' })

export type SubscriptionCategory = Static<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = Type.Object(
  { from: Type.String({ format: 'date-time' }), to: Type.String({ format: 'date-time' }) },
  { ref: 'SubscriptionPeriod' },
)

export type SubscriptionPeriod = Static<typeof SubscriptionPeriodSchema>

export const HIUSubscriptionContextSchema = Type.Object(
  {
    categories: Type.Array(SubscriptionCategorySchema),
    hip: Type.Optional(OrganizationRepresentationSchema),
    period: SubscriptionPeriodSchema,
  },
  { ref: 'HIUSubscriptionContext' },
)

export type HIUSubscriptionContext = Static<typeof HIUSubscriptionContextSchema>

export const HIUSubscriptionSchema = Type.Object(
  {
    hiu: OrganizationRepresentationSchema,
    id: Type.String({ examples: ['subscription Id'] }),
    patient: ConsentManagerPatientIDSchema,
    sources: Type.Array(HIUSubscriptionContextSchema),
  },
  { ref: 'HIUSubscription' },
)

export type HIUSubscription = Static<typeof HIUSubscriptionSchema>

export const HIUSubscriptionEventContentSchema = Type.Object(
  {
    context: Type.Array(EventCategoryDetailSchema),
    hip: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
  },
  { ref: 'HIUSubscriptionEventContent' },
)

export type HIUSubscriptionEventContent = Static<typeof HIUSubscriptionEventContentSchema>

export const HIUSubscriptionNotificationSchema = Type.Object(
  {
    event: Type.Object({
      category: SubscriptionCategorySchema,
      content: HIUSubscriptionEventContentSchema,
      id: UuidSchemaSchema,
      published: TimestampSchemaSchema,
      subscriptionId: Type.String({ examples: ['subscription Id'] }),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUSubscriptionNotification' },
)

export type HIUSubscriptionNotification = Static<typeof HIUSubscriptionNotificationSchema>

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

export const HIUSubscriptionRequestReceiptSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    subscriptionRequest: Type.Optional(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'id of the consent-request created',
          examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
        }),
      }),
    ),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'HIUSubscriptionRequestReceipt' },
)

export type HIUSubscriptionRequestReceipt = Static<typeof HIUSubscriptionRequestReceiptSchema>

export const HealthInformationNotificationSchema = Type.Object(
  {
    notification: Type.Object({
      consentId: UuidSchemaSchema,
      doneAt: Type.String({ format: 'date-time' }),
      notifier: Type.Object({
        id: Type.String({ examples: ['tmh'] }),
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
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'HeartbeatResponse' },
)

export type HeartbeatResponse = Static<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = Type.Union(
  [
    Type.Literal('MOBILE'),
    Type.Literal('MR'),
    Type.Literal('NDHM_HEALTH_NUMBER'),
    Type.Literal('HEALTH_ID'),
  ],
  { ref: 'IdentifierType' },
)

export type IdentifierType = Static<typeof IdentifierTypeSchema>

export const IdentifierSchema = Type.Object(
  {
    type: Type.Optional(IdentifierTypeSchema),
    value: Type.Optional(Type.String({ examples: ['+919800083232'] })),
  },
  { ref: 'Identifier' },
)

export type Identifier = Static<typeof IdentifierSchema>

export const LinkConfirmationRequestSchema = Type.Object(
  {
    confirmation: Type.Object({ linkRefNumber: Type.String(), token: Type.String() }),
    requestId: Type.String({ format: 'uuid' }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'LinkConfirmationRequest' },
)

export type LinkConfirmationRequest = Static<typeof LinkConfirmationRequestSchema>

export const MetaSchema = Type.Object(
  {
    communicationExpiry: Type.Optional(Type.String({ examples: ['2019-12-30T12:01:55Z'] })),
    communicationHint: Type.Optional(Type.String()),
    communicationMedium: Type.Optional(Type.Union([Type.Literal('MOBILE'), Type.Literal('EMAIL')])),
    mode: Type.Unknown(),
    value: Type.Unknown(),
  },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const OpenIdConfigurationSchema = Type.Object(
  {
    jwks_uri: Type.Optional(
      Type.String({ format: 'uri', examples: ['https://ndhm-gateway/certs'] }),
    ),
  },
  { ref: 'OpenIdConfiguration' },
)

export type OpenIdConfiguration = Static<typeof OpenIdConfigurationSchema>

export const PatientAddressSchema = Type.Object(
  {
    district: Type.Optional(Type.String()),
    line: Type.Optional(Type.String()),
    pincode: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
  },
  { ref: 'PatientAddress' },
)

export type PatientAddress = Static<typeof PatientAddressSchema>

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
  {
    ref: 'PatientDemographic',
    description:
      'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
  },
)

export type PatientDemographic = Static<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = Type.Object(
  {
    credential: Type.Object(
      {
        authCode: Type.Optional(Type.String()),
        demographic: Type.Optional(PatientDemographicSchema),
      },
      {
        description:
          'note, demographic details are only required for demographic auth at this point.',
      },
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

export const PatientDemographicResponseSchema = Type.Object(
  {
    address: Type.Optional(PatientAddressSchema),
    gender: PatientGenderSchema,
    id: Type.String({
      description: 'PHR Identifier of patient at consent manager',
      examples: ['<patient-id>@<consent-manager-id>'],
    }),
    identifiers: Type.Optional(Type.Array(IdentifierSchema)),
    name: Type.String({ examples: ['Hina Patel'] }),
    yearOfBirth: Type.Integer({ examples: [2000] }),
  },
  { ref: 'PatientDemographicResponse' },
)

export type PatientDemographicResponse = Static<typeof PatientDemographicResponseSchema>

export const PatientAuthConfirmResponseSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object(
        {
          accessToken: Type.Optional(
            Type.String({ description: 'access token for initialization of subsequent action.' }),
          ),
          patient: Type.Optional(PatientDemographicResponseSchema),
          validity: Type.Optional(AccessTokenValiditySchema),
        },
        {
          description:
            'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
        },
      ),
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
  { ref: 'PatientAuthConfirmResponse' },
)

export type PatientAuthConfirmResponse = Static<typeof PatientAuthConfirmResponseSchema>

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

export const PatientAuthInitResponseSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object({
        meta: Type.Optional(AuthMetaSchema),
        mode: AuthenticationModeSchema,
        transactionId: Type.String(),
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
  { ref: 'PatientAuthInitResponse' },
)

export type PatientAuthInitResponse = Static<typeof PatientAuthInitResponseSchema>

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

export const PatientAuthModeQueryResponseSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object({
        modes: Type.Array(AuthenticationModeSchema),
        purpose: PatientAuthPurposeSchema,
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
  { ref: 'PatientAuthModeQueryResponse' },
)

export type PatientAuthModeQueryResponse = Static<typeof PatientAuthModeQueryResponseSchema>

export const PatientAuthNotificationSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object(
        {
          accessToken: Type.Optional(
            Type.String({ description: 'access token for initialization of subsequent action.' }),
          ),
          patient: Type.Optional(PatientDemographicResponseSchema),
          status: Type.Union([Type.Literal('GRANTED'), Type.Literal('DENIED')]),
          transactionId: Type.String({ description: 'transaction id for auth session' }),
          validity: Type.Optional(AccessTokenValiditySchema),
        },
        {
          description:
            'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
        },
      ),
    ),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
    transactionId: Type.Unknown(),
  },
  { ref: 'PatientAuthNotification' },
)

export type PatientAuthNotification = Static<typeof PatientAuthNotificationSchema>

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

export const PatientCareContextLinkResponseSchema = Type.Object(
  {
    acknowledgement: Type.Optional(Type.Object({ status: Type.Literal('SUCCESS') })),
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientCareContextLinkResponse' },
)

export type PatientCareContextLinkResponse = Static<typeof PatientCareContextLinkResponseSchema>

export const PatientDiscoveryRequestSchema = Type.Object(
  {
    patient: Type.Object({
      gender: PatientGenderSchema,
      id: Type.String({
        description: 'Identifier of patient at consent manager',
        examples: ['<patient-id>@<consent-manager-id>'],
      }),
      name: Type.String({ examples: ['chandler bing'] }),
      unverifiedIdentifiers: Type.Optional(Type.Array(IdentifierSchema)),
      verifiedIdentifiers: Type.Array(IdentifierSchema),
      yearOfBirth: Type.Integer({ examples: [2000] }),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
    timestamp: TimestampSchemaSchema,
    transactionId: Type.String({
      format: 'uuid',
      description: 'correlation-Id for patient discovery and subsequent care context linkage',
    }),
  },
  { ref: 'PatientDiscoveryRequest' },
)

export type PatientDiscoveryRequest = Static<typeof PatientDiscoveryRequestSchema>

export const PatientRepresentationSchema = Type.Object(
  {
    careContexts: Type.Optional(Type.Array(CareContextRepresentationSchema)),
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
      patient: Type.Object({ id: Type.Optional(Type.String({ examples: ['hinapatel79@ndhm'] })) }),
      requester: Type.Object({
        id: Type.Optional(Type.String({ examples: [100005] })),
        type: Type.Optional(Type.Union([Type.Literal('HIU'), Type.Literal('HIP')])),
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

export const PatientIdentificationResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    patient: Type.Optional(
      Type.Object({
        id: Type.String({ examples: ['hinapatel79@ndhm'] }),
        name: Type.String({ examples: ['Hina Patel'] }),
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
  { ref: 'PatientIdentificationResponse' },
)

export type PatientIdentificationResponse = Static<typeof PatientIdentificationResponseSchema>

export const PatientLinkReferenceRequestSchema = Type.Object(
  {
    patient: Type.Object({
      careContexts: Type.Array(CareContextSchema),
      id: Type.String({
        description: 'Identifier of patient at consent manager',
        examples: ['hinapatel79@ndhm'],
      }),
      referenceNumber: Type.String({ examples: ['TMH-PUID-001'] }),
    }),
    requestId: Type.String({ format: 'uuid' }),
    timestamp: TimestampSchemaSchema,
    transactionId: Type.String({ format: 'uuid' }),
  },
  { ref: 'PatientLinkReferenceRequest' },
)

export type PatientLinkReferenceRequest = Static<typeof PatientLinkReferenceRequestSchema>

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

export const PatientSMSNotifcationRequestSchema = Type.Object(
  {
    notification: Type.Object({
      careContextInfo: Type.String({
        description: 'Information about care context or visit for which the SMS is being sent.',
        examples: ['X-Ray on 22nd Dec'],
      }),
      deeplinkUrl: Type.Optional(
        Type.String({
          format: 'uri',
          description:
            "A link pointing to digital health records of the patient. PHR App's deeplink will be sent in SMS if this field is not provided.",
          examples: ['https://link.to.health.records/ (Optional)'],
        }),
      ),
      hip: Type.Object({
        id: Type.String({ description: 'Registered id of the HIP.', examples: ['HIP_001'] }),
        name: Type.Optional(
          Type.String({
            description:
              "Name of the HIP(Hospital). Hospital's name will be fetched from registry if not provided.",
            examples: ['Max Healthcare (Optional)'],
          }),
        ),
      }),
      phoneNo: Type.String({
        description: 'Phone number of the receiver with country code',
        examples: ['+91-9999999999'],
      }),
      receiverName: Type.Optional(
        Type.String({
          description:
            "Name of the reciever/patient. Receiver's name will not be sent if not provided.",
          examples: ['Ramesh Singh (Optional)'],
        }),
      ),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientSMSNotifcationRequest' },
)

export type PatientSMSNotifcationRequest = Static<typeof PatientSMSNotifcationRequestSchema>

export const PatientSMSNotifcationResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorSchema),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    resp: RequestReferenceSchema,
    status: Type.Optional(Type.Union([Type.Literal('ACKNOWLEDGED'), Type.Literal('ERRORED')])),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'PatientSMSNotifcationResponse' },
)

export type PatientSMSNotifcationResponse = Static<typeof PatientSMSNotifcationResponseSchema>

export const ServiceRoleSchema = Type.Union(
  [
    Type.Literal('HIP'),
    Type.Literal('HIU'),
    Type.Literal('HIP_AND_HIU'),
    Type.Literal('HEALTH_LOCKER'),
  ],
  { ref: 'ServiceRole' },
)

export type ServiceRole = Static<typeof ServiceRoleSchema>

export const ServiceProfileResponseSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    endpoints: Type.Optional(Type.Array(EndpointSchema)),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(ServiceRoleSchema),
  },
  { ref: 'ServiceProfileResponse' },
)

export type ServiceProfileResponse = Static<typeof ServiceProfileResponseSchema>

export const SessionRequestSchema = Type.Object(
  {
    clientId: Type.String(),
    clientSecret: Type.String(),
    grantType: Type.Union([Type.Literal('client_credentials'), Type.Literal('refresh_token')]),
    refreshToken: Type.Optional(Type.String()),
  },
  { ref: 'SessionRequest' },
)

export type SessionRequest = Static<typeof SessionRequestSchema>

export const SessionResponseSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        examples: [
          'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
        ],
      }),
    ),
    expiresIn: Type.Optional(Type.Integer({ description: 'In Minutes', examples: [1800] })),
    refreshExpiresIn: Type.Optional(Type.Integer({ description: 'In Minutes', examples: [1800] })),
    refreshToken: Type.Optional(
      Type.String({
        examples: [
          'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
        ],
      }),
    ),
    tokenType: Type.Optional(Type.String({ examples: ['bearer'] })),
  },
  { ref: 'SessionResponse' },
)

export type SessionResponse = Static<typeof SessionResponseSchema>

export const ShareProfileAcknowledgementSchema = Type.Object(
  {
    healthId: Type.String({ examples: ['<username>@<suffix>'] }),
    status: Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')]),
  },
  { ref: 'ShareProfileAcknowledgement' },
)

export type ShareProfileAcknowledgement = Static<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileRequestSchema = Type.Object(
  {
    patient: Type.Object({
      hipCode: Type.Optional(
        Type.String({
          description: 'additional details about HIP retrieved after scanning QR.',
          examples: ['12345 (CounterId)'],
        }),
      ),
      userDemographics: Type.Object({
        address: Type.Optional(PatientAddressSchema),
        dayOfBirth: Type.Optional(Type.Integer()),
        gender: PatientGenderSchema,
        healthId: Type.String({ examples: ['<username>@<suffix>'] }),
        healthIdNumber: Type.String({ examples: ['1111-1111-1111-11'] }),
        identifiers: Type.Optional(Type.Array(IdentifierSchema)),
        monthOfBirth: Type.Optional(Type.Integer()),
        name: Type.String({ examples: ['Jane Doe'] }),
        yearOfBirth: Type.Integer({ examples: [2000] }),
      }),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'ShareProfileRequest' },
)

export type ShareProfileRequest = Static<typeof ShareProfileRequestSchema>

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

export const SubscriptionStatusSchema = Type.Union(
  [Type.Literal('GRANTED'), Type.Literal('DENIED')],
  { ref: 'SubscriptionStatus' },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const SubscriptionApprovalNotificationSchema = Type.Object(
  {
    notification: Type.Object({
      status: SubscriptionStatusSchema,
      subscription: Type.Optional(HIUSubscriptionSchema),
      subscriptionRequestId: Type.Optional(
        Type.String({ examples: ['request id of the subscription'] }),
      ),
    }),
    requestId: Type.String({
      format: 'uuid',
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
    timestamp: TimestampSchemaSchema,
  },
  { ref: 'SubscriptionApprovalNotification' },
)

export type SubscriptionApprovalNotification = Static<typeof SubscriptionApprovalNotificationSchema>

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
export const XCMIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XHIPIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XHIUIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
