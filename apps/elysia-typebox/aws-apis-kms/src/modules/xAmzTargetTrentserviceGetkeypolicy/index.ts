import { Elysia } from 'elysia'
import {
  DependencyTimeoutExceptionSchema,
  GetKeyPolicyRequestSchema,
  GetKeyPolicyResponseSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  NotFoundExceptionSchema,
  PolicyNameTypeSchema,
  PolicyTypeSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceGetkeypolicyModel } from './model'

export const xAmzTargetTrentserviceGetkeypolicy = new Elysia()
  .model({
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    GetKeyPolicyRequest: GetKeyPolicyRequestSchema,
    GetKeyPolicyResponse: GetKeyPolicyResponseSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PolicyNameType: PolicyNameTypeSchema,
    PolicyType: PolicyTypeSchema,
  })
  .post('/#X-Amz-Target=TrentService.GetKeyPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentserviceGetkeypolicyModel.GetKeyPolicyHeaders,
    body: 'GetKeyPolicyRequest',
    response: {
      200: 'GetKeyPolicyResponse',
      480: 'NotFoundException',
      481: 'InvalidArnException',
      482: 'DependencyTimeoutException',
      483: 'KMSInternalException',
      484: 'KMSInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a key policy attached to the specified KMS key.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:GetKeyPolicy</a> (key policy)</p> <p> <b>Related operations</b>: <a>PutKeyPolicy</a> </p>',
      operationId: 'GetKeyPolicy',
    },
  })
