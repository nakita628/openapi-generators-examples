import { Hono } from 'hono'
import { getCeilHandler } from '../routes'

export const ceilHandler = new Hono().get(
  '/ceil',
  getCeilHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
