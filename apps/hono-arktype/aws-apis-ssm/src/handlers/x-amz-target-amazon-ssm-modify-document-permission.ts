import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyDocumentPermissionRequestSchema } from '../components'

export const xAmzTargetAmazonSsmModifyDocumentPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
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
      'x-amz-target': "'AmazonSSM.ModifyDocumentPermission'",
    }),
  ),
  sValidator('json', ModifyDocumentPermissionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
