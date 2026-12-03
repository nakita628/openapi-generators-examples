import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const listOrdersHandler = new Hono().get(
  '/list-orders',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        OutpostIdentifierFilter: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ),
        ),
        NextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(\d+)##(\S+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The pagination token.' }),
        ),
        MaxResults: Schema.optionalKey(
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .annotate({ description: 'The maximum page size.' }),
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
