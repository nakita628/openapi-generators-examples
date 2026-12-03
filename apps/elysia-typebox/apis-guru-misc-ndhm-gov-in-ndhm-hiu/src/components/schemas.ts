import { t } from 'elysia'

export const TimestampSchemaSchema = t.Date({
  description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
})

export const PatientAuthPurposeSchema = t.UnionEnum(['LINK', 'KYC', 'KYC_AND_LINK'], {
  description: 'what is the purpose of user auth',
  default: undefined,
})

export const PatientAuthRequesterSchema = t.Object(
  { id: t.String({ example: 100005 }), type: t.UnionEnum(['HIP', 'HIU'], { default: undefined }) },
  { description: 'identification of requester' },
)

export const AccessTokenValiditySchema = t.Object({
  expiry: TimestampSchemaSchema,
  limit: t.Integer({
    maximum: 9007199254740991,
    example: '1',
    description: 'number of times, the token can be used',
  }),
  purpose: PatientAuthPurposeSchema,
  requester: PatientAuthRequesterSchema,
})

export const AuthConfirmIdentifierTypeSchema = t.Literal('MOBILE')

export const AuthConfirmIdentifierSchema = t.Object({
  type: AuthConfirmIdentifierTypeSchema,
  value: t.String({ example: '+919800083232' }),
})

export const AuthMetaSchema = t.Object({
  expiry: t.Optional(t.String({ example: '2019-12-30T12:01:55Z' })),
  hint: t.Optional(t.String()),
})

export const AuthenticationModeSchema = t.UnionEnum(
  ['MOBILE_OTP', 'DIRECT', 'DEMOGRAPHICS', 'AADHAAR_OTP'],
  {
    description:
      'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
    default: undefined,
  },
)

export const CareContextDefinitionSchema = t.Object({
  careContextReference: t.String({ example: 'Episode1' }),
  patientReference: t.String({ example: 'batman@tmh' }),
})

export const CertificateOrKeyGetSchemaSchema = t.Object({
  alg: t.Optional(t.String()),
  e: t.Optional(t.String()),
  kid: t.Optional(t.String()),
  kty: t.Optional(t.String()),
  n: t.Optional(t.String()),
  use: t.Optional(t.String()),
  x5c: t.Optional(t.Array(t.String({ description: 'A PKIX certificate [RFC5280]' }))),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
})

export const CertsSchema = t.Object({ keys: t.Optional(t.Array(CertificateOrKeyGetSchemaSchema)) })

export const ConsentAcknowledgementSchema = t.Object({
  consentId: t.String({ example: '<consent-artefact-id>' }),
  status: t.UnionEnum(['OK', 'UNKNOWN'], { default: undefined }),
})

export const ConsentArtefactReferenceSchema = t.Object({
  id: t.String({ example: '<consent-artefact-id>' }),
})

export const OrganizationRepresentationSchema = t.Object({ id: t.String() })

export const HITypeEnumSchema = t.UnionEnum(
  ['OPConsultation', 'Prescription', 'DischargeSummary', 'DiagnosticReport'],
  { default: undefined },
)

export const ConsentManagerPatientIDSchema = t.Object({
  id: t.String({ example: 'hinapatel@ndhm' }),
})

export const PermissionSchema = t.Object({
  accessMode: t.UnionEnum(['VIEW', 'STORE', 'QUERY', 'STREAM'], { default: undefined }),
  dataEraseAt: t.Date(),
  dateRange: t.Object({ from: t.Date(), to: t.Date() }),
  frequency: t.Object({
    repeats: t.Integer({ maximum: 9007199254740991 }),
    unit: t.UnionEnum(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR'], { default: undefined }),
    value: t.Integer({ maximum: 9007199254740991 }),
  }),
})

export const UsePurposeSchema = t.Object({
  code: t.String({ description: 'From the fixed set, documented at refUri' }),
  refUri: t.Optional(t.String({ format: 'uri' })),
  text: t.String(),
})

export const RequesterSchema = t.Object({
  identifier: t.Optional(
    t.Object({
      system: t.Optional(t.String({ example: 'https://www.mciindia.org' })),
      type: t.String({ example: 'REGNO' }),
      value: t.String({ example: 'MH1001' }),
    }),
  ),
  name: t.String({ example: 'Dr. Manju' }),
})

export const ConsentStatusSchema = t.UnionEnum(
  ['GRANTED', 'EXPIRED', 'DENIED', 'REQUESTED', 'REVOKED'],
  { default: undefined },
)

export const ErrorSchema = t.Object({
  code: t.UnionEnum([1000, 10001], { default: undefined }),
  message: t.String(),
})

export const RequestReferenceSchema = t.Object({
  requestId: t.String({ format: 'uuid', description: 'the requestId that was passed' }),
})

export const ConsentArtefactResponseSchema = t.Object({
  consent: t.Optional(
    t.Object({
      consentDetail: t.Object({
        careContexts: t.Array(
          t.Object({
            careContextReference: t.String({ example: 'Episode1' }),
            patientReference: t.String({ example: 'hinapatel79@hospital' }),
          }),
        ),
        consentId: t.String({ format: 'uuid' }),
        consentManager: t.Intersect([OrganizationRepresentationSchema, t.Unknown()]),
        createdAt: t.Date(),
        hiTypes: t.Array(HITypeEnumSchema),
        hip: t.Intersect([OrganizationRepresentationSchema, t.Unknown()]),
        hiu: t.Intersect([OrganizationRepresentationSchema, t.Unknown()]),
        patient: ConsentManagerPatientIDSchema,
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        requester: RequesterSchema,
        schemaVersion: t.Optional(t.String()),
      }),
      signature: t.String({
        example: 'Signature of CM as defined in W3C standards; Base64 encoded',
      }),
      status: ConsentStatusSchema,
    }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const ConsentFetchRequestSchema = t.Object({
  consentId: t.String(),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const ConsentRequestSchema = t.Object({
  consent: t.Object({
    careContexts: t.Optional(t.Array(CareContextDefinitionSchema)),
    hiTypes: t.Array(HITypeEnumSchema),
    hip: t.Optional(t.Intersect([OrganizationRepresentationSchema, t.Unknown()])),
    hiu: t.Intersect([OrganizationRepresentationSchema, t.Unknown()]),
    patient: t.Intersect([ConsentManagerPatientIDSchema, t.Unknown()]),
    permission: PermissionSchema,
    purpose: UsePurposeSchema,
    requester: RequesterSchema,
  }),
  requestId: t.String({
    format: 'uuid',
    example: '499a5a4a-7dda-4f20-9b67-e24589627061',
    description: 'a nonce, unique for each HTTP request.',
  }),
  timestamp: TimestampSchemaSchema,
})

export const ConsentRequestInitResponseSchema = t.Object({
  consentRequest: t.Optional(
    t.Object({
      id: t.String({
        format: 'uuid',
        example: 'f29f0e59-8388-4698-9fe6-05db67aeac46',
        description: 'id of the consent-request created',
      }),
    }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const ConsentRequestStatusRequestSchema = t.Object({
  consentRequestId: t.String(),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const EntryContentSchema = t.Object({
  careContextReference: t.String({
    example: 'RVH1008',
    description: 'care context reference number.',
  }),
  checksum: t.String({ description: 'Md5 checksum of the content before encryption' }),
  content: t.String({
    example: 'Encrypted content of data packaged in FHIR bundle',
    description: 'Encrypted content',
  }),
  media: t.Literal('application/fhir+json', { description: 'mimetype of the content.' }),
})

export const EntryLinkSchema = t.Object({
  careContextReference: t.String({
    example: 'NCC1701',
    description: 'care context reference number.',
  }),
  checksum: t.String({ description: 'Md5 checksum of the content before encryption' }),
  link: t.String({
    example: 'https://data-from.net/sa2321afaf12e13',
    description: 'Encrypted content',
  }),
  media: t.Literal('application/fhir+json', { description: 'mimetype of the content.' }),
})

export const KeyObjectSchema = t.Object({
  expiry: t.Date(),
  keyValue: t.String(),
  parameters: t.String({ example: 'Curve25519/32byte random key' }),
})

export const KeyMaterialSchema = t.Object({
  cryptoAlg: t.String({ example: 'ECDH' }),
  curve: t.String({ example: 'Curve25519' }),
  dhPublicKey: KeyObjectSchema,
  nonce: t.String({ example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }),
})

export const DataNotificationSchema = t.Object({
  entries: t.Array(t.Union([EntryContentSchema, EntryLinkSchema])),
  keyMaterial: KeyMaterialSchema,
  pageCount: t.Integer({ maximum: 9007199254740991, description: 'Total number of pages.' }),
  pageNumber: t.Integer({ maximum: 9007199254740991, description: 'Current page number.' }),
  transactionId: t.String({
    format: 'uuid',
    description: 'Transaction Id issued when data requested.',
  }),
})

export const DateRangeSchema = t.Object({ from: t.Date(), to: t.Date() })

export const ErrorResponseSchema = t.Object({ error: t.Optional(ErrorSchema) })

export const EventCategoryDetailSchema = t.Object({
  careContext: CareContextDefinitionSchema,
  hiTypes: t.Array(HITypeEnumSchema),
})

export const ConsentSchema = t.Object({ id: t.String() })

export const UuidSchemaSchema = t.String({
  format: 'uuid',
  example: 'a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d',
})

export const HIRequestSchema = t.Object({
  hiRequest: t.Object({
    consent: ConsentSchema,
    dataPushUrl: t.String(),
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
})

export const HIUConsentNotificationEventSchema = t.Object({
  notification: t.Object({
    consentArtefacts: t.Optional(
      t.Array(ConsentArtefactReferenceSchema, {
        description:
          'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
      }),
    ),
    consentRequestId: t.String({ example: '<consent-request-id>' }),
    status: ConsentStatusSchema,
  }),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const HIUConsentNotificationResponseSchema = t.Object({
  acknowledgement: t.Optional(t.Array(ConsentAcknowledgementSchema)),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const HIUConsentRequestStatusSchema = t.Object({
  consentRequest: t.Optional(
    t.Object({
      consentArtefacts: t.Array(ConsentArtefactReferenceSchema),
      id: t.String({ example: '<consent-request-id>' }),
      status: ConsentStatusSchema,
    }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const HIUHealthInformationRequestResponseSchema = t.Object({
  error: t.Optional(ErrorSchema),
  hiRequest: t.Optional(
    t.Object({
      sessionStatus: t.UnionEnum(['REQUESTED', 'ACKNOWLEDGED'], { default: undefined }),
      transactionId: UuidSchemaSchema,
    }),
  ),
  requestId: UuidSchemaSchema,
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const SubscriptionCategorySchema = t.Literal('LINK')

export const SubscriptionPeriodSchema = t.Object({ from: t.Date(), to: t.Date() })

export const HIUSubscriptionContextSchema = t.Object({
  categories: t.Array(SubscriptionCategorySchema),
  hip: t.Optional(OrganizationRepresentationSchema),
  period: SubscriptionPeriodSchema,
})

export const HIUSubscriptionSchema = t.Object({
  hiu: OrganizationRepresentationSchema,
  id: t.String({ example: 'subscription Id' }),
  patient: ConsentManagerPatientIDSchema,
  sources: t.Array(HIUSubscriptionContextSchema),
})

export const HIUSubscriptionEventContentSchema = t.Object({
  context: t.Array(EventCategoryDetailSchema),
  hip: OrganizationRepresentationSchema,
  patient: ConsentManagerPatientIDSchema,
})

export const HIUSubscriptionNotificationSchema = t.Object({
  event: t.Object({
    category: SubscriptionCategorySchema,
    content: HIUSubscriptionEventContentSchema,
    id: UuidSchemaSchema,
    published: TimestampSchemaSchema,
    subscriptionId: t.String({ example: 'subscription Id' }),
  }),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const HIUSubscriptionNotificationAcknowledgmentSchema = t.Object({
  acknowledgement: t.Optional(
    t.Object({ eventId: t.String({ example: 'subscription event Id' }), status: t.Literal('OK') }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = t.Object({
  acknowledgement: t.Optional(
    t.Object({
      status: t.Literal('OK'),
      subscriptionRequestId: t.String({ example: 'subscription Id' }),
    }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const HIUSubscriptionRequestReceiptSchema = t.Object({
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  subscriptionRequest: t.Optional(
    t.Object({
      id: t.String({
        format: 'uuid',
        example: 'f29f0e59-8388-4698-9fe6-05db67aeac46',
        description: 'id of the consent-request created',
      }),
    }),
  ),
  timestamp: TimestampSchemaSchema,
})

export const HealthInformationNotificationSchema = t.Object({
  notification: t.Object({
    consentId: UuidSchemaSchema,
    doneAt: t.Date(),
    notifier: t.Object({
      id: t.String({ example: 'tmh' }),
      type: t.UnionEnum(['HIU', 'HIP'], { default: undefined }),
    }),
    statusNotification: t.Object({
      hipId: t.String({ example: 'max' }),
      sessionStatus: t.UnionEnum(['TRANSFERRED', 'FAILED'], { default: undefined }),
      statusResponses: t.Optional(
        t.Array(
          t.Object({
            careContextReference: t.String(),
            description: t.Optional(t.String()),
            hiStatus: t.UnionEnum(['DELIVERED', 'OK', 'ERRORED'], {
              example: 'OK',
              default: undefined,
            }),
          }),
        ),
      ),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: t.String({
    format: 'uuid',
    example: '499a5a4a-7dda-4f20-9b67-e24589627061',
    description: 'a nonce, unique for each HTTP request.',
  }),
  timestamp: TimestampSchemaSchema,
})

export const HeartbeatResponseSchema = t.Object({
  error: t.Optional(ErrorSchema),
  status: t.UnionEnum(['UP', 'DOWN'], { default: undefined }),
  timestamp: TimestampSchemaSchema,
})

export const IdentifierTypeSchema = t.UnionEnum(
  ['MOBILE', 'MR', 'NDHM_HEALTH_NUMBER', 'HEALTH_ID'],
  { default: undefined },
)

export const IdentifierSchema = t.Object({
  type: t.Optional(IdentifierTypeSchema),
  value: t.Optional(t.String({ example: '+919800083232' })),
})

export const OpenIdConfigurationSchema = t.Object({
  jwks_uri: t.Optional(t.String({ format: 'uri', example: 'https://ncg-gateway/certs' })),
})

export const PatientAddressSchema = t.Object({
  district: t.Optional(t.String()),
  line: t.Optional(t.String()),
  pincode: t.Optional(t.String()),
  state: t.Optional(t.String()),
})

export const PatientGenderSchema = t.UnionEnum(['M', 'F', 'O', 'U'], { default: undefined })

export const PatientDemographicSchema = t.Object(
  {
    dateOfBirth: t.String({
      example: '1972-02-29',
      description: 'date of birth in YYYY-MM-DD format.',
    }),
    gender: PatientGenderSchema,
    identifier: t.Optional(AuthConfirmIdentifierSchema),
    name: t.String({ example: 'janki das' }),
  },
  {
    description:
      'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
  },
)

export const PatientAuthConfirmRequestSchema = t.Object({
  credential: t.Object(
    { authCode: t.Optional(t.String()), demographic: t.Optional(PatientDemographicSchema) },
    {
      description:
        'note, demographic details are only required for demographic auth at this point.',
    },
  ),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
  transactionId: t.String(),
})

export const PatientDemographicResponseSchema = t.Object({
  address: t.Optional(PatientAddressSchema),
  gender: PatientGenderSchema,
  id: t.String({
    example: '<patient-id>@<consent-manager-id>',
    description: 'PHR Identifier of patient at consent manager',
  }),
  identifiers: t.Optional(t.Array(IdentifierSchema)),
  name: t.String({ example: 'Hina Patel' }),
  yearOfBirth: t.Integer({ maximum: 9007199254740991, example: 2000 }),
})

export const PatientAuthConfirmResponseSchema = t.Object({
  auth: t.Optional(
    t.Object(
      {
        accessToken: t.Optional(
          t.String({ description: 'access token for initialization of subsequent action.' }),
        ),
        patient: t.Optional(PatientDemographicResponseSchema),
        validity: t.Optional(AccessTokenValiditySchema),
      },
      {
        description:
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      },
    ),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const PatientAuthInitRequestSchema = t.Object({
  query: t.Object({
    authMode: t.Optional(AuthenticationModeSchema),
    id: t.String({
      example: 'hinapatel@ndhm',
      description: 'id  of the patient understood by the CM',
    }),
    purpose: PatientAuthPurposeSchema,
    requester: t.Object(
      {
        id: t.String({ example: 100005 }),
        type: t.UnionEnum(['HIP', 'HIU'], { default: undefined }),
      },
      { description: 'identification of requester' },
    ),
  }),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const PatientAuthInitResponseSchema = t.Object({
  auth: t.Optional(
    t.Object({
      meta: t.Optional(AuthMetaSchema),
      mode: AuthenticationModeSchema,
      transactionId: t.String(),
    }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const PatientAuthModeQueryRequestSchema = t.Object({
  query: t.Object({
    id: t.String({ example: 'hinapatel79@ndhm' }),
    purpose: PatientAuthPurposeSchema,
    requester: t.Object({
      id: t.String({ example: '100005' }),
      type: t.UnionEnum(['HIP', 'HIU'], { default: undefined }),
    }),
  }),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const PatientAuthModeQueryResponseSchema = t.Object({
  auth: t.Optional(
    t.Object({ modes: t.Array(AuthenticationModeSchema), purpose: PatientAuthPurposeSchema }),
  ),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const PatientAuthNotificationSchema = t.Object({
  auth: t.Optional(
    t.Object(
      {
        accessToken: t.Optional(
          t.String({ description: 'access token for initialization of subsequent action.' }),
        ),
        patient: t.Optional(PatientDemographicResponseSchema),
        status: t.UnionEnum(['GRANTED', 'DENIED'], { default: undefined }),
        transactionId: t.String({ description: 'transaction id for auth session' }),
        validity: t.Optional(AccessTokenValiditySchema),
      },
      {
        description:
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      },
    ),
  ),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const PatientAuthNotificationAcknowledgementSchema = t.Object({
  acknowledgement: t.Optional(t.Object({ status: t.Literal('OK') })),
  error: t.Optional(ErrorSchema),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const PatientIdentificationRequestSchema = t.Object({
  query: t.Object({
    patient: t.Object({ id: t.String({ example: 'hinapatel79@ndhm' }) }),
    requester: t.Object({
      id: t.String({ example: 100005 }),
      type: t.UnionEnum(['HIU', 'HIP'], { default: undefined }),
    }),
  }),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const PatientIdentificationResponseSchema = t.Object({
  error: t.Optional(ErrorSchema),
  patient: t.Optional(
    t.Object({
      id: t.String({ example: 'hinapatel79@ndhm' }),
      name: t.String({ example: 'Hina Patel' }),
    }),
  ),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export const SessionRequestSchema = t.Object({ clientId: t.String(), clientSecret: t.String() })

export const SessionResponseSchema = t.Object({
  accessToken: t.Optional(
    t.String({
      example:
        'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
    }),
  ),
  expiresIn: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1800, description: 'In Minutes' }),
  ),
  refreshExpiresIn: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1800, description: 'In Minutes' }),
  ),
  refreshToken: t.Optional(
    t.String({
      example:
        'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
    }),
  ),
  tokenType: t.Optional(t.String({ example: 'bearer' })),
})

export const SubscriptionStatusSchema = t.UnionEnum(['GRANTED', 'DENIED'], { default: undefined })

export const SubscriptionApprovalNotificationSchema = t.Object({
  notification: t.Object({
    status: SubscriptionStatusSchema,
    subscription: t.Optional(HIUSubscriptionSchema),
    subscriptionRequestId: t.Optional(t.String({ example: 'request id of the subscription' })),
  }),
  requestId: t.String({
    format: 'uuid',
    example: '5f7a535d-a3fd-416b-b069-c97d021fbacd',
    description: 'a nonce, unique for each HTTP request',
  }),
  timestamp: TimestampSchemaSchema,
})

export const SubscriptionRequestSchema = t.Object({
  requestId: t.String({
    format: 'uuid',
    example: '499a5a4a-7dda-4f20-9b67-e24589627061',
    description: 'a nonce, unique for each HTTP request.',
  }),
  subscription: t.Object({
    categories: t.Array(SubscriptionCategorySchema),
    hips: t.Optional(t.Array(OrganizationRepresentationSchema)),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
})
