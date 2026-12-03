import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DetectDocumentTextRequestSchema } from '../components'

export const xAmzTargetTextractDetectDocumentTextHandler = new Hono().post(
  '/#X-Amz-Target=Textract.DetectDocumentText',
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
      'x-amz-target': "'Textract.DetectDocumentText'",
    }),
  ),
  sValidator('json', DetectDocumentTextRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
