import { Elysia, t } from 'elysia'
import { ConfigurationModel } from './model'

export const configuration = new Elysia().get('/configuration', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: ConfigurationModel.extensionConfigurationHeaders,
  response: { 200: t.Void(), 304: t.Void() },
  detail: {
    tags: ['config'],
    summary: 'Configuration Resource',
    operationId: 'extensionConfiguration',
  },
})
