import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listChannelsHandler = new Hono().post(
  '/ListChannels',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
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
      filterByName: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9-_]*$',
          minLength: 0,
          maxLength: 128,
          description: 'Filters the channel list to match the specified name.',
        }),
      ),
      filterByRecordingConfigurationArn: Type.Optional(
        Type.String({
          pattern: '^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
          minLength: 0,
          maxLength: 128,
          description:
            'Filters the channel list to match the specified recording-configuration ARN.',
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of channels to return. Default: 100.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9+/=_-]*$',
          minLength: 0,
          maxLength: 1024,
          description:
            'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
