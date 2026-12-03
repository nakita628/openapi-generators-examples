import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postReviewHandler = new Hono().post(
  '/post-review',
  sValidator(
    'query',
    z.object({
      user_email: z
        .string()
        .meta({
          description:
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        }),
      user_name: z.string().exactOptional(),
      rating: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      ),
    }),
  ),
  sValidator(
    'json',
    z
      .object({
        rating: z.int().meta({ examples: [5] }),
        user_email: z.string().meta({ examples: ['johnsmith@usercompanyxyz.com'] }),
        user_name: z
          .string()
          .meta({ examples: ['John'] })
          .exactOptional(),
      })
      .meta({
        description:
          'The user_email must use a professional domain, free domains are not supported. ',
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
