import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DescribeRepositoriesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
