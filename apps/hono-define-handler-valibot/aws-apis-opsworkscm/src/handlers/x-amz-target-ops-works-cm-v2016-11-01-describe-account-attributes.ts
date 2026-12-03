import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DescribeAccountAttributesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
  postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
