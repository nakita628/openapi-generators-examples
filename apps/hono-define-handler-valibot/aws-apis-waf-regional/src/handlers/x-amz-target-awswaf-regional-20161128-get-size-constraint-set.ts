import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetSizeConstraintSet',
  postXAmzTargetAWSWAFRegional20161128GetSizeConstraintSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
