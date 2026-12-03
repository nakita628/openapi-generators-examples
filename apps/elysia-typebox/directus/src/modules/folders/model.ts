import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, FoldersSchema, MetadataSchema } from '../../components/schemas'

export const FoldersModel = {
  getFoldersQuery: t.Object({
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
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getFoldersResponse200: t.Object({
    data: t.Optional(t.Array(FoldersSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getFoldersResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFoldersResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFolderQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createFolderBody: t.Object({
    name: t.String({ example: 'Amsterdam', description: 'Name of the folder.' }),
    parent: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unique identifier of the parent folder. This allows for nested folders.',
      }),
    ),
  }),
  createFolderResponse200: t.Object({ data: t.Optional(FoldersSchema) }),
  createFolderResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFolderResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFoldersResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFoldersQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateFoldersBody: t.Object({
    data: t.Optional(
      t.Object({
        name: t.String({ example: 'Amsterdam', description: 'Name of the folder.' }),
        parent: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Unique identifier of the parent folder. This allows for nested folders.',
          }),
        ),
      }),
    ),
    keys: t.Optional(t.Array(t.String())),
  }),
  updateFoldersResponse200: t.Object({ data: t.Optional(t.Array(FoldersSchema)) }),
  updateFoldersResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFolderParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  getFolderQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getFolderResponse200: t.Object({ data: t.Optional(FoldersSchema) }),
  getFolderResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFolderResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFolderParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  deleteFolderResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFolderResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFolderParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  updateFolderQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateFolderBody: t.Object({
    name: t.Optional(t.String({ description: "Name of the folder. Can't be null or empty." })),
    parent: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Unique identifier of the parent folder. This allows for nested folders.',
      }),
    ),
  }),
  updateFolderResponse200: t.Object({ data: t.Optional(FoldersSchema) }),
  updateFolderResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFolderResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
