import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel =
  {
    SendApiAssetQuery: t.Object({
      QueryStringParameters: t.Optional(t.Record(t.String(), StringSchema)),
    }),
    SendApiAssetHeaders: t.Object({
      'x-amz-content-sha256': t.Optional(t.String()),
      'x-amz-date': t.Optional(t.String()),
      'x-amz-algorithm': t.Optional(t.String()),
      'x-amz-credential': t.Optional(t.String()),
      'x-amz-security-token': t.Optional(t.String()),
      'x-amz-signature': t.Optional(t.String()),
      'x-amz-signedheaders': t.Optional(t.String()),
      'x-amzn-dataexchange-asset-id': t.String(),
      'x-amzn-dataexchange-data-set-id': t.String(),
      'x-amzn-dataexchange-http-method': t.Optional(t.String()),
      'x-amzn-dataexchange-path': t.Optional(t.String()),
      'x-amzn-dataexchange-revision-id': t.String(),
    }),
    SendApiAssetBody: t.Object({
      Body: t.Optional(t.String({ description: 'The request body.' })),
      'x-amzn-dataexchange-header-': t.Optional(
        t.Record(t.String(), StringSchema, {
          description:
            'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
        }),
      ),
    }),
  } as const

export type V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel = {
  [
    k in keyof typeof V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel
  ]: UnwrapSchema<
    (typeof V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel)[k]
  >
}
