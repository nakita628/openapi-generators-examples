import { Hono } from 'hono'

export const dbaasSettingsOpensearchHandler = new Hono().get(
  '/dbaas-settings-opensearch',
  (c) => { throw new Error('Not implemented') },
)
