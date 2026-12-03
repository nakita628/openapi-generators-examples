import { Elysia } from 'elysia'
import {
  DescribeEndpointsRequestSchema,
  DescribeEndpointsResponseSchema,
  EndpointSchema,
  EndpointsSchema,
  InternalServerExceptionSchema,
  LongSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101DescribeendpointsModel } from './model'

export const xAmzTargetTimestream20181101Describeendpoints = new Elysia()
  .model({
    DescribeEndpointsRequest: DescribeEndpointsRequestSchema,
    DescribeEndpointsResponse: DescribeEndpointsResponseSchema,
    Endpoint: EndpointSchema,
    Endpoints: EndpointsSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.DescribeEndpoints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101DescribeendpointsModel.DescribeEndpointsHeaders,
    body: 'DescribeEndpointsRequest',
    response: {
      200: 'DescribeEndpointsResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of available endpoints to make Timestream API calls against. This API operation is available through both the Write and Query APIs.</p> <p>Because the Timestream SDKs are designed to transparently work with the service’s architecture, including the management and mapping of the service endpoints, <i>we don\'t recommend that you use this API operation unless</i>:</p> <ul> <li> <p>You are using <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/VPCEndpoints">VPC endpoints (Amazon Web Services PrivateLink) with Timestream</a> </p> </li> <li> <p>Your application uses a programming language that does not yet have SDK support</p> </li> <li> <p>You require better control over the client-side implementation</p> </li> </ul> <p>For detailed information on how and when to use and implement DescribeEndpoints, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/Using.API.html#Using-API.endpoint-discovery">The Endpoint Discovery Pattern</a>.</p>',
      operationId: 'DescribeEndpoints',
    },
  })
