import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnableKeyRotationRequestSchema } from '../components'

export const xAmzTargetTrentServiceEnableKeyRotationHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.EnableKeyRotation',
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
      'x-amz-target': "'TrentService.EnableKeyRotation'",
    }),
  ),
  sValidator('json', EnableKeyRotationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
