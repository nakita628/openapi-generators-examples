import { Hono } from 'hono'

export const dbaasSettingsClickhouseHandler = new Hono().get(
  '/dbaas-settings-clickhouse',
  (c) => { throw new Error('Not implemented') },
)
