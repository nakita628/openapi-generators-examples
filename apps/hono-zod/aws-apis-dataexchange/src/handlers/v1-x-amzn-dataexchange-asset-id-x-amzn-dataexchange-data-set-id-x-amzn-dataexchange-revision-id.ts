import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  new Hono().post(
    '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    sValidator(
      'query',
      z.object({ QueryStringParameters: z.record(z.string(), StringSchema).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amzn-dataexchange-asset-id': z.string(),
        'x-amzn-dataexchange-data-set-id': z.string(),
        'x-amzn-dataexchange-http-method': z.string().exactOptional(),
        'x-amzn-dataexchange-path': z.string().exactOptional(),
        'x-amzn-dataexchange-revision-id': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Body: z.string().meta({ description: 'The request body.' }).exactOptional(),
        'x-amzn-dataexchange-header-': z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
