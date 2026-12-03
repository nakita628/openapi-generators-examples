import { t, type UnwrapSchema } from 'elysia'
import { BulkIdResponseDtoSchema, MemoryResponseDtoSchema } from '../../components/schemas'

export const MemoriesModel = {
  searchMemoriesQuery: t.Object({
    for: t.Optional(t.Date({ example: '2024-01-01' })),
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    isSaved: t.Optional(t.Boolean()),
    isTrashed: t.Optional(t.Boolean()),
    isUpcoming: t.Optional(t.Boolean()),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc', 'random'], { description: 'Sort order', default: undefined }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    type: t.Optional(
      t.UnionEnum(['on_this_day', 'birthday'], { description: 'Memory type', default: undefined }),
    ),
  }),
  searchMemoriesResponse200: t.Array(MemoryResponseDtoSchema),
  memoriesStatisticsQuery: t.Object({
    for: t.Optional(t.Date({ example: '2024-01-01' })),
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    isSaved: t.Optional(t.Boolean()),
    isTrashed: t.Optional(t.Boolean()),
    isUpcoming: t.Optional(t.Boolean()),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc', 'random'], { description: 'Sort order', default: undefined }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    type: t.Optional(
      t.UnionEnum(['on_this_day', 'birthday'], { description: 'Memory type', default: undefined }),
    ),
  }),
  getMemoryParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateMemoryParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  deleteMemoryParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  addMemoryAssetsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  addMemoryAssetsResponse200: t.Array(BulkIdResponseDtoSchema),
  removeMemoryAssetsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  removeMemoryAssetsResponse200: t.Array(BulkIdResponseDtoSchema),
} as const

export type MemoriesModel = {
  [k in keyof typeof MemoriesModel]: UnwrapSchema<(typeof MemoriesModel)[k]>
}
