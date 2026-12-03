import { Hono } from 'hono'
import { postV1MetricsHandler, postV1TracesHandler, postV1LogsHandler } from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/metrics',
    postV1MetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/traces',
    postV1TracesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/logs',
    postV1LogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
