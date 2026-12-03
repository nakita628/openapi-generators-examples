import { Elysia, t } from 'elysia'
import {
  AuthConfirmIdentifierSchema,
  AuthConfirmIdentifierTypeSchema,
  AuthenticationModeSchema,
  CareContextDefinitionSchema,
  CareContextRepresentationSchema,
  ConsentAcknowledgementSchema,
  ConsentFetchRequestSchema,
  ConsentManagerPatientIDSchema,
  ConsentRequestSchema,
  ConsentRequestStatusRequestSchema,
  DateRangeSchema,
  ErrorSchema,
  ErrorResponseSchema,
  HIPConsentNotificationResponseSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
  HIRequestSchema,
  HITypeEnumSchema,
  HIUConsentNotificationResponseSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HealthInformationNotificationSchema,
  HeartbeatResponseSchema,
  IdentifierTypeSchema,
  KeyObjectSchema,
  MetaSchema,
  OrganizationRepresentationSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthInitRequestSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientAuthPurposeSchema,
  PatientAuthRequesterSchema,
  PatientCareContextLinkSchema,
  PatientCareContextLinkRequestSchema,
  PatientDemographicSchema,
  PatientDiscoveryResultSchema,
  PatientGenderSchema,
  PatientIdentificationRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  PatientRepresentationSchema,
  PermissionSchema,
  RequestReferenceSchema,
  RequesterSchema,
  ShareProfileAcknowledgementSchema,
  ShareProfileResultSchema,
  SubscriptionCategorySchema,
  SubscriptionPeriodSchema,
  SubscriptionRequestSchema,
  TimestampSchemaSchema,
  UsePurposeSchema,
  UuidSchemaSchema,
  ConsentSchema,
  KeyMaterialSchema,
} from '../../components/schemas'
import { V05Model } from './model'

export const v05 = new Elysia()
  .model({
    AuthConfirmIdentifier: AuthConfirmIdentifierSchema,
    AuthConfirmIdentifierType: AuthConfirmIdentifierTypeSchema,
    AuthenticationMode: AuthenticationModeSchema,
    CareContextDefinition: CareContextDefinitionSchema,
    CareContextRepresentation: CareContextRepresentationSchema,
    ConsentAcknowledgement: ConsentAcknowledgementSchema,
    ConsentFetchRequest: ConsentFetchRequestSchema,
    ConsentManagerPatientID: ConsentManagerPatientIDSchema,
    ConsentRequest: ConsentRequestSchema,
    ConsentRequestStatusRequest: ConsentRequestStatusRequestSchema,
    DateRange: DateRangeSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    HIPConsentNotificationResponse: HIPConsentNotificationResponseSchema,
    HIPHealthInformationRequestAcknowledgement: HIPHealthInformationRequestAcknowledgementSchema,
    HIRequest: HIRequestSchema,
    HITypeEnum: HITypeEnumSchema,
    HIUConsentNotificationResponse: HIUConsentNotificationResponseSchema,
    HIUSubscriptionNotificationAcknowledgment: HIUSubscriptionNotificationAcknowledgmentSchema,
    HIUSubscriptionRequestNotificationAcknowledgement:
      HIUSubscriptionRequestNotificationAcknowledgementSchema,
    HealthInformationNotification: HealthInformationNotificationSchema,
    HeartbeatResponse: HeartbeatResponseSchema,
    IdentifierType: IdentifierTypeSchema,
    KeyObject: KeyObjectSchema,
    Meta: MetaSchema,
    OrganizationRepresentation: OrganizationRepresentationSchema,
    PatientAuthConfirmRequest: PatientAuthConfirmRequestSchema,
    PatientAuthInitRequest: PatientAuthInitRequestSchema,
    PatientAuthModeQueryRequest: PatientAuthModeQueryRequestSchema,
    PatientAuthNotificationAcknowledgement: PatientAuthNotificationAcknowledgementSchema,
    PatientAuthPurpose: PatientAuthPurposeSchema,
    PatientAuthRequester: PatientAuthRequesterSchema,
    PatientCareContextLink: PatientCareContextLinkSchema,
    PatientCareContextLinkRequest: PatientCareContextLinkRequestSchema,
    PatientDemographic: PatientDemographicSchema,
    PatientDiscoveryResult: PatientDiscoveryResultSchema,
    PatientGender: PatientGenderSchema,
    PatientIdentificationRequest: PatientIdentificationRequestSchema,
    PatientLinkReferenceResult: PatientLinkReferenceResultSchema,
    PatientLinkResult: PatientLinkResultSchema,
    PatientRepresentation: PatientRepresentationSchema,
    Permission: PermissionSchema,
    RequestReference: RequestReferenceSchema,
    Requester: RequesterSchema,
    ShareProfileAcknowledgement: ShareProfileAcknowledgementSchema,
    ShareProfileResult: ShareProfileResultSchema,
    SubscriptionCategory: SubscriptionCategorySchema,
    SubscriptionPeriod: SubscriptionPeriodSchema,
    SubscriptionRequest: SubscriptionRequestSchema,
    TimestampSchema: TimestampSchemaSchema,
    UsePurpose: UsePurposeSchema,
    UuidSchema: UuidSchemaSchema,
    Consent: ConsentSchema,
    KeyMaterial: KeyMaterialSchema,
  })
  .post('/v0.5/care-contexts/on-discover', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05CareContextsOnDiscoverHeaders,
    body: 'PatientDiscoveryResult',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['discovery'],
      summary: "Response to patient's account discovery request",
      description:
        'Result of patient care-context discovery request at HIP end. If a matching patient found with zero or more care contexts associated, it is specified as result attribute. If the prior discovery request, resulted in errors then it is specified in the error attribute. Reasons of errors can be \n  1. **more than one definitive match for the given request** \n  2. **no verified identifer was specified**\n',
      operationId: 'postV0.5CareContextsOnDiscover',
    },
  })
  .post('/v0.5/consent-requests/init', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05ConsentRequestsInitHeaders,
    body: 'ConsentRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['consent'],
      summary: 'Create consent request',
      description:
        'Creates a consent request to get data about a patient by HIU user. CM should call Gateway - ***/v0.5/consent-requests/on-init*** API with the consent-request-id',
      operationId: 'postV0.5ConsentRequestsInit',
    },
  })
  .post('/v0.5/consent-requests/status', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05ConsentRequestsStatusHeaders,
    body: 'ConsentRequestStatusRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['consent'],
      summary: 'Get consent request status',
      description:
        'Get status of consent request done previously. CM responds by calling Gateway API - ***/v0.5/consent-requests/on-status***',
      operationId: 'postV0.5ConsentRequestsStatus',
    },
  })
  .post('/v0.5/consents/fetch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05ConsentsFetchHeaders,
    body: 'ConsentFetchRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['consent'],
      summary: 'Get consent artefact',
      description:
        'This API is called when a HIU makes a request to get a consent artefact. For response please refer to the Gateway ***/v0.5/consents/on-fetch***',
      operationId: 'postV0.5ConsentsFetch',
    },
  })
  .post('/v0.5/consents/hip/on-notify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05ConsentsHipOnNotifyHeaders,
    body: 'HIPConsentNotificationResponse',
    response: { 202: t.Void(), 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['consent'],
      summary: 'Consent notification',
      description:
        'This API is called by HIP as acknowledgement to notification of consents, in cases of consent revocation and expiration, notified by CM earlier via Gateway API - ***/v0.5/consents/hip/notify***. \n',
      operationId: 'postV0.5ConsentsHipOnNotify',
    },
  })
  .post('/v0.5/consents/hiu/on-notify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05ConsentsHiuOnNotifyHeaders,
    body: 'HIUConsentNotificationResponse',
    response: { 202: t.Void(), 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['consent'],
      summary: 'Consent notification',
      description:
        'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED, notified by CM earlier via Gateway API - ***/v0.5/consents/hiu/notify***.\n',
      operationId: 'postV0.5ConsentsHiuOnNotify',
    },
  })
  .post('/v0.5/health-information/notify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05HealthInformationNotifyHeaders,
    body: 'HealthInformationNotification',
    response: { 204: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['data flow'],
      summary: 'Notifications corresponding to events during data flow',
      description:
        'API called by HIU and HIP during data-transfer. \n1. HIP on transfer of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]\n2. HIP would also send **hiStatus** for each *careContextReference* - on of [DELIVERED, ERRORED]\n3. HIU on receipt of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]. For example, FAILED when if data was not sent or if invalid data was sent\n4. HIU would also send **hiStatus** for each *careContextReference* - one of [OK, ERRORED] \n',
      operationId: 'postV0.5HealthInformationNotify',
    },
  })
  .post('/v0.5/health-information/on-request', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05HealthInformationOnRequestHeaders,
    body: 'HIPHealthInformationRequestAcknowledgement',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['data flow'],
      summary: 'Health information data request acknowledgement from HIP',
      description:
        'This API is called by HIP to acknowledge Health information request receipt. When HIU requests health information, CM generates a transactionId and makes a health information request to the HIP(s). HIPs acknowledgement to the health-information request is coveyed by this API. Either the **hiRequest** or **error** must be specified. **hiRequest** element returns the same transactionId as before with a status indicating that the request is acknowledged.  \n',
      operationId: 'postV0.5HealthInformationOnRequest',
    },
  })
  .post('/v0.5/health-information/request', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05HealthInformationRequestHeaders,
    body: 'HIRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['data flow'],
      summary: 'Health information data request from HIU',
      description:
        'HIU request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via Gateway API - ***/v0.5/health-information/cm/on-request***. \n',
      operationId: 'postV0.5HealthInformationRequest',
    },
  })
  .get('/v0.5/heartbeat', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HeartbeatResponse' },
    detail: {
      tags: ['monitoring'],
      summary: 'Get consent request status',
      operationId: 'getV0.5Heartbeat',
    },
  })
  .post('/v0.5/links/link/add-contexts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05LinksLinkAddContextsHeaders,
    body: 'PatientCareContextLinkRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['link'],
      summary: 'API for HIP initiated care-context linking for patient',
      description:
        'API to submit care-context to CM for HIP initiated linking. The API must accompany the "accessToken" fetched in the users/auth process.  \n  1. subsequent usage for accessToken may be invalid if it was meant for one-time usage or if it expired\n',
      operationId: 'postV0.5LinksLinkAddContexts',
    },
  })
  .post('/v0.5/links/link/on-confirm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05LinksLinkOnConfirmHeaders,
    body: 'PatientLinkResult',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['link'],
      summary: 'Token authenticated by HIP, indicating completion of linkage of care-contexts',
      description:
        'Returns a list of linked care contexts with patient reference number.\n  1. **Validated and linked account reference number**\n  2. **Validated that the token sent from Consent Manager is same as the one generated by HIP**\n  3. **Verified that same Consent Manager which made the link request is sending the token**\n  4. **Results of unmasked linked care contexts with patient reference number**\n',
      operationId: 'postV0.5LinksLinkOnConfirm',
    },
  })
  .post('/v0.5/links/link/on-init', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05LinksLinkOnInitHeaders,
    body: 'PatientLinkReferenceResult',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['link'],
      summary: "Response to patient's care context link request",
      description:
        'Result of patient care-context link request from HIP end. This happens in context of previous discovery of patient found at HIP end, therefore the link requests ought to be in reference to the patient reference and care-context references previously returned by the HIP. The correlation of discovery and link request is maintained through the transactionId. HIP should have\n  1. **Validated transactionId in the request to check whether there was a discovery done previously, and the link request corresponds to returned patient care care context references**\n  2. **Before returning the response, HIP should have sent an authentication request to the patient(eg: OTP verification)**\n  3. **HIP should communicate the mode of authentication of a successful request**\n  4. **HIP subsequently should expect the token passed via /link/confirm against the link.referenceNumber passed in this call**\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. **Patient reference number is invalid**\n  2. **Care context reference numbers are invalid**\n',
      operationId: 'postV0.5LinksLinkOnInit',
    },
  })
  .post('/v0.5/patients/find', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05PatientsFindHeaders,
    body: 'PatientIdentificationRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['identification'],
      summary: 'Identify a patient by her consent-manager user-id',
      description:
        'This API is meant for identify to patient given her consent-manager-user-id. CM subsequently makes the /on-find Gateway API call with results. \n',
      operationId: 'postV0.5PatientsFind',
    },
  })
  .post('/v0.5/patients/profile/on-share', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05PatientsProfileOnShareHeaders,
    body: 'ShareProfileResult',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['profile'],
      summary: "Response to patient's share profile request",
      description: 'Result of patient share profile request at HIP end.\n',
      operationId: 'postV0.5PatientsProfileOnShare',
    },
  })
  .post('/v0.5/subscription-requests/cm/init', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05SubscriptionRequestsCmInitHeaders,
    body: 'SubscriptionRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Request for subscription',
      description:
        'creates a request for subscription. The subscription categories can be for care-contexts linkages or availability of data against existing care-contexts. Note that the requester must have HIU role',
      operationId: 'postV0.5SubscriptionRequestsCmInit',
    },
  })
  .post('/v0.5/subscription-requests/hiu/on-notify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05SubscriptionRequestsHiuOnNotifyHeaders,
    body: 'HIUSubscriptionRequestNotificationAcknowledgement',
    response: { 202: t.Void(), 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['subscriptions'],
      summary:
        'Callback API for /subscription-requests/hiu/notify to acknowledge receipt of notification.',
      description:
        'This API is called by HIU as acknowledgement to subscription request relevant notifications. \n',
      operationId: 'postV0.5SubscriptionRequestsHiuOnNotify',
    },
  })
  .post('/v0.5/subscriptions/hiu/on-notify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05SubscriptionsHiuOnNotifyHeaders,
    body: 'HIUSubscriptionNotificationAcknowledgment',
    response: { 202: t.Void(), 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['subscriptions', 'hiu facing'],
      summary: 'Callback API for /subscriptions/hiu/notify to acknowledge receipt of notification.',
      description:
        'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED.\n',
      operationId: 'postV0.5SubscriptionsHiuOnNotify',
    },
  })
  .post('/v0.5/users/auth/confirm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05UsersAuthConfirmHeaders,
    body: 'PatientAuthConfirmRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['user auth'],
      summary:
        'Confirmation request sending token, otp or other authentication details from HIP/HIU for confirmation',
      description:
        'This API is called by HIP/HIUs to confirm authentication of users. The transactionId returned by the previous callback API /users/auth/on-init must be sent. If Authentication is successful the callback API will send an "access token" for subsequent purpose specific API calls. Note only **credential.authCode** or **credential.demographic** should be sent\n  1. demographic details are only required for  demographic auth as of now. \n  2. demographic details are required only in MEDIATED cases and if the **auth.mode** so demands. e.g. if **auth.mode** is DEMOGRAPHICS. Usually for demographic authentication, the name, gender and DOB must be exactly as specified in User Account.\n  3. demographic.identifier is optional, however maybe required if authentication so mandates. \n  4. credential.authCode is required for other MEDIATED authentication like MOBILE_OTP, AADHAAR_OTP. \n',
      operationId: 'postV0.5UsersAuthConfirm',
    },
  })
  .post('/v0.5/users/auth/fetch-modes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05UsersAuthFetchModesHeaders,
    body: 'PatientAuthModeQueryRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['user auth', 'hip facing'],
      summary: "Get a patient's authentication modes relevant to specified purpose",
      description:
        'This API is meant for identify supported authentication modes for a patient given a specific purpose\n',
      operationId: 'postV0.5UsersAuthFetchModes',
    },
  })
  .post('/v0.5/users/auth/init', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05UsersAuthInitHeaders,
    body: 'PatientAuthInitRequest',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['user auth'],
      summary: 'Initialize authentication from HIP',
      description:
        'This API is called by HIPs to initiate authentication of users. A transactionId is retuned by the corresponding callback API for confirmation of user auth.\n',
      operationId: 'postV0.5UsersAuthInit',
    },
  })
  .post('/v0.5/users/auth/on-notify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V05Model.postV05UsersAuthOnNotifyHeaders,
    body: 'PatientAuthNotificationAcknowledgement',
    response: { 202: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['user auth', 'hip facing', 'hiu facing'],
      summary:
        'callback API from HIU/HIPs as acknowledgement of auth notification (in case of DIRECT auth)',
      description:
        'This API is called by HIU/HIPs to confirm acknowledgement for receipt of auth notification is case of DIRECT authentication. \n',
      operationId: 'postV0.5UsersAuthOnNotify',
    },
  })
