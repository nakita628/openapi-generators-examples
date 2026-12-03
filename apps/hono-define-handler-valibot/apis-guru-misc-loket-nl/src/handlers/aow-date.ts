import { Hono } from 'hono'
import { getAowDateHandler } from '../routes'

export const aowDateHandler = new Hono().get(
  '/aowDate',
  getAowDateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
