import { t, type UnwrapSchema } from 'elysia'
import { ActivitySchema, ErrorSchema, MetadataSchema } from '../../components/schemas'

export const ActivityModel = {
  getActivitiesQuery: t.Object({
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
  getActivitiesResponse200: t.Object({
    data: t.Optional(t.Array(ActivitySchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getActivitiesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getActivitiesResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getActivityParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getActivityQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getActivityResponse200: t.Object({ data: t.Optional(ActivitySchema) }),
  getActivityResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getActivityResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type ActivityModel = {
  [k in keyof typeof ActivityModel]: UnwrapSchema<(typeof ActivityModel)[k]>
}
