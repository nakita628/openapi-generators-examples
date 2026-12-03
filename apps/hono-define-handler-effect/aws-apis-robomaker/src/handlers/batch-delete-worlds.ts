import { Hono } from 'hono'
import { postBatchDeleteWorldsHandler } from '../routes'

export const batchDeleteWorldsHandler = new Hono().post(
  '/batchDeleteWorlds',
  postBatchDeleteWorldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
