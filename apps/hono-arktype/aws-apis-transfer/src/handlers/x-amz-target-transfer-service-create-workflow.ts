import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateWorkflowRequestSchema } from '../components'

export const xAmzTargetTransferServiceCreateWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateWorkflow',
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
      'x-amz-target': "'TransferService.CreateWorkflow'",
    }),
  ),
  sValidator('json', CreateWorkflowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
