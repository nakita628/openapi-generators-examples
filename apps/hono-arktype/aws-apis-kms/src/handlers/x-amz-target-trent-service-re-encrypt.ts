import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReEncryptRequestSchema } from '../components'

export const xAmzTargetTrentServiceReEncryptHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ReEncrypt',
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
      'x-amz-target': "'TrentService.ReEncrypt'",
    }),
  ),
  sValidator('json', ReEncryptRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
