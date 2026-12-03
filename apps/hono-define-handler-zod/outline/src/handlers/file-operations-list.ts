import { Hono } from 'hono'
import { postFileOperationsListHandler } from '../routes'

export const fileOperationsListHandler = new Hono().post(
  '/fileOperations.list',
  postFileOperationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
