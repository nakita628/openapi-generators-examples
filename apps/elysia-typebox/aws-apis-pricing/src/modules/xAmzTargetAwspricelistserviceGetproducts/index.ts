import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ExpiredNextTokenExceptionSchema,
  FilterSchema,
  FilterTypeSchema,
  FiltersSchema,
  GetProductsRequestSchema,
  GetProductsResponseSchema,
  InternalErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  PriceListJsonItemSchema,
  PriceListJsonItemsSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwspricelistserviceGetproductsModel } from './model'

export const xAmzTargetAwspricelistserviceGetproducts = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    Filter: FilterSchema,
    FilterType: FilterTypeSchema,
    Filters: FiltersSchema,
    GetProductsRequest: GetProductsRequestSchema,
    GetProductsResponse: GetProductsResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    PriceListJsonItem: PriceListJsonItemSchema,
    PriceListJsonItems: PriceListJsonItemsSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSPriceListService.GetProducts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwspricelistserviceGetproductsModel.GetProductsQuery,
    headers: XAmzTargetAwspricelistserviceGetproductsModel.GetProductsHeaders,
    body: 'GetProductsRequest',
    response: {
      200: 'GetProductsResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'InvalidNextTokenException',
      484: 'ExpiredNextTokenException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of all products that match the filter criteria.',
      operationId: 'GetProducts',
    },
  })
