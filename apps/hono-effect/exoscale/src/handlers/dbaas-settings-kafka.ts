import { Hono } from 'hono'

export const dbaasSettingsKafkaHandler = new Hono().get('/dbaas-settings-kafka', (c) => { throw new Error('Not implemented') })
