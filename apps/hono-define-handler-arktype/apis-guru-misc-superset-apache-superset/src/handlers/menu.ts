import { Hono } from 'hono'
import { getMenuIndexHandler } from '../routes'

export const menuHandler = new Hono().get(
  '/menu/',
  getMenuIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
