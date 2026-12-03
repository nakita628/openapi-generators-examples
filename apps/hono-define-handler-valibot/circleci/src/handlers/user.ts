import { Hono } from 'hono'
import { getUserIdHandler } from '../routes'

export const userHandler = new Hono().get(
  '/user/:id',
  getUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
