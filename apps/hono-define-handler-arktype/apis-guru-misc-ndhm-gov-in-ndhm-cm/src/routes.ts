import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthConfirmIdentifierTypeSchema = type("'MOBILE'")

export type AuthConfirmIdentifierType = typeof AuthConfirmIdentifierTypeSchema.infer

export const AuthConfirmIdentifierSchema = type({
  type: AuthConfirmIdentifierTypeSchema,
  value: 'string',
})

export type AuthConfirmIdentifier = typeof AuthConfirmIdentifierSchema.infer

export const AuthenticationModeSchema = type(
  "'MOBILE_OTP' | 'DIRECT' | 'DEMOGRAPHICS' | 'AADHAAR_OTP'",
).describe(
  'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
)

export type AuthenticationMode = typeof AuthenticationModeSchema.infer

export const CareContextDefinitionSchema = type({
  careContextReference: 'string',
  patientReference: 'string',
})

export type CareContextDefinition = typeof CareContextDefinitionSchema.infer

export const CareContextRepresentationSchema = type({
  display: 'string',
  referenceNumber: 'string',
})

export type CareContextRepresentation = typeof CareContextRepresentationSchema.infer

export const ConsentAcknowledgementSchema = type({
  consentId: 'string',
  status: "'OK' | 'UNKNOWN'",
})

export type ConsentAcknowledgement = typeof ConsentAcknowledgementSchema.infer

export const TimestampSchemaSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ')

export type TimestampSchema = typeof TimestampSchemaSchema.infer

export const ConsentFetchRequestSchema = type({
  consentId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type ConsentFetchRequest = typeof ConsentFetchRequestSchema.infer

export const ConsentManagerPatientIDSchema = type({ id: 'string' })

export type ConsentManagerPatientID = typeof ConsentManagerPatientIDSchema.infer

export const HITypeEnumSchema = type(
  "'OPConsultation' | 'Prescription' | 'DischargeSummary' | 'DiagnosticReport'",
)

export type HITypeEnum = typeof HITypeEnumSchema.infer

export const OrganizationRepresentationSchema = type({ id: 'string' })

export type OrganizationRepresentation = typeof OrganizationRepresentationSchema.infer

export const PermissionSchema = type({
  accessMode: "'VIEW' | 'STORE' | 'QUERY' | 'STREAM'",
  dataEraseAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateRange: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    to: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  frequency: type({
    'repeats?': 'number.integer',
    'unit?': "'HOUR' | 'WEEK' | 'DAY' | 'MONTH' | 'YEAR'",
    'value?': 'number.integer',
  }),
})

export type Permission = typeof PermissionSchema.infer

export const UsePurposeSchema = type({
  code: type('string').describe('From the fixed set, documented at refUri'),
  'refUri?': 'string.url',
  text: 'string',
})

export type UsePurpose = typeof UsePurposeSchema.infer

export const RequesterSchema = type({
  'identifier?': type({ 'system?': 'string', type: 'string', value: 'string' }),
  name: 'string',
})

export type Requester = typeof RequesterSchema.infer

export const ConsentRequestSchema = type({
  consent: type({
    'careContexts?': type(CareContextDefinitionSchema).array(),
    hiTypes: type(HITypeEnumSchema).array(),
    'hip?': type(OrganizationRepresentationSchema).and('unknown'),
    hiu: type(OrganizationRepresentationSchema).and('unknown'),
    patient: type(ConsentManagerPatientIDSchema).and('unknown'),
    permission: PermissionSchema,
    purpose: UsePurposeSchema,
    requester: RequesterSchema,
    consentNotificationUrl: 'unknown',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequest = typeof ConsentRequestSchema.infer

export const ConsentRequestStatusRequestSchema = type({
  consentRequestId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestStatusRequest = typeof ConsentRequestStatusRequestSchema.infer

export const DateRangeSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DateRange = typeof DateRangeSchema.infer

export const ErrorSchema = type({ code: '1000 | 10001', message: 'string' })

export type Error = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ 'error?': ErrorSchema })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const RequestReferenceSchema = type({
  requestId: type('string.uuid').describe('the requestId that was passed'),
})

export type RequestReference = typeof RequestReferenceSchema.infer

export const HIPConsentNotificationResponseSchema = type({
  'acknowledgement?': ConsentAcknowledgementSchema,
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPConsentNotificationResponse = typeof HIPConsentNotificationResponseSchema.infer

export const HIPHealthInformationRequestAcknowledgementSchema = type({
  'error?': ErrorSchema,
  'hiRequest?': type({ sessionStatus: "'ACKNOWLEDGED'", transactionId: 'string.uuid' }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPHealthInformationRequestAcknowledgement =
  typeof HIPHealthInformationRequestAcknowledgementSchema.infer

export const ConsentSchema = type({ id: 'string' })

export type Consent = typeof ConsentSchema.infer

export const KeyObjectSchema = type({
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  keyValue: 'string',
  parameters: 'string',
})

export type KeyObject = typeof KeyObjectSchema.infer

export const KeyMaterialSchema = type({
  cryptoAlg: 'string',
  curve: 'string',
  dhPublicKey: KeyObjectSchema,
  nonce: 'string',
})

export type KeyMaterial = typeof KeyMaterialSchema.infer

export const UuidSchemaSchema = type('string.uuid')

export type UuidSchema = typeof UuidSchemaSchema.infer

export const HIRequestSchema = type({
  hiRequest: type({
    consent: ConsentSchema,
    dataPushUrl: 'string',
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIRequest = typeof HIRequestSchema.infer

export const HIUConsentNotificationResponseSchema = type({
  'acknowledgement?': type(ConsentAcknowledgementSchema).array(),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationResponse = typeof HIUConsentNotificationResponseSchema.infer

export const HIUSubscriptionNotificationAcknowledgmentSchema = type({
  'acknowledgement?': type({ eventId: 'string', status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotificationAcknowledgment =
  typeof HIUSubscriptionNotificationAcknowledgmentSchema.infer

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'", subscriptionRequestId: 'string' }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestNotificationAcknowledgement =
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema.infer

export const HealthInformationNotificationSchema = type({
  notification: type({
    consentId: UuidSchemaSchema,
    doneAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    notifier: type({ id: 'string', type: "'HIU' | 'HIP'" }),
    statusNotification: type({
      hipId: 'string',
      sessionStatus: "'TRANSFERRED' | 'FAILED'",
      'statusResponses?': type(
        type({
          careContextReference: 'string',
          'description?': 'string',
          hiStatus: "'DELIVERED' | 'OK' | 'ERRORED'",
        }),
      ).array(),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  timestamp: TimestampSchemaSchema,
})

export type HealthInformationNotification = typeof HealthInformationNotificationSchema.infer

export const HeartbeatResponseSchema = type({
  'error?': ErrorSchema,
  'status?': "'UP' | 'DOWN'",
  'timestamp?': TimestampSchemaSchema,
})

export type HeartbeatResponse = typeof HeartbeatResponseSchema.infer

export const IdentifierTypeSchema = type("'MOBILE' | 'MR'")

export type IdentifierType = typeof IdentifierTypeSchema.infer

export const IdentifierSchema = type({ type: IdentifierTypeSchema, value: 'string' })

export type Identifier = typeof IdentifierSchema.infer

export const MetaSchema = type({
  'communicationExpiry?': 'string',
  'communicationHint?': 'string',
  communicationMedium: "'MOBILE' | 'EMAIL'",
})

export type Meta = typeof MetaSchema.infer

export const PatientGenderSchema = type("'M' | 'F' | 'O' | 'U'")

export type PatientGender = typeof PatientGenderSchema.infer

export const PatientDemographicSchema = type({
  dateOfBirth: type('string').describe('date of birth in YYYY-MM-DD format.'),
  gender: PatientGenderSchema,
  'identifier?': AuthConfirmIdentifierSchema,
  name: 'string',
}).describe('Demographic details must be same as registered')

export type PatientDemographic = typeof PatientDemographicSchema.infer

export const PatientAuthConfirmRequestSchema = type({
  credential: type({ 'authCode?': 'string', 'demographic?': PatientDemographicSchema }).describe(
    'note, demographic details are only required for demographic verfication.',
  ),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
  transactionId: 'string',
})

export type PatientAuthConfirmRequest = typeof PatientAuthConfirmRequestSchema.infer

export const PatientAuthPurposeSchema = type("'LINK' | 'KYC' | 'KYC_AND_LINK'").describe(
  'what is the purpose of user auth',
)

export type PatientAuthPurpose = typeof PatientAuthPurposeSchema.infer

export const PatientAuthRequesterSchema = type({ id: 'string', type: "'HIP' | 'HIU'" }).describe(
  'identification of requester',
)

export type PatientAuthRequester = typeof PatientAuthRequesterSchema.infer

export const PatientAuthInitRequestSchema = type({
  query: type({
    'authMode?': AuthenticationModeSchema,
    id: type('string').describe('id  of the patient understood by the CM'),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitRequest = typeof PatientAuthInitRequestSchema.infer

export const PatientAuthModeQueryRequestSchema = type({
  query: type({
    id: 'string',
    purpose: PatientAuthPurposeSchema,
    requester: type({ id: 'string', type: "'HIP' | 'HIU'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryRequest = typeof PatientAuthModeQueryRequestSchema.infer

export const PatientAuthNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthNotificationAcknowledgement =
  typeof PatientAuthNotificationAcknowledgementSchema.infer

export const PatientCareContextLinkSchema = type({
  accessToken: type('string').describe(
    'AccessToken fetched in the user auth process for the purpose specified',
  ),
  patient: type({
    careContexts: type(CareContextRepresentationSchema).array(),
    display: 'string',
    referenceNumber: type('string').describe('patient reference id at HIP'),
  }),
})

export type PatientCareContextLink = typeof PatientCareContextLinkSchema.infer

export const PatientCareContextLinkRequestSchema = type({
  link: PatientCareContextLinkSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientCareContextLinkRequest = typeof PatientCareContextLinkRequestSchema.infer

export const PatientRepresentationSchema = type({
  careContexts: type(CareContextRepresentationSchema).array(),
  display: 'string',
  'matchedBy?': type(IdentifierTypeSchema).array(),
  referenceNumber: 'string',
})

export type PatientRepresentation = typeof PatientRepresentationSchema.infer

export const PatientDiscoveryResultSchema = type({
  'error?': ErrorSchema,
  'patient?': PatientRepresentationSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: 'string.uuid',
})

export type PatientDiscoveryResult = typeof PatientDiscoveryResultSchema.infer

export const PatientIdentificationRequestSchema = type({
  query: type({
    patient: type({ id: 'string' }),
    requester: type({ id: 'string', type: "'HIU' | 'HIP'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationRequest = typeof PatientIdentificationRequestSchema.infer

export const PatientLinkReferenceResultSchema = type({
  'error?': ErrorSchema,
  'link?': type({
    authenticationType: "'DIRECT' | 'MEDIATED'",
    'meta?': MetaSchema,
    referenceNumber: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type PatientLinkReferenceResult = typeof PatientLinkReferenceResultSchema.infer

export const PatientLinkResultSchema = type({
  'error?': ErrorSchema,
  'patient?': type({
    careContexts: type(CareContextRepresentationSchema).array(),
    display: 'string',
    referenceNumber: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientLinkResult = typeof PatientLinkResultSchema.infer

export const ShareProfileAcknowledgementSchema = type({
  healthId: 'string',
  status: "'SUCCESS' | 'FAILURE'",
})

export type ShareProfileAcknowledgement = typeof ShareProfileAcknowledgementSchema.infer

export const ShareProfileResultSchema = type({
  acknowledgement: ShareProfileAcknowledgementSchema,
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ShareProfileResult = typeof ShareProfileResultSchema.infer

export const SubscriptionCategorySchema = type("'LINK'")

export type SubscriptionCategory = typeof SubscriptionCategorySchema.infer

export const SubscriptionPeriodSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SubscriptionPeriod = typeof SubscriptionPeriodSchema.infer

export const SubscriptionRequestSchema = type({
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  subscription: type({
    categories: type(SubscriptionCategorySchema).array(),
    'hips?': type(OrganizationRepresentationSchema).array(),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionRequest = typeof SubscriptionRequestSchema.infer

export const ConsentIdParamsSchema = type('string.uuid')
export const ConsentRequestIdParamsSchema = type('string.uuid')
export const LinkRefNumberParamsSchema = UuidSchemaSchema
export const AuthorizationParamsSchema = type('string')

export const postV05CareContextsOnDiscoverHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientDiscoveryResultSchema['~standard'] },
})

export const postV05ConsentRequestsInitHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ConsentRequestSchema['~standard'] },
})

export const postV05ConsentRequestsStatusHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ConsentRequestStatusRequestSchema['~standard'] },
})

export const postV05ConsentsFetchHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ConsentFetchRequestSchema['~standard'] },
})

export const postV05ConsentsHipOnNotifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HIPConsentNotificationResponseSchema['~standard'] },
})

export const postV05ConsentsHiuOnNotifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HIUConsentNotificationResponseSchema['~standard'] },
})

export const postV05HealthInformationNotifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HealthInformationNotificationSchema['~standard'] },
})

export const postV05HealthInformationOnRequestHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HIPHealthInformationRequestAcknowledgementSchema['~standard'] },
})

export const postV05HealthInformationRequestHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HIRequestSchema['~standard'] },
})

export const getV05HeartbeatHandler = defineHandler({
  response: { '~standard': HeartbeatResponseSchema['~standard'] },
})

export const postV05LinksLinkAddContextsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientCareContextLinkRequestSchema['~standard'] },
})

export const postV05LinksLinkOnConfirmHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientLinkResultSchema['~standard'] },
})

export const postV05LinksLinkOnInitHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientLinkReferenceResultSchema['~standard'] },
})

export const postV05PatientsFindHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientIdentificationRequestSchema['~standard'] },
})

export const postV05PatientsProfileOnShareHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ShareProfileResultSchema['~standard'] },
})

export const postV05SubscriptionRequestsCmInitHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': SubscriptionRequestSchema['~standard'] },
})

export const postV05SubscriptionRequestsHiuOnNotifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HIUSubscriptionRequestNotificationAcknowledgementSchema['~standard'] },
})

export const postV05SubscriptionsHiuOnNotifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': HIUSubscriptionNotificationAcknowledgmentSchema['~standard'] },
})

export const postV05UsersAuthConfirmHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientAuthConfirmRequestSchema['~standard'] },
})

export const postV05UsersAuthFetchModesHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientAuthModeQueryRequestSchema['~standard'] },
})

export const postV05UsersAuthInitHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientAuthInitRequestSchema['~standard'] },
})

export const postV05UsersAuthOnNotifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': PatientAuthNotificationAcknowledgementSchema['~standard'] },
})
