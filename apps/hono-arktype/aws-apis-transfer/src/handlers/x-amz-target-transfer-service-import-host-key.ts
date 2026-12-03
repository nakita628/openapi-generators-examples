import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportHostKeyRequestSchema } from '../components'

export const xAmzTargetTransferServiceImportHostKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ImportHostKey',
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
      'x-amz-target': "'TransferService.ImportHostKey'",
    }),
  ),
  sValidator('json', ImportHostKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
