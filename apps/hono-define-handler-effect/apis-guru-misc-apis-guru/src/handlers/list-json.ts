import { Hono } from 'hono'
import { getListJsonHandler } from '../routes'

export const listJsonHandler = new Hono().get(
  '/list.json',
  getListJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
