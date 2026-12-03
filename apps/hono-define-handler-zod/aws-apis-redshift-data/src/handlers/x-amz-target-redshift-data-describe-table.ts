import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataDescribeTableHandler } from '../routes'

export const xAmzTargetRedshiftDataDescribeTableHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.DescribeTable',
  postXAmzTargetRedshiftDataDescribeTableHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
