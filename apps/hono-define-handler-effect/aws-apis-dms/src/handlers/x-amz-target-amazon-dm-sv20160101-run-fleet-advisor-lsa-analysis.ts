import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101RunFleetAdvisorLsaAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
  postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
