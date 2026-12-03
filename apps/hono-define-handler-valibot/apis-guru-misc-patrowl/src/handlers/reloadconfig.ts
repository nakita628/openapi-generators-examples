import { Hono } from 'hono'
import { getReloadconfigHandler } from '../routes'

export const reloadconfigHandler = new Hono().get(
  '/reloadconfig',
  getReloadconfigHandler(async (c) => { throw new Error('Not implemented') }),
)
