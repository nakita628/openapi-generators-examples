import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users/hidden/:section',
    sValidator(
      'param',
      v.object({
        section: v.picklist([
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
      v.partial(v.object({ type: v.picklist(['movie', 'show', 'season', 'user']) })),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section',
    sValidator(
      'param',
      v.object({
        section: v.picklist([
          'calendar',
          'progress_watched',
          'progress_collected',
          'recommendations',
        ]),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) })),
            ),
            shows: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section/remove',
    sValidator(
      'param',
      v.object({
        section: v.picklist([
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
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) })),
            ),
            shows: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests/following',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/requests/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/requests/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/saved_filters/:section',
    sValidator(
      'param',
      v.object({ section: v.picklist(['movies', 'shows', 'calendars', 'search']) }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/settings',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/collection/:type',
    sValidator('param', v.object({ id: v.string(), type: v.picklist(['movies', 'shows']) })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/comments/:comment_type/:type',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ include_replies: v.picklist(['true', 'false', 'only']) })),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/follow',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/follow',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/followers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/following',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/friends',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/history/:type/:item_id',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
        item_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ start_at: v.string(), end_at: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/likes/:type',
    sValidator('param', v.object({ id: v.string(), type: v.picklist(['comments', 'lists']) })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            allow_comments: v.boolean(),
            description: v.string(),
            display_numbers: v.boolean(),
            name: v.string(),
            privacy: v.string(),
            sort_by: v.string(),
            sort_how: v.string(),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/collaborations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/reorder',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ rank: v.array(v.number()) })),
        v.metadata({ examples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/lists/:list_id',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            display_numbers: v.boolean(),
            name: v.string(),
            privacy: v.string(),
            sort_by: v.string(),
            sort_how: v.string(),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/comments/:sort',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        list_id: v.string(),
        sort: v.picklist(['newest', 'oldest', 'likes', 'replies']),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({
                      imdb: v.string(),
                      tmdb: v.number(),
                      trakt: v.number(),
                      tvdb: v.number(),
                    }),
                  ),
                }),
              ),
            ),
            movies: v.array(
              v.object({
                ids: v.partial(v.object({ imdb: v.string(), trakt: v.number() })),
                notes: v.optional(v.string()),
              }),
            ),
            people: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({
                      imdb: v.string(),
                      slug: v.string(),
                      tmdb: v.number(),
                      trakt: v.number(),
                    }),
                  ),
                  name: v.string(),
                }),
              ),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
              v.object({
                ids: v.partial(v.object({ trakt: v.number() })),
                notes: v.optional(v.string()),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/remove',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({
                      imdb: v.string(),
                      tmdb: v.number(),
                      trakt: v.number(),
                      tvdb: v.number(),
                    }),
                  ),
                }),
              ),
            ),
            movies: v.array(
              v.object({ ids: v.partial(v.object({ imdb: v.string(), trakt: v.number() })) }),
            ),
            people: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({
                      imdb: v.string(),
                      slug: v.string(),
                      tmdb: v.number(),
                      trakt: v.number(),
                    }),
                  ),
                  name: v.string(),
                }),
              ),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
              v.object({
                ids: v.partial(v.object({ trakt: v.number() })),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/reorder',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ rank: v.array(v.number()) })),
        v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/items/:type',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        list_id: v.string(),
        type: v.picklist(['movie', 'show', 'season', 'episode', 'person']),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/like',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id/like',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/likes',
    sValidator('param', v.object({ id: v.string(), list_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/ratings/:type/:rating',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes', 'all']),
        rating: v.union([
          v.literal('1'),
          v.literal('2'),
          v.literal('3'),
          v.literal('4'),
          v.literal('5'),
          v.literal('6'),
          v.literal('7'),
          v.literal('8'),
          v.literal('9'),
          v.literal('10'),
        ]),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/recommendations/:type/:sort',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows']),
        sort: v.picklist(['rank', 'added', 'released', 'title']),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/stats',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watched/:type',
    sValidator('param', v.object({ id: v.string(), type: v.picklist(['movies', 'shows']) })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watching',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watchlist/:type/:sort',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
        sort: v.picklist(['rank', 'added', 'released', 'title']),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
