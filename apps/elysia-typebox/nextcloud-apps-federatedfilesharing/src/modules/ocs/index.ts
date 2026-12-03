import { Elysia, t } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .post('/ocs/v2.php/cloud/shares', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.requestHandlerCreateShareHeaders,
    body: OcsModel.requestHandlerCreateShareBody,
    response: { 200: OcsModel.requestHandlerCreateShareResponse200 },
    detail: {
      tags: ['request_handler'],
      summary: 'create a new share',
      operationId: 'request_handler-create-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/reshare', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerReShareParams,
    headers: OcsModel.requestHandlerReShareHeaders,
    body: OcsModel.requestHandlerReShareBody,
    response: {
      200: OcsModel.requestHandlerReShareResponse200,
      400: OcsModel.requestHandlerReShareResponse400,
    },
    detail: {
      tags: ['request_handler'],
      summary: 'create re-share on behalf of another user',
      operationId: 'request_handler-re-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/permissions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerUpdatePermissionsParams,
    headers: OcsModel.requestHandlerUpdatePermissionsHeaders,
    body: OcsModel.requestHandlerUpdatePermissionsBody,
    response: {
      200: OcsModel.requestHandlerUpdatePermissionsResponse200,
      400: OcsModel.requestHandlerUpdatePermissionsResponse400,
    },
    detail: {
      tags: ['request_handler'],
      summary: 'Update share information to keep federated re-shares in sync.',
      operationId: 'request_handler-update-permissions',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/accept', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerAcceptShareParams,
    headers: OcsModel.requestHandlerAcceptShareHeaders,
    body: OcsModel.requestHandlerAcceptShareBody,
    response: { 200: OcsModel.requestHandlerAcceptShareResponse200, 500: t.Void() },
    detail: {
      tags: ['request_handler'],
      summary: 'accept server-to-server share',
      operationId: 'request_handler-accept-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/decline', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerDeclineShareParams,
    headers: OcsModel.requestHandlerDeclineShareHeaders,
    body: OcsModel.requestHandlerDeclineShareBody,
    response: { 200: OcsModel.requestHandlerDeclineShareResponse200 },
    detail: {
      tags: ['request_handler'],
      summary: 'decline server-to-server share',
      operationId: 'request_handler-decline-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/unshare', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerUnshareParams,
    headers: OcsModel.requestHandlerUnshareHeaders,
    body: OcsModel.requestHandlerUnshareBody,
    response: { 200: OcsModel.requestHandlerUnshareResponse200 },
    detail: {
      tags: ['request_handler'],
      summary: 'remove server-to-server share if it was unshared by the owner',
      operationId: 'request_handler-unshare',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/revoke', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerRevokeParams,
    headers: OcsModel.requestHandlerRevokeHeaders,
    body: OcsModel.requestHandlerRevokeBody,
    response: {
      200: OcsModel.requestHandlerRevokeResponse200,
      400: OcsModel.requestHandlerRevokeResponse400,
    },
    detail: {
      tags: ['request_handler'],
      summary: 'federated share was revoked, either by the owner or the re-sharer',
      operationId: 'request_handler-revoke',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shares/:id/move', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.requestHandlerMoveParams,
    headers: OcsModel.requestHandlerMoveHeaders,
    body: OcsModel.requestHandlerMoveBody,
    response: {
      200: OcsModel.requestHandlerMoveResponse200,
      400: OcsModel.requestHandlerMoveResponse400,
    },
    detail: {
      tags: ['request_handler'],
      summary: 'change the owner of a server-to-server share',
      operationId: 'request_handler-move',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
