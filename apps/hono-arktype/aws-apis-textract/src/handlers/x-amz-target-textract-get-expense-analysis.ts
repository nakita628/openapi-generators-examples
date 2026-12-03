import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetExpenseAnalysisRequestSchema } from '../components'

export const xAmzTargetTextractGetExpenseAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetExpenseAnalysis',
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
      'x-amz-target': "'Textract.GetExpenseAnalysis'",
    }),
  ),
  sValidator('json', GetExpenseAnalysisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
