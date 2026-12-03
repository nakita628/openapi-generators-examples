import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribePatchGroupStateHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribePatchGroupStateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
  postXAmzTargetAmazonSSMDescribePatchGroupStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
