import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  listJobsQuery: t.Object({
    page: t.Optional(t.Number({ minimum: 1, default: 1 })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 200, default: 100 })),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED'], { default: undefined }),
    ),
    offset: t.Optional(t.Number()),
  }),
  pollJobsQuery: t.Object({ timeout: t.Optional(t.Number()), limit: t.Optional(t.Number()) }),
  getJobParams: t.Object({ jobId: t.String() }),
  updateJobStatusParams: t.Object({ jobId: t.String() }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
