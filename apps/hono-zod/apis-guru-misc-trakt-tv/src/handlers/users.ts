import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get(
    '/users/hidden/:section',
    sValidator(
      'param',
      z.object({
        section: z.enum([
          'calendar',
          'progress_watched',
          'progress_watched_reset',
          'progress_collected',
          'recommendations',
          'comments',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({ type: z.enum(['movie', 'show', 'season', 'user']).exactOptional() }),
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
    '/users/hidden/:section',
    sValidator(
      'param',
      z.object({
        section: z.enum(['calendar', 'progress_watched', 'progress_collected', 'recommendations']),
      }),
    ),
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
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
          seasons: z
            .array(
              z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }),
            )
            .exactOptional(),
          shows: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { trakt: 1337 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section/remove',
    sValidator(
      'param',
      z.object({
        section: z.enum([
          'calendar',
          'progress_watched',
          'progress_collected',
          'recommendations',
          'comments',
        ]),
      }),
    ),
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
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
          seasons: z
            .array(
              z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }),
            )
            .exactOptional(),
          shows: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { trakt: 1337 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests',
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
    '/users/requests/following',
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
    '/users/requests/:id',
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
    '/users/requests/:id',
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
    '/users/saved_filters/:section',
    sValidator('param', z.object({ section: z.enum(['movies', 'shows', 'calendars', 'search']) })),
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
    '/users/settings',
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
    '/users/:id',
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
    '/users/:id/collection/:type',
    sValidator('param', z.object({ id: z.string(), type: z.enum(['movies', 'shows']) })),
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
    '/users/:id/comments/:comment_type/:type',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator(
      'query',
      z.object({ include_replies: z.enum(['true', 'false', 'only']).exactOptional() }),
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
    '/users/:id/follow',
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
    '/users/:id/follow',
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
    '/users/:id/followers',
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
    '/users/:id/following',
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
    '/users/:id/friends',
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
    '/users/:id/history/:type/:item_id',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        item_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ start_at: z.string().exactOptional(), end_at: z.string().exactOptional() }),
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
    '/users/:id/likes/:type',
    sValidator('param', z.object({ id: z.string(), type: z.enum(['comments', 'lists']) })),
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
    '/users/:id/lists',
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
    '/users/:id/lists',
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
        .object({
          allow_comments: z.boolean().exactOptional(),
          description: z.string().exactOptional(),
          display_numbers: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          privacy: z.string().exactOptional(),
          sort_by: z.string().exactOptional(),
          sort_how: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              allow_comments: true,
              description:
                'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
              display_numbers: true,
              name: 'Star Wars in machete order',
              privacy: 'public',
              sort_by: 'rank',
              sort_how: 'asc',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/collaborations',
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
    '/users/:id/lists/reorder',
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
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
    '/users/:id/lists/:list_id',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
          display_numbers: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          privacy: z.string().exactOptional(),
          sort_by: z.string().exactOptional(),
          sort_how: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              display_numbers: false,
              name: 'Star Wars in NEW machete order',
              privacy: 'private',
              sort_by: 'rank',
              sort_how: 'asc',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
    '/users/:id/lists/:list_id/comments/:sort',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        list_id: z.string(),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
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
    '/users/:id/lists/:list_id/items',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
          episodes: z
            .array(
              z.object({
                ids: z
                  .object({
                    imdb: z.string().exactOptional(),
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                notes: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          people: z
            .array(
              z.object({
                ids: z
                  .object({
                    imdb: z.string().exactOptional(),
                    slug: z.string().exactOptional(),
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                  })
                  .exactOptional(),
                name: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          seasons: z
            .array(
              z.object({
                ids: z
                  .object({
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          shows: z
            .array(
              z.object({
                ids: z.object({ trakt: z.number().exactOptional() }),
                notes: z.string().exactOptional(),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                { ids: { trakt: 1 }, notes: 'Amazing movie!' },
                { ids: { imdb: 'tt0000111' } },
              ],
              people: [
                {
                  ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
                  name: 'Jeff Bridges',
                },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                { ids: { trakt: 1 } },
                {
                  ids: { trakt: 1 },
                  notes: "Best season of this show, don't bother watching the rest.",
                  seasons: [{ number: 1 }],
                },
                {
                  ids: { trakt: 1 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/remove',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
          episodes: z
            .array(
              z.object({
                ids: z
                  .object({
                    imdb: z.string().exactOptional(),
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
              }),
            )
            .exactOptional(),
          people: z
            .array(
              z.object({
                ids: z
                  .object({
                    imdb: z.string().exactOptional(),
                    slug: z.string().exactOptional(),
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                  })
                  .exactOptional(),
                name: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          seasons: z
            .array(
              z.object({
                ids: z
                  .object({
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          shows: z
            .array(
              z.object({
                ids: z.object({ trakt: z.number().exactOptional() }),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [{ ids: { trakt: 1 } }, { ids: { imdb: 'tt0000111' } }],
              people: [
                {
                  ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
                  name: 'Jeff Bridges',
                },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                { ids: { trakt: 1 } },
                { ids: { trakt: 1 }, seasons: [{ number: 1 }] },
                {
                  ids: { trakt: 1 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/reorder',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/items/:type',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        list_id: z.string(),
        type: z.enum(['movie', 'show', 'season', 'episode', 'person']),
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
    '/users/:id/lists/:list_id/like',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
    '/users/:id/lists/:list_id/like',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
    '/users/:id/lists/:list_id/likes',
    sValidator('param', z.object({ id: z.string(), list_id: z.string() })),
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
    '/users/:id/ratings/:type/:rating',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows', 'seasons', 'episodes', 'all']),
        rating: z.union([
          z.literal('1'),
          z.literal('2'),
          z.literal('3'),
          z.literal('4'),
          z.literal('5'),
          z.literal('6'),
          z.literal('7'),
          z.literal('8'),
          z.literal('9'),
          z.literal('10'),
        ]),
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
    '/users/:id/recommendations/:type/:sort',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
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
    '/users/:id/stats',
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
    '/users/:id/watched/:type',
    sValidator('param', z.object({ id: z.string(), type: z.enum(['movies', 'shows']) })),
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
    '/users/:id/watching',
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
    '/users/:id/watchlist/:type/:sort',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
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
