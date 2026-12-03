import { t, type UnwrapSchema } from 'elysia'

export const ListchannelsModel = {
  ListChannelsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListChannelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListChannelsBody: t.Object({
    filterByName: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]*$',
        minLength: 0,
        maxLength: 128,
        description: 'Filters the channel list to match the specified name.',
      }),
    ),
    filterByRecordingConfigurationArn: t.Optional(
      t.String({
        pattern: '^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
        minLength: 0,
        maxLength: 128,
        description: 'Filters the channel list to match the specified recording-configuration ARN.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of channels to return. Default: 100.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+/=_-]*$',
        minLength: 0,
        maxLength: 1024,
        description:
          'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      }),
    ),
  }),
} as const

export type ListchannelsModel = {
  [k in keyof typeof ListchannelsModel]: UnwrapSchema<(typeof ListchannelsModel)[k]>
}
