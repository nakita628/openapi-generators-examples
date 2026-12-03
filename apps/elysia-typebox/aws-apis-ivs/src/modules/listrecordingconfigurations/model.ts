import { t, type UnwrapSchema } from 'elysia'

export const ListrecordingconfigurationsModel = {
  ListRecordingConfigurationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListRecordingConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecordingConfigurationsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+/=_-]*$',
        minLength: 0,
        maxLength: 1024,
        description:
          'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      }),
    ),
  }),
} as const

export type ListrecordingconfigurationsModel = {
  [k in keyof typeof ListrecordingconfigurationsModel]: UnwrapSchema<
    (typeof ListrecordingconfigurationsModel)[k]
  >
}
