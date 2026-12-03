import { Hono } from 'hono'
import { deleteDeleteHandler } from '../routes'

export const deleteHandler = new Hono().delete(
  '/delete',
  deleteDeleteHandler(async (c) => { throw new Error('Not implemented') }),
)
