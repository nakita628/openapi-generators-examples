import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  getByWorkspace_slugReportsParams: t.Object({ workspace_slug: t.String() }),
  getByWorkspace_slugReportsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    relative: t.Optional(t.String()),
    properties: t.Optional(t.String()),
    activity_type: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
