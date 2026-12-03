import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeArtifactHandler } from '../routes'

export const xAmzTargetSageMakerDescribeArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeArtifact',
  postXAmzTargetSageMakerDescribeArtifactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
