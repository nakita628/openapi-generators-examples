import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  new Hono().post(
    '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    sValidator(
      'query',
      v.partial(v.object({ QueryStringParameters: v.record(v.string(), StringSchema) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amzn-dataexchange-asset-id': v.string(),
        'x-amzn-dataexchange-data-set-id': v.string(),
        'x-amzn-dataexchange-http-method': v.optional(v.string()),
        'x-amzn-dataexchange-path': v.optional(v.string()),
        'x-amzn-dataexchange-revision-id': v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Body: v.pipe(v.string(), v.description('The request body.')),
          'x-amzn-dataexchange-header-': v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
