import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const watchprovidersHandler = new Hono()
  .get('/watchproviders/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/watchproviders/movies',
    sValidator(
      'query',
      v.object({ watchRegion: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/tv',
    sValidator(
      'query',
      v.object({ watchRegion: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
