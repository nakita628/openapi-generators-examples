import { Elysia } from 'elysia'
import {
  CategoryListSchema,
  DescribeProductsResponseSchema,
  IntegrationTypeSchema,
  IntegrationTypeListSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  ProductSchema,
  ProductsListSchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({
    CategoryList: CategoryListSchema,
    DescribeProductsResponse: DescribeProductsResponseSchema,
    IntegrationType: IntegrationTypeSchema,
    IntegrationTypeList: IntegrationTypeListSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    Product: ProductSchema,
    ProductsList: ProductsListSchema,
  })
  .get('/products', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.DescribeProductsQuery,
    headers: ProductsModel.DescribeProductsHeaders,
    response: {
      200: 'DescribeProductsResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about product integrations in Security Hub.</p> <p>You can optionally provide an integration ARN. If you provide an integration ARN, then the results only include that integration.</p> <p>If you do not provide an integration ARN, then the results include all of the available product integrations. </p>',
      operationId: 'DescribeProducts',
    },
  })
