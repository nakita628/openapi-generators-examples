import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendEndpointArnSchema,
  ComprehendFlywheelArnSchema,
  ComprehendModelArnSchema,
  EndpointFilterSchema,
  EndpointPropertiesSchema,
  EndpointPropertiesListSchema,
  EndpointStatusSchema,
  IamRoleArnSchema,
  InferenceUnitsIntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListEndpointsRequestSchema,
  ListEndpointsResponseSchema,
  MaxResultsIntegerSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ListendpointsModel } from './model'

export const xAmzTargetComprehend20171127Listendpoints = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendEndpointArn: ComprehendEndpointArnSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    ComprehendModelArn: ComprehendModelArnSchema,
    EndpointFilter: EndpointFilterSchema,
    EndpointProperties: EndpointPropertiesSchema,
    EndpointPropertiesList: EndpointPropertiesListSchema,
    EndpointStatus: EndpointStatusSchema,
    IamRoleArn: IamRoleArnSchema,
    InferenceUnitsInteger: InferenceUnitsIntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListEndpointsRequest: ListEndpointsRequestSchema,
    ListEndpointsResponse: ListEndpointsResponseSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.ListEndpoints', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetComprehend20171127ListendpointsModel.ListEndpointsQuery,
    headers: XAmzTargetComprehend20171127ListendpointsModel.ListEndpointsHeaders,
    body: 'ListEndpointsRequest',
    response: {
      200: 'ListEndpointsResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Gets a list of all existing endpoints that you\'ve created. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      operationId: 'ListEndpoints',
    },
  })
