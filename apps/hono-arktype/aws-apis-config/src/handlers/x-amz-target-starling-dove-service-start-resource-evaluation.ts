import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartResourceEvaluationRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceStartResourceEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartResourceEvaluation',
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
      'x-amz-target': "'StarlingDoveService.StartResourceEvaluation'",
    }),
  ),
  sValidator('json', StartResourceEvaluationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
