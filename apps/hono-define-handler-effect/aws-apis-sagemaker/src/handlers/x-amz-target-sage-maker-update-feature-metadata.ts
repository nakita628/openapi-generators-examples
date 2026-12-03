import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateFeatureMetadataHandler } from '../routes'

export const xAmzTargetSageMakerUpdateFeatureMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
  postXAmzTargetSageMakerUpdateFeatureMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
