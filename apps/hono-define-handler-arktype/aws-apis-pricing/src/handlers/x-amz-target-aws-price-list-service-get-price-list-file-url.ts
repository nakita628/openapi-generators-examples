import { Hono } from 'hono'
import { postXAmzTargetAWSPriceListServiceGetPriceListFileUrlHandler } from '../routes'

export const xAmzTargetAwsPriceListServiceGetPriceListFileUrlHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
  postXAmzTargetAWSPriceListServiceGetPriceListFileUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
