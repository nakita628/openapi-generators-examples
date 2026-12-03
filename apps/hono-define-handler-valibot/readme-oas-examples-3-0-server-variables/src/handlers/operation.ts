import { Hono } from 'hono'
import { postOperationHandler } from '../routes'

export const operationHandler = new Hono().post(
  '/operation',
  postOperationHandler(async (c) => { throw new Error('Not implemented') }),
)
