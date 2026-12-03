import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { KeyModel } from './model'

export const key = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/key', () => { throw new Error('Not implemented') }, {
    response: { 201: KeyModel.key_registerResponse201, 409: 'Error', default: t.Void() },
    detail: {
      tags: ['key', 'post'],
      description:
        'Register a new ID `JWT(sub, devtoken)`\n\nv5: `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_register',
    },
  })
  .delete('/key', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeyModel.key_revoke_nosecretQuery,
    response: {
      200: KeyModel.key_revoke_nosecretResponse200,
      401: 'Error',
      404: 'Error',
      409: 'Error',
      default: t.Void(),
    },
    detail: {
      tags: ['key', 'delete'],
      description:
        'Revoke an Authentiq ID using email & phone.\n\nIf called with `email` and `phone` only, a verification code \nwill be sent by email. Do a second call adding `code` to \ncomplete the revocation.\n',
      operationId: 'key_revoke_nosecret',
    },
  })
  .get('/key/:PK', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyModel.key_retrieveParams,
    response: {
      200: KeyModel.key_retrieveResponse200,
      404: 'Error',
      410: 'Error',
      default: t.Void(),
    },
    detail: {
      tags: ['key', 'get'],
      description: 'Get public details of an Authentiq ID.\n',
      operationId: 'key_retrieve',
    },
  })
  .put('/key/:PK', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyModel.key_bindParams,
    response: { 200: KeyModel.key_bindResponse200, 404: 'Error', 409: 'Error', default: t.Void() },
    detail: {
      tags: ['key', 'put'],
      description:
        'Update Authentiq ID by replacing the object.\n\nv4: `JWT(sub,email,phone)` to bind email/phone hash; \n\nv5: POST issuer-signed email & phone scopes\nand PUT to update registration `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_bind',
    },
  })
  .post('/key/:PK', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyModel.key_updateParams,
    response: { 200: KeyModel.key_updateResponse200, 404: 'Error', default: t.Void() },
    detail: {
      tags: ['key', 'post'],
      description:
        'update properties of an Authentiq ID.\n(not operational in v4; use PUT for now)\n\nv5: POST issuer-signed email & phone scopes in\na self-signed JWT\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_update',
    },
  })
  .delete('/key/:PK', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeyModel.key_revokeParams,
    query: KeyModel.key_revokeQuery,
    response: {
      200: KeyModel.key_revokeResponse200,
      401: 'Error',
      404: 'Error',
      default: t.Void(),
    },
    detail: {
      tags: ['key', 'delete'],
      description: 'Revoke an Identity (Key) with a revocation secret',
      operationId: 'key_revoke',
    },
  })
  .head('/key/:PK', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyModel.headKeyByPKParams,
    response: { 200: t.Void(), 404: t.Void(), 410: t.Void(), default: t.Void() },
    detail: {
      tags: ['key', 'head'],
      description: 'HEAD info on Authentiq ID\n',
      operationId: 'headKeyByPK',
    },
  })
