import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListTargetsForPolicyResponseSchema,
  MarkerSchema,
  PolicyTargetSchema,
  PolicyTargetsSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { PolicyTargetsModel } from './model'

export const policyTargets = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTargetsForPolicyResponse: ListTargetsForPolicyResponseSchema,
    Marker: MarkerSchema,
    PolicyTarget: PolicyTargetSchema,
    PolicyTargets: PolicyTargetsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/policy-targets/:policyName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PolicyTargetsModel.ListTargetsForPolicyParams,
    query: PolicyTargetsModel.ListTargetsForPolicyQuery,
    headers: PolicyTargetsModel.ListTargetsForPolicyHeaders,
    response: {
      200: 'ListTargetsForPolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
      486: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>List targets for the specified policy.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTargetsForPolicy</a> action.</p>',
      operationId: 'ListTargetsForPolicy',
    },
  })
