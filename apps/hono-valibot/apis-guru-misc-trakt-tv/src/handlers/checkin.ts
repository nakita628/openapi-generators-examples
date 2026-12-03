import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            app_date: v.string(),
            app_version: v.string(),
            message: v.string(),
            movie: v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
            sharing: v.partial(v.object({ tumblr: v.boolean(), twitter: v.boolean() })),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkin',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
