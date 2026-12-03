import { t, type UnwrapSchema } from 'elysia'
import { SearchErrorResponseSchema, SearchResponseSchema } from '../../components/schemas'

export const SearchModel = {
  verifySearchParams: t.Object({ format: t.UnionEnum(['json', 'xml'], { default: undefined }) }),
  verifySearchQuery: t.Object({
    api_key: t.String({
      example: 'abcd1234',
      description:
        'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
    }),
    api_secret: t.String({
      example: 'Sup3rS3cr3t!!',
      description:
        'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
    }),
    request_id: t.String(),
    request_ids: t.Optional(
      t.Array(t.String({ example: 'abcdef0123456789abcdef0123456789' }), { maxItems: 10 }),
    ),
  }),
  verifySearchResponse200: t.Union([SearchResponseSchema, SearchErrorResponseSchema]),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
