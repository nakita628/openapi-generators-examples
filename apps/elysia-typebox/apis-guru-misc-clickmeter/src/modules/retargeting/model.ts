import { t, type UnwrapSchema } from 'elysia'

export const RetargetingModel = {
  Retargeting_GetQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getRetargetingByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Retargeting_PostParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Retargeting_DeleteParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Retargeting_GetDatapointsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Retargeting_GetDatapointsQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tags: t.Optional(t.String()),
    textSearch: t.Optional(t.String()),
    onlyFavorites: t.Optional(t.Boolean()),
    sortBy: t.Optional(t.String()),
    sortDirection: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Retargeting_GetDatapointsCountParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Retargeting_GetDatapointsCountQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tags: t.Optional(t.String()),
    textSearch: t.Optional(t.String()),
    onlyFavorites: t.Optional(t.Boolean()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
} as const

export type RetargetingModel = {
  [k in keyof typeof RetargetingModel]: UnwrapSchema<(typeof RetargetingModel)[k]>
}
