import { Hono } from 'hono'
import { postUpdateGroupHandler } from '../routes'

export const updateGroupHandler = new Hono().post(
  '/update-group',
  postUpdateGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
