import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateArtifactHandler } from '../routes'

export const xAmzTargetSageMakerUpdateArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateArtifact',
  postXAmzTargetSageMakerUpdateArtifactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
