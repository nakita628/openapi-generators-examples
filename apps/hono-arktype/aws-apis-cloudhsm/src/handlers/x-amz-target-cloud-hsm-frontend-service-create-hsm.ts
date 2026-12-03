import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateHsmRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceCreateHsmHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.CreateHsm',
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
      'x-amz-target': "'CloudHsmFrontendService.CreateHsm'",
    }),
  ),
  sValidator('json', CreateHsmRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
