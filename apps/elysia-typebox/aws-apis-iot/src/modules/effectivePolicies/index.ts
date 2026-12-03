import { Elysia } from 'elysia'
import {
  EffectivePoliciesSchema,
  EffectivePolicySchema,
  GetEffectivePoliciesResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  PolicyArnSchema,
  PolicyDocumentSchema,
  PolicyNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { EffectivePoliciesModel } from './model'

export const effectivePolicies = new Elysia()
  .model({
    EffectivePolicies: EffectivePoliciesSchema,
    EffectivePolicy: EffectivePolicySchema,
    GetEffectivePoliciesResponse: GetEffectivePoliciesResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PolicyArn: PolicyArnSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyName: PolicyNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/effective-policies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: EffectivePoliciesModel.GetEffectivePoliciesQuery,
    headers: EffectivePoliciesModel.GetEffectivePoliciesHeaders,
    body: EffectivePoliciesModel.GetEffectivePoliciesBody,
    response: {
      200: 'GetEffectivePoliciesResponse',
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
        '<p>Gets a list of the policies that have an effect on the authorization behavior of the specified device when it connects to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetEffectivePolicies</a> action.</p>',
      operationId: 'GetEffectivePolicies',
    },
  })
