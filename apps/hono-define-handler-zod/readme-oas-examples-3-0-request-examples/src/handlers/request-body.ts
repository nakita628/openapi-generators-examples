import { Hono } from 'hono'
import { putRequestBodyHandler, postRequestBodyHandler, patchRequestBodyHandler } from '../routes'

export const requestBodyHandler = new Hono()
  .put(
    '/requestBody',
    putRequestBodyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requestBody',
    postRequestBodyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/requestBody',
    patchRequestBodyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
