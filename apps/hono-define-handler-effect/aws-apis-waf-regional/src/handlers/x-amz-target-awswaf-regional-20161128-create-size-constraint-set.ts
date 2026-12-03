import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateSizeConstraintSet',
  postXAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
