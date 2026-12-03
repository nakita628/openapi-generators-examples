import { Hono } from 'hono'
import { getDivHandler } from '../routes'

export const divHandler = new Hono().get(
  '/div',
  getDivHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
