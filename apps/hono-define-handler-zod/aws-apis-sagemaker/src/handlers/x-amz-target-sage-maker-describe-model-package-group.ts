import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelPackageGroupHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
  postXAmzTargetSageMakerDescribeModelPackageGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
