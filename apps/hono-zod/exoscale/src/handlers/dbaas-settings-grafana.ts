import { Hono } from 'hono'

export const dbaasSettingsGrafanaHandler = new Hono().get('/dbaas-settings-grafana', (c) => { throw new Error('Not implemented') })
