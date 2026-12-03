import { Elysia } from 'elysia'
import {
  IdReadOnlySchema,
  KeySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { KeysModel } from './model'

export const keys = new Elysia()
  .model({
    IdReadOnly: IdReadOnlySchema,
    Key: KeySchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeysModel.getKeysQuery,
    response: { 200: KeysModel.getKeysResponse200 },
    detail: {
      tags: ['keys'],
      summary: 'Get all keys',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeys',
      security: [{ CookieSid: [] }],
    },
  })
  .post('/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Key',
    response: { 201: 'ResponseDefaultResource' },
    detail: {
      tags: ['keys'],
      summary: 'Create key',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addKey',
      security: [{ CookieSid: [] }],
    },
  })
  .get('/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.getKeyByIdParams,
    response: { 200: 'Key' },
    detail: {
      tags: ['keys'],
      summary: 'Get key',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeyById',
      security: [{ CookieSid: [] }],
    },
  })
  .put('/keys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KeysModel.updateKeyParams,
    body: 'Key',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['keys'],
      summary: 'Update existing key',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateKey',
      security: [{ CookieSid: [] }],
    },
  })
  .delete('/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.deleteKeyParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['keys'],
      summary: 'Delete key',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteKey',
      security: [{ CookieSid: [] }],
    },
  })
