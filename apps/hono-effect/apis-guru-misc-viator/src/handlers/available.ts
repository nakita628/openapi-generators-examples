import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const availableHandler = new Hono().post(
  '/available/products',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        currencyCode: Schema.optionalKey(
          Schema.String.annotate({
            description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
          }),
        ),
        endDate: Schema.optionalKey(
          Schema.String.annotate({
            description: '**end date** of the date range to search within (must be in the future)',
          }),
        ),
        numAdults: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
          }),
        ),
        productCodes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
            jsonSchemaExamples: [['5010SYDNEY', '2280SUN', '9169P50']],
          }),
        ),
        startDate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**start date** of the date range to search within (must be in the future)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
