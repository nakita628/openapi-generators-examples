import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListResourceComplianceSummariesHandler } from '../routes'

export const xAmzTargetAmazonSsmListResourceComplianceSummariesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
  postXAmzTargetAmazonSSMListResourceComplianceSummariesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
