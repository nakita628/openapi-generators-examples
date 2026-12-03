import { Hono } from 'hono'
import {
  getSsfStreamsIndexHandler,
  getSsfStreamsUuidIndexHandler,
  deleteSsfStreamsUuidIndexHandler,
} from '../routes'

export const ssfHandler = new Hono()
  .get(
    '/ssf/streams/',
    getSsfStreamsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ssf/streams/:uuid/',
    getSsfStreamsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ssf/streams/:uuid/',
    deleteSsfStreamsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
