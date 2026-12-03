import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const syncHandler = new Hono()
  .post(
    '/sync/collection',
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
                audio: Type.Optional(Type.String()),
                audio_channels: Type.Optional(Type.String()),
                collected_at: Type.Optional(Type.String()),
                hdr: Type.Optional(Type.String()),
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
                media_type: Type.Optional(Type.String()),
                resolution: Type.Optional(Type.String()),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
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
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          audio: Type.Optional(Type.String()),
                          audio_channels: Type.Optional(Type.String()),
                          media_type: Type.Optional(Type.String()),
                          number: Type.Number(),
                          resolution: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    number: Type.Number(),
                  }),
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
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  audio: 'dts_ma',
                  audio_channels: '5.1',
                  collected_at: '2014-09-01T09:10:11.000Z',
                  hdr: 'dolby_vision',
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  media_type: 'digital',
                  resolution: 'uhd_4k',
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [
                    {
                      episodes: [
                        {
                          audio: 'dolby_digital_plus',
                          audio_channels: '5.1',
                          media_type: 'bluray',
                          number: 1,
                          resolution: 'hd_1080p',
                        },
                        { number: 2 },
                      ],
                      number: 1,
                    },
                  ],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/collection/remove',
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
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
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
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/collection/:type',
    tbValidator(
      'param',
      Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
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
    '/sync/history',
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
                watched_at: Type.Optional(Type.String()),
              }),
            ),
          ),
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
                watched_at: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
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
                watched_at: Type.Optional(Type.String()),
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
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          number: Type.Number(),
                          watched_at: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    number: Type.Number(),
                    watched_at: Type.Optional(Type.String()),
                  }),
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
              episodes: [
                {
                  ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 },
                  watched_at: '2014-09-01T09:10:11.000Z',
                },
              ],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  watched_at: '2014-09-01T09:10:11.000Z',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [
                {
                  ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 },
                  watched_at: '2019-01-02T09:10:11.000Z',
                },
              ],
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
                  seasons: [{ number: 3, watched_at: '2014-09-01T09:10:11.000Z' }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [
                    {
                      episodes: [
                        { number: 1, watched_at: '2014-09-01T09:10:11.000Z' },
                        { number: 2 },
                      ],
                      number: 1,
                    },
                  ],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/history/remove',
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
          ids: Type.Optional(Type.Array(Type.Number())),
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
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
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
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              ids: [4, 8, 15, 16, 23, 42],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/history/:type/:id',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
        ]),
        id: Codec(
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
    '/sync/last_activities',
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
    '/sync/playback/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/playback/:type',
    tbValidator(
      'param',
      Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('episodes')]) }),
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
  .post(
    '/sync/ratings',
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
                rating: Type.Optional(Type.Number()),
              }),
            ),
          ),
          movies: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
                rated_at: Type.Optional(Type.String()),
                rating: Type.Number(),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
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
                rating: Type.Optional(Type.Number()),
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
                rating: Type.Optional(Type.Number()),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(
                      Type.Array(Type.Object({ number: Type.Number(), rating: Type.Number() })),
                    ),
                    number: Type.Number(),
                    rating: Type.Optional(Type.Number()),
                  }),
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
              episodes: [
                { ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 }, rating: 7 },
              ],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  rated_at: '2014-09-01T09:10:11.000Z',
                  rating: 5,
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' }, rating: 10 },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 }, rating: 10 }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  rating: 10,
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
                  seasons: [{ number: 3, rating: 9 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [
                    {
                      episodes: [
                        { number: 1, rating: 8 },
                        { number: 2, rating: 8 },
                      ],
                      number: 1,
                    },
                  ],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/ratings/remove',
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
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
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
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/ratings/:type/:rating',
    tbValidator(
      'param',
      Type.Object({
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
  .post(
    '/sync/recommendations',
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
                notes: Type.Optional(Type.String()),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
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
                notes: Type.Optional(Type.String()),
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
                  notes: "One of Chritian Bale's most iconic roles.",
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  notes: 'I AM THE DANGER!',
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
    '/sync/recommendations/remove',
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
          shows: Type.Optional(
            Type.Array(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                ),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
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
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations/reorder',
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
    '/sync/recommendations/:type/:sort',
    tbValidator(
      'param',
      Type.Object({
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
    '/sync/watched/:type',
    tbValidator(
      'param',
      Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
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
    '/sync/watchlist',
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
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
                notes: Type.Optional(Type.String()),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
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
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                notes: Type.Optional(Type.String()),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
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
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  notes: "One of Chritian Bale's most iconic roles.",
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  notes: 'I AM THE DANGER!',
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
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/watchlist/remove',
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
                ids: Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                  tvdb: Type.Optional(Type.Number()),
                }),
                seasons: Type.Array(
                  Type.Object({
                    episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                    number: Type.Number(),
                  }),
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
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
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
    '/sync/watchlist/reorder',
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
    '/sync/watchlist/:type/:sort',
    tbValidator(
      'param',
      Type.Object({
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
