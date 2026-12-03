import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPipelineParametersForExecutionRequestSchema } from '../components'

export const xAmzTargetSageMakerListPipelineParametersForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListPipelineParametersForExecution'",
    }),
  ),
  sValidator('json', ListPipelineParametersForExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
