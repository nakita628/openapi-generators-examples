import { Elysia } from 'elysia'
import {
  CreateModelPackageGroupInputSchema,
  CreateModelPackageGroupOutputSchema,
  EntityDescriptionSchema,
  EntityNameSchema,
  ModelPackageGroupArnSchema,
  ResourceLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatemodelpackagegroupModel } from './model'

export const xAmzTargetSagemakerCreatemodelpackagegroup = new Elysia()
  .model({
    CreateModelPackageGroupInput: CreateModelPackageGroupInputSchema,
    CreateModelPackageGroupOutput: CreateModelPackageGroupOutputSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityName: EntityNameSchema,
    ModelPackageGroupArn: ModelPackageGroupArnSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateModelPackageGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatemodelpackagegroupModel.CreateModelPackageGroupHeaders,
    body: 'CreateModelPackageGroupInput',
    response: { 200: 'CreateModelPackageGroupOutput', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description: 'Creates a model group. A model group contains a group of model versions.',
      operationId: 'CreateModelPackageGroup',
    },
  })
