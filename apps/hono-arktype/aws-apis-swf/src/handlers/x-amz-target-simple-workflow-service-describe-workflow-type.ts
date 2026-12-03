import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeWorkflowTypeInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType',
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
      'x-amz-target': "'SimpleWorkflowService.DescribeWorkflowType'",
    }),
  ),
  sValidator('json', DescribeWorkflowTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
