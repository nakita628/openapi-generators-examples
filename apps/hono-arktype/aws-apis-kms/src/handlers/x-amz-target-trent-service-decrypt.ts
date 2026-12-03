import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DecryptRequestSchema } from '../components'

export const xAmzTargetTrentServiceDecryptHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.Decrypt',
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
      'x-amz-target': "'TrentService.Decrypt'",
    }),
  ),
  sValidator('json', DecryptRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
