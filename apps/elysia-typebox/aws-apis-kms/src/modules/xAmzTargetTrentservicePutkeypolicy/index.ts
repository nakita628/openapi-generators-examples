import { Elysia, t } from 'elysia'
import {
  BooleanTypeSchema,
  DependencyTimeoutExceptionSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  LimitExceededExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  NotFoundExceptionSchema,
  PolicyNameTypeSchema,
  PolicyTypeSchema,
  PutKeyPolicyRequestSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentservicePutkeypolicyModel } from './model'

export const xAmzTargetTrentservicePutkeypolicy = new Elysia()
  .model({
    BooleanType: BooleanTypeSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MalformedPolicyDocumentException: MalformedPolicyDocumentExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    PolicyNameType: PolicyNameTypeSchema,
    PolicyType: PolicyTypeSchema,
    PutKeyPolicyRequest: PutKeyPolicyRequestSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=TrentService.PutKeyPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentservicePutkeypolicyModel.PutKeyPolicyHeaders,
    body: 'PutKeyPolicyRequest',
    response: {
      200: t.Void(),
      480: 'NotFoundException',
      481: 'InvalidArnException',
      482: 'MalformedPolicyDocumentException',
      483: 'DependencyTimeoutException',
      484: 'UnsupportedOperationException',
      485: 'KMSInternalException',
      486: 'LimitExceededException',
      487: 'KMSInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches a key policy to the specified KMS key. </p> <p>For more information about key policies, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html">Key Policies</a> in the <i>Key Management Service Developer Guide</i>. For help writing and formatting a JSON policy document, see the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html">IAM JSON Policy Reference</a> in the <i> <i>Identity and Access Management User Guide</i> </i>. For examples of adding a key policy in multiple programming languages, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/programming-key-policies.html#put-policy">Setting a key policy</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:PutKeyPolicy</a> (key policy)</p> <p> <b>Related operations</b>: <a>GetKeyPolicy</a> </p>',
      operationId: 'PutKeyPolicy',
    },
  })
