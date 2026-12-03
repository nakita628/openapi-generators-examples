import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeEcsClustersHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeEcsClustersHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters',
  postXAmzTargetOpsWorks20130218DescribeEcsClustersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
