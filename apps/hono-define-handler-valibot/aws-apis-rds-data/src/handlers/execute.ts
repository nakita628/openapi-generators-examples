import { Hono } from 'hono'
import { postExecuteHandler } from '../routes'

export const executeHandler = new Hono().post(
  '/Execute',
  postExecuteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
