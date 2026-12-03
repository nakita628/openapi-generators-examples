import { t, type UnwrapSchema } from 'elysia'

export const PutmetadataModel = {
  PutMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutMetadataBody: t.Object({
    channelArn: t.String({
      pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
      minLength: 1,
      maxLength: 128,
      description:
        'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
    }),
    metadata: t.String({
      minLength: 1,
      description: 'Metadata to insert into the stream. Maximum: 1 KB per request.',
    }),
  }),
} as const

export type PutmetadataModel = {
  [k in keyof typeof PutmetadataModel]: UnwrapSchema<(typeof PutmetadataModel)[k]>
}
