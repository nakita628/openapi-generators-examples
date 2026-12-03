import { Elysia, t } from 'elysia'
import { EntityModel } from './model'

export const entity = new Elysia()
  .get('/entity/v1', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EntityModel.GetEntitiesQuery,
    headers: EntityModel.GetEntitiesHeaders,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Get Entities', operationId: 'Get Entities' },
  })
  .get('/entity/v1/:relation', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EntityModel.FindTheRelativesOfAnEntityParams,
    query: EntityModel.FindTheRelativesOfAnEntityQuery,
    headers: EntityModel.FindTheRelativesOfAnEntityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Find the relatives of an entity',
      operationId: 'Find the relatives of an entity',
    },
  })
