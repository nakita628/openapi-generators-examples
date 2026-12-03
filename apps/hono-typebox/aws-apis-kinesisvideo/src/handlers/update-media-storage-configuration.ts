import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ResourceARNSchema, MediaStorageConfigurationStatusSchema } from '../components'

export const updateMediaStorageConfigurationHandler = new Hono().post(
  '/updateMediaStorageConfiguration',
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
      ChannelARN: Type.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description: 'The Amazon Resource Name (ARN) of the channel.',
      }),
      MediaStorageConfiguration: Type.Object(
        {
          StreamARN: Type.Optional(
            Type.Intersect([
              ResourceARNSchema,
              Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream ' }),
            ]),
          ),
          Status: Type.Optional(
            Type.Intersect([
              MediaStorageConfigurationStatusSchema,
              Type.Any({ description: 'The status of the media storage configuration.' }),
            ]),
          ),
        },
        {
          description:
            'A structure that encapsulates, or contains, the media storage configuration properties.',
        },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
