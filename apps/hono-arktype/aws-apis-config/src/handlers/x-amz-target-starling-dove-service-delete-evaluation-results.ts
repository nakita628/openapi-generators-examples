import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteEvaluationResultsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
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
      'x-amz-target': "'StarlingDoveService.DeleteEvaluationResults'",
    }),
  ),
  sValidator('json', DeleteEvaluationResultsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
