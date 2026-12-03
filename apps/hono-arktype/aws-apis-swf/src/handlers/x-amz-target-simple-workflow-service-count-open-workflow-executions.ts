import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CountOpenWorkflowExecutionsInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions',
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
      'x-amz-target': "'SimpleWorkflowService.CountOpenWorkflowExecutions'",
    }),
  ),
  sValidator('json', CountOpenWorkflowExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
