import { Hono } from 'hono'
import { getDbaasSettingsKafkaHandler } from '../routes'

export const dbaasSettingsKafkaHandler = new Hono().get(
  '/dbaas-settings-kafka',
  getDbaasSettingsKafkaHandler(async (c) => { throw new Error('Not implemented') }),
)
