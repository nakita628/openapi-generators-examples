import { Hono } from 'hono'
import { getActionDescribeKeyPairsHandler, postActionDescribeKeyPairsHandler } from '../routes'

export const actionDescribeKeyPairsHandler = new Hono()
  .get(
    '/#Action=DescribeKeyPairs',
    getActionDescribeKeyPairsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeKeyPairs',
    postActionDescribeKeyPairsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
