import { Hono } from 'hono'
import { getTimestagsHandler } from '../routes'

export const timestagsHandler = new Hono().get(
  '/timestags',
  getTimestagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
