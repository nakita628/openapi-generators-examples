import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetContactPolicyRequestSchema,
  GetContactPolicyResultSchema,
  InternalServerExceptionSchema,
  PolicySchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsGetcontactpolicyModel } from './model'

export const xAmzTargetSsmcontactsGetcontactpolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetContactPolicyRequest: GetContactPolicyRequestSchema,
    GetContactPolicyResult: GetContactPolicyResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Policy: PolicySchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.GetContactPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsGetcontactpolicyModel.GetContactPolicyHeaders,
    body: 'GetContactPolicyRequest',
    response: {
      200: 'GetContactPolicyResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the resource policies attached to the specified contact or escalation plan.',
      operationId: 'GetContactPolicy',
    },
  })
