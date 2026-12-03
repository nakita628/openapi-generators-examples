import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  getJobsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getJobsResponse200: t.Unknown(),
  getJobsByIdParams: t.Object({ id: t.String() }),
  getJobsByIdResponse200: t.Unknown(),
  postJobsByIdCancelParams: t.Object({ id: t.String() }),
  postJobsByIdCancelResponse200: t.Unknown(),
  postJobsByIdPauseParams: t.Object({ id: t.String() }),
  postJobsByIdPauseResponse200: t.Unknown(),
  postJobsByIdResubmitParams: t.Object({ id: t.String() }),
  postJobsByIdResubmitResponse200: t.Unknown(),
  postJobsByIdResumeParams: t.Object({ id: t.String() }),
  postJobsByIdResumeResponse200: t.Unknown(),
  getJobsByIdByKeyParams: t.Object({ id: t.String(), key: t.String() }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
