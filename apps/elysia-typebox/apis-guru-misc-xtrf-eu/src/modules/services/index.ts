import { Elysia, t } from 'elysia'
import { ServicesModel } from './model'

export const services = new Elysia()
  .get('/services/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getAllActiveQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns active services list',
      description: 'Returns active workflows list',
      operationId: 'getAllActive',
    },
  })
  .get('/services/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getAll_3Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns services list',
      description: 'Returns workflows list. Both active and not active ones.',
      operationId: 'getAll_3',
    },
  })
