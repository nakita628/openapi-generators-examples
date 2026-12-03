import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListComplianceSummariesHandler } from '../routes'

export const xAmzTargetAmazonSsmListComplianceSummariesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
  postXAmzTargetAmazonSSMListComplianceSummariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
