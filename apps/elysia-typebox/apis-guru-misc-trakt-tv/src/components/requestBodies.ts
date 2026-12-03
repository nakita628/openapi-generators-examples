import { t } from 'elysia'

export const AddHiddenItemsBodyRequestBodySchema = t.Object(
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
    seasons: t.Optional(
      t.Array(t.Object({ ids: t.Optional(t.Object({ trakt: t.Optional(t.Number()) })) })),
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
          seasons: t.Optional(t.Array(t.Object({ number: t.Optional(t.Number()) }))),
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
          title: 'Batman Begins',
          year: 2005,
        },
        { ids: { imdb: 'tt0000111' } },
      ],
      seasons: [{ ids: { trakt: 1337 } }],
      shows: [
        {
          ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
          title: 'Breaking Bad',
          year: 2008,
        },
        {
          ids: { imdb: 'tt1520211', slug: 'the-walking-dead', tmdb: 1402, trakt: 2, tvdb: 153021 },
          seasons: [{ number: 3 }],
          title: 'The Walking Dead',
          year: 2010,
        },
      ],
    },
  },
)

export const RemoveItemsFromCollectionBodyRequestBodySchema = t.Object(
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
          ids: { imdb: 'tt1520211', slug: 'the-walking-dead', tmdb: 1402, trakt: 2, tvdb: 153021 },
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
)

export const ReorderWatchlistItemsBodyRequestBodySchema = t.Object(
  { rank: t.Optional(t.Array(t.Number())) },
  { example: { rank: [923, 324, 98768, 456456, 345, 12, 990] } },
)
