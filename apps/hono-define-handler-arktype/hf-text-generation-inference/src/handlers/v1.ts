import { Hono } from 'hono'
import {
  postV1ChatCompletionsHandler,
  postV1CompletionsHandler,
  getV1ModelsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/chat/completions',
    postV1ChatCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/completions',
    postV1CompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models',
    getV1ModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
