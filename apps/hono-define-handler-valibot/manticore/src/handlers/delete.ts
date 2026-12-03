import { Hono } from 'hono'
import { postDeleteHandler } from '../routes'

export const deleteHandler = new Hono().post(
  '/delete',
  postDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
