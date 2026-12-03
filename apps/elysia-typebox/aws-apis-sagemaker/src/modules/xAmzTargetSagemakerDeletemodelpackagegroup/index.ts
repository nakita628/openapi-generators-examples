import { Elysia, t } from 'elysia'
import {
  ArnOrNameSchema,
  ConflictExceptionSchema,
  DeleteModelPackageGroupInputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelpackagegroupModel } from './model'

export const xAmzTargetSagemakerDeletemodelpackagegroup = new Elysia()
  .model({
    ArnOrName: ArnOrNameSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteModelPackageGroupInput: DeleteModelPackageGroupInputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteModelPackageGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletemodelpackagegroupModel.DeleteModelPackageGroupHeaders,
    body: 'DeleteModelPackageGroupInput',
    response: { 200: t.Void(), 480: 'ConflictException' },
    detail: {
      tags: [],
      description: 'Deletes the specified model group.',
      operationId: 'DeleteModelPackageGroup',
    },
  })
