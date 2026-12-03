import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeLayersHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeLayersHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeLayers',
  postXAmzTargetOpsWorks20130218DescribeLayersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
