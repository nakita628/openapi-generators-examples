import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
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
          app_date: Type.Optional(Type.String()),
          app_version: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          movie: Type.Optional(
            Type.Object({
              ids: Type.Optional(
                Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
              ),
              title: Type.Optional(Type.String()),
              year: Type.Optional(Type.Number()),
            }),
          ),
          sharing: Type.Optional(
            Type.Object({
              tumblr: Type.Optional(Type.Boolean()),
              twitter: Type.Optional(Type.Boolean()),
            }),
          ),
        },
        {
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              message: 'Guardians of the Galaxy FTW!',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { tumblr: false, twitter: true },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkin',
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
