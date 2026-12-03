import { t, type UnwrapSchema } from 'elysia'
import { JobListStubSchema } from '../../components/schemas'

export const JobsModel = {
  GetJobsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetJobsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetJobsResponse200: t.Array(JobListStubSchema),
  RegisterJobQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  RegisterJobHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
