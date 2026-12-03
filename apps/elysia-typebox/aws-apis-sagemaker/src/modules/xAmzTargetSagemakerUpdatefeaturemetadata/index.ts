import { Elysia, t } from 'elysia'
import {
  FeatureDescriptionSchema,
  FeatureGroupNameSchema,
  FeatureNameSchema,
  FeatureParameterSchema,
  FeatureParameterAdditionsSchema,
  FeatureParameterKeySchema,
  FeatureParameterRemovalsSchema,
  FeatureParameterValueSchema,
  ResourceNotFoundSchema,
  UpdateFeatureMetadataRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatefeaturemetadataModel } from './model'

export const xAmzTargetSagemakerUpdatefeaturemetadata = new Elysia()
  .model({
    FeatureDescription: FeatureDescriptionSchema,
    FeatureGroupName: FeatureGroupNameSchema,
    FeatureName: FeatureNameSchema,
    FeatureParameter: FeatureParameterSchema,
    FeatureParameterAdditions: FeatureParameterAdditionsSchema,
    FeatureParameterKey: FeatureParameterKeySchema,
    FeatureParameterRemovals: FeatureParameterRemovalsSchema,
    FeatureParameterValue: FeatureParameterValueSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateFeatureMetadataRequest: UpdateFeatureMetadataRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateFeatureMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatefeaturemetadataModel.UpdateFeatureMetadataHeaders,
    body: 'UpdateFeatureMetadataRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Updates the description and parameters of the feature group.',
      operationId: 'UpdateFeatureMetadata',
    },
  })
