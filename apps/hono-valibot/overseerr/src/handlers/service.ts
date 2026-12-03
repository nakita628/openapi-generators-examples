import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const serviceHandler = new Hono()
  .get('/service/radarr', (c) => { throw new Error('Not implemented') })
  .get(
    '/service/radarr/:radarrId',
    sValidator(
      'param',
      v.object({
        radarrId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/service/sonarr', (c) => { throw new Error('Not implemented') })
  .get(
    '/service/sonarr/:sonarrId',
    sValidator(
      'param',
      v.object({
        sonarrId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/lookup/:tmdbId',
    sValidator(
      'param',
      v.object({
        tmdbId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
