import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DescribeServersHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DescribeServersHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
  postXAmzTargetOpsWorksCMV20161101DescribeServersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
