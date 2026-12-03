import { Hono } from 'hono'
import { getOpenapiShaHandler } from '../routes'

export const openapiShaHandler = new Hono().get(
  '/openapi.sha',
  getOpenapiShaHandler(async (c) => { throw new Error('Not implemented') }),
)
