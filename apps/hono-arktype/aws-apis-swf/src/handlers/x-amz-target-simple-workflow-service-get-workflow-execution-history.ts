import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetWorkflowExecutionHistoryInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
  sValidator('query', type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })),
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
      'x-amz-target': "'SimpleWorkflowService.GetWorkflowExecutionHistory'",
    }),
  ),
  sValidator('json', GetWorkflowExecutionHistoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
