import { t, type UnwrapSchema } from 'elysia'

export const QueryjobsModel = {
  createQueryJobQuery: t.Object({
    language: t.String(),
    'project-id': t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        minItems: 0,
        maxItems: 200,
      }),
    ),
    'projects-list': t.Optional(t.String()),
  }),
  getQueryJobParams: t.Object({ 'queryjob-id': t.String() }),
  getQueryJobResultsOverviewParams: t.Object({ 'queryjob-id': t.String() }),
  getQueryJobResultsOverviewQuery: t.Object({
    start: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    filter: t.Optional(t.String()),
  }),
  getQueryJobResultsForProjectParams: t.Object({
    'queryjob-id': t.String(),
    'project-id': t.String(),
  }),
  getQueryJobResultsForProjectQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    nofilter: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type QueryjobsModel = {
  [k in keyof typeof QueryjobsModel]: UnwrapSchema<(typeof QueryjobsModel)[k]>
}
