import { Hono } from 'hono'

export const dbaasSettingsPgHandler = new Hono().get('/dbaas-settings-pg', (c) => { throw new Error('Not implemented') })
