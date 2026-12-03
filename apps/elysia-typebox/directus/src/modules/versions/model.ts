import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, VersionsSchema } from '../../components/schemas'

export const VersionsModel = {
  getContentVersionsQuery: t.Object({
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
  getContentVersionsResponse200: t.Object({
    data: t.Optional(t.Array(VersionsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getContentVersionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getContentVersionsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createContentVersionQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createContentVersionBody: VersionsSchema,
  createContentVersionResponse200: t.Object({ data: t.Optional(VersionsSchema) }),
  createContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteContentVersionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateContentVersionsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateContentVersionsBody: t.Object({
    data: t.Optional(VersionsSchema),
    keys: t.Optional(t.Array(t.String())),
  }),
  updateContentVersionsResponse200: t.Object({ data: t.Optional(t.Array(VersionsSchema)) }),
  updateContentVersionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getContentVersionParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  getContentVersionQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getContentVersionResponse200: t.Object({ data: t.Optional(VersionsSchema) }),
  getContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteContentVersionParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  deleteContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateContentVersionParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  updateContentVersionQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateContentVersionBody: VersionsSchema,
  updateContentVersionResponse200: t.Object({ data: t.Optional(VersionsSchema) }),
  updateContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  saveContentVersionParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  saveContentVersionBody: t.Object({}),
  saveContentVersionResponse200: t.Object({}),
  saveContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  saveContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  compareContentVersionParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  compareContentVersionResponse200: t.Object({ data: t.Optional(t.Object({})) }),
  compareContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  compareContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  promoteContentVersionParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  promoteContentVersionBody: t.Object({
    mainHash: t.Optional(
      t.String({ description: 'Hash of the main version of the item to be promoted.' }),
    ),
    fields: t.Optional(
      t.String({
        description: 'Optional array of field names of which the values are to be promoted.',
      }),
    ),
  }),
  promoteContentVersionResponse200: t.Object({}),
  promoteContentVersionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  promoteContentVersionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type VersionsModel = {
  [k in keyof typeof VersionsModel]: UnwrapSchema<(typeof VersionsModel)[k]>
}
