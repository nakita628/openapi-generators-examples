import { t, type UnwrapSchema } from 'elysia'
import { JobDetailsSchema } from '../../components/schemas'

export const ApiModel = {
  getApiVersionResponse200: t.Object({
    version: t.Optional(
      t.String({ description: 'The version of the Ray Jobs API running on the server.' }),
    ),
    ray_version: t.Optional(t.String({ description: 'The version of Ray running on the server.' })),
    ray_commit: t.Optional(t.String({ description: 'The commit of Ray running on the server.' })),
  }),
  getApiJobsResponse200: t.Array(JobDetailsSchema),
  getApiJobsBySubmission_idParams: t.Object({ submission_id: t.String() }),
  deleteApiJobsBySubmission_idParams: t.Object({ submission_id: t.String() }),
  deleteApiJobsBySubmission_idResponse200: t.Object({
    deleted: t.Optional(t.Boolean({ description: 'Whether the job was deleted.' })),
  }),
  postApiJobsBySubmission_idStopParams: t.Object({ submission_id: t.String() }),
  postApiJobsBySubmission_idStopResponse200: t.Object({
    stopped: t.Optional(t.Boolean({ description: 'Whether the job was stopped.' })),
  }),
  getApiJobsBySubmission_idLogsParams: t.Object({ submission_id: t.String() }),
  getApiJobsBySubmission_idLogsResponse200: t.Object({
    logs: t.Optional(t.String({ description: 'The logs of the job.' })),
  }),
  getApiJobsBySubmission_idLogsTailParams: t.Object({ submission_id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
