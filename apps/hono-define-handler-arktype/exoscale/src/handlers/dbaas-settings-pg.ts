import { Hono } from 'hono'
import { getDbaasSettingsPgHandler } from '../routes'

export const dbaasSettingsPgHandler = new Hono().get(
  '/dbaas-settings-pg',
  getDbaasSettingsPgHandler(async (c) => { throw new Error('Not implemented') }),
)
