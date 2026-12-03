import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema, SortBySchema, SortOrderSchema } from '../../components/schemas'

export const ListentitiesModel = {
  ListEntitiesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEntitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEntitiesBody: t.Object({
    Catalog: t.String({
      pattern: '^[a-zA-Z]+$',
      minLength: 1,
      maxLength: 64,
      description: 'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
    }),
    EntityType: t.String({
      pattern: '^[a-zA-Z]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The type of entities to retrieve.',
    }),
    FilterList: t.Optional(
      t.Array(FilterSchema, {
        minItems: 1,
        maxItems: 8,
        description:
          'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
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
    NextToken: t.Optional(
      t.String({
        pattern: '^[\\w+=.:@\\-\\/]$',
        minLength: 1,
        maxLength: 2048,
        description:
          'The value of the next token, if it exists. Null if there are no more results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description:
          "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
      }),
    ),
    OwnershipType: t.Optional(
      t.UnionEnum(['SELF', 'SHARED'], { description: '', default: undefined }),
    ),
  }),
} as const

export type ListentitiesModel = {
  [k in keyof typeof ListentitiesModel]: UnwrapSchema<(typeof ListentitiesModel)[k]>
}
