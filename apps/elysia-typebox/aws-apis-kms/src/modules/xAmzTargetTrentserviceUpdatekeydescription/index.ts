import { Elysia, t } from 'elysia'
import {
  DependencyTimeoutExceptionSchema,
  DescriptionTypeSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  NotFoundExceptionSchema,
  UpdateKeyDescriptionRequestSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceUpdatekeydescriptionModel } from './model'

export const xAmzTargetTrentserviceUpdatekeydescription = new Elysia()
  .model({
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    DescriptionType: DescriptionTypeSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateKeyDescriptionRequest: UpdateKeyDescriptionRequestSchema,
  })
  .post('/#X-Amz-Target=TrentService.UpdateKeyDescription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentserviceUpdatekeydescriptionModel.UpdateKeyDescriptionHeaders,
    body: 'UpdateKeyDescriptionRequest',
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
        '<p>Updates the description of a KMS key. To see the description of a KMS key, use <a>DescribeKey</a>. </p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. </p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:UpdateKeyDescription</a> (key policy)</p> <p> <b>Related operations</b> </p> <ul> <li> <p> <a>CreateKey</a> </p> </li> <li> <p> <a>DescribeKey</a> </p> </li> </ul>',
      operationId: 'UpdateKeyDescription',
    },
  })
