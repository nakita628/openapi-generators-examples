import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DescribeEventsHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DescribeEventsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
  postXAmzTargetOpsWorksCMV20161101DescribeEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
