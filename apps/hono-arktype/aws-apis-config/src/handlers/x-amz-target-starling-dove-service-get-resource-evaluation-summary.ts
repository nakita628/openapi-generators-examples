import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetResourceEvaluationSummaryRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary',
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
      'x-amz-target': "'StarlingDoveService.GetResourceEvaluationSummary'",
    }),
  ),
  sValidator('json', GetResourceEvaluationSummaryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
