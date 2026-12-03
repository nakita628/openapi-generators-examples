import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDocumentDefaultVersionRequestSchema } from '../components'

export const xAmzTargetAmazonSsmUpdateDocumentDefaultVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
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
      'x-amz-target': "'AmazonSSM.UpdateDocumentDefaultVersion'",
    }),
  ),
  sValidator('json', UpdateDocumentDefaultVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
