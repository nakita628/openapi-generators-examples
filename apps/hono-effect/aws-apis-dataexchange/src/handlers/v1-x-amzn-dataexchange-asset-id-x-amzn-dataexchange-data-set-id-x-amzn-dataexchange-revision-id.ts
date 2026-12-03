import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StringSchema } from '../components'

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  new Hono().post(
    '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QueryStringParameters: Schema.optionalKey(Schema.Record(Schema.String, StringSchema)),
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
          'x-amzn-dataexchange-asset-id': Schema.String,
          'x-amzn-dataexchange-data-set-id': Schema.String,
          'x-amzn-dataexchange-http-method': Schema.optionalKey(Schema.String),
          'x-amzn-dataexchange-path': Schema.optionalKey(Schema.String),
          'x-amzn-dataexchange-revision-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Body: Schema.optionalKey(Schema.String.annotate({ description: 'The request body.' })),
          'x-amzn-dataexchange-header-': Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
