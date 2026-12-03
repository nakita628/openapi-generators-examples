import { Elysia } from 'elysia'
import {
  CancelKeyDeletionRequestSchema,
  CancelKeyDeletionResponseSchema,
  DependencyTimeoutExceptionSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceCancelkeydeletionModel } from './model'

export const xAmzTargetTrentserviceCancelkeydeletion = new Elysia()
  .model({
    CancelKeyDeletionRequest: CancelKeyDeletionRequestSchema,
    CancelKeyDeletionResponse: CancelKeyDeletionResponseSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=TrentService.CancelKeyDeletion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentserviceCancelkeydeletionModel.CancelKeyDeletionHeaders,
    body: 'CancelKeyDeletionRequest',
    response: {
      200: 'CancelKeyDeletionResponse',
      480: 'NotFoundException',
      481: 'InvalidArnException',
      482: 'DependencyTimeoutException',
      483: 'KMSInternalException',
      484: 'KMSInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key is <code>Disabled</code>. To enable the KMS key, use <a>EnableKey</a>. </p> <p>For more information about scheduling and canceling deletion of a KMS key, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html">Deleting KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:CancelKeyDeletion</a> (key policy)</p> <p> <b>Related operations</b>: <a>ScheduleKeyDeletion</a> </p>',
      operationId: 'CancelKeyDeletion',
    },
  })
