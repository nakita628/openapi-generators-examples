import { Elysia, t } from 'elysia'
import {
  SecureSendCreateBodySchema,
  SecureSendCreatedSchema,
  SecureSendLinkSchema,
  SecureSendNoteSchema,
  SecureSendPolicySchema,
  SecureSendRevokedSchema,
} from '../../components/schemas'
import { SecuresendModel } from './model'

export const securesend = new Elysia()
  .model({
    SecureSendCreateBody: SecureSendCreateBodySchema,
    SecureSendCreated: SecureSendCreatedSchema,
    SecureSendLink: SecureSendLinkSchema,
    SecureSendNote: SecureSendNoteSchema,
    SecureSendPolicy: SecureSendPolicySchema,
    SecureSendRevoked: SecureSendRevokedSchema,
  })
  .get('/secureSend/policy', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'SecureSendPolicy',
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Secure Send policy for API clients',
      description:
        'Instance limits and options a client needs to build its Secure Send form. Always 200: hide the item action when enabled or item_send_allowed is false, and the note action when note_send_allowed is false. Not counted as user activity.',
      operationId: 'secureSendPolicy',
    },
  })
  .post('/secureSend/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecureSendCreateBody',
    response: {
      201: 'SecureSendCreated',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Create a Secure Send link for an item or a note',
      description:
        'Creates a limited-view, expiring link to a snapshot of an item the caller can read (type item, the default) or to a note whose content the caller supplies (type note, requires the note sends setting), with the same policy, audit and email delivery as the web interface. Requires the read right, one-time view links and the secure_send_api_enabled setting. The returned url is a bearer secret: never log it, and send the passphrase through another channel. No Idempotency-Key support: a lost response leaves at most one unused link, which expires on its own. Error responses carry a machine-readable reason member.',
      operationId: 'secureSendCreate',
    },
  })
  .get('/secureSend/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecuresendModel.secureSendListQuery,
    response: {
      200: SecuresendModel.secureSendListResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: "List the caller's Secure Send links",
      description:
        "The caller's links, created through the web or the API, that can still be opened or are suspended by a policy, newest first. Expired, exhausted and blocked links, and item links whose item the caller can no longer read, are left out. Never returns a link URL, which the server does not keep. Requires the read right only; does not depend on secure_send_api_enabled, so a client can find links to revoke. Empty while one-time view links are off.",
      operationId: 'secureSendList',
    },
  })
  .delete('/secureSend/revoke', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecuresendModel.secureSendRevokeQuery,
    response: {
      200: 'SecureSendRevoked',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: "Revoke one of the caller's Secure Send links",
      description:
        'Deletes a link the caller created, through the web or the API, and records a revoked event in the Secure Send audit journal. Requires the read right only, like create. Available whatever the Secure Send settings, like the web: removing a link only narrows exposure. A link that does not exist and a link of another user both answer 404 not_found, so a retry after a lost response also answers 404: treat it as revoked. No Idempotency-Key support.',
      operationId: 'secureSendRevoke',
    },
  })
