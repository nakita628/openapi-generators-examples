import { Hono } from 'hono'
import { getMeHandler } from '../routes'

export const meHandler = new Hono().get(
  '/me',
  getMeHandler(async (c) => { throw new Error('Not implemented') }),
)
