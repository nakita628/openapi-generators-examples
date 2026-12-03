import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListSizeConstraintSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListSizeConstraintSets',
  postXAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
