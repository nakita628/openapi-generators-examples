import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutMailboxPermissionsRequestSchema } from '../components'

export const xAmzTargetWorkMailServicePutMailboxPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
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
      'x-amz-target': "'WorkMailService.PutMailboxPermissions'",
    }),
  ),
  sValidator('json', PutMailboxPermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
