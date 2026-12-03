import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getStreamSessionHandler = new Hono().post(
  '/GetStreamSession',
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
        description: 'ARN of the channel resource',
      }),
      streamId: Type.Optional(
        Type.String({
          pattern: '^st-[a-zA-Z0-9]+$',
          minLength: 26,
          maxLength: 26,
          description:
            'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
