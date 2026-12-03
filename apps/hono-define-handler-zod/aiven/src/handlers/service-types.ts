import { Hono } from 'hono'
import { getServiceTypesHandler } from '../routes'

export const serviceTypesHandler = new Hono().get(
  '/service_types',
  getServiceTypesHandler(async (c) => { throw new Error('Not implemented') }),
)
