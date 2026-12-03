import { Elysia, t } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { TargetPoliciesModel } from './model'

export const targetPolicies = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .put('/target-policies/:policyName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TargetPoliciesModel.AttachPolicyParams,
    headers: TargetPoliciesModel.AttachPolicyHeaders,
    body: TargetPoliciesModel.AttachPolicyBody,
    response: {
      200: t.Void(),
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
        '<p>Attaches the specified policy to the specified principal (certificate or other credential).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachPolicy</a> action.</p>',
      operationId: 'AttachPolicy',
    },
  })
  .post('/target-policies/:policyName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TargetPoliciesModel.DetachPolicyParams,
    headers: TargetPoliciesModel.DetachPolicyHeaders,
    body: TargetPoliciesModel.DetachPolicyBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
      485: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Detaches a policy from the specified target.</p> <note> <p>Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it\'s ready to be deleted.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachPolicy</a> action.</p>',
      operationId: 'DetachPolicy',
    },
  })
