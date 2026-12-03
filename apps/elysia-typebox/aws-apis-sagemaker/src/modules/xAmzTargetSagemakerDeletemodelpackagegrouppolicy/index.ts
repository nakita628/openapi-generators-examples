import { Elysia, t } from 'elysia'
import {
  DeleteModelPackageGroupPolicyInputSchema,
  EntityNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelpackagegrouppolicyModel } from './model'

export const xAmzTargetSagemakerDeletemodelpackagegrouppolicy = new Elysia()
  .model({
    DeleteModelPackageGroupPolicyInput: DeleteModelPackageGroupPolicyInputSchema,
    EntityName: EntityNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerDeletemodelpackagegrouppolicyModel.DeleteModelPackageGroupPolicyHeaders,
    body: 'DeleteModelPackageGroupPolicyInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a model group resource policy.',
      operationId: 'DeleteModelPackageGroupPolicy',
    },
  })
