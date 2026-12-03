import { Hono } from 'hono'

export const dbaasSettingsThanosHandler = new Hono().get('/dbaas-settings-thanos', (c) => { throw new Error('Not implemented') })
