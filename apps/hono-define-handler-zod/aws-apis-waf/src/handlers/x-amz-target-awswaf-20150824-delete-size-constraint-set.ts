import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet',
  postXAmzTargetAWSWAF20150824DeleteSizeConstraintSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
