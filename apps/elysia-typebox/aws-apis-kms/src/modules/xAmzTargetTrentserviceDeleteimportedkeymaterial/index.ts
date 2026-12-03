import { Elysia, t } from 'elysia'
import {
  DeleteImportedKeyMaterialRequestSchema,
  DependencyTimeoutExceptionSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  NotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceDeleteimportedkeymaterialModel } from './model'

export const xAmzTargetTrentserviceDeleteimportedkeymaterial = new Elysia()
  .model({
    DeleteImportedKeyMaterialRequest: DeleteImportedKeyMaterialRequestSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=TrentService.DeleteImportedKeyMaterial', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentserviceDeleteimportedkeymaterialModel.DeleteImportedKeyMaterialHeaders,
    body: 'DeleteImportedKeyMaterialRequest',
    response: {
      200: t.Void(),
      480: 'InvalidArnException',
      481: 'UnsupportedOperationException',
      482: 'DependencyTimeoutException',
      483: 'NotFoundException',
      484: 'KMSInternalException',
      485: 'KMSInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes key material that was previously imported. This operation makes the specified KMS key temporarily unusable. To restore the usability of the KMS key, reimport the same key material. For more information about importing key material into KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys.html">Importing Key Material</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>When the specified KMS key is in the <code>PendingDeletion</code> state, this operation does not change the KMS key\'s state. Otherwise, it changes the KMS key\'s state to <code>PendingImport</code>.</p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:DeleteImportedKeyMaterial</a> (key policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>GetParametersForImport</a> </p> </li> <li> <p> <a>ImportKeyMaterial</a> </p> </li> </ul>',
      operationId: 'DeleteImportedKeyMaterial',
    },
  })
