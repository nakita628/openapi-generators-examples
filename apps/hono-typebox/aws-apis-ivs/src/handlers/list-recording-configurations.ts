import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listRecordingConfigurationsHandler = new Hono().post(
  '/ListRecordingConfigurations',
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
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9+/=_-]*$',
          minLength: 0,
          maxLength: 1024,
          description:
            'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
