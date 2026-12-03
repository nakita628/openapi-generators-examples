import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetKeyRotationStatusRequestSchema } from '../components'

export const xAmzTargetTrentServiceGetKeyRotationStatusHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetKeyRotationStatus',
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
      'x-amz-target': "'TrentService.GetKeyRotationStatus'",
    }),
  ),
  sValidator('json', GetKeyRotationStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
