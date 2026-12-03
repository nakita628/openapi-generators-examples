import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartMailboxExportJobRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceStartMailboxExportJobHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.StartMailboxExportJob',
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
      'x-amz-target': "'WorkMailService.StartMailboxExportJob'",
    }),
  ),
  sValidator('json', StartMailboxExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
