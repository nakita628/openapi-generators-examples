import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getWorkUnitsHandler = new Hono().post(
  '/GetWorkUnits',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        PageSize: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        NextToken: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A continuation token, if this is a continuation call.',
          }),
        ),
        PageSize: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
          }),
        ),
        QueryId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 36, {
            expected: 'a string of 36 characters',
          }),
        ).annotate({ description: 'The ID of the plan query operation.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
