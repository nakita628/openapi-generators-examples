import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usersHandler = new Hono()
  .get(
    '/users/hidden/:section',
    tbValidator(
      'param',
      Type.Object({
        section: Type.Union([
          Type.Literal('calendar'),
          Type.Literal('progress_watched'),
          Type.Literal('progress_watched_reset'),
          Type.Literal('progress_collected'),
          Type.Literal('recommendations'),
          Type.Literal('comments'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('user'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section',
    tbValidator(
      'param',
      Type.Object({
        section: Type.Union([
          Type.Literal('calendar'),
          Type.Literal('progress_watched'),
          Type.Literal('progress_collected'),
          Type.Literal('recommendations'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          movies: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
              }),
            ),
          ),
          seasons: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(Type.Object({ trakt: Type.Optional(Type.Number()) })),
              }),
            ),
          ),
          shows: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Optional(
                  Type.Array(Type.Object({ number: Type.Optional(Type.Number()) })),
                ),
                title: Type.String(),
                year: Type.Number(),
              }),
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section/remove',
    tbValidator(
      'param',
      Type.Object({
        section: Type.Union([
          Type.Literal('calendar'),
          Type.Literal('progress_watched'),
          Type.Literal('progress_collected'),
          Type.Literal('recommendations'),
          Type.Literal('comments'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          movies: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
              }),
            ),
          ),
          seasons: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(Type.Object({ trakt: Type.Optional(Type.Number()) })),
              }),
            ),
          ),
          shows: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Optional(
                  Type.Array(Type.Object({ number: Type.Optional(Type.Number()) })),
                ),
                title: Type.String(),
                year: Type.Number(),
              }),
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests',
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests/following',
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/requests/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/requests/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/saved_filters/:section',
    tbValidator(
      'param',
      Type.Object({
        section: Type.Union([
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('calendars'),
          Type.Literal('search'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/settings',
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/collection/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/comments/:comment_type/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        comment_type: Type.Union([
          Type.Literal('all'),
          Type.Literal('reviews'),
          Type.Literal('shouts'),
        ]),
        type: Type.Union([
          Type.Literal('all'),
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
          Type.Literal('lists'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_replies: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('only')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/follow',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/follow',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/followers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/following',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/friends',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/history/:type/:item_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
        ]),
        item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ start_at: Type.Optional(Type.String()), end_at: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/likes/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([Type.Literal('comments'), Type.Literal('lists')]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          allow_comments: Type.Optional(Type.Boolean()),
          description: Type.Optional(Type.String()),
          display_numbers: Type.Optional(Type.Boolean()),
          name: Type.Optional(Type.String()),
          privacy: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_how: Type.Optional(Type.String()),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/collaborations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/reorder',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { rank: Type.Optional(Type.Array(Type.Number())) },
        { examples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/lists/:list_id',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          display_numbers: Type.Optional(Type.Boolean()),
          name: Type.Optional(Type.String()),
          privacy: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_how: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              display_numbers: false,
              name: 'Star Wars in NEW machete order',
              privacy: 'private',
              sort_by: 'rank',
              sort_how: 'asc',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/comments/:sort',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        list_id: Type.String(),
        sort: Type.Union([
          Type.Literal('newest'),
          Type.Literal('oldest'),
          Type.Literal('likes'),
          Type.Literal('replies'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          episodes: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                ),
              }),
            ),
          ),
          movies: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  trakt: Type.Optional(Type.Number()),
                }),
                notes: Type.Optional(Type.String()),
              }),
            ),
          ),
          people: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                ),
                name: Type.Optional(Type.String()),
              }),
            ),
          ),
          seasons: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                ),
              }),
            ),
          ),
          shows: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({ trakt: Type.Optional(Type.Number()) }),
                notes: Type.Optional(Type.String()),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
                ),
              }),
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/remove',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          episodes: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                ),
              }),
            ),
          ),
          movies: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  trakt: Type.Optional(Type.Number()),
                }),
              }),
            ),
          ),
          people: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                ),
                name: Type.Optional(Type.String()),
              }),
            ),
          ),
          seasons: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                ),
              }),
            ),
          ),
          shows: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({ trakt: Type.Optional(Type.Number()) }),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
                ),
              }),
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/reorder',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { rank: Type.Optional(Type.Array(Type.Number())) },
        { examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/items/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        list_id: Type.String(),
        type: Type.Union([
          Type.Literal('movie'),
          Type.Literal('show'),
          Type.Literal('season'),
          Type.Literal('episode'),
          Type.Literal('person'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/like',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id/like',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/likes',
    tbValidator('param', Type.Object({ id: Type.String(), list_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/ratings/:type/:rating',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
          Type.Literal('all'),
        ]),
        rating: Type.Union([
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('10'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/recommendations/:type/:sort',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]),
        sort: Type.Union([
          Type.Literal('rank'),
          Type.Literal('added'),
          Type.Literal('released'),
          Type.Literal('title'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/stats',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watched/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watching',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watchlist/:type/:sort',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
        ]),
        sort: Type.Union([
          Type.Literal('rank'),
          Type.Literal('added'),
          Type.Literal('released'),
          Type.Literal('title'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
