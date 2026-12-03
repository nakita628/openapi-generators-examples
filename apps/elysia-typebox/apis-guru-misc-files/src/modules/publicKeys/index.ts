import { Elysia, t } from 'elysia'
import { PublicKeyEntitySchema } from '../../components/schemas'
import { PublicKeysModel } from './model'

export const publicKeys = new Elysia()
  .model({ PublicKeyEntity: PublicKeyEntitySchema })
  .get('/public_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicKeysModel.GetPublicKeysQuery,
    response: {
      200: PublicKeysModel.GetPublicKeysResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['public_keys'],
      summary: 'List Public Keys',
      description: 'List Public Keys',
      operationId: 'GetPublicKeys',
    },
  })
  .post('/public_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: PublicKeysModel.PostPublicKeysBody,
    response: {
      201: 'PublicKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['public_keys'],
      summary: 'Create Public Key',
      description: 'Create Public Key',
      operationId: 'PostPublicKeys',
    },
  })
  .get('/public_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicKeysModel.GetPublicKeysIdParams,
    response: {
      200: 'PublicKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['public_keys'],
      summary: 'Show Public Key',
      description: 'Show Public Key',
      operationId: 'GetPublicKeysId',
    },
  })
  .delete('/public_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicKeysModel.DeletePublicKeysIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['public_keys'],
      summary: 'Delete Public Key',
      description: 'Delete Public Key',
      operationId: 'DeletePublicKeysId',
    },
  })
  .patch('/public_keys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicKeysModel.PatchPublicKeysIdParams,
    body: PublicKeysModel.PatchPublicKeysIdBody,
    response: {
      200: 'PublicKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['public_keys'],
      summary: 'Update Public Key',
      description: 'Update Public Key',
      operationId: 'PatchPublicKeysId',
    },
  })
