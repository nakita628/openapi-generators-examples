import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const wirelessDeviceImportTaskIdHandler = new Hono().get(
  '/wireless_device_import_task#id',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            )
            .annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
        ),
        nextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']),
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
