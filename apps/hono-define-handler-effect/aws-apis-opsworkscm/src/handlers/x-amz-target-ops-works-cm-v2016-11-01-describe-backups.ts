import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DescribeBackupsHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DescribeBackupsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
  postXAmzTargetOpsWorksCMV20161101DescribeBackupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
