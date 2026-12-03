import { t } from 'elysia'

export const _200ServerInfoResponseSchema = t.Object(
  {
    build_date: t.Optional(t.String()),
    build_sha: t.Optional(t.String()),
    publish_ready: t.Optional(t.Boolean()),
    version: t.Optional(t.String()),
  },
  {
    description:
      'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
  },
)
