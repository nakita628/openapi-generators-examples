import { Hono } from 'hono'
import { postXAmzTargetAWSPriceListServiceGetAttributeValuesHandler } from '../routes'

export const xAmzTargetAwsPriceListServiceGetAttributeValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
  postXAmzTargetAWSPriceListServiceGetAttributeValuesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
