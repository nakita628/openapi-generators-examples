import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMPutComplianceItemsHandler } from '../routes'

export const xAmzTargetAmazonSsmPutComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutComplianceItems',
  postXAmzTargetAmazonSSMPutComplianceItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
