import { Hono } from 'hono'
import { getServiceCredentialsHandler, getServiceCredentialsIdHandler } from '../routes'

export const serviceCredentialsHandler = new Hono()
  .get(
    '/service_credentials',
    getServiceCredentialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_credentials/:id',
    getServiceCredentialsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
