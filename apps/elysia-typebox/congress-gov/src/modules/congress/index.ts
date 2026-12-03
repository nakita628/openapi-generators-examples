import { Elysia, t } from 'elysia'
import { CongressSchema, CongressesSchema, SessionsSchema } from '../../components/schemas'
import { CongressModel } from './model'

export const congress = new Elysia()
  .model({ Congress: CongressSchema, Congresses: CongressesSchema, Sessions: SessionsSchema })
  .get('/congress', ({ query }) => { throw new Error('Not implemented') }, {
    query: CongressModel.getCongressesQuery,
    response: { 200: 'Congresses', 400: t.Void() },
    detail: {
      tags: ['congress'],
      summary: 'Returns a list of congresses and congressional sessions.',
      description: 'Returns a list of congresses and congressional sessions.',
      operationId: 'getCongresses',
    },
  })
  .get('/congress/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CongressModel.getCongressByNumberParams,
    query: CongressModel.getCongressByNumberQuery,
    response: { 200: 'Congresses', 400: t.Void() },
    detail: {
      tags: ['congress'],
      summary: 'Returns a list of congresses and congressional sessions.',
      description: 'Returns a list of congresses and congressional sessions.',
      operationId: 'getCongressByNumber',
    },
  })
  .get('/congress/current', ({ query }) => { throw new Error('Not implemented') }, {
    query: CongressModel.getCurrentCongressQuery,
    response: { 200: 'Congresses', 400: t.Void() },
    detail: {
      tags: ['congress'],
      summary: 'Returns a list of congresses and congressional sessions.',
      description: 'Returns a list of congresses and congressional sessions.',
      operationId: 'getCurrentCongress',
    },
  })
