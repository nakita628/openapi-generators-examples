import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  new Hono().post(
    '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    tbValidator(
      'query',
      Type.Object({
        QueryStringParameters: Type.Optional(Type.Record(Type.String(), StringSchema)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amzn-dataexchange-asset-id': Type.String(),
        'x-amzn-dataexchange-data-set-id': Type.String(),
        'x-amzn-dataexchange-http-method': Type.Optional(Type.String()),
        'x-amzn-dataexchange-path': Type.Optional(Type.String()),
        'x-amzn-dataexchange-revision-id': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Body: Type.Optional(Type.String({ description: 'The request body.' })),
        'x-amzn-dataexchange-header-': Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
