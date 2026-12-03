import { Hono } from 'hono'
import { getActuatorInfoHandler } from '../routes'

export const actuatorHandler = new Hono().get(
  '/actuator/info',
  getActuatorInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
