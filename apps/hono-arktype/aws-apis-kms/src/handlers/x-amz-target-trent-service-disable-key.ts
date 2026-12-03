import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisableKeyRequestSchema } from '../components'

export const xAmzTargetTrentServiceDisableKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DisableKey',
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
      'x-amz-target': "'TrentService.DisableKey'",
    }),
  ),
  sValidator('json', DisableKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
