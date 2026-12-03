import { Hono } from 'hono'
import { getUserExtensionsHandler } from '../routes'

export const userExtensionsHandler = new Hono().get(
  '/user-extensions',
  getUserExtensionsHandler(async (c) => { throw new Error('Not implemented') }),
)
