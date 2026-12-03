import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeprecateWorkflowTypeInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType',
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
      'x-amz-target': "'SimpleWorkflowService.DeprecateWorkflowType'",
    }),
  ),
  sValidator('json', DeprecateWorkflowTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
