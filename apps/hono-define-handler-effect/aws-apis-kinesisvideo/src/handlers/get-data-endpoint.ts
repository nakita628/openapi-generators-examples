import { Hono } from 'hono'
import { postGetDataEndpointHandler } from '../routes'

export const getDataEndpointHandler = new Hono().post(
  '/getDataEndpoint',
  postGetDataEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
