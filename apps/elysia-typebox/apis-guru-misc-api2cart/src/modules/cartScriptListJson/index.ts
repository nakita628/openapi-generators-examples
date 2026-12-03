import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ModelResponseCartScriptListSchema,
  PaginationSchema,
  ResponseCartScriptListResultSchema,
  ScriptSchema,
} from '../../components/schemas'
import { CartScriptListJsonModel } from './model'

export const cartScriptListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    ModelResponseCartScriptList: ModelResponseCartScriptListSchema,
    Pagination: PaginationSchema,
    ResponseCartScriptListResult: ResponseCartScriptListResultSchema,
    Script: ScriptSchema,
  })
  .get('/cart.script.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartScriptListJsonModel.CartScriptListQuery,
    response: { 200: 'ModelResponseCartScriptList' },
    detail: {
      tags: ['cart'],
      description: 'Get scripts installed to the storefront',
      operationId: 'CartScriptList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
