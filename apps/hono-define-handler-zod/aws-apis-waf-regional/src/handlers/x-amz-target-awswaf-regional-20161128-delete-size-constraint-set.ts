import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteSizeConstraintSet',
  postXAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
