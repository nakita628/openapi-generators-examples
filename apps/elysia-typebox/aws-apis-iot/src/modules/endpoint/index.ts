import { Elysia } from 'elysia'
import {
  DescribeEndpointResponseSchema,
  EndpointAddressSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { EndpointModel } from './model'

export const endpoint = new Elysia()
  .model({
    DescribeEndpointResponse: DescribeEndpointResponseSchema,
    EndpointAddress: EndpointAddressSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/endpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EndpointModel.DescribeEndpointQuery,
    headers: EndpointModel.DescribeEndpointHeaders,
    response: {
      200: 'DescribeEndpointResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a unique endpoint specific to the Amazon Web Services account making the call.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeEndpoint</a> action.</p>',
      operationId: 'DescribeEndpoint',
    },
  })
