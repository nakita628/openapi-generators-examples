import { Elysia, t } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteModelPackageInputSchema,
  VersionedArnOrNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelpackageModel } from './model'

export const xAmzTargetSagemakerDeletemodelpackage = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteModelPackageInput: DeleteModelPackageInputSchema,
    VersionedArnOrName: VersionedArnOrNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteModelPackage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletemodelpackageModel.DeleteModelPackageHeaders,
    body: 'DeleteModelPackageInput',
    response: { 200: t.Void(), 480: 'ConflictException' },
    detail: {
      tags: [],
      description:
        '<p>Deletes a model package.</p> <p>A model package is used to create SageMaker models or list on Amazon Web Services Marketplace. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker.</p>',
      operationId: 'DeleteModelPackage',
    },
  })
