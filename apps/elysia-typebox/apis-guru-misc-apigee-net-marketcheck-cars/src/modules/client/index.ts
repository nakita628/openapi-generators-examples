import { Elysia, t } from 'elysia'
import { ClientModel } from './model'

export const client = new Elysia()
  .get('/client/configure/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientModel.getQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['client filters'],
      summary: 'get client filters',
      description: 'get client filters',
      operationId: 'get',
    },
  })
  .post('/client/configure/set', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClientModel.setQuery,
    body: ClientModel.setBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['client filters'],
      summary: 'set client filters',
      description: 'set client filters',
      operationId: 'set',
    },
  })
