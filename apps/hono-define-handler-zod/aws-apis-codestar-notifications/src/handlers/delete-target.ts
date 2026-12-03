import { Hono } from 'hono'
import { postDeleteTargetHandler } from '../routes'

export const deleteTargetHandler = new Hono().post(
  '/deleteTarget',
  postDeleteTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
