import { t, type UnwrapSchema } from 'elysia'

export const RestoreJobsModel = {
  list_restore_jobsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    paginationToken: t.Optional(t.String()),
  }),
  describe_restore_jobParams: t.Object({ job_id: t.String() }),
} as const

export type RestoreJobsModel = {
  [k in keyof typeof RestoreJobsModel]: UnwrapSchema<(typeof RestoreJobsModel)[k]>
}
