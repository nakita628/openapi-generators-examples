import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/pause',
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
          progress: Type.Optional(Type.Number()),
        },
        {
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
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
              progress: 75,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/start',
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
          progress: Type.Optional(Type.Number()),
        },
        {
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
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
              progress: 1.25,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/stop',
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
          progress: Type.Optional(Type.Number()),
        },
        {
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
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
              progress: 99.9,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
