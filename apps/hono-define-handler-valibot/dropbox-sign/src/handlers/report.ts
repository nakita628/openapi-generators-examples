import { Hono } from 'hono'
import { postReportCreateHandler } from '../routes'

export const reportHandler = new Hono().post(
  '/report/create',
  postReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
