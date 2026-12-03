import { Elysia, t } from 'elysia'
import {
  BasePluginConfigurationSchema,
  PluginInfoSchema,
  PluginStatusSchema,
  ProblemDetailsSchema,
} from '../../components/schemas'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .model({
    BasePluginConfiguration: BasePluginConfigurationSchema,
    PluginInfo: PluginInfoSchema,
    PluginStatus: PluginStatusSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .get('/Plugins', () => { throw new Error('Not implemented') }, {
    response: {
      200: PluginsModel.GetPluginsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Plugin'],
      summary: 'Gets a list of currently installed plugins.',
      operationId: 'GetPlugins',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Plugins/:pluginId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.UninstallPluginParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin.',
      operationId: 'UninstallPlugin',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Plugins/:pluginId/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.UninstallPluginByVersionParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin by version.',
      operationId: 'UninstallPluginByVersion',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Plugins/:pluginId/:version/Disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.DisablePluginParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Disable a plugin.',
      operationId: 'DisablePlugin',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Plugins/:pluginId/:version/Enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.EnablePluginParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Enables a disabled plugin.',
      operationId: 'EnablePlugin',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Plugins/:pluginId/:version/Image', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.GetPluginImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: "Gets a plugin's image.",
      operationId: 'GetPluginImage',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Plugins/:pluginId/Configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.GetPluginConfigurationParams,
    response: {
      200: 'BasePluginConfiguration',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Plugin'],
      summary: 'Gets plugin configuration.',
      operationId: 'GetPluginConfiguration',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Plugins/:pluginId/Configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.UpdatePluginConfigurationParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Updates plugin configuration.',
      description: 'Accepts plugin configuration as JSON body.',
      operationId: 'UpdatePluginConfiguration',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Plugins/:pluginId/Manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.GetPluginManifestParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: "Gets a plugin's manifest.",
      operationId: 'GetPluginManifest',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
