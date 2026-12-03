import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeLineageGroupHandler } from '../routes'

export const xAmzTargetSageMakerDescribeLineageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
  postXAmzTargetSageMakerDescribeLineageGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
