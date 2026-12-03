import { Hono } from 'hono'
import {
  getResolveClusterHandler,
  getResolveClusterNameHandler,
  getResolveIndexNameHandler,
  postResolveIndexNameHandler,
} from '../routes'

export const resolveHandler = new Hono()
  .get(
    '/_resolve/cluster',
    getResolveClusterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_resolve/cluster/:name',
    getResolveClusterNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_resolve/index/:name',
    getResolveIndexNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_resolve/index/:name',
    postResolveIndexNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
