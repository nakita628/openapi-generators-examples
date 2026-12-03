import { Hono } from 'hono'
import {
  getActionDescribeVolumeAttributeHandler,
  postActionDescribeVolumeAttributeHandler,
} from '../routes'

export const actionDescribeVolumeAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeVolumeAttribute',
    getActionDescribeVolumeAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVolumeAttribute',
    postActionDescribeVolumeAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
