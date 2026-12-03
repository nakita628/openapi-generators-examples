import { Hono } from 'hono'
import {
  getActionDescribeReservedNodesHandler,
  postActionDescribeReservedNodesHandler,
} from '../routes'

export const actionDescribeReservedNodesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodes',
    getActionDescribeReservedNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedNodes',
    postActionDescribeReservedNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
