import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DescribeNodeAssociationStatusHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
  postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
