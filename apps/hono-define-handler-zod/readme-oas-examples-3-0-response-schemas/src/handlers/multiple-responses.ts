import { Hono } from 'hono'
import { getMultipleResponsesObjectHandler } from '../routes'

export const multipleResponsesHandler = new Hono().get(
  '/multiple-responses/object',
  getMultipleResponsesObjectHandler(async (c) => { throw new Error('Not implemented') }),
)
