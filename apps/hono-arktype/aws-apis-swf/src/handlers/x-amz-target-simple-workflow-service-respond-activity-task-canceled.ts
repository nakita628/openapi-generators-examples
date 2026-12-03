import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RespondActivityTaskCanceledInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled',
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
      'x-amz-target': "'SimpleWorkflowService.RespondActivityTaskCanceled'",
    }),
  ),
  sValidator('json', RespondActivityTaskCanceledInputSchema),
  (c) => { throw new Error('Not implemented') },
)
