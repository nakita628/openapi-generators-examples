import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const postReviewHandler = new Hono().post(
  '/post-review',
  tbValidator(
    'query',
    Type.Object({
      user_email: Type.String({
        description:
          "User's email must exist and must not use a professional domain (I.E., not from a free service).",
      }),
      user_name: Type.Optional(Type.String()),
      rating: Type.Union([
        Type.Literal(1),
        Type.Literal(2),
        Type.Literal(3),
        Type.Literal(4),
        Type.Literal(5),
      ]),
    }),
  ),
  tbValidator(
    'json',
    Type.Object(
      {
        rating: Type.Integer({ examples: [5] }),
        user_email: Type.String({ examples: ['johnsmith@usercompanyxyz.com'] }),
        user_name: Type.Optional(Type.String({ examples: ['John'] })),
      },
      {
        description:
          'The user_email must use a professional domain, free domains are not supported. ',
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
