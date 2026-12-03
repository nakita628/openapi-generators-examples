import { t, type UnwrapSchema } from 'elysia'

export const ListstreamsessionsModel = {
  ListStreamSessionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListStreamSessionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListStreamSessionsBody: t.Object({
    channelArn: t.String({
      pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'Channel ARN used to filter the list.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of streams to return. Default: 100.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+/=_-]*$',
        minLength: 0,
        maxLength: 1024,
        description:
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      }),
    ),
  }),
} as const

export type ListstreamsessionsModel = {
  [k in keyof typeof ListstreamsessionsModel]: UnwrapSchema<(typeof ListstreamsessionsModel)[k]>
}
