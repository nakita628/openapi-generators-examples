import { Elysia, t } from 'elysia'
import {
  ActorSchema,
  ActorCreateRequestSchema,
  ActorResponseSchema,
  ActorUpdateRequestSchema,
  ActorsResponseSchema,
  ClientTokenSchema,
  ClientTokenCreateSchema,
  ClientTokenCreateResponseSchema,
  ClientTokenListResponseSchema,
  ClientTokenRequestSchema,
  ClientTokenShowResponseSchema,
  ClientTokenWithSecretSchema,
  DeletedClientTokenResponseSchema,
  DeletedClientTokensResponseSchema,
  ExternalIdentitySchema,
  ExternalIdentityListResponseSchema,
  ExternalIdentityResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { ActorsModel } from './model'

export const actors = new Elysia()
  .model({
    Actor: ActorSchema,
    ActorCreateRequest: ActorCreateRequestSchema,
    ActorResponse: ActorResponseSchema,
    ActorUpdateRequest: ActorUpdateRequestSchema,
    ActorsResponse: ActorsResponseSchema,
    ClientToken: ClientTokenSchema,
    ClientTokenCreate: ClientTokenCreateSchema,
    ClientTokenCreateResponse: ClientTokenCreateResponseSchema,
    ClientTokenListResponse: ClientTokenListResponseSchema,
    ClientTokenRequest: ClientTokenRequestSchema,
    ClientTokenShowResponse: ClientTokenShowResponseSchema,
    ClientTokenWithSecret: ClientTokenWithSecretSchema,
    DeletedClientTokenResponse: DeletedClientTokenResponseSchema,
    DeletedClientTokensResponse: DeletedClientTokensResponseSchema,
    ExternalIdentity: ExternalIdentitySchema,
    ExternalIdentityListResponse: ExternalIdentityListResponseSchema,
    ExternalIdentityResponse: ExternalIdentityResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/actors/:actor_id/external_identities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIExternalIdentityControllerIndexParams,
    query: ActorsModel.PortalAPIExternalIdentityControllerIndexQuery,
    response: {
      200: 'ExternalIdentityListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['External Identities'],
      summary: 'List External Identities for an Actor',
      operationId: 'PortalAPI.ExternalIdentityController.index',
    },
  })
  .get('/actors/:actor_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIActorControllerShowParams,
    response: {
      200: 'ActorResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Show Actor',
      operationId: 'PortalAPI.ActorController.show',
    },
  })
  .put('/actors/:actor_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIActorControllerUpdateParams,
    body: 'ActorUpdateRequest',
    response: {
      200: 'ActorResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Update an Actor',
      description:
        "Updates an Actor.\n\n**Warning: changing an Actor's email signs them out and unlinks their identity providers.**\n\nIf the `email` field is changed to a different address, Firezone will:\n\n- Unlink every identity provider (Google, Okta, Entra, etc.) connected to this Actor.\n- End all active sessions for this Actor, both in the admin portal and on\n  connected Client devices, no matter how the Actor signed in (identity\n  provider, email OTP, or username and password). The user will be signed\n  out immediately.\n\nThe Actor will need to sign in again through their identity provider, which\nre-links it under the new email.\n\nEmail comparison ignores case and surrounding whitespace, so changes like\n`User@Example.com` → `user@example.com` are not treated as a real change\nand will not unlink identities.\n\n**Setting `is_disabled` to `true` immediately revokes all of the Actor's\nauthorizations, disconnects its Clients, and prevents it from\nauthenticating.** An Actor cannot disable itself.\n\nAdmins and API clients can only be changed in the portal, and users can only\nbe promoted to admin there.\n",
      operationId: 'PortalAPI.ActorController.update',
    },
  })
  .delete('/actors/:actor_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIActorControllerDeleteParams,
    response: {
      200: 'ActorResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Delete an Actor',
      description: 'Deletes an Actor. Admins and API clients can only be deleted in the portal.',
      operationId: 'PortalAPI.ActorController.delete',
    },
  })
  .patch('/actors/:actor_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIActorControllerUpdate2Params,
    body: 'ActorUpdateRequest',
    response: {
      200: 'ActorResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Update an Actor',
      description:
        "Updates an Actor.\n\n**Warning: changing an Actor's email signs them out and unlinks their identity providers.**\n\nIf the `email` field is changed to a different address, Firezone will:\n\n- Unlink every identity provider (Google, Okta, Entra, etc.) connected to this Actor.\n- End all active sessions for this Actor, both in the admin portal and on\n  connected Client devices, no matter how the Actor signed in (identity\n  provider, email OTP, or username and password). The user will be signed\n  out immediately.\n\nThe Actor will need to sign in again through their identity provider, which\nre-links it under the new email.\n\nEmail comparison ignores case and surrounding whitespace, so changes like\n`User@Example.com` → `user@example.com` are not treated as a real change\nand will not unlink identities.\n\n**Setting `is_disabled` to `true` immediately revokes all of the Actor's\nauthorizations, disconnects its Clients, and prevents it from\nauthenticating.** An Actor cannot disable itself.\n\nAdmins and API clients can only be changed in the portal, and users can only\nbe promoted to admin there.\n",
      operationId: 'PortalAPI.ActorController.update (2)',
    },
  })
  .get('/actors/:actor_id/client_tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIClientTokenControllerIndexParams,
    query: ActorsModel.PortalAPIClientTokenControllerIndexQuery,
    response: {
      200: 'ClientTokenListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Client Tokens'],
      summary: 'List Client Tokens for service_account, account_user, or account_admin_user actors',
      operationId: 'PortalAPI.ClientTokenController.index',
    },
  })
  .post('/actors/:actor_id/client_tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIClientTokenControllerCreateParams,
    body: 'ClientTokenRequest',
    response: {
      201: 'ClientTokenCreateResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Client Tokens'],
      summary: 'Create a Client Token for a Service Account',
      operationId: 'PortalAPI.ClientTokenController.create',
    },
  })
  .delete('/actors/:actor_id/client_tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIClientTokenControllerDeleteAllParams,
    response: {
      200: 'DeletedClientTokensResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Client Tokens'],
      summary:
        'Delete all Client Tokens for service_account, account_user, or account_admin_user actors',
      operationId: 'PortalAPI.ClientTokenController.delete_all',
    },
  })
  .get('/actors/:actor_id/client_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIClientTokenControllerShowParams,
    response: {
      200: 'ClientTokenShowResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Client Tokens'],
      summary:
        'Show a Client Token for service_account, account_user, or account_admin_user actors',
      operationId: 'PortalAPI.ClientTokenController.show',
    },
  })
  .delete('/actors/:actor_id/client_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIClientTokenControllerDeleteParams,
    response: {
      200: 'DeletedClientTokenResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Client Tokens'],
      summary: 'Delete a Client Token',
      operationId: 'PortalAPI.ClientTokenController.delete',
    },
  })
  .get('/actors/:actor_id/external_identities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIExternalIdentityControllerShowParams,
    response: {
      200: 'ExternalIdentityResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['External Identities'],
      summary: 'Show External Identity',
      operationId: 'PortalAPI.ExternalIdentityController.show',
    },
  })
  .delete('/actors/:actor_id/external_identities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorsModel.PortalAPIExternalIdentityControllerDeleteParams,
    response: {
      200: 'ExternalIdentityResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['External Identities'],
      summary: 'Delete an External Identity',
      description:
        'Deletes an External Identity. Identities of admins can only be deleted in the portal.',
      operationId: 'PortalAPI.ExternalIdentityController.delete',
    },
  })
  .get('/actors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActorsModel.PortalAPIActorControllerIndexQuery,
    response: { 200: 'ActorsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Actors'],
      summary: 'List Actors',
      operationId: 'PortalAPI.ActorController.index',
    },
  })
  .post('/actors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorCreateRequest',
    response: {
      201: 'ActorResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Create an Actor',
      description: 'Creates an Actor. Admins can only be created in the portal.',
      operationId: 'PortalAPI.ActorController.create',
    },
  })
