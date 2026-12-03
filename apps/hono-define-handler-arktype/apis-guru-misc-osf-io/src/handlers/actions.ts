import { Hono } from 'hono'
import { getActionsIndexHandler } from '../routes'

export const actionsHandler = new Hono().get(
  '/actions/',
  getActionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
