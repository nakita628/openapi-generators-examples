import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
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
          message: Schema.optionalKey(Schema.String),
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
          sharing: Schema.optionalKey(
            Schema.Struct({
              tumblr: Schema.optionalKey(Schema.Boolean),
              twitter: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkin',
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
