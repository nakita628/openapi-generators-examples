import { Hono } from 'hono'
import { postXAmzTargetAWSPriceListServiceListPriceListsHandler } from '../routes'

export const xAmzTargetAwsPriceListServiceListPriceListsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.ListPriceLists',
  postXAmzTargetAWSPriceListServiceListPriceListsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
