import { Hono } from 'hono'
import { getLawsHandler } from '../routes'

export const lawsHandler = new Hono().get(
  '/laws',
  getLawsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
