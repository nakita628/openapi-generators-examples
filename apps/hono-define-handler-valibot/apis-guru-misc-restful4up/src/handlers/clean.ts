import { Hono } from 'hono'
import { headCleanHandler } from '../routes'

export const cleanHandler = new Hono().on(
  'HEAD',
  '/clean',
  headCleanHandler(async (c) => { throw new Error('Not implemented') }),
)
