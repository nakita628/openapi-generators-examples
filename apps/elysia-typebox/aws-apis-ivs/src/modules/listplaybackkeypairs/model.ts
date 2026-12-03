import { t, type UnwrapSchema } from 'elysia'

export const ListplaybackkeypairsModel = {
  ListPlaybackKeyPairsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListPlaybackKeyPairsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPlaybackKeyPairsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+/=_-]*$',
        minLength: 0,
        maxLength: 1024,
        description:
          'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      }),
    ),
  }),
} as const

export type ListplaybackkeypairsModel = {
  [k in keyof typeof ListplaybackkeypairsModel]: UnwrapSchema<(typeof ListplaybackkeypairsModel)[k]>
}
