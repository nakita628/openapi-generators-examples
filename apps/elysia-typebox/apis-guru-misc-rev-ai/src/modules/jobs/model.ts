import { t, type UnwrapSchema } from 'elysia'
import { JobSchema } from '../../components/schemas'

export const JobsModel = {
  GetListOfJobsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
  }),
  GetListOfJobsResponse200: t.Array(JobSchema),
  GetJobByIdParams: t.Object({ id: t.String() }),
  DeleteJobByIdParams: t.Object({ id: t.String() }),
  GetCaptionsParams: t.Object({ id: t.String() }),
  GetCaptionsQuery: t.Object({
    speaker_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetCaptionsHeaders: t.Object({
    accept: t.Optional(t.UnionEnum(['application/x-subrip', 'text/vtt'], { default: undefined })),
  }),
  GetTranscriptByIdParams: t.Object({ id: t.String() }),
  GetTranscriptByIdHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/vnd.rev.transcript.v1.0+json', 'text/plain'], {
        default: undefined,
      }),
    ),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
