import { Hono } from 'hono'
import { getOpenapiHandler } from '../routes'

export const openapiHandler = new Hono().get(
  '//openapi',
  getOpenapiHandler(async (c) => { throw new Error('Not implemented') }),
)
