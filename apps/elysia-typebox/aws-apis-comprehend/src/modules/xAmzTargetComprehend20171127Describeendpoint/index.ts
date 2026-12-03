import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendEndpointArnSchema,
  ComprehendFlywheelArnSchema,
  ComprehendModelArnSchema,
  DescribeEndpointRequestSchema,
  DescribeEndpointResponseSchema,
  EndpointPropertiesSchema,
  EndpointStatusSchema,
  IamRoleArnSchema,
  InferenceUnitsIntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DescribeendpointModel } from './model'

export const xAmzTargetComprehend20171127Describeendpoint = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendEndpointArn: ComprehendEndpointArnSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    ComprehendModelArn: ComprehendModelArnSchema,
    DescribeEndpointRequest: DescribeEndpointRequestSchema,
    DescribeEndpointResponse: DescribeEndpointResponseSchema,
    EndpointProperties: EndpointPropertiesSchema,
    EndpointStatus: EndpointStatusSchema,
    IamRoleArn: IamRoleArnSchema,
    InferenceUnitsInteger: InferenceUnitsIntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DescribeEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DescribeendpointModel.DescribeEndpointHeaders,
    body: 'DescribeEndpointRequest',
    response: {
      200: 'DescribeEndpointResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Gets the properties associated with a specific endpoint. Use this operation to get the status of an endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      operationId: 'DescribeEndpoint',
    },
  })
