import { Hono } from 'hono'
import { postDeleteObjectsOnCancelHandler } from '../routes'

export const deleteObjectsOnCancelHandler = new Hono().post(
  '/DeleteObjectsOnCancel',
  postDeleteObjectsOnCancelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
