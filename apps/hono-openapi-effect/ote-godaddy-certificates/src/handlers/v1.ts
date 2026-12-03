import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ArrayOfCertificateActionSchema,
  CertificateSchema,
  CertificateBundleSchema,
  CertificateCallbackSchema,
  CertificateCreateSchema,
  CertificateEmailHistorySchema,
  CertificateIdentifierSchema,
  CertificateReissueSchema,
  CertificateRenewSchema,
  CertificateRevokeSchema,
  CertificateSiteSealSchema,
  ErrorSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/certificates',
    describeRoute({
      description:
        "<p>Creating a certificate order can be a long running asynchronous operation in the PKI workflow. The PKI API supports 2 options for getting the completion stateful actions for this asynchronous operations: 1) by polling operations -- see /v1/certificates/{certificateId}/actions 2) via WebHook style callback -- see '/v1/certificates/{certificateId}/callback'.</p>",
      operationId: 'certificate_create',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateIdentifierSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow renew',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`email` is not empty<br>`csr` is invalid',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a pending order for certificate',
      tags: ['v1'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Default locale for shopper account')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CertificateCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/validate',
    describeRoute({
      operationId: 'certificate_validate',
      responses: {
        '204': { description: 'Request validated successfully' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow renew',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`email` is not empty <br> `csr` is invalid',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Validate a pending order for certificate',
      tags: ['v1'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Default locale for shopper account')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CertificateCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId',
    describeRoute({
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificate.',
      operationId: 'certificate_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CertificateSchema)) },
          },
          description: 'Certificate details retrieved',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve certificate details',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    describeRoute({
      description:
        'This method is used to retrieve all stateful actions relating to a certificate lifecycle.',
      operationId: 'certificate_action_retrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArrayOfCertificateActionSchema)),
            },
          },
          description: 'Action retrieval successful',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve all certificate actions',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    describeRoute({
      description: 'This method is used to retrieve the registered callback url for a certificate.',
      operationId: 'certificate_callback_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateCallbackSchema)),
            },
          },
          description: 'Callback registered',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve system stateful action callback url',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    describeRoute({
      description:
        'This method is used to register/replace url for callbacks for stateful actions relating to a certificate lifecycle. The callback url is a Webhook style pattern and will receive POST http requests with json body defined in the CertificateAction model definition for each certificate action.  Only one callback URL is allowed to be registered for each certificateId, so it will replace a previous registration.',
      operationId: 'certificate_callback_replace',
      responses: {
        '204': { description: 'Callback replaced/registered' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Callback url is missing <br> Callback url is malformed',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Register of certificate action callback',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ callbackUrl: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    describeRoute({
      description: 'Unregister the callback for a particular certificate.',
      operationId: 'certificate_callback_delete',
      responses: {
        '204': { description: 'Callback removed' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Unregister system callback',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    describeRoute({
      description: 'Use the cancel call to cancel a pending certificate order.',
      operationId: 'certificate_cancel',
      responses: {
        '204': { description: 'Certificate order has been canceled' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow cancel',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Cancel a pending certificate',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/download',
    describeRoute({
      operationId: 'certificate_download',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateBundleSchema)),
            },
          },
          description: 'Certificate retrieved',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow download',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Download certificate',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    describeRoute({
      description: 'This method can be used to retrieve all emails sent for a certificate.',
      operationId: 'certificate_email_history',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateEmailHistorySchema)),
            },
          },
          description: 'Email history retrieval successful',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Email history not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve email history',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    describeRoute({
      description:
        'This method adds an alternate email address to a certificate order and re-sends all existing request emails to that address.',
      operationId: 'certificate_alternate_email_address',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateEmailHistorySchema)),
            },
          },
          description: 'Alternate email address added and emails re-sent',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow alternate email address',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Add alternate email address',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, emailAddress: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    describeRoute({
      description:
        'This method can be used to resend emails by providing the certificate id and the email id',
      operationId: 'certificate_resend_email',
      responses: {
        '204': { description: 'Email sent successfully' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Email Id not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Resend an email',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, emailId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    describeRoute({
      description:
        'This method can be used to resend emails by providing the certificate id, the email id, and the recipient email address',
      operationId: 'certificate_resend_email_address',
      responses: {
        '204': { description: 'Email sent successfully' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Email Id not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Resend email to email address',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          emailId: Schema.String,
          emailAddress: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    describeRoute({
      description:
        '<p>Rekeying is the process by which the private and public key is changed for a certificate. It is a simplified reissue,where only the CSR is changed. Reissuing is the process by which domain names are added or removed from a certificate.Once a request is validated and approved, the certificate will be reissued with the new common name and sans specified. Unlimited reissues are available during the lifetime of the certificate.New names added to a certificate that do not share the base domain of the common name may take additional time to validate. If this API call is made before a previous pending reissue has been validated and issued, the previous reissue request is automatically rejected and replaced with the current request.</p>',
      operationId: 'certificate_reissue',
      responses: {
        '202': { description: 'Reissue request created' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow reissue',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`csr` is invalid<br>Delay revocation exceeds maximum',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Reissue active certificate',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CertificateReissueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    describeRoute({
      description:
        'Renewal is the process by which the validity of a certificate is extended. Renewal is only available 60 days prior to expiration of the previous certificate and 30 days after the expiration of the previous certificate. The renewal supports modifying a set of the original certificate order information. Once a request is validated and approved, the certificate will be issued with extended validity. Since subject alternative names can be removed during a renewal, we require that you provide the subject alternative names you expect in the renewed certificate. New names added to a certificate that do not share the base domain of the common name may take additional time to validate. </p>',
      operationId: 'certificate_renew',
      responses: {
        '202': { description: 'Renew request created' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow renew',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`csr` is invalid',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Renew active certificate',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CertificateRenewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    describeRoute({
      description:
        'Use revoke call to revoke an active certificate, if the certificate has not been issued a 404 response will be returned.',
      operationId: 'certificate_revoke',
      responses: {
        '204': { description: 'Certificate Revoked' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow revoke',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Revoke active certificate',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CertificateRevokeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    describeRoute({
      description:
        "<p>This method is used to obtain the site seal information for an issued certificate. A site seal is a graphic that the certificate purchaser can embed on their web site to show their visitors information about their SSL certificate. If a web site visitor clicks on the site seal image, a pop-up page is displayed that contains detailed information about the SSL certificate. The site seal token is used to link the site seal graphic image to the appropriate certificate details pop-up page display when a user clicks on the site seal. The site seal images are expected to be static images and hosted on the reseller's website, to minimize delays for customer page load times.</p>",
      operationId: 'certificate_siteseal_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateSiteSealSchema)),
            },
          },
          description: 'Site seal retrieved',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow seal',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "'locale' is invalid",
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get Site seal',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.Literals(['DARK', 'LIGHT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('LIGHT')),
          ),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    describeRoute({
      description:
        'Domain control is a means for verifying the domain included in the certificate order. This resource is useful for resellers that control the domains for their customers, and can expedite the verification process. See https://www.godaddy.com/help/verifying-your-domain-ownership-for-ssl-certificate-requests-html-or-dns-7452',
      operationId: 'certificate_verifydomaincontrol',
      responses: {
        '204': { description: 'Domain control was successful' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Domain control was not successful <br> Certificate state does not allow domain control',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Check Domain Control',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
