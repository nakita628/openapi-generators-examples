import { t, type UnwrapSchema } from 'elysia'

export const CheckinModel = {
  CheckIntoAnItemHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  CheckIntoAnItemBody: t.Object(
    {
      app_date: t.Optional(t.String()),
      app_version: t.Optional(t.String()),
      message: t.Optional(t.String()),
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
      sharing: t.Optional(
        t.Object({ tumblr: t.Optional(t.Boolean()), twitter: t.Optional(t.Boolean()) }),
      ),
    },
    {
      example: {
        app_date: '2014-09-22',
        app_version: '1.0',
        message: 'Guardians of the Galaxy FTW!',
        movie: {
          ids: { imdb: 'tt2015381', slug: 'guardians-of-the-galaxy-2014', tmdb: 118340, trakt: 28 },
          title: 'Guardians of the Galaxy',
          year: 2014,
        },
        sharing: { tumblr: false, twitter: true },
      },
    },
  ),
  DeleteAnyActiveCheckinsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type CheckinModel = {
  [k in keyof typeof CheckinModel]: UnwrapSchema<(typeof CheckinModel)[k]>
}
