import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteArtifactHandler } from '../routes'

export const xAmzTargetSageMakerDeleteArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteArtifact',
  postXAmzTargetSageMakerDeleteArtifactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
