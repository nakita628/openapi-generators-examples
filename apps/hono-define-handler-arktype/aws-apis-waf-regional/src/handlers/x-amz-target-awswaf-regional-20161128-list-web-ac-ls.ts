import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListWebACLsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListWebAcLsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListWebACLs',
  postXAmzTargetAWSWAFRegional20161128ListWebACLsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
