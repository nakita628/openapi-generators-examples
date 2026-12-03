import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListAssociationsHandler } from '../routes'

export const xAmzTargetAmazonSsmListAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListAssociations',
  postXAmzTargetAmazonSSMListAssociationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
