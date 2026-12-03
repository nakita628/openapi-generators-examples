import { Elysia, t } from 'elysia'
import { ConfigurationsModel } from './model'

export const configurations = new Elysia().get('/configurations', ({ query }) => { throw new Error('Not implemented') }, {
  query: ConfigurationsModel.configurations_listQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['configurations'],
    operationId: 'configurations_list',
    security: [{ tokenAuth: [] }],
  },
})
