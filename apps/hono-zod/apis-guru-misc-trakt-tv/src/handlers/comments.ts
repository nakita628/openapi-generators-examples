import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          comment: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          sharing: z
            .object({
              medium: z.boolean().exactOptional(),
              tumblr: z.boolean().exactOptional(),
              twitter: z.boolean().exactOptional(),
            })
            .exactOptional(),
          spoiler: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              comment: "Oh, I wasn't really listening.",
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { medium: true, tumblr: false, twitter: true },
              spoiler: false,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/recent/:comment_type/:type',
    sValidator(
      'param',
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator('query', z.object({ include_replies: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/trending/:comment_type/:type',
    sValidator(
      'param',
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator('query', z.object({ include_replies: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/updates/:comment_type/:type',
    sValidator(
      'param',
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator('query', z.object({ include_replies: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ comment: z.string().exactOptional(), spoiler: z.boolean().exactOptional() })
        .meta({
          examples: [
            {
              comment:
                "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
              spoiler: false,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/item',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/like',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id/like',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/likes',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/replies',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/replies',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ comment: z.string().exactOptional(), spoiler: z.boolean().exactOptional() })
        .meta({ examples: [{ comment: "Couldn't agree more with your review!", spoiler: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
