import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListDocumentMetadataHistoryRequestSchema } from '../components'

export const xAmzTargetAmazonSsmListDocumentMetadataHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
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
      'x-amz-target': "'AmazonSSM.ListDocumentMetadataHistory'",
    }),
  ),
  sValidator('json', ListDocumentMetadataHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
