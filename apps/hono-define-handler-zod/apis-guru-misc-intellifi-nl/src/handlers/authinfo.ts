import { Hono } from 'hono'
import { getAuthinfoHandler } from '../routes'

export const authinfoHandler = new Hono().get(
  '/authinfo',
  getAuthinfoHandler(async (c) => { throw new Error('Not implemented') }),
)
