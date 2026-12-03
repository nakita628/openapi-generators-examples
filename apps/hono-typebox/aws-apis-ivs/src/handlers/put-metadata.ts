import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const putMetadataHandler = new Hono().post(
  '/PutMetadata',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      channelArn: Type.String({
        pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 128,
        description:
          'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
      }),
      metadata: Type.String({
        minLength: 1,
        description: 'Metadata to insert into the stream. Maximum: 1 KB per request.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
