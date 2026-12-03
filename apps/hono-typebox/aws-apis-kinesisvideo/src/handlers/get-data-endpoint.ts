import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getDataEndpointHandler = new Hono().post(
  '/getDataEndpoint',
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
          description:
            'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
        }),
      ),
      StreamARN: Type.Optional(
        Type.String({
          pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
        }),
      ),
      APIName: Type.Union(
        [
          Type.Literal('PUT_MEDIA'),
          Type.Literal('GET_MEDIA'),
          Type.Literal('LIST_FRAGMENTS'),
          Type.Literal('GET_MEDIA_FOR_FRAGMENT_LIST'),
          Type.Literal('GET_HLS_STREAMING_SESSION_URL'),
          Type.Literal('GET_DASH_STREAMING_SESSION_URL'),
          Type.Literal('GET_CLIP'),
          Type.Literal('GET_IMAGES'),
        ],
        { description: 'The name of the API action for which to get an endpoint.' },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
