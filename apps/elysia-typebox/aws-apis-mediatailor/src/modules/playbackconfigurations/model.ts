import { t, type UnwrapSchema } from 'elysia'

export const PlaybackconfigurationsModel = {
  ListPlaybackConfigurationsQuery: t.Object({
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String()),
  }),
  ListPlaybackConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PlaybackconfigurationsModel = {
  [k in keyof typeof PlaybackconfigurationsModel]: UnwrapSchema<
    (typeof PlaybackconfigurationsModel)[k]
  >
}
