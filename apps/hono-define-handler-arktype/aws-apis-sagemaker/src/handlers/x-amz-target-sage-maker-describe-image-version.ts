import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeImageVersionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeImageVersion',
  postXAmzTargetSageMakerDescribeImageVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
