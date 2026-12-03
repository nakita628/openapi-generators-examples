import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeMappedResourceConfigurationHandler = new Hono().post(
  '/describeMappedResourceConfiguration',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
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
      StreamName: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_.-]+',
          minLength: 1,
          maxLength: 256,
          description: 'The name of the stream.',
        }),
      ),
      StreamARN: Type.Optional(
        Type.String({
          pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description: 'The Amazon Resource Name (ARN) of the stream.',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1,
          description: 'The maximum number of results to return in the response.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9+/=]*',
          minLength: 0,
          maxLength: 512,
          description:
            'The token to provide in your next request, to get another batch of results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
