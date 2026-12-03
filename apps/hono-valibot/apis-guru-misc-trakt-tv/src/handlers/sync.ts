import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const syncHandler = new Hono()
  .post(
    '/sync/collection',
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
                audio: v.optional(v.string()),
                audio_channels: v.optional(v.string()),
                collected_at: v.optional(v.string()),
                hdr: v.optional(v.string()),
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                media_type: v.optional(v.string()),
                resolution: v.optional(v.string()),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(
                      v.array(
                        v.object({
                          audio: v.optional(v.string()),
                          audio_channels: v.optional(v.string()),
                          media_type: v.optional(v.string()),
                          number: v.number(),
                          resolution: v.optional(v.string()),
                        }),
                      ),
                    ),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/collection/remove',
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/collection/:type',
    sValidator('param', v.object({ type: v.picklist(['movies', 'shows']) })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/history',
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
                  watched_at: v.string(),
                }),
              ),
            ),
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
                watched_at: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                  watched_at: v.string(),
                }),
              ),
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(
                      v.array(v.object({ number: v.number(), watched_at: v.optional(v.string()) })),
                    ),
                    number: v.number(),
                    watched_at: v.optional(v.string()),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/history/remove',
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
            ids: v.array(v.number()),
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/history/:type/:id',
    sValidator(
      'param',
      v.object({
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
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
    sValidator('query', v.partial(v.object({ start_at: v.string(), end_at: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/last_activities',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sync/playback/:id',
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
    '/sync/playback/:type',
    sValidator('param', v.object({ type: v.picklist(['movies', 'episodes']) })),
    sValidator('query', v.partial(v.object({ start_at: v.string(), end_at: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/ratings',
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
                  rating: v.number(),
                }),
              ),
            ),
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
                rated_at: v.optional(v.string()),
                rating: v.number(),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                  rating: v.number(),
                }),
              ),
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
                rating: v.optional(v.number()),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(
                      v.array(v.object({ number: v.number(), rating: v.number() })),
                    ),
                    number: v.number(),
                    rating: v.optional(v.number()),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/ratings/remove',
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/ratings/:type/:rating',
    sValidator(
      'param',
      v.object({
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
  .post(
    '/sync/recommendations',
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
                notes: v.optional(v.string()),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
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
                notes: v.optional(v.string()),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations/remove',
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
            shows: v.array(
              v.partial(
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
                  title: v.string(),
                  year: v.number(),
                }),
              ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations/reorder',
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
    '/sync/recommendations/:type/:sort',
    sValidator(
      'param',
      v.object({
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
    '/sync/watched/:type',
    sValidator('param', v.object({ type: v.picklist(['movies', 'shows']) })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist',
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                notes: v.optional(v.string()),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                notes: v.optional(v.string()),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist/remove',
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
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist/reorder',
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
    '/sync/watchlist/:type/:sort',
    sValidator(
      'param',
      v.object({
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
