import { Hono } from 'hono'
import {
  getActionDescribeCacheParametersHandler,
  postActionDescribeCacheParametersHandler,
} from '../routes'

export const actionDescribeCacheParametersHandler = new Hono()
  .get(
    '/#Action=DescribeCacheParameters',
    getActionDescribeCacheParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCacheParameters',
    postActionDescribeCacheParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
