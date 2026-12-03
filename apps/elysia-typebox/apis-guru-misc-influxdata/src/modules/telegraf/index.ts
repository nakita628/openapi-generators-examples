import { Elysia } from 'elysia'
import { ErrorSchema, TelegrafPluginSchema, TelegrafPluginsSchema } from '../../components/schemas'
import { TelegrafModel } from './model'

export const telegraf = new Elysia()
  .model({
    Error: ErrorSchema,
    TelegrafPlugin: TelegrafPluginSchema,
    TelegrafPlugins: TelegrafPluginsSchema,
  })
  .get('/telegraf/plugins', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TelegrafModel.GetTelegrafPluginsQuery,
    headers: TelegrafModel.GetTelegrafPluginsHeaders,
    response: { 200: 'TelegrafPlugins', default: 'Error' },
    detail: {
      tags: ['Telegraf Plugins'],
      summary: 'List all Telegraf plugins',
      operationId: 'GetTelegrafPlugins',
    },
  })
