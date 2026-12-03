import { Hono } from 'hono'
import { postXAmzTargetSageMakerGetModelPackageGroupPolicyHandler } from '../routes'

export const xAmzTargetSageMakerGetModelPackageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
  postXAmzTargetSageMakerGetModelPackageGroupPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
