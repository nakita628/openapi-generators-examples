import { Elysia, t } from 'elysia'
import { LoginFlowV2Schema, LoginFlowV2CredentialsSchema } from '../../components/schemas'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia()
  .model({ LoginFlowV2: LoginFlowV2Schema, LoginFlowV2Credentials: LoginFlowV2CredentialsSchema })
  .get('/index.php/avatar/:userId/:size/dark', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.avatarGetAvatarDarkParams,
    query: IndexPhpModel.avatarGetAvatarDarkQuery,
    response: {
      200: t.Void(),
      201: t.Void(),
      404: IndexPhpModel.avatarGetAvatarDarkResponse404,
      500: t.Void(),
    },
    detail: {
      tags: ['avatar'],
      summary: 'Get the dark avatar',
      operationId: 'avatar-get-avatar-dark',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/avatar/:userId/:size', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.avatarGetAvatarParams,
    query: IndexPhpModel.avatarGetAvatarQuery,
    response: {
      200: t.Void(),
      201: t.Void(),
      404: IndexPhpModel.avatarGetAvatarResponse404,
      500: t.Void(),
    },
    detail: {
      tags: ['avatar'],
      summary: 'Get the avatar',
      operationId: 'avatar-get-avatar',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/csrftoken', () => { throw new Error('Not implemented') }, {
    response: {
      200: IndexPhpModel.csrfTokenIndexResponse200,
      403: IndexPhpModel.csrfTokenIndexResponse403,
    },
    detail: {
      tags: ['csrf_token'],
      summary: 'Returns a new CSRF token.',
      operationId: 'csrf_token-index',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/login/v2/poll', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.clientFlowLoginV2PollBody,
    response: {
      200: 'LoginFlowV2Credentials',
      404: IndexPhpModel.clientFlowLoginV2PollResponse404,
    },
    detail: {
      tags: ['client_flow_login_v2'],
      summary: 'Poll the login flow credentials',
      operationId: 'client_flow_login_v2-poll',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/login/v2', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: IndexPhpModel.clientFlowLoginV2InitHeaders,
    response: { 200: 'LoginFlowV2' },
    detail: {
      tags: ['client_flow_login_v2'],
      summary: 'Init a login flow',
      operationId: 'client_flow_login_v2-init',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/avatar/guest/:guestName/:size', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.guestAvatarGetAvatarParams,
    query: IndexPhpModel.guestAvatarGetAvatarQuery,
    response: { 200: t.Void(), 201: t.Void(), 500: t.Void() },
    detail: {
      tags: ['guest_avatar'],
      summary: 'Returns a guest avatar image response',
      operationId: 'guest_avatar-get-avatar',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/avatar/guest/:guestName/:size/dark', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.guestAvatarGetAvatarDarkParams,
    response: { 200: t.Void(), 201: t.Void(), 500: t.Void() },
    detail: {
      tags: ['guest_avatar'],
      summary: 'Returns a dark guest avatar image response',
      operationId: 'guest_avatar-get-avatar-dark',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/login/confirm', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.loginConfirmPasswordBody,
    response: {
      200: IndexPhpModel.loginConfirmPasswordResponse200,
      401: IndexPhpModel.loginConfirmPasswordResponse401,
      403: IndexPhpModel.loginConfirmPasswordResponse403,
    },
    detail: {
      tags: ['login'],
      summary: 'Confirm the user password',
      operationId: 'login-confirm-password',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/ocm-provider', () => { throw new Error('Not implemented') }, {
    response: {
      200: IndexPhpModel.ocmDiscoveryResponse200,
      500: IndexPhpModel.ocmDiscoveryResponse500,
    },
    detail: {
      tags: ['ocm'],
      summary:
        'generate a OCMProvider with local data and send it as DataResponse. This replaces the old PHP file ocm-provider/index.php',
      operationId: 'ocm-discovery',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/core/preview.png', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexPhpModel.previewGetPreviewQuery,
    response: {
      200: t.Void(),
      303: t.Void(),
      400: IndexPhpModel.previewGetPreviewResponse400,
      401: IndexPhpModel.previewGetPreviewResponse401,
      403: IndexPhpModel.previewGetPreviewResponse403,
      404: IndexPhpModel.previewGetPreviewResponse404,
    },
    detail: {
      tags: ['preview'],
      summary: 'Get a preview by file path',
      operationId: 'preview-get-preview',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/core/preview', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexPhpModel.previewGetPreviewByFileIdQuery,
    response: {
      200: t.Void(),
      303: t.Void(),
      400: IndexPhpModel.previewGetPreviewByFileIdResponse400,
      401: IndexPhpModel.previewGetPreviewByFileIdResponse401,
      403: IndexPhpModel.previewGetPreviewByFileIdResponse403,
      404: IndexPhpModel.previewGetPreviewByFileIdResponse404,
    },
    detail: {
      tags: ['preview'],
      summary: 'Get a preview by file ID',
      operationId: 'preview-get-preview-by-file-id',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/core/mimeicon', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexPhpModel.previewGetMimeIconUrlQuery,
    response: { 303: t.Void() },
    detail: {
      tags: ['preview'],
      summary: 'Get a preview by mime',
      operationId: 'preview-get-mime-icon-url',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/core/references/preview/:referenceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.referencePreviewParams,
    response: { 200: t.Void(), 404: IndexPhpModel.referencePreviewResponse404 },
    detail: {
      tags: ['reference'],
      summary: 'Get a preview for a reference',
      operationId: 'reference-preview',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/core/wipe/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.wipeCheckWipeBody,
    response: {
      200: IndexPhpModel.wipeCheckWipeResponse200,
      404: IndexPhpModel.wipeCheckWipeResponse404,
    },
    detail: {
      tags: ['wipe'],
      summary: 'Check if the device should be wiped',
      operationId: 'wipe-check-wipe',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/core/wipe/success', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.wipeWipeDoneBody,
    response: {
      200: IndexPhpModel.wipeWipeDoneResponse200,
      404: IndexPhpModel.wipeWipeDoneResponse404,
    },
    detail: {
      tags: ['wipe'],
      summary: 'Finish the wipe',
      operationId: 'wipe-wipe-done',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
