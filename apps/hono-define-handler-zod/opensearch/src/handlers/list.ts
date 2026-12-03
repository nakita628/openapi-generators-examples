import { Hono } from 'hono'
import {
  getListHandler,
  getListIndicesHandler,
  getListIndicesIndexHandler,
  getListShardsHandler,
  getListShardsIndexHandler,
} from '../routes'

export const listHandler = new Hono()
  .get(
    '/_list',
    getListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_list/indices',
    getListIndicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_list/indices/:index',
    getListIndicesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_list/shards',
    getListShardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_list/shards/:index',
    getListShardsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
