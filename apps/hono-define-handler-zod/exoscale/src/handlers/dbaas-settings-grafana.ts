import { Hono } from 'hono'
import { getDbaasSettingsGrafanaHandler } from '../routes'

export const dbaasSettingsGrafanaHandler = new Hono().get(
  '/dbaas-settings-grafana',
  getDbaasSettingsGrafanaHandler(async (c) => { throw new Error('Not implemented') }),
)
