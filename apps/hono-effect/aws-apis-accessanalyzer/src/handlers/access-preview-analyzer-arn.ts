import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const accessPreviewAnalyzerArnHandler = new Hono().get(
  '/access-preview#analyzerArn',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        analyzerArn: Schema.String.check(
          Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        ),
        nextToken: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
