import { Hono } from 'hono'
import { postUpdateGroupHandler } from '../routes'

export const updateGroupHandler = new Hono().post(
  '/UpdateGroup',
  postUpdateGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
