import { t } from 'elysia'

export const AcceptCaptionParamsSchema = t.UnionEnum(['application/x-subrip', 'text/vtt'], {
  default: undefined,
})

export const AcceptTranscriptParamsSchema = t.UnionEnum(
  ['application/vnd.rev.transcript.v1.0+json', 'text/plain'],
  { default: undefined },
)

export const JobIdParamsSchema = t.String()
