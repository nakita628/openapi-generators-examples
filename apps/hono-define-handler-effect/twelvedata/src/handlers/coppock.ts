import { Hono } from 'hono'
import { getCoppockHandler } from '../routes'

export const coppockHandler = new Hono().get(
  '/coppock',
  getCoppockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
