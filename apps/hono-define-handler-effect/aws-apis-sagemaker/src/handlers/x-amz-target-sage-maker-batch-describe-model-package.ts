import { Hono } from 'hono'
import { postXAmzTargetSageMakerBatchDescribeModelPackageHandler } from '../routes'

export const xAmzTargetSageMakerBatchDescribeModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
  postXAmzTargetSageMakerBatchDescribeModelPackageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
