import { Hono } from 'hono'
import { getGetHandler } from '../routes'

export const getHandler = new Hono().get(
  '/get',
  getGetHandler(async (c) => { throw new Error('Not implemented') }),
)
