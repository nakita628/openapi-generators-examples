import { Hono } from 'hono'
import { getDbaasSettingsClickhouseHandler } from '../routes'

export const dbaasSettingsClickhouseHandler = new Hono().get(
  '/dbaas-settings-clickhouse',
  getDbaasSettingsClickhouseHandler(async (c) => { throw new Error('Not implemented') }),
)
