import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RecordActivityTaskHeartbeatInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat',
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
      'x-amz-target': "'SimpleWorkflowService.RecordActivityTaskHeartbeat'",
    }),
  ),
  sValidator('json', RecordActivityTaskHeartbeatInputSchema),
  (c) => { throw new Error('Not implemented') },
)
