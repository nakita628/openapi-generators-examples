import { Hono } from 'hono'
import { postXAmzTargetSageMakerListArtifactsHandler } from '../routes'

export const xAmzTargetSageMakerListArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListArtifacts',
  postXAmzTargetSageMakerListArtifactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
