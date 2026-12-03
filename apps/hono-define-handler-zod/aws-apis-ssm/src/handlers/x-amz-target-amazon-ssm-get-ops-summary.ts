import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetOpsSummaryHandler } from '../routes'

export const xAmzTargetAmazonSsmGetOpsSummaryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetOpsSummary',
  postXAmzTargetAmazonSSMGetOpsSummaryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
