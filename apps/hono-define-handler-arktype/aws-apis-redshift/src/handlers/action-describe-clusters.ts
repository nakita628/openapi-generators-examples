import { Hono } from 'hono'
import { getActionDescribeClustersHandler, postActionDescribeClustersHandler } from '../routes'

export const actionDescribeClustersHandler = new Hono()
  .get(
    '/#Action=DescribeClusters',
    getActionDescribeClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusters',
    postActionDescribeClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
