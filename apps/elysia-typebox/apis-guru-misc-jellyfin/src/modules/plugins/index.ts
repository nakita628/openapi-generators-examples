import { Elysia, t } from 'elysia'
import {
  BasePluginConfigurationSchema,
  PluginInfoSchema,
  PluginSecurityInfoSchema,
  PluginStatusSchema,
  ProblemDetailsSchema,
  VersionSchema,
} from '../../components/schemas'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .model({
    BasePluginConfiguration: BasePluginConfigurationSchema,
    PluginInfo: PluginInfoSchema,
    PluginSecurityInfo: PluginSecurityInfoSchema,
    PluginStatus: PluginStatusSchema,
    ProblemDetails: ProblemDetailsSchema,
    Version: VersionSchema,
  })
  .get('/Plugins', () => { throw new Error('Not implemented') }, {
    response: { 200: PluginsModel.GetPluginsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Gets a list of currently installed plugins.',
      operationId: 'GetPlugins',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Plugins/SecurityInfo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PluginSecurityInfo',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Updates plugin security info.',
      operationId: 'UpdatePluginSecurityInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Plugins/:pluginId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.UninstallPluginParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: 'Uninstalls a plugin.',
      operationId: 'UninstallPlugin',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Plugins/:pluginId/Configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.GetPluginConfigurationParams,
    response: {
      200: 'BasePluginConfiguration',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['Plugins'],
      summary: 'Gets plugin configuration.',
      operationId: 'GetPluginConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Plugins/:pluginId/Configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.UpdatePluginConfigurationParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: 'Updates plugin configuration.',
      description: 'Accepts plugin configuration as JSON body.',
      operationId: 'UpdatePluginConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Plugins/:pluginId/Manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.GetPluginManifestParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: "Gets a plugin's manifest.",
      operationId: 'GetPluginManifest',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Plugins/:pluginId/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.UninstallPluginByVersionParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: 'Uninstalls a plugin by version.',
      operationId: 'UninstallPluginByVersion',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Plugins/:pluginId/:version/Disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.DisablePluginParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: 'Disable a plugin.',
      operationId: 'DisablePlugin',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Plugins/:pluginId/:version/Enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.EnablePluginParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: 'Enables a disabled plugin.',
      operationId: 'EnablePlugin',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Plugins/:pluginId/:version/Image', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.GetPluginImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Plugins'],
      summary: "Gets a plugin's image.",
      operationId: 'GetPluginImage',
      security: [{ CustomAuthentication: [] }],
    },
  })
