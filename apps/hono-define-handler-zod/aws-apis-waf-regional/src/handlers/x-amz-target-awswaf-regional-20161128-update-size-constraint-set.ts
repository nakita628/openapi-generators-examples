import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateSizeConstraintSet',
  postXAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
