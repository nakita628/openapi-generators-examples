import { Elysia } from 'elysia'
import {
  FeatureAdditionsSchema,
  FeatureDefinitionSchema,
  FeatureGroupArnSchema,
  FeatureGroupNameSchema,
  FeatureNameSchema,
  FeatureTypeSchema,
  ResourceNotFoundSchema,
  UpdateFeatureGroupRequestSchema,
  UpdateFeatureGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatefeaturegroupModel } from './model'

export const xAmzTargetSagemakerUpdatefeaturegroup = new Elysia()
  .model({
    FeatureAdditions: FeatureAdditionsSchema,
    FeatureDefinition: FeatureDefinitionSchema,
    FeatureGroupArn: FeatureGroupArnSchema,
    FeatureGroupName: FeatureGroupNameSchema,
    FeatureName: FeatureNameSchema,
    FeatureType: FeatureTypeSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateFeatureGroupRequest: UpdateFeatureGroupRequestSchema,
    UpdateFeatureGroupResponse: UpdateFeatureGroupResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateFeatureGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatefeaturegroupModel.UpdateFeatureGroupHeaders,
    body: 'UpdateFeatureGroupRequest',
    response: { 200: 'UpdateFeatureGroupResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Updates the feature group.',
      operationId: 'UpdateFeatureGroup',
    },
  })
