import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet',
  postXAmzTargetAWSWAF20150824GetSizeConstraintSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
