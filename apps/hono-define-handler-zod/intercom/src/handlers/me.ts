import { Hono } from 'hono'
import { getMeHandler } from '../routes'

export const meHandler = new Hono().get(
  '/me',
  getMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
