import { Elysia, t } from 'elysia'
import { CSIPluginListStubSchema } from '../../components/schemas'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .model({ CSIPluginListStub: CSIPluginListStubSchema })
  .get('/plugins', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PluginsModel.GetPluginsQuery,
    headers: PluginsModel.GetPluginsHeaders,
    response: {
      200: PluginsModel.GetPluginsResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Plugins'], operationId: 'GetPlugins', security: [{ 'X-Nomad-Token': [] }] },
  })
