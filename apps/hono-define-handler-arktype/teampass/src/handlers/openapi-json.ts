import { Hono } from 'hono'
import { getOpenapiJsonHandler } from '../routes'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  getOpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
