import { Hono } from 'hono'
import { postListNotificationRulesHandler } from '../routes'

export const listNotificationRulesHandler = new Hono().post(
  '/listNotificationRules',
  postListNotificationRulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
