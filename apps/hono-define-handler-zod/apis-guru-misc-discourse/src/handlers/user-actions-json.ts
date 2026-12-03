import { Hono } from 'hono'
import { getUserActionsJsonHandler } from '../routes'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  getUserActionsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
