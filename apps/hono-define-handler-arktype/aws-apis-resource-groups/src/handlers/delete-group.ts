import { Hono } from 'hono'
import { postDeleteGroupHandler } from '../routes'

export const deleteGroupHandler = new Hono().post(
  '/delete-group',
  postDeleteGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
