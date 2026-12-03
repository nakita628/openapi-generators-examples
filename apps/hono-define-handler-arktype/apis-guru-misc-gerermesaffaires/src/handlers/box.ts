import { Hono } from 'hono'
import { getBoxMenusHandler } from '../routes'

export const boxHandler = new Hono().get(
  '/box/menus',
  getBoxMenusHandler(async (c) => { throw new Error('Not implemented') }),
)
