import { Elysia, t } from 'elysia'
import {
  DeletedGatewayTokenResponseSchema,
  DeletedGatewayTokensResponseSchema,
  GatewaySchema,
  GatewayCreateSchema,
  GatewayCreateRequestSchema,
  GatewayProvisionResponseSchema,
  GatewayResponseSchema,
  GatewayTokenSchema,
  GatewayTokenResponseSchema,
  GatewayUpdateSchema,
  GatewayUpdateRequestSchema,
  GatewaysResponseSchema,
  PaginationMetadataSchema,
  SiteSchema,
  SiteCreateRequestSchema,
  SiteListResponseSchema,
  SiteResponseSchema,
  SiteUpdateRequestSchema,
} from '../../components/schemas'
import { SitesModel } from './model'

export const sites = new Elysia()
  .model({
    DeletedGatewayTokenResponse: DeletedGatewayTokenResponseSchema,
    DeletedGatewayTokensResponse: DeletedGatewayTokensResponseSchema,
    Gateway: GatewaySchema,
    GatewayCreate: GatewayCreateSchema,
    GatewayCreateRequest: GatewayCreateRequestSchema,
    GatewayProvisionResponse: GatewayProvisionResponseSchema,
    GatewayResponse: GatewayResponseSchema,
    GatewayToken: GatewayTokenSchema,
    GatewayTokenResponse: GatewayTokenResponseSchema,
    GatewayUpdate: GatewayUpdateSchema,
    GatewayUpdateRequest: GatewayUpdateRequestSchema,
    GatewaysResponse: GatewaysResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
    Site: SiteSchema,
    SiteCreateRequest: SiteCreateRequestSchema,
    SiteListResponse: SiteListResponseSchema,
    SiteResponse: SiteResponseSchema,
    SiteUpdateRequest: SiteUpdateRequestSchema,
  })
  .get('/sites/:site_id/gateways/:gateway_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayControllerShowParams,
    response: {
      200: 'GatewayResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateways'],
      summary: 'Show Gateway',
      operationId: 'PortalAPI.GatewayController.show',
    },
  })
  .put('/sites/:site_id/gateways/:gateway_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayControllerUpdateParams,
    body: 'GatewayUpdateRequest',
    response: {
      200: 'GatewayResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateways'],
      summary: 'Update a Gateway (rename)',
      description:
        'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
      operationId: 'PortalAPI.GatewayController.update',
    },
  })
  .delete('/sites/:site_id/gateways/:gateway_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayControllerDeleteParams,
    response: {
      200: 'GatewayResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateways'],
      summary: 'Delete a Gateway',
      operationId: 'PortalAPI.GatewayController.delete',
    },
  })
  .patch('/sites/:site_id/gateways/:gateway_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayControllerUpdate2Params,
    body: 'GatewayUpdateRequest',
    response: {
      200: 'GatewayResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateways'],
      summary: 'Update a Gateway (rename)',
      description:
        'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
      operationId: 'PortalAPI.GatewayController.update (2)',
    },
  })
  .delete('/sites/:site_id/gateway_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayTokenControllerDeleteParams,
    response: {
      200: 'DeletedGatewayTokenResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateway Tokens'],
      summary: 'Delete a Gateway Token',
      operationId: 'PortalAPI.GatewayTokenController.delete',
    },
  })
  .get('/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: SitesModel.PortalAPISiteControllerIndexQuery,
    response: {
      200: 'SiteListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sites'],
      summary: 'List Sites',
      operationId: 'PortalAPI.SiteController.index',
    },
  })
  .post('/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SiteCreateRequest',
    response: {
      201: 'SiteResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sites'],
      summary: 'Create Site',
      operationId: 'PortalAPI.SiteController.create',
    },
  })
  .get('/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPISiteControllerShowParams,
    response: {
      200: 'SiteResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: { tags: ['Sites'], summary: 'Show Site', operationId: 'PortalAPI.SiteController.show' },
  })
  .put('/sites/:site_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPISiteControllerUpdateParams,
    body: 'SiteUpdateRequest',
    response: {
      200: 'SiteResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sites'],
      summary: 'Update a Site',
      operationId: 'PortalAPI.SiteController.update',
    },
  })
  .delete('/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPISiteControllerDeleteParams,
    response: {
      200: 'SiteResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sites'],
      summary: 'Delete a Site',
      description:
        "Deletes a Site. Deleting is not blocked when the Site still has Gateways or Resources.\n\nThe Site's Gateways, Gateway tokens, and Resources are deleted with it. Every Policy for those Resources is deleted too, and Clients lose access to them right away. The system-managed Internet Site cannot be deleted.\n",
      operationId: 'PortalAPI.SiteController.delete',
    },
  })
  .patch('/sites/:site_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPISiteControllerUpdate2Params,
    body: 'SiteUpdateRequest',
    response: {
      200: 'SiteResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sites'],
      summary: 'Update a Site',
      operationId: 'PortalAPI.SiteController.update (2)',
    },
  })
  .post('/sites/:site_id/gateway_tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayTokenControllerCreateParams,
    response: {
      201: 'GatewayTokenResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateway Tokens'],
      summary: 'Create a Gateway Token',
      description:
        "Deprecated: creates a multi-owner Site token shared by all of a Site's gateways. Prefer creating a single-owner token for a specific gateway via `POST /sites/{site_id}/gateways/{gateway_id}/token`.",
      operationId: 'PortalAPI.GatewayTokenController.create',
    },
  })
  .delete('/sites/:site_id/gateway_tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayTokenControllerDeleteAllParams,
    response: {
      200: 'DeletedGatewayTokensResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateway Tokens'],
      summary: 'Delete all Gateway Tokens for a Site',
      operationId: 'PortalAPI.GatewayTokenController.delete_all',
    },
  })
  .get('/sites/:site_id/gateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayControllerIndexParams,
    query: SitesModel.PortalAPIGatewayControllerIndexQuery,
    response: {
      200: 'GatewaysResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateways'],
      summary: 'List Gateways',
      operationId: 'PortalAPI.GatewayController.index',
    },
  })
  .post('/sites/:site_id/gateways', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayControllerCreateParams,
    body: 'GatewayCreateRequest',
    response: {
      201: 'GatewayProvisionResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateways'],
      summary: 'Provision a Gateway',
      description:
        "Creates a Gateway and mints its single-owner token in one call. The token is returned once here - store it securely. If it's lost, rotate it via `POST /sites/{site_id}/gateways/{gateway_id}/token/rotate` once the Gateway has connected, or delete and re-provision it.\n\nReturning the token requires the `gateway_tokens:write` scope in addition to `gateways:write`. Set `issue_token` to `false` to create the Gateway without a token, which needs only `gateways:write`; mint its token later via `POST /sites/{site_id}/gateways/{gateway_id}/token`.\n\n`name` is optional; a random name is generated when omitted. `ipv4` and `ipv6` are the Gateway's tunnel addresses, allocated from the account's pool when the Gateway row is created - they are always present in this response, before the Gateway has ever connected.\n",
      operationId: 'PortalAPI.GatewayController.create',
    },
  })
  .post('/sites/:site_id/gateways/:gateway_id/token/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayTokenControllerRotateParams,
    response: {
      201: 'GatewayTokenResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateway Tokens'],
      summary: 'Rotate a single-owner Gateway Token',
      description:
        "Mints a replacement token for the gateway. A current token the gateway has connected with keeps working until the gateway first connects with the replacement or 4 hours elapse, whichever comes first; a token no gateway has ever connected with is replaced immediately. Rotating again before the gateway picks up the replacement replaces only the pending token and never invalidates the one in use. Once the replacement is confirmed the previous token is deleted - rolling the gateway's configuration back to it will strand the gateway.",
      operationId: 'PortalAPI.GatewayTokenController.rotate',
    },
  })
  .post('/sites/:site_id/gateways/:gateway_id/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.PortalAPIGatewayTokenControllerCreateForGatewayParams,
    response: {
      201: 'GatewayTokenResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Gateway Tokens'],
      summary: 'Create a single-owner Gateway Token',
      description:
        'Creates a token bound to a single gateway. At most one active token can exist per gateway; if one already exists, this returns 409 Conflict - rotate the token or delete it first instead.',
      operationId: 'PortalAPI.GatewayTokenController.create_for_gateway',
    },
  })
