import { t, type UnwrapSchema } from 'elysia'

export const TagsModel = {
  Tags_GetQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    name: t.Optional(t.String()),
    datapoints: t.Optional(t.String()),
    groups: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['tp', 'tl', 'dp', 'gr'], { default: undefined })),
  }),
  Tags_CountQuery: t.Object({
    name: t.Optional(t.String()),
    datapoints: t.Optional(t.String()),
    groups: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['tp', 'tl', 'dp', 'gr'], { default: undefined })),
  }),
  getTagsByTagIdParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_DeleteParams: t.Object({ tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  Tags_GetDatapointsParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetDatapointsQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    type: t.Optional(t.UnionEnum(['tp', 'tl'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Tags_DeleteRelatedDatapointsParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetDatapointsCountParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetDatapointsCountQuery: t.Object({
    type: t.Optional(t.UnionEnum(['tp', 'tl'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Tags_PatchDataPointParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetGroupsParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetGroupsQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    status: t.Optional(t.UnionEnum(['deleted', 'active'], { default: undefined })),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Tags_DeleteRelatedGroupsParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetGroupsCountParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_GetGroupsCountQuery: t.Object({
    status: t.Optional(t.UnionEnum(['deleted', 'active'], { default: undefined })),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Tags_PatchGroupParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Tags_PatchTagNameParams: t.Object({
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
