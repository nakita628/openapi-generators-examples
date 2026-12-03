import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CertsSchema,
  ConsentArtefactResponseSchema,
  ConsentFetchRequestSchema,
  ConsentRequestSchema,
  ConsentRequestInitResponseSchema,
  ConsentRequestStatusRequestSchema,
  ErrorResponseSchema,
  HIPConsentNotificationSchema,
  HIPConsentNotificationResponseSchema,
  HIPHIRequestSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
  HIRequestSchema,
  HIUConsentNotificationEventSchema,
  HIUConsentNotificationResponseSchema,
  HIUConsentRequestStatusSchema,
  HIUHealthInformationRequestResponseSchema,
  HIUSubscriptionNotificationSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HIUSubscriptionRequestReceiptSchema,
  HealthInformationNotificationSchema,
  HeartbeatResponseSchema,
  LinkConfirmationRequestSchema,
  OpenIdConfigurationSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthConfirmResponseSchema,
  PatientAuthInitRequestSchema,
  PatientAuthInitResponseSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthModeQueryResponseSchema,
  PatientAuthNotificationSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientCareContextLinkRequestSchema,
  PatientCareContextLinkResponseSchema,
  PatientDiscoveryRequestSchema,
  PatientDiscoveryResultSchema,
  PatientIdentificationRequestSchema,
  PatientIdentificationResponseSchema,
  PatientLinkReferenceRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  PatientSMSNotifcationRequestSchema,
  PatientSMSNotifcationResponseSchema,
  ServiceProfileResponseSchema,
  SessionRequestSchema,
  SessionResponseSchema,
  ShareProfileRequestSchema,
  ShareProfileResultSchema,
  SubscriptionApprovalNotificationSchema,
  SubscriptionRequestSchema,
} from '../components'

export const v05Handler = new Hono()
  .get(
    '/v0.5/.well-known/openid-configuration',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenIdConfigurationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OpenIdConfigurationSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid consent request id\n',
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
      summary: 'Get openid configuration',
      tags: ['sessions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/care-contexts/discover',
    describeRoute({
      description:
        'Request for patient care context discover, made by CM for a specific HIP. It is expected that HIP will subsequently return either zero or one patient record with (potentially masked) associated care contexts\n  1. **At least one of the verified identifier matches**\n  2. **Name (fuzzy), gender matches**\n  3. **If YoB was given, age band(+-2) matches**\n  4. **If unverified identifiers were given, one of them matches**\n  5. **If more than one patient records would be found after aforementioned steps, then patient who matches most verified and unverified identifiers would be returned.**\n  6. **If there would be still more than one patients (after ranking) error would be returned**\n  7. **Intended HIP should be able to resolve and identify results returned in the subsequent link confirmation request via the specified transactionId**\n  8. **Intended HIP should store the discovery results with transactionId and care contexts discovered for subsequent link initiation**\n',
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            '**Causes:**\n  * Empty verified identifiers.\n  * Format mismatch of any of attributes.\n    | type   | Format/Allowed Values|\n    | ------- | ----------------    |\n    | gender  | M/F/O/U |\n    | MOBILE  | valid mobile number with proper country code |\n',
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
      summary: "Discover patient's accounts",
      tags: ['discovery', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientDiscoveryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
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
      tags: ['discovery', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientDiscoveryResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0.5/certs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CertsSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CertsSchema)) },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid consent request id\n',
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
      summary: 'Get certs for JWT verification',
      tags: ['sessions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/init',
    describeRoute({
      description: 'Creates a consent request to get data about a patient by HIU user.',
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
      tags: ['consent flow', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-init',
    describeRoute({
      description:
        'Result of consent request creation for a patient. **consentRequest.id** represents the consentrequest id created by CM. The result must contain either **consentRequest** or the **error** caused. <br/>\n  Reasons for error may be\n  * Invalid references (e.g patient id, hiu id), purpose, hiTypes, ranges, persmission\n',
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
      summary: 'Response to consent request',
      tags: ['consent flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestInitResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-status',
    describeRoute({
      description:
        'Result of consent request done previously. Status of request can be GRANTED,  DENIED, EXPIRED. If the request was GRANTED, then \n',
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
      summary: 'Result of consent request status',
      tags: ['consent flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIUConsentRequestStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    describeRoute({
      description: 'Get status of consent request done previously',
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
      tags: ['consent flow', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    describeRoute({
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
      tags: ['consent flow', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentFetchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/notify',
    describeRoute({
      description:
        'Notification of consents to health information providers consent request granted, consent revoked, consent expired. Only the GRANTED, REVOKED and EXPIRED status notifications will be sent to HIP.\n  1. If consent is granted, status=GRANTED, then consentDetail contains the consent artefact details and signature is available. \n  2. If consent is revoked, then status=REVOKED, and consentId specifes which consent artefact is revoked. \n  3. If the consent has expired, then status=EXPIRED, and consentId specifies which consent artefact has expired. Note, this is also responsibility of the HIP to keep track of consent expiry. Any data request on expired consent artefact must not be done. \n',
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
      tags: ['consent flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIPConsentNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    describeRoute({
      description:
        'This API is called by HIP as acknowledgement to notification of consents, in cases of consent revocation and expiration. \n',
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
      tags: ['consent flow', 'hip facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIPConsentNotificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/notify',
    describeRoute({
      description:
        'Health information user will get notified about the consent request granted or denied, consent revoked, consent expired. \n1. For consent request grant, status=GRANTED, consentRequestId=<consent-request-id>, and consentArtefacts is an array of generated consent artefact Ids.\n2. For consent request expiry, status=EXPIRED, consentRequestId=<consent-request-id>\n3. For consent request denied, status=DENIED, consentRequestId=<consent-request-id>\n4. For consent revocation, status=REVOKED, consentArtefacts is an array of revoked consent artefact ids\n',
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
      tags: ['consent flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIUConsentNotificationEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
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
      summary: 'Consent notification',
      tags: ['consent flow', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIUConsentNotificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/on-fetch',
    describeRoute({
      description:
        'Must contain either consentDetail or error. Possible reason of errors are \n1. consentId passed through /fetch is invalid\n',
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
      summary: 'Result of fetch request for a consent artefact',
      tags: ['consent flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentArtefactResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/cm/on-request',
    describeRoute({
      description:
        'Callback API for acknowledgement of Health information request of HIU. CM calls this API when it has validated the Health Information request given the consent id. Either the **hiRequest** or **error** would need to be specified. If the health info request was valid, then the ***hiRequest.transactionId*** specifies the transaction context against which HIP would send over the data.  Possible cases of errors are\n  1. **Invalid consent artefact id**\n  2. **Consent has expired**\n  3. **Date ranges are invalid**\n',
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
      summary: 'Health information data request',
      tags: ['data flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIUHealthInformationRequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/cm/request',
    describeRoute({
      description:
        'Request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via /on-request. \n',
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
      summary: 'Health information data request',
      tags: ['data flow', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/on-request',
    describeRoute({
      description:
        'API called by HIP to acknowledge Health information request receipt. Either the **hiRequest** or **error** must be specified. **hiRequest** element returns the same transactionId as before with a status indicating that the request is acknowledged.  \n',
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
      summary: 'Health information data request',
      tags: ['data flow', 'hip facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIPHealthInformationRequestAcknowledgementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/request',
    describeRoute({
      description:
        'API called by CM to request Health information from HIP against a validated consent artefact. The transactionId is the correlation id that HIP should use use when pushing data to the **dataPushUrl**. \n',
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
      summary: 'Health information data request',
      tags: ['data flow', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIPHIRequestSchema)),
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
      tags: ['data flow', 'hip facing', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthInformationNotificationSchema)),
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
  .get(
    '/v0.5/hi-services/:service-id',
    describeRoute({
      description:
        'This API is meant for displaying the bridge service details by the serviceId provided .\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceProfileResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceProfileResponseSchema)),
            },
          },
          description: 'service details fetched successfully',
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
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: "Service doesn't exist.",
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
      summary: 'Get bridge service details/profile by the serviceId provided.',
      tags: ['services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'service-id': Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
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
      tags: ['link', 'hip facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientCareContextLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/confirm',
    describeRoute({
      description: 'API to submit the token that was sent by HIP during the link request. \n',
      responses: {
        '202': { description: 'accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Token is not provided\n',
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
      summary: 'Token submission by Consent Manager for link confirmation',
      tags: ['link', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LinkConfirmationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/init',
    describeRoute({
      description:
        'Request from CM to links care contexts associated with only one patient\n  1. **Validate account reference number and care context reference number**\n  2. **Validate transactionId in the request with discovery request entry to check whether there was a discovery\n      and were these care contexts discovered or not for a given patient**\n  3. **Before eventual link confirmation, HIP needs to authenticate the request with the patient(eg: OTP verification)**\n  4. **HIP should communicate the mode of authentication of a successful request to Consent Manager**\n',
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
            '**Causes:**\n  * Consent manager user id is not provided\n  * Patient reference number is not provided\n  * Care context references are not provided\n',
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
      summary: "Link patient's care contexts",
      tags: ['link', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientLinkReferenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-add-contexts',
    describeRoute({
      description:
        'If the accessToken is valid for purpose of linking, and specified details provided, CM will send "acknoweldgement.status" as SUCCESS. If any error occcurred, for example invalid token, or other required patient or care-context information not provided, then "error" attribute conveys so. \n  1. **accessToken must be valid and must be for the purpose of linking**\n',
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
            '**Causes:**\n  * resp not specified\n  * atleast acknowledgement or error should be specified\n',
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
      summary: 'callback API for HIP initiated patient linking /link/add-context',
      tags: ['link', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientCareContextLinkResponseSchema)),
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
      tags: ['link', 'hip facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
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
      tags: ['link', 'hip facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientLinkReferenceResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/find',
    describeRoute({
      description: 'This API is meant for identify to patient given her consent-manager-user-id\n',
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
      tags: ['identification', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientIdentificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/on-find',
    describeRoute({
      description:
        'If a patient is found then patient.name contains the patients name. \nOtherwise, patient is not provided, and possibly error is raised for invalid requests\nNote in addition to the "Authorization" header, one of the following headers must be specified\n1. specify **X-HIU-ID** if the requester is HIU (identified from /find requester.id)\n2. specify **X-HIP-ID** if the requester is HIP (identified from /find requester.id)\n',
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
      summary: 'Identification result for a consent-manager user-id',
      tags: ['identification', 'cm facing'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatientIdentificationResponseSchema)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ShareProfileResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/share',
    describeRoute({
      description: "Request for sharing patient's profile details to HIP\n",
      responses: {
        '202': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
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
      summary: 'Share patient profile details',
      tags: ['profile', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ShareProfileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/notify',
    describeRoute({
      description: 'API to send SMS notifications to patient with custom deeplink.\n',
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
      summary: 'API for HIP to send SMS notifications to patients',
      tags: ['hip facing', 'patient notification'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientSMSNotifcationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/on-notify',
    describeRoute({
      description:
        'If the SMS notification is successfully sent to patient then "status" will be "ACKNOWLEDGED" with no error.\nIf the SMS notification is failed then "status" will be "ERRORED" with error.\n',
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
      summary: 'Acknowledgment response for SMS notification sent to patient by HIP',
      tags: ['cm facing', 'patient notification'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientSMSNotifcationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/sessions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SessionResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid client Id or secret.\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '**Causes:**\n  * Invalid consent request id\n',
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
      summary: 'Get access token',
      tags: ['sessions'],
    }),
    validator('json', Schema.toStandardSchemaV1(SessionRequestSchema)),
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
      tags: ['subscriptions', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/cm/on-init',
    describeRoute({
      description:
        'This callback API acknowledges the request for subscription from a HIU, and sends back a "id" that will be used when the patient/user approves or denies the subscription. \n',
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
        'callback API for the /subscription-requests/cm/init to notify a HIU on acceptance/acknowledgement of the request for subscription.',
      tags: ['subscriptions', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIUSubscriptionRequestReceiptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/notify',
    describeRoute({
      description:
        'This API is used by CM to notify a HIU to grant or deny a request for subscription, and also to notify that in case an existing subscription is revoked or expired. For notifying that a particular subscription request was GRANTED or DENIED, the **subscriptionRequestId** is passed. \n',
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
      summary: 'Notification for subscription grant/deny/revoke',
      tags: ['subscriptions', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionApprovalNotificationSchema)),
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
      tags: ['subscriptions', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(HIUSubscriptionRequestNotificationAcknowledgementSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/notify',
    describeRoute({
      description:
        'This API is used by CM to notify a HIU for notification relevant to subscription. Notifications are sent to subscribed HIUs whenever a new care-context is linked or new data is available on an existing linked care-context. \n1. if event.category = LINK, then only care-contexts are passed when new care-contexts are linked for patient. \n2. If event.category = DATA, then hiTypes are passed. Care-context is passed only if the subscribed HIU has any valid consent for that care-context\n',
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
      summary: 'Notification to HIU on basis of a granted subscription',
      tags: ['subscriptions', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HIUSubscriptionNotificationSchema)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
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
      tags: ['user auth', 'hip facing', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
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
      tags: ['user auth', 'hip facing', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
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
      tags: ['user auth', 'hip facing', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientAuthInitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/notify',
    describeRoute({
      description:
        'This API is called by CM to confirm authentication of users. The transactionId returned is same as that passed in /auth/on-init. The "auth.status" conveys whether the request was GRANTED or DENIED.\n\n  1. **auth.accessToken** - is specific to the purpose mentioned in the /auth/init. This token needs to be used for initiating the intended action. For example for HIP initiated linking of care-contexts\n  2. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both.\n  3. The payload is conditional to the purpose of auth. If purpose specified in /auth/init is KYC or KYC_AND_LINK, then patient details are passed. **auth.accessToken** is passed only if the purpose is LINK or KYC_AND_LINK.\n',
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
      summary: 'notification API in case of DIRECT mode of authentication by the CM',
      tags: ['user auth', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientAuthNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-confirm',
    describeRoute({
      description:
        'This API is called by CM to confirm authentication of users.\n\n  1. **auth.accessToken** - is specific to the purpose mentioned in the /auth/init. This token needs to be used for initiating the intended action. For example for HIP initiated linking of care-contexts\n  2. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both.     \n',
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
        'callback API for /auth/confirm (in case of MEDIATED auth) to confirm user authentication or not',
      tags: ['user auth', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientAuthConfirmResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-fetch-modes',
    describeRoute({
      description:
        'If a patient is found then **auth** attribute contains the supported modes for the specified purpose. \nOtherwise, error is raised for invalid requests or for non-existent id.\nNote in addition to the "Authorization" header, one of the following headers must be specified\n1. **X-HIU-ID** if the requester is HIU (identified from /auth/fetch-modes requester.id)\n2. **X-HIP-ID** if the requester is HIP (identified from /auth/fetch-modes requester.id)\n',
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
      summary: 'Identification result for a consent-manager user-id',
      tags: ['user auth', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientAuthModeQueryResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-init',
    describeRoute({
      description:
        "If the patient's id is valid, CM will return a transactionId as initialization of user auth. If the request is valid, then 'auth.mode' will convey how the authentication should be done. The authentication can be *mediated* or *direct*. For mediated authentication modes, HIP or HIU is epected to send over relevant code (OTP/token) or demographic info via subsequent API call to /auth/confirm. for direct authentication case, CM will notify requester through/users/auth/notify API. \n\n  1. **auth.mode** conveys whats the mode of authentication is, and what is expected from HIP/HIU in the subsequent /auth/confirm API call. Possible values \n      1. MOBILE_OTP - auth via OTP to registered mobile. Mediated. \n      2. AADHAAR_OTP - auth initiated with Aadhaar with OTP. Mediated. \n      3. DEMOGRAPHICS - auth initiated with demographic verification\n      4. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS. In this case, the HIP/HIU is not expected to call subsequent /auth/confirm call. CM will do direct authentication with the User (e.g. Mobile App, SMS etc) and will notify requester\n  2. **meta.expiry** conveys the expiry time of the token and the authentication session\n  3. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both. \n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. Patient id is invalid\n",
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
            '**Causes:**\n  * required information not provided\n  * neither authInit nor error specified \n',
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
      summary: 'Response to user authentication initialization from HIP',
      tags: ['user auth', 'cm facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientAuthInitResponseSchema)),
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
      summary: 'callback API by HIU/HIPs as acknowledgement of auth notification',
      tags: ['user auth', 'hip facing', 'hiu facing'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatientAuthNotificationAcknowledgementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
