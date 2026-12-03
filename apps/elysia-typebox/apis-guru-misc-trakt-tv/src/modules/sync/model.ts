import { t, type UnwrapSchema } from 'elysia'

export const SyncModel = {
  AddItemsToCollectionHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToCollectionBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            audio: t.Optional(t.String()),
            audio_channels: t.Optional(t.String()),
            collected_at: t.Optional(t.String()),
            hdr: t.Optional(t.String()),
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            media_type: t.Optional(t.String()),
            resolution: t.Optional(t.String()),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(
                  t.Array(
                    t.Object({
                      audio: t.Optional(t.String()),
                      audio_channels: t.Optional(t.String()),
                      media_type: t.Optional(t.String()),
                      number: t.Number(),
                      resolution: t.Optional(t.String()),
                    }),
                  ),
                ),
                number: t.Number(),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  RemoveItemsFromCollectionHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveItemsFromCollectionBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  GetCollectionParams: t.Object({ type: t.UnionEnum(['movies', 'shows'], { default: undefined }) }),
  GetCollectionHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToWatchedHistoryHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToWatchedHistoryBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
            watched_at: t.Optional(t.String()),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            watched_at: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
            watched_at: t.Optional(t.String()),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(
                  t.Array(t.Object({ number: t.Number(), watched_at: t.Optional(t.String()) })),
                ),
                number: t.Number(),
                watched_at: t.Optional(t.String()),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
                episodes: [{ number: 1, watched_at: '2014-09-01T09:10:11.000Z' }, { number: 2 }],
                number: 1,
              },
            ],
            title: 'Mad Men',
            year: 2007,
          },
        ],
      },
    },
  ),
  RemoveItemsFromHistoryHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveItemsFromHistoryBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      ids: t.Optional(t.Array(t.Number())),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  GetWatchedHistoryParams: t.Object({
    type: t.UnionEnum(['movies', 'shows', 'seasons', 'episodes'], { default: undefined }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetWatchedHistoryQuery: t.Object({
    start_at: t.Optional(t.String()),
    end_at: t.Optional(t.String()),
  }),
  GetWatchedHistoryHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetLastActivityHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveAPlaybackItemParams: t.Object({ type: t.Integer({ maximum: 9007199254740991 }) }),
  RemoveAPlaybackItemHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetPlaybackProgressParams: t.Object({
    type: t.UnionEnum(['movies', 'episodes'], { default: undefined }),
  }),
  GetPlaybackProgressQuery: t.Object({
    start_at: t.Optional(t.String()),
    end_at: t.Optional(t.String()),
  }),
  GetPlaybackProgressHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddNewRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddNewRatingsBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
            rating: t.Optional(t.Number()),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            rated_at: t.Optional(t.String()),
            rating: t.Number(),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
            rating: t.Optional(t.Number()),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            rating: t.Optional(t.Number()),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number(), rating: t.Number() }))),
                number: t.Number(),
                rating: t.Optional(t.Number()),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  RemoveRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveRatingsBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  GetRatingsParams: t.Object({
    type: t.UnionEnum(['movies', 'shows', 'seasons', 'episodes', 'all'], { default: undefined }),
    rating: t.UnionEnum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], {
      default: undefined,
    }),
  }),
  GetRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToPersonalRecommendationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToPersonalRecommendationsBody: t.Object(
    {
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            notes: t.Optional(t.String()),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            notes: t.Optional(t.String()),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  RemoveItemsFromPersonalRecommendationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveItemsFromPersonalRecommendationsBody: t.Object(
    {
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                slug: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
            title: 'Breaking Bad',
            year: 2008,
          },
        ],
      },
    },
  ),
  ReorderPersonallyRecommendedItemsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  ReorderPersonallyRecommendedItemsBody: t.Object(
    { rank: t.Optional(t.Array(t.Number())) },
    { example: { rank: [923, 324, 98768, 456456, 345, 12, 990] } },
  ),
  GetPersonalRecommendationsParams: t.Object({
    type: t.UnionEnum(['movies', 'shows'], { default: undefined }),
    sort: t.UnionEnum(['rank', 'added', 'released', 'title'], { default: undefined }),
  }),
  GetPersonalRecommendationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetWatchedParams: t.Object({ type: t.UnionEnum(['movies', 'shows'], { default: undefined }) }),
  GetWatchedHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToWatchlistHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToWatchlistBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            notes: t.Optional(t.String()),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            notes: t.Optional(t.String()),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  RemoveItemsFromWatchlistHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveItemsFromWatchlistBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
            ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
    },
  ),
  ReorderWatchlistItemsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  ReorderWatchlistItemsBody: t.Object(
    { rank: t.Optional(t.Array(t.Number())) },
    { example: { rank: [923, 324, 98768, 456456, 345, 12, 990] } },
  ),
  GetWatchlistParams: t.Object({
    type: t.UnionEnum(['movies', 'shows', 'seasons', 'episodes'], { default: undefined }),
    sort: t.UnionEnum(['rank', 'added', 'released', 'title'], { default: undefined }),
  }),
  GetWatchlistHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }
