import { Hono } from 'hono'
import { getDbaasSettingsThanosHandler } from '../routes'

export const dbaasSettingsThanosHandler = new Hono().get(
  '/dbaas-settings-thanos',
  getDbaasSettingsThanosHandler(async (c) => { throw new Error('Not implemented') }),
)
