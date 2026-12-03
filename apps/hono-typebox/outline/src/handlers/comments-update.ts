import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      data: Type.Optional(Type.Object({}, { description: 'The body of the comment.' })),
      text: Type.Optional(
        Type.String({
          maxLength: 10000,
          description: 'The body of the comment in markdown.',
          examples: ['Sounds great'],
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
