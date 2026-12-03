import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const searchTypePhoneNumbersHandler = new Hono().get(
  '/search#type=phone-numbers',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'area-code': Schema.optionalKey(Schema.String),
        city: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
        state: Schema.optionalKey(Schema.String),
        'toll-free-prefix': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^8(00|33|44|55|66|77|88)$/),
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ),
        ),
        'phone-number-type': Schema.optionalKey(Schema.Literals(['Local', 'TollFree'])),
        'max-results': Schema.optionalKey(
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
              Schema.isLessThanOrEqualTo(500),
            ),
        ),
        'next-token': Schema.optionalKey(Schema.String),
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
        type: Schema.Literal('phone-numbers'),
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
