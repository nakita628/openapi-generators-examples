import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StreamHealthSchema } from '../components'

export const listStreamsHandler = new Hono().post(
  '/ListStreams',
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
      filterBy: Type.Optional(
        Type.Object(
          {
            health: Type.Optional(
              Type.Intersect([
                StreamHealthSchema,
                Type.Any({ description: 'The stream’s health.' }),
              ]),
            ),
          },
          { description: 'Object specifying the stream attribute on which to filter.' },
        ),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of streams to return. Default: 100.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9+/=_-]*$',
          minLength: 0,
          maxLength: 1024,
          description:
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
