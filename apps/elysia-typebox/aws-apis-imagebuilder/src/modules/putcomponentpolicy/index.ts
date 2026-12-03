import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ComponentBuildVersionArnSchema,
  ForbiddenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  PutComponentPolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { PutcomponentpolicyModel } from './model'

export const putcomponentpolicy = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ComponentBuildVersionArn: ComponentBuildVersionArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PutComponentPolicyResponse: PutComponentPolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .put('/PutComponentPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutcomponentpolicyModel.PutComponentPolicyHeaders,
    body: PutcomponentpolicyModel.PutComponentPolicyBody,
    response: {
      200: 'PutComponentPolicyResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'InvalidParameterValueException',
      485: 'ResourceNotFoundException',
      486: 'ForbiddenException',
      487: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Applies a policy to a component. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutComponentPolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
      operationId: 'PutComponentPolicy',
    },
  })
