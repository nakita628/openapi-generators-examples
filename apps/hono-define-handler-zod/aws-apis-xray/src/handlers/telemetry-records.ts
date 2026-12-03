import { Hono } from 'hono'
import { postTelemetryRecordsHandler } from '../routes'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  postTelemetryRecordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
