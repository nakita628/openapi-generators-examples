import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateArtifactHandler } from '../routes'

export const xAmzTargetSageMakerCreateArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateArtifact',
  postXAmzTargetSageMakerCreateArtifactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
