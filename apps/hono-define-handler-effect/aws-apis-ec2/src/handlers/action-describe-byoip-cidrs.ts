import { Hono } from 'hono'
import { getActionDescribeByoipCidrsHandler, postActionDescribeByoipCidrsHandler } from '../routes'

export const actionDescribeByoipCidrsHandler = new Hono()
  .get(
    '/#Action=DescribeByoipCidrs',
    getActionDescribeByoipCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeByoipCidrs',
    postActionDescribeByoipCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
