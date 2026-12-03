import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListResourceSetsHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListResourceSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
  postXAmzTargetAWSFMS20180101ListResourceSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
