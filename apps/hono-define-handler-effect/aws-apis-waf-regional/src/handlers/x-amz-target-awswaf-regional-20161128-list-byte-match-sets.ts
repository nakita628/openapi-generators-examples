import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListByteMatchSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListByteMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListByteMatchSets',
  postXAmzTargetAWSWAFRegional20161128ListByteMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
