import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, RevisionsSchema } from '../../components/schemas'

export const RevisionsModel = {
  getRevisionsQuery: t.Object({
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
  getRevisionsResponse200: t.Object({
    data: t.Optional(t.Array(RevisionsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getRevisionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRevisionsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRevisionParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getRevisionQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getRevisionResponse200: t.Object({ data: t.Optional(RevisionsSchema) }),
  getRevisionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRevisionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type RevisionsModel = {
  [k in keyof typeof RevisionsModel]: UnwrapSchema<(typeof RevisionsModel)[k]>
}
