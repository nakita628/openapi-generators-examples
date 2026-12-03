import { Elysia, t } from 'elysia'
import { OpenapiTypeModel } from './model'

export const openapiType = new Elysia().get('/openapi.:type', ({ params }) => { throw new Error('Not implemented') }, {
  params: OpenapiTypeModel.getOpenapiByTypeParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['all'],
    summary: 'Get the swagger for this API as {type}',
    description: 'Get the swagger for this API as {type}. Type can be either "yml" or "json".',
    operationId: 'getOpenapi.ByType',
  },
})
