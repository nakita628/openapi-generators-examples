import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/pause',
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
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
          movie: Schema.optionalKey(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
              ),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
          progress: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/start',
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
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
          movie: Schema.optionalKey(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
              ),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
          progress: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/stop',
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
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
          movie: Schema.optionalKey(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
              ),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
          progress: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
