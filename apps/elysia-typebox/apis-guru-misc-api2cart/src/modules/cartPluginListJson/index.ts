import { Elysia } from 'elysia'
import { PluginSchema, PluginListSchema } from '../../components/schemas'
import { CartPluginListJsonModel } from './model'

export const cartPluginListJson = new Elysia()
  .model({ Plugin: PluginSchema, PluginList: PluginListSchema })
  .get('/cart.plugin.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartPluginListJsonModel.CartPluginListQuery,
    response: { 200: CartPluginListJsonModel.CartPluginListResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Get list of installed plugins',
      operationId: 'CartPluginList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
