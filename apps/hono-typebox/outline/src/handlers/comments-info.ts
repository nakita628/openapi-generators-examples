import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsInfoHandler = new Hono().post(
  '/comments.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      includeAnchorText: Type.Optional(
        Type.Boolean({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
