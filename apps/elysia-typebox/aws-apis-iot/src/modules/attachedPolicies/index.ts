import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListAttachedPoliciesResponseSchema,
  MarkerSchema,
  PoliciesSchema,
  PolicySchema,
  PolicyArnSchema,
  PolicyNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AttachedPoliciesModel } from './model'

export const attachedPolicies = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListAttachedPoliciesResponse: ListAttachedPoliciesResponseSchema,
    Marker: MarkerSchema,
    Policies: PoliciesSchema,
    Policy: PolicySchema,
    PolicyArn: PolicyArnSchema,
    PolicyName: PolicyNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/attached-policies/:target', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AttachedPoliciesModel.ListAttachedPoliciesParams,
    query: AttachedPoliciesModel.ListAttachedPoliciesQuery,
    headers: AttachedPoliciesModel.ListAttachedPoliciesHeaders,
    response: {
      200: 'ListAttachedPoliciesResponse',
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
        '<p>Lists the policies attached to the specified thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAttachedPolicies</a> action.</p>',
      operationId: 'ListAttachedPolicies',
    },
  })
