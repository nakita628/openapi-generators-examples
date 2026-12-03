import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsCreateHandler = new Hono().post(
  '/comments.create',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(Type.String({ format: 'uuid' })),
      documentId: Type.String({ format: 'uuid' }),
      parentCommentId: Type.Optional(Type.String({ format: 'uuid' })),
      data: Type.Optional(Type.Object({}, { description: 'The body of the comment.' })),
      text: Type.Optional(
        Type.String({
          maxLength: 10000,
          description: 'The body of the comment in markdown.',
          examples: ['Sounds great'],
        }),
      ),
      anchorText: Type.Optional(
        Type.String({
          description:
            "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
        }),
      ),
      anchorPrefix: Type.Optional(
        Type.String({
          description:
            'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        }),
      ),
      anchorSuffix: Type.Optional(
        Type.String({
          description:
            'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
