import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AnalyzeDocumentRequestSchema } from '../components'

export const xAmzTargetTextractAnalyzeDocumentHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeDocument',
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
      'x-amz-target': "'Textract.AnalyzeDocument'",
    }),
  ),
  sValidator('json', AnalyzeDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
