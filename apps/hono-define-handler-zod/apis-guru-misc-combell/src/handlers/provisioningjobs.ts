import { Hono } from 'hono'
import { getProvisioningjobsJobIdHandler } from '../routes'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  getProvisioningjobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
