import { Hono } from 'hono'
import { getApiV1CloudPluginHandler, getApiV1LlmApiHandler } from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cloud-plugin',
    getApiV1CloudPluginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/llm-api',
    getApiV1LlmApiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
