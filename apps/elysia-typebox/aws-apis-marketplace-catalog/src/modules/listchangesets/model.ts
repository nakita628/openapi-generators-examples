import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema, SortBySchema, SortOrderSchema } from '../../components/schemas'

export const ListchangesetsModel = {
  ListChangeSetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChangeSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListChangeSetsBody: t.Object({
    Catalog: t.String({
      pattern: '^[a-zA-Z]+$',
      minLength: 1,
      maxLength: 64,
      description: 'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
    }),
    FilterList: t.Optional(
      t.Array(FilterSchema, {
        minItems: 1,
        maxItems: 8,
        description: 'An array of filter objects.',
      }),
    ),
    Sort: t.Optional(
      t.Object(
        {
          SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
          SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        {
          description:
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        },
      ),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 20,
        description:
          'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[\\w+=.:@\\-\\/]$',
        minLength: 1,
        maxLength: 2048,
        description:
          'The token value retrieved from a previous call to access the next page of results.',
      }),
    ),
  }),
} as const

export type ListchangesetsModel = {
  [k in keyof typeof ListchangesetsModel]: UnwrapSchema<(typeof ListchangesetsModel)[k]>
}
