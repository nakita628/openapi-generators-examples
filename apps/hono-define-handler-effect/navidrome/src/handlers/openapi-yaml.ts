import { Hono } from 'hono'
import { getOpenapiYamlHandler } from '../routes'

export const openapiYamlHandler = new Hono().get(
  '/openapi.yaml',
  getOpenapiYamlHandler(async (c) => { throw new Error('Not implemented') }),
)
