import { t, type UnwrapSchema } from 'elysia'

export const ScrobbleModel = {
  PauseWatchingInAMediaCenterHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  PauseWatchingInAMediaCenterBody: t.Object(
    {
      app_date: t.Optional(t.String()),
      app_version: t.Optional(t.String()),
      movie: t.Optional(
        t.Object({
          ids: t.Optional(
            t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
          ),
          title: t.Optional(t.String()),
          year: t.Optional(t.Number()),
        }),
      ),
      progress: t.Optional(t.Number()),
    },
    {
      example: {
        app_date: '2014-09-22',
        app_version: '1.0',
        movie: {
          ids: { imdb: 'tt2015381', slug: 'guardians-of-the-galaxy-2014', tmdb: 118340, trakt: 28 },
          title: 'Guardians of the Galaxy',
          year: 2014,
        },
        progress: 75,
      },
    },
  ),
  StartWatchingInAMediaCenterHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  StartWatchingInAMediaCenterBody: t.Object(
    {
      app_date: t.Optional(t.String()),
      app_version: t.Optional(t.String()),
      movie: t.Optional(
        t.Object({
          ids: t.Optional(
            t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
          ),
          title: t.Optional(t.String()),
          year: t.Optional(t.Number()),
        }),
      ),
      progress: t.Optional(t.Number()),
    },
    {
      example: {
        app_date: '2014-09-22',
        app_version: '1.0',
        movie: {
          ids: { imdb: 'tt2015381', slug: 'guardians-of-the-galaxy-2014', tmdb: 118340, trakt: 28 },
          title: 'Guardians of the Galaxy',
          year: 2014,
        },
        progress: 1.25,
      },
    },
  ),
  StopOrFinishWatchingInAMediaCenterHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  StopOrFinishWatchingInAMediaCenterBody: t.Object(
    {
      app_date: t.Optional(t.String()),
      app_version: t.Optional(t.String()),
      movie: t.Optional(
        t.Object({
          ids: t.Optional(
            t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
          ),
          title: t.Optional(t.String()),
          year: t.Optional(t.Number()),
        }),
      ),
      progress: t.Optional(t.Number()),
    },
    {
      example: {
        app_date: '2014-09-22',
        app_version: '1.0',
        movie: {
          ids: { imdb: 'tt2015381', slug: 'guardians-of-the-galaxy-2014', tmdb: 118340, trakt: 28 },
          title: 'Guardians of the Galaxy',
          year: 2014,
        },
        progress: 99.9,
      },
    },
  ),
} as const

export type ScrobbleModel = {
  [k in keyof typeof ScrobbleModel]: UnwrapSchema<(typeof ScrobbleModel)[k]>
}
