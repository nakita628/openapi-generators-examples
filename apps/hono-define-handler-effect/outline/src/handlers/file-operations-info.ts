import { Hono } from 'hono'
import { postFileOperationsInfoHandler } from '../routes'

export const fileOperationsInfoHandler = new Hono().post(
  '/fileOperations.info',
  postFileOperationsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
