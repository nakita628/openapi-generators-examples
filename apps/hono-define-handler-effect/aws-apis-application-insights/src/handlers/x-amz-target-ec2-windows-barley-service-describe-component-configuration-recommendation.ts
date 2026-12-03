import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentConfigurationRecommendationHandler =
  new Hono().post(
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
