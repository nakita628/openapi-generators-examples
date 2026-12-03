import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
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
        InsightId: Schema.String.check(
          Schema.isPattern(/^[\w-]*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: ' The ID of the requested insight. ' }),
        NextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
        Locale: Schema.optionalKey(
          Schema.Literals([
            'DE_DE',
            'EN_US',
            'EN_GB',
            'ES_ES',
            'FR_FR',
            'IT_IT',
            'JA_JP',
            'KO_KR',
            'PT_BR',
            'ZH_CN',
            'ZH_TW',
          ]).annotate({
            description: 'A locale that specifies the language to use for recommendations.',
          }),
        ),
        AccountId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^\d{12}$/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ).annotate({ description: 'The ID of the Amazon Web Services account. ' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
