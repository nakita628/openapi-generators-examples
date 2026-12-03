import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postReviewHandler = new Hono().post(
  '/post-review',
  sValidator(
    'query',
    v.object({
      user_email: v.pipe(
        v.string(),
        v.description(
          "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        ),
      ),
      user_name: v.optional(v.string()),
      rating: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
      ),
    }),
  ),
  sValidator(
    'json',
    v.pipe(
      v.object({
        rating: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        user_email: v.pipe(v.string(), v.metadata({ examples: ['johnsmith@usercompanyxyz.com'] })),
        user_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John'] }))),
      }),
      v.description(
        'The user_email must use a professional domain, free domains are not supported. ',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
