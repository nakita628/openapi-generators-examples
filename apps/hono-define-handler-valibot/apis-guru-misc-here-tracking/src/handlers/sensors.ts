import { Hono } from 'hono'
import {
  getSensorsV3Handler,
  postSensorsV3Handler,
  deleteSensorsV3Handler,
  getSensorsV3HealthHandler,
  getSensorsV3VersionHandler,
  getSensorsV3SensorRuleIdHandler,
  putSensorsV3SensorRuleIdHandler,
  deleteSensorsV3SensorRuleIdHandler,
} from '../routes'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    getSensorsV3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sensors/v3',
    postSensorsV3Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sensors/v3',
    deleteSensorsV3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sensors/v3/health',
    getSensorsV3HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sensors/v3/version',
    getSensorsV3VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sensors/v3/:sensorRuleId',
    getSensorsV3SensorRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    putSensorsV3SensorRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    deleteSensorsV3SensorRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
