import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelMetadataHandler } from '../routes'

export const xAmzTargetSageMakerListModelMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelMetadata',
  postXAmzTargetSageMakerListModelMetadataHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
