import { Hono } from 'hono'
import { getUserSystemOverridesIndexHandler } from '../routes'

export const userSystemOverridesHandler = new Hono().get(
  '/UserSystemOverrides/',
  getUserSystemOverridesIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
