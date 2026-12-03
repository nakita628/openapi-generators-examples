import { Hono } from 'hono'
import { postUpdateGroupQueryHandler } from '../routes'

export const updateGroupQueryHandler = new Hono().post(
  '/update-group-query',
  postUpdateGroupQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
