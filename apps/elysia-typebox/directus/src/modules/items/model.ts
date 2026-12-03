import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema } from '../../components/schemas'

export const ItemsModel = {
  getItemsParams: t.Object({ collection: t.String() }),
  getItemsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    version: t.Optional(t.String()),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getItemsResponse200: t.Object({
    data: t.Optional(t.Array(t.Object({}))),
    meta: t.Optional(MetadataSchema),
  }),
  getItemsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createItemParams: t.Object({ collection: t.String() }),
  createItemResponse200: t.Object({}),
  createItemResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteItemsParams: t.Object({ collection: t.String() }),
  deleteItemsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateItemsParams: t.Object({ collection: t.String() }),
  updateItemsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateItemsResponse200: t.Object({ data: t.Optional(t.Array(t.Object({}))) }),
  updateItemsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getItemParams: t.Object({
    collection: t.String(),
    id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Incremental index of the item.',
      }),
      t.String({
        example: '8cbb43fe-4cdf-4991-8352-c461779cec02',
        description: 'Unique identifier of the item.',
      }),
    ]),
  }),
  getItemQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    version: t.Optional(t.String()),
    versionRaw: t.Optional(t.Boolean({ default: false })),
  }),
  getItemResponse200: t.Object({ data: t.Optional(t.Object({})) }),
  getItemResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getItemResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteItemParams: t.Object({
    collection: t.String(),
    id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Incremental index of the item.',
      }),
      t.String({
        example: '8cbb43fe-4cdf-4991-8352-c461779cec02',
        description: 'Unique identifier of the item.',
      }),
    ]),
  }),
  deleteItemResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteItemResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateItemParams: t.Object({
    collection: t.String(),
    id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Incremental index of the item.',
      }),
      t.String({
        example: '8cbb43fe-4cdf-4991-8352-c461779cec02',
        description: 'Unique identifier of the item.',
      }),
    ]),
  }),
  updateItemQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateItemBody: t.Object({}),
  updateItemResponse200: t.Object({ data: t.Optional(t.Object({})) }),
  updateItemResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateItemResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
