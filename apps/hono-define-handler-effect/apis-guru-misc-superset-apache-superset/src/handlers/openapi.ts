import { Hono } from 'hono'
import { getOpenapiVersionOpenapiHandler } from '../routes'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  getOpenapiVersionOpenapiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
