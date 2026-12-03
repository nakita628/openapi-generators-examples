import { Elysia, t } from 'elysia'
import {
  ArrayOfCertificateActionSchema,
  CertificateSchema,
  CertificateActionSchema,
  CertificateAddressSchema,
  CertificateBundleSchema,
  CertificateCallbackSchema,
  CertificateContactSchema,
  CertificateCreateSchema,
  CertificateEmailHistorySchema,
  CertificateIdentifierSchema,
  CertificateOrganizationSchema,
  CertificateOrganizationCreateSchema,
  CertificateReissueSchema,
  CertificateRenewSchema,
  CertificateRevokeSchema,
  CertificateSiteSealSchema,
  ErrorSchema,
  ErrorFieldSchema,
  JurisdictionOfIncorporationSchema,
  PEMCertificatesSchema,
  SubjectAlternativeNameDetailsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ArrayOfCertificateAction: ArrayOfCertificateActionSchema,
    Certificate: CertificateSchema,
    CertificateAction: CertificateActionSchema,
    CertificateAddress: CertificateAddressSchema,
    CertificateBundle: CertificateBundleSchema,
    CertificateCallback: CertificateCallbackSchema,
    CertificateContact: CertificateContactSchema,
    CertificateCreate: CertificateCreateSchema,
    CertificateEmailHistory: CertificateEmailHistorySchema,
    CertificateIdentifier: CertificateIdentifierSchema,
    CertificateOrganization: CertificateOrganizationSchema,
    CertificateOrganizationCreate: CertificateOrganizationCreateSchema,
    CertificateReissue: CertificateReissueSchema,
    CertificateRenew: CertificateRenewSchema,
    CertificateRevoke: CertificateRevokeSchema,
    CertificateSiteSeal: CertificateSiteSealSchema,
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    JurisdictionOfIncorporation: JurisdictionOfIncorporationSchema,
    PEMCertificates: PEMCertificatesSchema,
    SubjectAlternativeNameDetails: SubjectAlternativeNameDetailsSchema,
  })
  .post('/v1/certificates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.certificate_createHeaders,
    body: 'CertificateCreate',
    response: {
      202: 'CertificateIdentifier',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Create a pending order for certificate',
      description:
        "<p>Creating a certificate order can be a long running asynchronous operation in the PKI workflow. The PKI API supports 2 options for getting the completion stateful actions for this asynchronous operations: 1) by polling operations -- see /v1/certificates/{certificateId}/actions 2) via WebHook style callback -- see '/v1/certificates/{certificateId}/callback'.</p>",
      operationId: 'certificate_create',
    },
  })
  .post('/v1/certificates/validate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.certificate_validateHeaders,
    body: 'CertificateCreate',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Validate a pending order for certificate',
      operationId: 'certificate_validate',
    },
  })
  .get('/v1/certificates/:certificateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_getParams,
    response: {
      200: 'Certificate',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve certificate details',
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificate.',
      operationId: 'certificate_get',
    },
  })
  .get('/v1/certificates/:certificateId/actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_action_retrieveParams,
    response: {
      200: 'ArrayOfCertificateAction',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve all certificate actions',
      description:
        'This method is used to retrieve all stateful actions relating to a certificate lifecycle.',
      operationId: 'certificate_action_retrieve',
    },
  })
  .get('/v1/certificates/:certificateId/callback', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_callback_getParams,
    response: {
      200: 'CertificateCallback',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve system stateful action callback url',
      description: 'This method is used to retrieve the registered callback url for a certificate.',
      operationId: 'certificate_callback_get',
    },
  })
  .put('/v1/certificates/:certificateId/callback', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_callback_replaceParams,
    query: V1Model.certificate_callback_replaceQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Register of certificate action callback',
      description:
        'This method is used to register/replace url for callbacks for stateful actions relating to a certificate lifecycle. The callback url is a Webhook style pattern and will receive POST http requests with json body defined in the CertificateAction model definition for each certificate action.  Only one callback URL is allowed to be registered for each certificateId, so it will replace a previous registration.',
      operationId: 'certificate_callback_replace',
    },
  })
  .delete('/v1/certificates/:certificateId/callback', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_callback_deleteParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Unregister system callback',
      description: 'Unregister the callback for a particular certificate.',
      operationId: 'certificate_callback_delete',
    },
  })
  .post('/v1/certificates/:certificateId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_cancelParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Cancel a pending certificate',
      description: 'Use the cancel call to cancel a pending certificate order.',
      operationId: 'certificate_cancel',
    },
  })
  .get('/v1/certificates/:certificateId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_downloadParams,
    response: {
      200: 'CertificateBundle',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: { tags: ['v1'], summary: 'Download certificate', operationId: 'certificate_download' },
  })
  .get('/v1/certificates/:certificateId/email/history', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_email_historyParams,
    response: { 200: 'CertificateEmailHistory', 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve email history',
      description: 'This method can be used to retrieve all emails sent for a certificate.',
      operationId: 'certificate_email_history',
    },
  })
  .post('/v1/certificates/:certificateId/email/resend/:emailAddress', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_alternate_email_addressParams,
    response: { 200: 'CertificateEmailHistory', 404: 'Error', 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['v1'],
      summary: 'Add alternate email address',
      description:
        'This method adds an alternate email address to a certificate order and re-sends all existing request emails to that address.',
      operationId: 'certificate_alternate_email_address',
    },
  })
  .post('/v1/certificates/:certificateId/email/:emailId/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_resend_emailParams,
    response: { 204: t.Void(), 404: 'Error', 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['v1'],
      summary: 'Resend an email',
      description:
        'This method can be used to resend emails by providing the certificate id and the email id',
      operationId: 'certificate_resend_email',
    },
  })
  .post('/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_resend_email_addressParams,
    response: { 204: t.Void(), 404: 'Error', 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['v1'],
      summary: 'Resend email to email address',
      description:
        'This method can be used to resend emails by providing the certificate id, the email id, and the recipient email address',
      operationId: 'certificate_resend_email_address',
    },
  })
  .post('/v1/certificates/:certificateId/reissue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_reissueParams,
    body: 'CertificateReissue',
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Reissue active certificate',
      description:
        '<p>Rekeying is the process by which the private and public key is changed for a certificate. It is a simplified reissue,where only the CSR is changed. Reissuing is the process by which domain names are added or removed from a certificate.Once a request is validated and approved, the certificate will be reissued with the new common name and sans specified. Unlimited reissues are available during the lifetime of the certificate.New names added to a certificate that do not share the base domain of the common name may take additional time to validate. If this API call is made before a previous pending reissue has been validated and issued, the previous reissue request is automatically rejected and replaced with the current request.</p>',
      operationId: 'certificate_reissue',
    },
  })
  .post('/v1/certificates/:certificateId/renew', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_renewParams,
    body: 'CertificateRenew',
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Renew active certificate',
      description:
        'Renewal is the process by which the validity of a certificate is extended. Renewal is only available 60 days prior to expiration of the previous certificate and 30 days after the expiration of the previous certificate. The renewal supports modifying a set of the original certificate order information. Once a request is validated and approved, the certificate will be issued with extended validity. Since subject alternative names can be removed during a renewal, we require that you provide the subject alternative names you expect in the renewed certificate. New names added to a certificate that do not share the base domain of the common name may take additional time to validate. </p>',
      operationId: 'certificate_renew',
    },
  })
  .post('/v1/certificates/:certificateId/revoke', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_revokeParams,
    body: 'CertificateRevoke',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Revoke active certificate',
      description:
        'Use revoke call to revoke an active certificate, if the certificate has not been issued a 404 response will be returned.',
      operationId: 'certificate_revoke',
    },
  })
  .get('/v1/certificates/:certificateId/siteSeal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_siteseal_getParams,
    query: V1Model.certificate_siteseal_getQuery,
    response: {
      200: 'CertificateSiteSeal',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Get Site seal',
      description:
        "<p>This method is used to obtain the site seal information for an issued certificate. A site seal is a graphic that the certificate purchaser can embed on their web site to show their visitors information about their SSL certificate. If a web site visitor clicks on the site seal image, a pop-up page is displayed that contains detailed information about the SSL certificate. The site seal token is used to link the site seal graphic image to the appropriate certificate details pop-up page display when a user clicks on the site seal. The site seal images are expected to be static images and hosted on the reseller's website, to minimize delays for customer page load times.</p>",
      operationId: 'certificate_siteseal_get',
    },
  })
  .post('/v1/certificates/:certificateId/verifyDomainControl', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificate_verifydomaincontrolParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Check Domain Control',
      description:
        'Domain control is a means for verifying the domain included in the certificate order. This resource is useful for resellers that control the domains for their customers, and can expedite the verification process. See https://www.godaddy.com/help/verifying-your-domain-ownership-for-ssl-certificate-requests-html-or-dns-7452',
      operationId: 'certificate_verifydomaincontrol',
    },
  })
