import { Hono } from 'hono'
import { postSafetyReportHandler } from '../routes'

export const safetyHandler = new Hono().post(
  '/safety/report',
  postSafetyReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
