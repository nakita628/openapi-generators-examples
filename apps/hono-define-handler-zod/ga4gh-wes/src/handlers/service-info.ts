import { Hono } from 'hono'
import { getServiceInfoHandler } from '../routes'

export const serviceInfoHandler = new Hono().get(
  '/service-info',
  getServiceInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
