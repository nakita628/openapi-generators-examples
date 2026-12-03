import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorLsaAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
