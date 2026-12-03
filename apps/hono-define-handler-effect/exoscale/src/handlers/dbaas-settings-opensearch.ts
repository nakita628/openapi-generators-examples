import { Hono } from 'hono'
import { getDbaasSettingsOpensearchHandler } from '../routes'

export const dbaasSettingsOpensearchHandler = new Hono().get(
  '/dbaas-settings-opensearch',
  getDbaasSettingsOpensearchHandler(async (c) => { throw new Error('Not implemented') }),
)
