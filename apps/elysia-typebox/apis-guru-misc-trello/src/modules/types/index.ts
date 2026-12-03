import { Elysia, t } from 'elysia'
import { TypesModel } from './model'

export const types = new Elysia().get('/types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: TypesModel.getTypesByIdParams,
  query: TypesModel.getTypesByIdQuery,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['type'],
    summary: 'getTypesById()',
    operationId: 'getTypesById',
    security: [{ api_key: [] }, { api_token: [] }],
  },
})
