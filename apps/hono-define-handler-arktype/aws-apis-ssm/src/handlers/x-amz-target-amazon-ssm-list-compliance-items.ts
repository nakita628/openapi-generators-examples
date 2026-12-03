import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListComplianceItemsHandler } from '../routes'

export const xAmzTargetAmazonSsmListComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
  postXAmzTargetAmazonSSMListComplianceItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
