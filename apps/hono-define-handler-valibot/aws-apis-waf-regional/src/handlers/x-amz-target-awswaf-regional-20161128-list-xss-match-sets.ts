import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListXssMatchSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListXssMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListXssMatchSets',
  postXAmzTargetAWSWAFRegional20161128ListXssMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
