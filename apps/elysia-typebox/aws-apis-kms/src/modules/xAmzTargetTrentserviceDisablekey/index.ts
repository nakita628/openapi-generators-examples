import { Elysia, t } from 'elysia'
import {
  DependencyTimeoutExceptionSchema,
  DisableKeyRequestSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceDisablekeyModel } from './model'

export const xAmzTargetTrentserviceDisablekey = new Elysia()
  .model({
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    DisableKeyRequest: DisableKeyRequestSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=TrentService.DisableKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentserviceDisablekeyModel.DisableKeyHeaders,
    body: 'DisableKeyRequest',
    response: {
      200: t.Void(),
      480: 'NotFoundException',
      481: 'InvalidArnException',
      482: 'DependencyTimeoutException',
      483: 'KMSInternalException',
      484: 'KMSInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the state of a KMS key to disabled. This change temporarily prevents use of the KMS key for <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a>. </p> <p>For more information about how key state affects the use of a KMS key, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i> <i>Key Management Service Developer Guide</i> </i>.</p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:DisableKey</a> (key policy)</p> <p> <b>Related operations</b>: <a>EnableKey</a> </p>',
      operationId: 'DisableKey',
    },
  })
