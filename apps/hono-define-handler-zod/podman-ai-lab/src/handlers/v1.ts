import { Hono } from 'hono'
import { getV1ModelsHandler, postV1ChatCompletionsHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/models',
    getV1ModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/chat/completions',
    postV1ChatCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
