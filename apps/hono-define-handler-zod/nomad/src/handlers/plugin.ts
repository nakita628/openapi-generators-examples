import { Hono } from 'hono'
import { getPluginCsiPluginIDHandler } from '../routes'

export const pluginHandler = new Hono().get(
  '/plugin/csi/:pluginID',
  getPluginCsiPluginIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
