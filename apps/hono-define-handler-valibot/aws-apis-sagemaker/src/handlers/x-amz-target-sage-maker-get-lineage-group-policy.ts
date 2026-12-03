import { Hono } from 'hono'
import { postXAmzTargetSageMakerGetLineageGroupPolicyHandler } from '../routes'

export const xAmzTargetSageMakerGetLineageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
  postXAmzTargetSageMakerGetLineageGroupPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
