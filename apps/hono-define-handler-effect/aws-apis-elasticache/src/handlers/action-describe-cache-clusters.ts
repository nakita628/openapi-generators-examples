import { Hono } from 'hono'
import {
  getActionDescribeCacheClustersHandler,
  postActionDescribeCacheClustersHandler,
} from '../routes'

export const actionDescribeCacheClustersHandler = new Hono()
  .get(
    '/#Action=DescribeCacheClusters',
    getActionDescribeCacheClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCacheClusters',
    postActionDescribeCacheClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
