import { Hono } from 'hono'
import { postGlobalHandler } from '../routes'

export const globalHandler = new Hono().post(
  '/global',
  postGlobalHandler(async (c) => { throw new Error('Not implemented') }),
)
