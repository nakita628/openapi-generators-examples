import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const serviceHandler = new Hono()
  .get('/service/radarr', (c) => { throw new Error('Not implemented') })
  .get(
    '/service/radarr/:radarrId',
    sValidator(
      'param',
      z.object({
        radarrId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/service/sonarr', (c) => { throw new Error('Not implemented') })
  .get(
    '/service/sonarr/:sonarrId',
    sValidator(
      'param',
      z.object({
        sonarrId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/lookup/:tmdbId',
    sValidator(
      'param',
      z.object({
        tmdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
