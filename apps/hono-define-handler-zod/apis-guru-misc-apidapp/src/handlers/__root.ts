import { Hono } from 'hono'
import { optionsHandler } from '../routes'

export const rootHandler = new Hono().options(
  '/',
  optionsHandler(async (c) => { throw new Error('Not implemented') }),
)
