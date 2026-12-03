import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeFeatureMetadataHandler } from '../routes'

export const xAmzTargetSageMakerDescribeFeatureMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
  postXAmzTargetSageMakerDescribeFeatureMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
