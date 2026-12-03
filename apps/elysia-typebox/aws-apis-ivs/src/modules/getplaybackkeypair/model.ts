import { t, type UnwrapSchema } from 'elysia'

export const GetplaybackkeypairModel = {
  GetPlaybackKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPlaybackKeyPairBody: t.Object({
    arn: t.String({
      pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key/[a-zA-Z0-9-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'ARN of the key pair to be returned.',
    }),
  }),
} as const

export type GetplaybackkeypairModel = {
  [k in keyof typeof GetplaybackkeypairModel]: UnwrapSchema<(typeof GetplaybackkeypairModel)[k]>
}
