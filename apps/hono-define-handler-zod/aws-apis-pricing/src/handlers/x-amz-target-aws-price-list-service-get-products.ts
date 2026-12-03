import { Hono } from 'hono'
import { postXAmzTargetAWSPriceListServiceGetProductsHandler } from '../routes'

export const xAmzTargetAwsPriceListServiceGetProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.GetProducts',
  postXAmzTargetAWSPriceListServiceGetProductsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
