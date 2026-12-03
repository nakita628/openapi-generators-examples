import { Hono } from 'hono'
import { getIndexingConfigHandler, postIndexingConfigHandler } from '../routes'

export const indexingHandler = new Hono()
  .get(
    '/indexing/config',
    getIndexingConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexing/config',
    postIndexingConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
