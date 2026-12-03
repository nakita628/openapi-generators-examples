import { Hono } from 'hono'

export const dbaasSettingsMysqlHandler = new Hono().get('/dbaas-settings-mysql', (c) => { throw new Error('Not implemented') })
