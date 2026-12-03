import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet',
  postXAmzTargetAWSWAF20150824UpdateSizeConstraintSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
