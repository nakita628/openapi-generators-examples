import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDocumentAnalysisRequestSchema } from '../components'

export const xAmzTargetTextractGetDocumentAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetDocumentAnalysis',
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
      'x-amz-target': "'Textract.GetDocumentAnalysis'",
    }),
  ),
  sValidator('json', GetDocumentAnalysisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
