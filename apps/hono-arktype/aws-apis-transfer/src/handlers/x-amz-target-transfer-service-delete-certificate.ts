import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteCertificateRequestSchema } from '../components'

export const xAmzTargetTransferServiceDeleteCertificateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteCertificate',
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
      'x-amz-target': "'TransferService.DeleteCertificate'",
    }),
  ),
  sValidator('json', DeleteCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
