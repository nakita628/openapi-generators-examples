import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  PolicySchema,
  PutContactPolicyRequestSchema,
  PutContactPolicyResultSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsPutcontactpolicyModel } from './model'

export const xAmzTargetSsmcontactsPutcontactpolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    Policy: PolicySchema,
    PutContactPolicyRequest: PutContactPolicyRequestSchema,
    PutContactPolicyResult: PutContactPolicyResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.PutContactPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsPutcontactpolicyModel.PutContactPolicyHeaders,
    body: 'PutContactPolicyRequest',
    response: {
      200: 'PutContactPolicyResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Adds a resource policy to the specified contact or escalation plan. The resource policy is used to share the contact or escalation plan using Resource Access Manager (RAM). For more information about cross-account sharing, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/xa.html">Setting up cross-account functionality</a>.',
      operationId: 'PutContactPolicy',
    },
  })
