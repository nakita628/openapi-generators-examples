import { Elysia } from 'elysia'
import {
  AttributeNameListSchema,
  BoxedIntegerSchema,
  DescribeServicesRequestSchema,
  DescribeServicesResponseSchema,
  ExpiredNextTokenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  ServiceSchema,
  ServiceListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwspricelistserviceDescribeservicesModel } from './model'

export const xAmzTargetAwspricelistserviceDescribeservices = new Elysia()
  .model({
    AttributeNameList: AttributeNameListSchema,
    BoxedInteger: BoxedIntegerSchema,
    DescribeServicesRequest: DescribeServicesRequestSchema,
    DescribeServicesResponse: DescribeServicesResponseSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Service: ServiceSchema,
    ServiceList: ServiceListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSPriceListService.DescribeServices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwspricelistserviceDescribeservicesModel.DescribeServicesQuery,
    headers: XAmzTargetAwspricelistserviceDescribeservicesModel.DescribeServicesHeaders,
    body: 'DescribeServicesRequest',
    response: {
      200: 'DescribeServicesResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'InvalidNextTokenException',
      484: 'ExpiredNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns the metadata for one service or a list of the metadata for all services. Use this without a service code to get the service codes for all services. Use it with a service code, such as <code>AmazonEC2</code>, to get information specific to that service, such as the attribute names available for that service. For example, some of the attribute names available for EC2 are <code>volumeType</code>, <code>maxIopsVolume</code>, <code>operation</code>, <code>locationType</code>, and <code>instanceCapacity10xlarge</code>.',
      operationId: 'DescribeServices',
    },
  })
