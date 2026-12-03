import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReplicateKeyRequestSchema } from '../components'

export const xAmzTargetTrentServiceReplicateKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ReplicateKey',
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
      'x-amz-target': "'TrentService.ReplicateKey'",
    }),
  ),
  sValidator('json', ReplicateKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
