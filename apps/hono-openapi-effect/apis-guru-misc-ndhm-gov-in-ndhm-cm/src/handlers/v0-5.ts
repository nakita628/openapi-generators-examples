import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConsentFetchRequestSchema,
  ConsentRequestSchema,
  ConsentRequestStatusRequestSchema,
  ErrorResponseSchema,
  HIPConsentNotificationResponseSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
  HIRequestSchema,
  HIUConsentNotificationResponseSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HealthInformationNotificationSchema,
  HeartbeatResponseSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthInitRequestSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientCareContextLinkRequestSchema,
  PatientDiscoveryResultSchema,
  PatientIdentificationRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  ShareProfileResultSchema,
  SubscriptionRequestSchema,
} from '../components'

export const v05Handler = new Hono()
  .post(
    '/v0.5/care-contexts/on-discover',
    describeRoute({
      description:
        'Result of patient care-context discovery request at HIP end. If a matching patient found with zero or more care contexts associated, it is specified as result attribute. If the prior discovery request, resulted in errors then it is specified in the error attribute. Reasons of errors can be \n  1. **more than one definitive match for the given request** \n  2. **no verified identifer was specified**\n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: '**Causes:**\n  * Format mismatch of any of attributes.\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: "Response to patient's account discovery request",
      tags: ['discovery'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientDiscoveryResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/init',
    describeRoute({
      description:
        'Creates a consent request to get data about a patient by HIU user. CM should call Gateway - ***/v0.5/consent-requests/on-init*** API with the consent-request-id',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Invalid data sent \n  * Required attributes not mentioned\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Expired/Invalid token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Create consent request',
      tags: ['consent'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    describeRoute({
      description:
        'Get status of consent request done previously. CM responds by calling Gateway API - ***/v0.5/consent-requests/on-status***',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid data sent\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Expired/Invalid token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Get consent request status',
      tags: ['consent'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    describeRoute({
      description:
        'This API is called when a HIU makes a request to get a consent artefact. For response please refer to the Gateway ***/v0.5/consents/on-fetch***',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid data sent\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Expired/Invalid token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Get consent artefact',
      tags: ['consent'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConsentFetchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    describeRoute({
      description:
        'This API is called by HIP as acknowledgement to notification of consents, in cases of consent revocation and expiration, notified by CM earlier via Gateway API - ***/v0.5/consents/hip/notify***. \n',
      responses: {
        '202': { description: 'Request Accepted' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid/Expired/Empty token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Downstream services are down\n',
        },
      },
      summary: 'Consent notification',
      tags: ['consent'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HIPConsentNotificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    describeRoute({
      description:
        'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED, notified by CM earlier via Gateway API - ***/v0.5/consents/hiu/notify***.\n',
      responses: {
        '202': { description: 'Request Accepted.' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid/Expired/Empty token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Downstream services are down\n',
        },
      },
      summary: 'Consent notification',
      tags: ['consent'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HIUConsentNotificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    describeRoute({
      description:
        'API called by HIU and HIP during data-transfer. \n1. HIP on transfer of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]\n2. HIP would also send **hiStatus** for each *careContextReference* - on of [DELIVERED, ERRORED]\n3. HIU on receipt of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]. For example, FAILED when if data was not sent or if invalid data was sent\n4. HIU would also send **hiStatus** for each *careContextReference* - one of [OK, ERRORED] \n',
      responses: {
        '204': { description: 'Notification is Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid Request\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Expired/Invalid token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Notifications corresponding to events during data flow',
      tags: ['data flow'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HealthInformationNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/on-request',
    describeRoute({
      description:
        'This API is called by HIP to acknowledge Health information request receipt. When HIU requests health information, CM generates a transactionId and makes a health information request to the HIP(s). HIPs acknowledgement to the health-information request is coveyed by this API. Either the **hiRequest** or **error** must be specified. **hiRequest** element returns the same transactionId as before with a status indicating that the request is acknowledged.  \n',
      responses: {
        '202': { description: 'Request accepted.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Bad request\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Token is invalid or Link has expired\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Health information data request acknowledgement from HIP',
      tags: ['data flow'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HIPHealthInformationRequestAcknowledgementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/request',
    describeRoute({
      description:
        'HIU request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via Gateway API - ***/v0.5/health-information/cm/on-request***. \n',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Bad request\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Token is invalid or Link has expired\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Health information data request from HIU',
      tags: ['data flow'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HIRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0.5/heartbeat',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HeartbeatResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HeartbeatResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get consent request status',
      tags: ['monitoring'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/add-contexts',
    describeRoute({
      description:
        'API to submit care-context to CM for HIP initiated linking. The API must accompany the "accessToken" fetched in the users/auth process.  \n  1. subsequent usage for accessToken may be invalid if it was meant for one-time usage or if it expired\n',
      responses: {
        '202': { description: 'accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * required information not provided\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'API for HIP initiated care-context linking for patient',
      tags: ['link'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientCareContextLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    describeRoute({
      description:
        'Returns a list of linked care contexts with patient reference number.\n  1. **Validated and linked account reference number**\n  2. **Validated that the token sent from Consent Manager is same as the one generated by HIP**\n  3. **Verified that same Consent Manager which made the link request is sending the token**\n  4. **Results of unmasked linked care contexts with patient reference number**\n',
      responses: {
        '202': { description: 'accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * resp not specified\n  * atleast patient or error should be specified\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Token authenticated by HIP, indicating completion of linkage of care-contexts',
      tags: ['link'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientLinkResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    describeRoute({
      description:
        'Result of patient care-context link request from HIP end. This happens in context of previous discovery of patient found at HIP end, therefore the link requests ought to be in reference to the patient reference and care-context references previously returned by the HIP. The correlation of discovery and link request is maintained through the transactionId. HIP should have\n  1. **Validated transactionId in the request to check whether there was a discovery done previously, and the link request corresponds to returned patient care care context references**\n  2. **Before returning the response, HIP should have sent an authentication request to the patient(eg: OTP verification)**\n  3. **HIP should communicate the mode of authentication of a successful request**\n  4. **HIP subsequently should expect the token passed via /link/confirm against the link.referenceNumber passed in this call**\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. **Patient reference number is invalid**\n  2. **Care context reference numbers are invalid**\n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: '**Causes:**\n  * Format mismatch of any of attributes.\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: "Response to patient's care context link request",
      tags: ['link'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientLinkReferenceResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/find',
    describeRoute({
      description:
        'This API is meant for identify to patient given her consent-manager-user-id. CM subsequently makes the /on-find Gateway API call with results. \n',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request, required attributes not provided\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Identify a patient by her consent-manager user-id',
      tags: ['identification'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientIdentificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    describeRoute({
      description: 'Result of patient share profile request at HIP end.\n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: '**Causes:**\n  * Format mismatch of any of attributes.\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: "Response to patient's share profile request",
      tags: ['profile'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ShareProfileResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/cm/init',
    describeRoute({
      description:
        'creates a request for subscription. The subscription categories can be for care-contexts linkages or availability of data against existing care-contexts. Note that the requester must have HIU role',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Invalid data sent \n  * Required attributes not mentioned\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Expired/Invalid token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Request for subscription',
      tags: ['subscriptions'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    describeRoute({
      description:
        'This API is called by HIU as acknowledgement to subscription request relevant notifications. \n',
      responses: {
        '202': { description: 'Request Accepted.' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid/Expired/Empty token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Downstream services are down\n',
        },
      },
      summary:
        'Callback API for /subscription-requests/hiu/notify to acknowledge receipt of notification.',
      tags: ['subscriptions'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(HIUSubscriptionRequestNotificationAcknowledgementSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    describeRoute({
      description:
        'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED.\n',
      responses: {
        '202': { description: 'Request Accepted.' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid/Expired/Empty token.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Downstream services are down\n',
        },
      },
      summary: 'Callback API for /subscriptions/hiu/notify to acknowledge receipt of notification.',
      tags: ['subscriptions', 'hiu facing'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HIUSubscriptionNotificationAcknowledgmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/confirm',
    describeRoute({
      description:
        'This API is called by HIP/HIUs to confirm authentication of users. The transactionId returned by the previous callback API /users/auth/on-init must be sent. If Authentication is successful the callback API will send an "access token" for subsequent purpose specific API calls. Note only **credential.authCode** or **credential.demographic** should be sent\n  1. demographic details are only required for  demographic auth as of now. \n  2. demographic details are required only in MEDIATED cases and if the **auth.mode** so demands. e.g. if **auth.mode** is DEMOGRAPHICS. Usually for demographic authentication, the name, gender and DOB must be exactly as specified in User Account.\n  3. demographic.identifier is optional, however maybe required if authentication so mandates. \n  4. credential.authCode is required for other MEDIATED authentication like MOBILE_OTP, AADHAAR_OTP. \n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * transaction id is not provided or invalid\n  * token or other auth confirmation details not provided or invalid\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary:
        'Confirmation request sending token, otp or other authentication details from HIP/HIU for confirmation',
      tags: ['user auth'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientAuthConfirmRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    describeRoute({
      description:
        'This API is meant for identify supported authentication modes for a patient given a specific purpose\n',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request, required attributes not provided\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: "Get a patient's authentication modes relevant to specified purpose",
      tags: ['user auth', 'hip facing'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientAuthModeQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    describeRoute({
      description:
        'This API is called by HIPs to initiate authentication of users. A transactionId is retuned by the corresponding callback API for confirmation of user auth.\n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * patient id is not provided\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary: 'Initialize authentication from HIP',
      tags: ['user auth'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientAuthInitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    describeRoute({
      description:
        'This API is called by HIU/HIPs to confirm acknowledgement for receipt of auth notification is case of DIRECT authentication. \n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * required details not provided\n  * neither auth nor error specified \n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Unauthorized request\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            '**Causes:**\n  * Downstream system(s) is down.\n  * Unhandled exceptions.\n',
        },
      },
      summary:
        'callback API from HIU/HIPs as acknowledgement of auth notification (in case of DIRECT auth)',
      tags: ['user auth', 'hip facing', 'hiu facing'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientAuthNotificationAcknowledgementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
