import { Hono } from 'hono'
import {
  xAmzTargetAwsPriceListServiceDescribeServicesHandler,
  xAmzTargetAwsPriceListServiceGetAttributeValuesHandler,
  xAmzTargetAwsPriceListServiceGetPriceListFileUrlHandler,
  xAmzTargetAwsPriceListServiceGetProductsHandler,
  xAmzTargetAwsPriceListServiceListPriceListsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsPriceListServiceDescribeServicesHandler)
  .route('/', xAmzTargetAwsPriceListServiceGetAttributeValuesHandler)
  .route('/', xAmzTargetAwsPriceListServiceGetPriceListFileUrlHandler)
  .route('/', xAmzTargetAwsPriceListServiceGetProductsHandler)
  .route('/', xAmzTargetAwsPriceListServiceListPriceListsHandler)

export default app
