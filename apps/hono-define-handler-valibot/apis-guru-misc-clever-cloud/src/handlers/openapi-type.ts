import { Hono } from 'hono'
import { getOpenapiTypeHandler } from '../routes'

export const openapiTypeHandler = new Hono().get(
  '/openapi.:type',
  getOpenapiTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
