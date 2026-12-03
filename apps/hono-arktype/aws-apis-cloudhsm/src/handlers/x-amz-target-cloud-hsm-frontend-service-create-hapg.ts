import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateHapgRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceCreateHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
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
      'x-amz-target': "'CloudHsmFrontendService.CreateHapg'",
    }),
  ),
  sValidator('json', CreateHapgRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
