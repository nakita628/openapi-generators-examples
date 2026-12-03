import { Hono } from 'hono'
import { getModulesHandler } from '../routes'

export const modulesHandler = new Hono().get(
  '/modules',
  getModulesHandler(async (c) => { throw new Error('Not implemented') }),
)
