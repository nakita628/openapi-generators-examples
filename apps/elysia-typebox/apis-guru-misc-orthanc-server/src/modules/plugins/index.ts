import { Elysia, t } from 'elysia'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .get('/plugins', () => { throw new Error('Not implemented') }, {
    response: { 200: PluginsModel.getPluginsResponse200 },
    detail: {
      tags: ['System'],
      summary: 'List plugins',
      description: 'List all the installed plugins',
      operationId: 'getPlugins',
    },
  })
  .get('/plugins/explorer.js', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'JavaScript extensions to Orthanc Explorer',
      description:
        'Get the JavaScript extensions that are installed by all the plugins using the `OrthancPluginExtendOrthancExplorer()` function of the plugin SDK. This route is for internal use of Orthanc Explorer.',
      operationId: 'getPluginsExplorer.js',
    },
  })
  .get('/plugins/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.getPluginsByIdParams,
    response: { 200: PluginsModel.getPluginsByIdResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Get plugin',
      description:
        'Get system information about the plugin whose identifier is provided in the URL',
      operationId: 'getPluginsById',
    },
  })
