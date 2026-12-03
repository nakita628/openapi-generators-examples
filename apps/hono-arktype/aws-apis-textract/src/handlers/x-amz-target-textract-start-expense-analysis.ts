import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartExpenseAnalysisRequestSchema } from '../components'

export const xAmzTargetTextractStartExpenseAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.StartExpenseAnalysis',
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
      'x-amz-target': "'Textract.StartExpenseAnalysis'",
    }),
  ),
  sValidator('json', StartExpenseAnalysisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
