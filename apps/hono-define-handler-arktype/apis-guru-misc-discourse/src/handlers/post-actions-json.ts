import { Hono } from 'hono'
import { postPostActionsJsonHandler } from '../routes'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  postPostActionsJsonHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
