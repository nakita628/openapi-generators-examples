import { Hono } from 'hono'
import { getActionDescribeVolumesHandler, postActionDescribeVolumesHandler } from '../routes'

export const actionDescribeVolumesHandler = new Hono()
  .get(
    '/#Action=DescribeVolumes',
    getActionDescribeVolumesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVolumes',
    postActionDescribeVolumesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
