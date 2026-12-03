import { Elysia, t } from 'elysia'
import {
  CreateIntegrationRequestSchema,
  SsoCertificateBodySchema,
  SsoErrorResponseSchema,
  SsoIntegrationSchema,
  SsoTeammateCommonFieldsSchema,
  SsoTeammateRequestSchema,
  SsoTeammateResponseSchema,
  SsoTeammatesPatchResponseSchema,
} from '../../components/schemas'
import { SsoModel } from './model'

export const sso = new Elysia()
  .model({
    CreateIntegrationRequest: CreateIntegrationRequestSchema,
    SsoCertificateBody: SsoCertificateBodySchema,
    SsoErrorResponse: SsoErrorResponseSchema,
    SsoIntegration: SsoIntegrationSchema,
    SsoTeammateCommonFields: SsoTeammateCommonFieldsSchema,
    SsoTeammateRequest: SsoTeammateRequestSchema,
    SsoTeammateResponse: SsoTeammateResponseSchema,
    SsoTeammatesPatchResponse: SsoTeammatesPatchResponseSchema,
  })
  .post('/sso/certificates', ({ body }) => { throw new Error('Not implemented') }, {
    body: SsoModel.POSTSsoCertificatesBody,
    response: {
      200: 'SsoCertificateBody',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Certificates'],
      summary: 'Create an SSO Certificate',
      description: '**This endpoint allows you to create an SSO certificate.**',
      operationId: 'POST_sso-certificates',
    },
  })
  .get('/sso/certificates/:cert_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoModel.GETSsoCertificatesCertIdParams,
    response: {
      200: 'SsoCertificateBody',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Certificates'],
      summary: 'Get an SSO Certificate',
      description: '**This endpoint allows you to retrieve an individual SSO certificate.**',
      operationId: 'GET_sso-certificates-cert_id',
    },
  })
  .delete('/sso/certificates/:cert_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoModel.DELETESsoCertificatesCertIdParams,
    response: {
      200: 'SsoCertificateBody',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Certificates'],
      summary: 'Delete an SSO Certificate',
      description:
        '**This endpoint allows you to delete an SSO certificate.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'DELETE_sso-certificates-cert_id',
    },
  })
  .patch('/sso/certificates/:cert_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SsoModel.PATCHSsoCertificatesCertIdParams,
    body: SsoModel.PATCHSsoCertificatesCertIdBody,
    response: {
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Certificates'],
      summary: 'Update SSO Certificate',
      description:
        '**This endpoint allows you to update an existing certificate by ID.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'PATCH_sso-certificates-cert_id',
    },
  })
  .get('/sso/integrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: SsoModel.GETSsoIntegrationsQuery,
    response: {
      200: SsoModel.GETSsoIntegrationsResponse200,
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Settings'],
      summary: 'Get All SSO Integrations',
      description:
        '**This endpoint allows you to retrieve all SSO integrations tied to your Twilio SendGrid account.**\n\nThe IDs returned by this endpoint can be used by the APIs additional endpoints to modify your SSO integrations.',
      operationId: 'GET_sso-integrations',
    },
  })
  .post('/sso/integrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIntegrationRequest',
    response: {
      200: 'SsoIntegration',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Settings'],
      summary: 'Create an SSO Integration',
      description: '**This endpoint allows you to create an SSO integration.**',
      operationId: 'POST_sso-integrations',
    },
  })
  .get('/sso/integrations/:integration_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SsoModel.GETSsoIntegrationsIdParams,
    query: SsoModel.GETSsoIntegrationsIdQuery,
    response: {
      200: 'SsoIntegration',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Settings'],
      summary: 'Get an SSO Integration',
      description:
        '**This endpoint allows you to retrieve an SSO integration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'GET_sso-integrations-id',
    },
  })
  .delete('/sso/integrations/:integration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoModel.DELETESsoIntegrationsIdParams,
    response: {
      204: t.Void(),
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Settings'],
      summary: 'Delete an SSO Integration',
      description:
        '**This endpoint allows you to delete an IdP configuration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'DELETE_sso-integrations-id',
    },
  })
  .patch('/sso/integrations/:integration_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SsoModel.PATCHSsoIntegrationsIdParams,
    query: SsoModel.PATCHSsoIntegrationsIdQuery,
    body: 'CreateIntegrationRequest',
    response: {
      200: 'SsoIntegration',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Settings'],
      summary: 'Update an SSO Integration',
      description:
        '**This endpoint allows you to modify an exisiting SSO integration.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'PATCH_sso-integrations-id',
    },
  })
  .get('/sso/integrations/:integration_id/certificates', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoModel.GETSsoIntegrationsIntegrationIdCertificatesParams,
    response: {
      200: SsoModel.GETSsoIntegrationsIntegrationIdCertificatesResponse200,
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Certificates'],
      summary: 'Get All SSO Certificates by Integration',
      description:
        '**This endpoint allows you to retrieve all your IdP configurations by configuration ID.**\n\nThe `integration_id` expected by this endpoint is the `id` returned in the response by the "Get All SSO Integrations" endpoint.',
      operationId: 'GET_sso-integrations-integration_id-certificates',
    },
  })
  .post('/sso/teammates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SsoTeammateRequest',
    response: {
      201: 'SsoTeammateResponse',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Teammates'],
      summary: 'Create SSO Teammate',
      description:
        '**This endpoint allows you to create an SSO Teammate.**\n\nThe email provided for this user will also function as the Teammate’s username.',
      operationId: 'POST_sso-teammates',
    },
  })
  .patch('/sso/teammates/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SsoModel.PATCHSsoTeammatesUsernameParams,
    body: SsoModel.PATCHSsoTeammatesUsernameBody,
    response: {
      200: 'SsoTeammatesPatchResponse',
      400: 'SsoErrorResponse',
      401: 'SsoErrorResponse',
      403: 'SsoErrorResponse',
      429: 'SsoErrorResponse',
      500: 'SsoErrorResponse',
    },
    detail: {
      tags: ['Single Sign-On Teammates'],
      summary: 'Edit an SSO Teammate',
      description:
        '**This endpoint allows you to modify an existing SSO Teammate.**\n\nTo turn a teammate into an admin, the request body should contain the `is_admin` field set to `true`. Otherwise, set `is_admin` to false and pass in all the scopes that a teammate should have.\n\nOnly the parent user and Teammates with admin permissions can update another Teammate’s permissions. Admin users can only update permissions.',
      operationId: 'PATCH_sso-teammates-username',
    },
  })
