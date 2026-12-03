import { Hono } from 'hono'
import { getDbaasSettingsValkeyHandler } from '../routes'

export const dbaasSettingsValkeyHandler = new Hono().get(
  '/dbaas-settings-valkey',
  getDbaasSettingsValkeyHandler(async (c) => { throw new Error('Not implemented') }),
)
