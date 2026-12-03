import { Hono } from 'hono'
import { getDbaasSettingsMysqlHandler } from '../routes'

export const dbaasSettingsMysqlHandler = new Hono().get(
  '/dbaas-settings-mysql',
  getDbaasSettingsMysqlHandler(async (c) => { throw new Error('Not implemented') }),
)
