import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetLendingAnalysisRequestSchema } from '../components'

export const xAmzTargetTextractGetLendingAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetLendingAnalysis',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Textract.GetLendingAnalysis'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetLendingAnalysisRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
