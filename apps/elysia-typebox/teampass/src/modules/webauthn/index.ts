import { Elysia, t } from 'elysia'
import {
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
} from '../../components/schemas'
import { WebauthnModel } from './model'

export const webauthn = new Elysia()
  .model({
    WebauthnAssertBody: WebauthnAssertBodySchema,
    WebauthnAssertion: WebauthnAssertionSchema,
    WebauthnCreateBody: WebauthnCreateBodySchema,
    WebauthnCreatedCredential: WebauthnCreatedCredentialSchema,
    WebauthnCredential: WebauthnCredentialSchema,
  })
  .post('/webauthn/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebauthnCreateBody',
    response: {
      201: 'WebauthnCreatedCredential',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Create a passkey on an item',
      description:
        "TeamPass acts as the authenticator: it generates an ES256 key pair, stores the private key encrypted like an item password and returns what the extension needs to build the PublicKeyCredential. Needs the update right and edit access to the item's folder. Returns 503 while passkey support is disabled.",
      operationId: 'webauthnCreate',
    },
  })
  .get('/webauthn/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebauthnModel.webauthnListQuery,
    response: {
      200: WebauthnModel.webauthnListResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'List usable passkeys',
      description:
        'Passkeys on items the caller can read, whose keys have reached the caller. At least one filter is mandatory.',
      operationId: 'webauthnList',
    },
  })
  .post('/webauthn/assert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebauthnAssertBody',
    response: {
      200: 'WebauthnAssertion',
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
      summary: 'Sign an assertion with a passkey',
      description:
        "The private key is decrypted and used on the server only. Each call increments the signature counter and is written to the item history. 422 when the caller's keys cannot decrypt the passkey yet (retry once the background task has distributed them).",
      operationId: 'webauthnAssert',
    },
  })
  .delete('/webauthn/delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebauthnModel.webauthnDeleteQuery,
    response: {
      200: WebauthnModel.webauthnDeleteResponse200,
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
      summary: 'Delete a passkey',
      description:
        "Deletes the passkey and its encryption keys. Needs the update right and edit access to the item's folder. The account on the site keeps the public key: remove it there too.",
      operationId: 'webauthnDelete',
    },
  })
