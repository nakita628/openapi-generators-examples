import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyBackupAttributesRequestSchema } from '../components'

export const xAmzTargetBaldrApiServiceModifyBackupAttributesHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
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
      'x-amz-target': "'BaldrApiService.ModifyBackupAttributes'",
    }),
  ),
  sValidator('json', ModifyBackupAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
