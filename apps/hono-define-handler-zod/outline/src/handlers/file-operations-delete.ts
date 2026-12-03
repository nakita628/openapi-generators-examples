import { Hono } from 'hono'
import { postFileOperationsDeleteHandler } from '../routes'

export const fileOperationsDeleteHandler = new Hono().post(
  '/fileOperations.delete',
  postFileOperationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
