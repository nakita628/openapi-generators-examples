import { Hono } from 'hono'
import { postRestErrorHandlingHandler } from '../routes'

export const restErrorHandlingHandler = new Hono().post(
  '/rest-error-handling',
  postRestErrorHandlingHandler(async (c) => { throw new Error('Not implemented') }),
)
