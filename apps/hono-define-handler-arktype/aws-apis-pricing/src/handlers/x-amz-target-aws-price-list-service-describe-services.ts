import { Hono } from 'hono'
import { postXAmzTargetAWSPriceListServiceDescribeServicesHandler } from '../routes'

export const xAmzTargetAwsPriceListServiceDescribeServicesHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.DescribeServices',
  postXAmzTargetAWSPriceListServiceDescribeServicesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
