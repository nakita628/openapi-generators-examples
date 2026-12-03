import { t, type UnwrapSchema } from 'elysia'
import { JobCompactSchema } from '../../components/schemas'

export const JobsModel = {
  getJobParams: t.Object({ job_gid: t.String() }),
  getJobQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getJobResponse200: t.Object({ data: t.Optional(JobCompactSchema) }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
