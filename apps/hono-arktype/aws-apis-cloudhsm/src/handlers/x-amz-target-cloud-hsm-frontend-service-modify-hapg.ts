import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyHapgRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceModifyHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ModifyHapg',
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
      'x-amz-target': "'CloudHsmFrontendService.ModifyHapg'",
    }),
  ),
  sValidator('json', ModifyHapgRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
