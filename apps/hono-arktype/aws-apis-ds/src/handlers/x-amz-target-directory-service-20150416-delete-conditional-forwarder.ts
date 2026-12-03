import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConditionalForwarderRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416DeleteConditionalForwarderHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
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
      'x-amz-target': "'DirectoryService_20150416.DeleteConditionalForwarder'",
    }),
  ),
  sValidator('json', DeleteConditionalForwarderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
