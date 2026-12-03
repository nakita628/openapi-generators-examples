import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribePatchGroupsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribePatchGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchGroups',
  postXAmzTargetAmazonSSMDescribePatchGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
