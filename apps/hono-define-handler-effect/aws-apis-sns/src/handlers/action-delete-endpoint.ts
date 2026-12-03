import { Hono } from 'hono'
import { getActionDeleteEndpointHandler, postActionDeleteEndpointHandler } from '../routes'

export const actionDeleteEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteEndpoint',
    getActionDeleteEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteEndpoint',
    postActionDeleteEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
