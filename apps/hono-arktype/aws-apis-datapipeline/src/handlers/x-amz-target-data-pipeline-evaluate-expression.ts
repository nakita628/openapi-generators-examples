import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EvaluateExpressionInputSchema } from '../components'

export const xAmzTargetDataPipelineEvaluateExpressionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.EvaluateExpression',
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
      'x-amz-target': "'DataPipeline.EvaluateExpression'",
    }),
  ),
  sValidator('json', EvaluateExpressionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
