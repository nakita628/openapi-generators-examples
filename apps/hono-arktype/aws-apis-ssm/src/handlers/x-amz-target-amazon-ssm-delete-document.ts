import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDocumentRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeleteDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteDocument',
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
      'x-amz-target': "'AmazonSSM.DeleteDocument'",
    }),
  ),
  sValidator('json', DeleteDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
