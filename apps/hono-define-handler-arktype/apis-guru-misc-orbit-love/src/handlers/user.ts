import { Hono } from 'hono'
import { getUserHandler } from '../routes'

export const userHandler = new Hono().get(
  '/user',
  getUserHandler(async (c) => { throw new Error('Not implemented') }),
)
