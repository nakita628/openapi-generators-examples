import { Hono } from 'hono'
import {
  getActionDescribeVolumeStatusHandler,
  postActionDescribeVolumeStatusHandler,
} from '../routes'

export const actionDescribeVolumeStatusHandler = new Hono()
  .get(
    '/#Action=DescribeVolumeStatus',
    getActionDescribeVolumeStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVolumeStatus',
    postActionDescribeVolumeStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
