import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegisterWorkflowTypeInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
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
      'x-amz-target': "'SimpleWorkflowService.RegisterWorkflowType'",
    }),
  ),
  sValidator('json', RegisterWorkflowTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
