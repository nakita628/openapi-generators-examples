import { Hono } from 'hono'
import {
  getActionDescribeCacheEngineVersionsHandler,
  postActionDescribeCacheEngineVersionsHandler,
} from '../routes'

export const actionDescribeCacheEngineVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeCacheEngineVersions',
    getActionDescribeCacheEngineVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCacheEngineVersions',
    postActionDescribeCacheEngineVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
