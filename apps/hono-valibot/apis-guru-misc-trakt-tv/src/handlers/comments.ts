import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            comment: v.string(),
            movie: v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
            sharing: v.partial(
              v.object({ medium: v.boolean(), tumblr: v.boolean(), twitter: v.boolean() }),
            ),
            spoiler: v.boolean(),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/recent/:comment_type/:type',
    sValidator(
      'param',
      v.object({
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator('query', v.partial(v.object({ include_replies: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/trending/:comment_type/:type',
    sValidator(
      'param',
      v.object({
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator('query', v.partial(v.object({ include_replies: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/updates/:comment_type/:type',
    sValidator(
      'param',
      v.object({
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator('query', v.partial(v.object({ include_replies: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ comment: v.string(), spoiler: v.boolean() })),
        v.metadata({
          examples: [
            {
              comment:
                "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
              spoiler: false,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/item',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/like',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id/like',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/likes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/replies',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/replies',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ comment: v.string(), spoiler: v.boolean() })),
        v.metadata({
          examples: [{ comment: "Couldn't agree more with your review!", spoiler: false }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
