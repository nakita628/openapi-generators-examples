import { Hono } from 'hono'
import { getApiChangeRequestsHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/api/changeRequests',
  getApiChangeRequestsHandler(async (c) => { throw new Error('Not implemented') }),
)
