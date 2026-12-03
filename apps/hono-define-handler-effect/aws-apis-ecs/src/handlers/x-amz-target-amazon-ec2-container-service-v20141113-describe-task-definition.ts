import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeTaskDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
