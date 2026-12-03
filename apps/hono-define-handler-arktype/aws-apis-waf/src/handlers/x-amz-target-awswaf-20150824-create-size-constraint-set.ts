import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet',
  postXAmzTargetAWSWAF20150824CreateSizeConstraintSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
