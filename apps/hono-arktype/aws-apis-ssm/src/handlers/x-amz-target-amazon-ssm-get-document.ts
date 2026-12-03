import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDocumentRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDocument',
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
      'x-amz-target': "'AmazonSSM.GetDocument'",
    }),
  ),
  sValidator('json', GetDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
