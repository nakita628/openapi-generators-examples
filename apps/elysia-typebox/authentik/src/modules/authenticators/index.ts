import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  DeviceSchema,
  DuoDeviceSchema,
  DuoDeviceRequestSchema,
  EmailDeviceSchema,
  EmailDeviceRequestSchema,
  GenericErrorSchema,
  GoogleEndpointDeviceSchema,
  GoogleEndpointDeviceRequestSchema,
  PaginatedDuoDeviceListSchema,
  PaginatedEmailDeviceListSchema,
  PaginatedGoogleEndpointDeviceListSchema,
  PaginatedSMSDeviceListSchema,
  PaginatedStaticDeviceListSchema,
  PaginatedTOTPDeviceListSchema,
  PaginatedWebAuthnDeviceListSchema,
  PaginationSchema,
  PartialUserSchema,
  PatchedDuoDeviceRequestSchema,
  PatchedEmailDeviceRequestSchema,
  PatchedGoogleEndpointDeviceRequestSchema,
  PatchedSMSDeviceRequestSchema,
  PatchedStaticDeviceRequestSchema,
  PatchedTOTPDeviceRequestSchema,
  PatchedWebAuthnDeviceRequestSchema,
  SMSDeviceSchema,
  SMSDeviceRequestSchema,
  StaticDeviceSchema,
  StaticDeviceRequestSchema,
  StaticDeviceTokenSchema,
  TOTPDeviceSchema,
  TOTPDeviceRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
  WebAuthnDeviceSchema,
  WebAuthnDeviceRequestSchema,
  WebAuthnDeviceTypeSchema,
} from '../../components/schemas'
import { AuthenticatorsModel } from './model'

export const authenticators = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    Device: DeviceSchema,
    DuoDevice: DuoDeviceSchema,
    DuoDeviceRequest: DuoDeviceRequestSchema,
    EmailDevice: EmailDeviceSchema,
    EmailDeviceRequest: EmailDeviceRequestSchema,
    GenericError: GenericErrorSchema,
    GoogleEndpointDevice: GoogleEndpointDeviceSchema,
    GoogleEndpointDeviceRequest: GoogleEndpointDeviceRequestSchema,
    PaginatedDuoDeviceList: PaginatedDuoDeviceListSchema,
    PaginatedEmailDeviceList: PaginatedEmailDeviceListSchema,
    PaginatedGoogleEndpointDeviceList: PaginatedGoogleEndpointDeviceListSchema,
    PaginatedSMSDeviceList: PaginatedSMSDeviceListSchema,
    PaginatedStaticDeviceList: PaginatedStaticDeviceListSchema,
    PaginatedTOTPDeviceList: PaginatedTOTPDeviceListSchema,
    PaginatedWebAuthnDeviceList: PaginatedWebAuthnDeviceListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    PatchedDuoDeviceRequest: PatchedDuoDeviceRequestSchema,
    PatchedEmailDeviceRequest: PatchedEmailDeviceRequestSchema,
    PatchedGoogleEndpointDeviceRequest: PatchedGoogleEndpointDeviceRequestSchema,
    PatchedSMSDeviceRequest: PatchedSMSDeviceRequestSchema,
    PatchedStaticDeviceRequest: PatchedStaticDeviceRequestSchema,
    PatchedTOTPDeviceRequest: PatchedTOTPDeviceRequestSchema,
    PatchedWebAuthnDeviceRequest: PatchedWebAuthnDeviceRequestSchema,
    SMSDevice: SMSDeviceSchema,
    SMSDeviceRequest: SMSDeviceRequestSchema,
    StaticDevice: StaticDeviceSchema,
    StaticDeviceRequest: StaticDeviceRequestSchema,
    StaticDeviceToken: StaticDeviceTokenSchema,
    TOTPDevice: TOTPDeviceSchema,
    TOTPDeviceRequest: TOTPDeviceRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
    WebAuthnDevice: WebAuthnDeviceSchema,
    WebAuthnDeviceRequest: WebAuthnDeviceRequestSchema,
    WebAuthnDeviceType: WebAuthnDeviceTypeSchema,
  })
  .get('/authenticators/admin/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_all_listQuery,
    response: {
      200: AuthenticatorsModel.authenticators_admin_all_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get all devices for current user',
      operationId: 'authenticators_admin_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/duo', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_duo_listQuery,
    response: { 200: 'PaginatedDuoDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      operationId: 'authenticators_admin_duo_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/duo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DuoDeviceRequest',
    response: { 201: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      operationId: 'authenticators_admin_duo_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/duo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_duo_retrieveParams,
    response: { 200: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      operationId: 'authenticators_admin_duo_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/duo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_duo_updateParams,
    body: 'DuoDeviceRequest',
    response: { 200: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      operationId: 'authenticators_admin_duo_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/duo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_duo_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      operationId: 'authenticators_admin_duo_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/duo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_duo_partial_updateParams,
    body: 'PatchedDuoDeviceRequest',
    response: { 200: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      operationId: 'authenticators_admin_duo_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_email_listQuery,
    response: { 200: 'PaginatedEmailDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      operationId: 'authenticators_admin_email_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailDeviceRequest',
    response: { 201: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      operationId: 'authenticators_admin_email_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/email/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_email_retrieveParams,
    response: { 200: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      operationId: 'authenticators_admin_email_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/email/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_email_updateParams,
    body: 'EmailDeviceRequest',
    response: { 200: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      operationId: 'authenticators_admin_email_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/email/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_email_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      operationId: 'authenticators_admin_email_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/email/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_email_partial_updateParams,
    body: 'PatchedEmailDeviceRequest',
    response: { 200: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      operationId: 'authenticators_admin_email_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/endpoint', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_endpoint_listQuery,
    response: {
      200: 'PaginatedGoogleEndpointDeviceList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      operationId: 'authenticators_admin_endpoint_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/endpoint', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GoogleEndpointDeviceRequest',
    response: { 201: 'GoogleEndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      operationId: 'authenticators_admin_endpoint_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/endpoint/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_endpoint_retrieveParams,
    response: { 200: 'GoogleEndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      operationId: 'authenticators_admin_endpoint_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/endpoint/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_endpoint_updateParams,
    body: 'GoogleEndpointDeviceRequest',
    response: { 200: 'GoogleEndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      operationId: 'authenticators_admin_endpoint_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/endpoint/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_endpoint_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      operationId: 'authenticators_admin_endpoint_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/endpoint/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_endpoint_partial_updateParams,
    body: 'PatchedGoogleEndpointDeviceRequest',
    response: { 200: 'GoogleEndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      operationId: 'authenticators_admin_endpoint_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_sms_listQuery,
    response: { 200: 'PaginatedSMSDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      operationId: 'authenticators_admin_sms_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SMSDeviceRequest',
    response: { 201: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      operationId: 'authenticators_admin_sms_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_sms_retrieveParams,
    response: { 200: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      operationId: 'authenticators_admin_sms_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_sms_updateParams,
    body: 'SMSDeviceRequest',
    response: { 200: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      operationId: 'authenticators_admin_sms_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_sms_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      operationId: 'authenticators_admin_sms_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_sms_partial_updateParams,
    body: 'PatchedSMSDeviceRequest',
    response: { 200: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      operationId: 'authenticators_admin_sms_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/static', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_static_listQuery,
    response: { 200: 'PaginatedStaticDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      operationId: 'authenticators_admin_static_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/static', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StaticDeviceRequest',
    response: { 201: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      operationId: 'authenticators_admin_static_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/static/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_static_retrieveParams,
    response: { 200: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      operationId: 'authenticators_admin_static_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/static/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_static_updateParams,
    body: 'StaticDeviceRequest',
    response: { 200: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      operationId: 'authenticators_admin_static_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/static/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_static_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      operationId: 'authenticators_admin_static_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/static/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_static_partial_updateParams,
    body: 'PatchedStaticDeviceRequest',
    response: { 200: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      operationId: 'authenticators_admin_static_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/totp', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_totp_listQuery,
    response: { 200: 'PaginatedTOTPDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      operationId: 'authenticators_admin_totp_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/totp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TOTPDeviceRequest',
    response: { 201: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      operationId: 'authenticators_admin_totp_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/totp/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_totp_retrieveParams,
    response: { 200: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      operationId: 'authenticators_admin_totp_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/totp/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_totp_updateParams,
    body: 'TOTPDeviceRequest',
    response: { 200: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      operationId: 'authenticators_admin_totp_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/totp/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_totp_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      operationId: 'authenticators_admin_totp_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/totp/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_totp_partial_updateParams,
    body: 'PatchedTOTPDeviceRequest',
    response: { 200: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      operationId: 'authenticators_admin_totp_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/webauthn', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_admin_webauthn_listQuery,
    response: { 200: 'PaginatedWebAuthnDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      operationId: 'authenticators_admin_webauthn_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/admin/webauthn', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnDeviceRequest',
    response: { 201: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      operationId: 'authenticators_admin_webauthn_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/admin/webauthn/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_webauthn_retrieveParams,
    response: { 200: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      operationId: 'authenticators_admin_webauthn_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/admin/webauthn/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_webauthn_updateParams,
    body: 'WebAuthnDeviceRequest',
    response: { 200: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      operationId: 'authenticators_admin_webauthn_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/admin/webauthn/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_webauthn_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      operationId: 'authenticators_admin_webauthn_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/admin/webauthn/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_admin_webauthn_partial_updateParams,
    body: 'PatchedWebAuthnDeviceRequest',
    response: { 200: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      operationId: 'authenticators_admin_webauthn_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/all', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthenticatorsModel.authenticators_all_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get all devices for current user',
      operationId: 'authenticators_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/duo', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_duo_listQuery,
    response: { 200: 'PaginatedDuoDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
      operationId: 'authenticators_duo_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/duo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_duo_retrieveParams,
    response: { 200: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
      operationId: 'authenticators_duo_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/duo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_duo_updateParams,
    body: 'DuoDeviceRequest',
    response: { 200: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
      operationId: 'authenticators_duo_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/duo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_duo_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
      operationId: 'authenticators_duo_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/duo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_duo_partial_updateParams,
    body: 'PatchedDuoDeviceRequest',
    response: { 200: 'DuoDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
      operationId: 'authenticators_duo_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/duo/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_duo_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_duo_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_duo_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_email_listQuery,
    response: { 200: 'PaginatedEmailDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
      operationId: 'authenticators_email_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/email/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_email_retrieveParams,
    response: { 200: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
      operationId: 'authenticators_email_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/email/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_email_updateParams,
    body: 'EmailDeviceRequest',
    response: { 200: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
      operationId: 'authenticators_email_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/email/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_email_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
      operationId: 'authenticators_email_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/email/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_email_partial_updateParams,
    body: 'PatchedEmailDeviceRequest',
    response: { 200: 'EmailDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
      operationId: 'authenticators_email_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/email/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_email_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_email_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_email_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/endpoint', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_endpoint_listQuery,
    response: {
      200: 'PaginatedGoogleEndpointDeviceList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices',
      operationId: 'authenticators_endpoint_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/endpoint/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_endpoint_retrieveParams,
    response: { 200: 'GoogleEndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices',
      operationId: 'authenticators_endpoint_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/endpoint/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_endpoint_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_endpoint_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_endpoint_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/password/:id/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_password_lock_createParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Prevent a password authenticator from authenticating.',
      operationId: 'authenticators_password_lock_create',
      security: [{ authentik: [] }],
    },
  })
  .post('/authenticators/password/:id/unlock', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_password_unlock_createParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Allow a locked password authenticator to authenticate again.',
      operationId: 'authenticators_password_unlock_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_sms_listQuery,
    response: { 200: 'PaginatedSMSDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
      operationId: 'authenticators_sms_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_sms_retrieveParams,
    response: { 200: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
      operationId: 'authenticators_sms_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_sms_updateParams,
    body: 'SMSDeviceRequest',
    response: { 200: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
      operationId: 'authenticators_sms_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_sms_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
      operationId: 'authenticators_sms_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_sms_partial_updateParams,
    body: 'PatchedSMSDeviceRequest',
    response: { 200: 'SMSDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
      operationId: 'authenticators_sms_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/sms/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_sms_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_sms_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_sms_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/static', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_static_listQuery,
    response: { 200: 'PaginatedStaticDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
      operationId: 'authenticators_static_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/static/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_static_retrieveParams,
    response: { 200: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
      operationId: 'authenticators_static_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/static/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_static_updateParams,
    body: 'StaticDeviceRequest',
    response: { 200: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
      operationId: 'authenticators_static_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/static/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_static_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
      operationId: 'authenticators_static_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/static/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_static_partial_updateParams,
    body: 'PatchedStaticDeviceRequest',
    response: { 200: 'StaticDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
      operationId: 'authenticators_static_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/static/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_static_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_static_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_static_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/totp', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_totp_listQuery,
    response: { 200: 'PaginatedTOTPDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
      operationId: 'authenticators_totp_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/totp/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_totp_retrieveParams,
    response: { 200: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
      operationId: 'authenticators_totp_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/totp/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_totp_updateParams,
    body: 'TOTPDeviceRequest',
    response: { 200: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
      operationId: 'authenticators_totp_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/totp/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_totp_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
      operationId: 'authenticators_totp_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/totp/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_totp_partial_updateParams,
    body: 'PatchedTOTPDeviceRequest',
    response: { 200: 'TOTPDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
      operationId: 'authenticators_totp_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/totp/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_totp_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_totp_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_totp_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/webauthn', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticatorsModel.authenticators_webauthn_listQuery,
    response: { 200: 'PaginatedWebAuthnDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
      operationId: 'authenticators_webauthn_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/webauthn/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_webauthn_retrieveParams,
    response: { 200: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
      operationId: 'authenticators_webauthn_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/authenticators/webauthn/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_webauthn_updateParams,
    body: 'WebAuthnDeviceRequest',
    response: { 200: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
      operationId: 'authenticators_webauthn_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/authenticators/webauthn/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_webauthn_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
      operationId: 'authenticators_webauthn_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/authenticators/webauthn/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_webauthn_partial_updateParams,
    body: 'PatchedWebAuthnDeviceRequest',
    response: { 200: 'WebAuthnDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
      operationId: 'authenticators_webauthn_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/authenticators/webauthn/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticatorsModel.authenticators_webauthn_used_by_listParams,
    response: {
      200: AuthenticatorsModel.authenticators_webauthn_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
      operationId: 'authenticators_webauthn_used_by_list',
      security: [{ authentik: [] }],
    },
  })
