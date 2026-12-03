import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const syncHandler = new Hono()
  .post(
    '/sync/collection',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                audio: Schema.optionalKey(Schema.String),
                audio_channels: Schema.optionalKey(Schema.String),
                collected_at: Schema.optionalKey(Schema.String),
                hdr: Schema.optionalKey(Schema.String),
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                media_type: Schema.optionalKey(Schema.String),
                resolution: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          audio: Schema.optionalKey(Schema.String),
                          audio_channels: Schema.optionalKey(Schema.String),
                          media_type: Schema.optionalKey(Schema.String),
                          number: Schema.Number,
                          resolution: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/history',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
                watched_at: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                watched_at: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
                watched_at: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          number: Schema.Number,
                          watched_at: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    number: Schema.Number,
                    watched_at: Schema.optionalKey(Schema.String),
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.Number)),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_at: Schema.optionalKey(Schema.String),
          end_at: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/last_activities',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sync/playback/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/playback/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'episodes']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_at: Schema.optionalKey(Schema.String),
          end_at: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/ratings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
                rating: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                rated_at: Schema.optionalKey(Schema.String),
                rating: Schema.Number,
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
                rating: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                rating: Schema.optionalKey(Schema.Number),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number, rating: Schema.Number })),
                    ),
                    number: Schema.Number,
                    rating: Schema.optionalKey(Schema.Number),
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes', 'all']),
          rating: Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    slug: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
          jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/recommendations/:type/:sort',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows']),
          sort: Schema.Literals(['rank', 'added', 'released', 'title']),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/watched/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
          jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/watchlist/:type/:sort',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
          sort: Schema.Literals(['rank', 'added', 'released', 'title']),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
