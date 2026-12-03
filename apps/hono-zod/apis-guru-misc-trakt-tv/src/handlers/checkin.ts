import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          message: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          sharing: z
            .object({ tumblr: z.boolean().exactOptional(), twitter: z.boolean().exactOptional() })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkin',
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
