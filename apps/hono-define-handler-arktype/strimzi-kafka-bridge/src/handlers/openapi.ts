import { Hono } from 'hono'
import { getOpenapiHandler, getOpenapiV3Handler } from '../routes'

export const openapiHandler = new Hono()
  .get(
    '/openapi',
    getOpenapiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/openapi/v3',
    getOpenapiV3Handler(async (c) => { throw new Error('Not implemented') }),
  )
