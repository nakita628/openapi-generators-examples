import { Hono } from 'hono'
import {
  getPluginsHandler,
  postPluginsSecurityInfoHandler,
  deletePluginsPluginIdHandler,
  getPluginsPluginIdConfigurationHandler,
  postPluginsPluginIdConfigurationHandler,
  postPluginsPluginIdManifestHandler,
  deletePluginsPluginIdVersionHandler,
  postPluginsPluginIdVersionDisableHandler,
  postPluginsPluginIdVersionEnableHandler,
  getPluginsPluginIdVersionImageHandler,
} from '../routes'

export const pluginsHandler = new Hono()
  .get(
    '/Plugins',
    getPluginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Plugins/SecurityInfo',
    postPluginsSecurityInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Plugins/:pluginId',
    deletePluginsPluginIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    getPluginsPluginIdConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    postPluginsPluginIdConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    postPluginsPluginIdManifestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Plugins/:pluginId/:version',
    deletePluginsPluginIdVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    postPluginsPluginIdVersionDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    postPluginsPluginIdVersionEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    getPluginsPluginIdVersionImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
