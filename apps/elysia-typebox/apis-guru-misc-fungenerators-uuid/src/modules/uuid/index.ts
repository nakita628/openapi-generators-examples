import { Elysia, t } from 'elysia'
import { UuidModel } from './model'

export const uuid = new Elysia()
  .get('/uuid', ({ query }) => { throw new Error('Not implemented') }, {
    query: UuidModel.getUuidQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      operationId: 'getUuid',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .post('/uuid', ({ query }) => { throw new Error('Not implemented') }, {
    query: UuidModel.postUuidQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['UUID Parsing'],
      description: 'Parse a UUID string and return its version and check whether it is valid.',
      operationId: 'postUuid',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/uuid/version/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UuidModel.getUuidVersionByVersionParams,
    query: UuidModel.getUuidVersionByVersionQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      operationId: 'getUuidVersionByVersion',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
