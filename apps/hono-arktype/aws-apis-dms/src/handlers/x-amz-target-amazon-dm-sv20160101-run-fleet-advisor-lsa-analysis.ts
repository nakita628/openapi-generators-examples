import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const xAmzTargetAmazonDmSv20160101RunFleetAdvisorLsaAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
