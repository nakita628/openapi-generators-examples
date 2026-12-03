import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListReportsForReportGroupInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListReportsForReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReportsForReportGroup',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.ListReportsForReportGroup'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListReportsForReportGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
