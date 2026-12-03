import { Hono } from 'hono'
import { postMergeHandler } from '../routes'

export const mergeHandler = new Hono().post(
  '/merge',
  postMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
