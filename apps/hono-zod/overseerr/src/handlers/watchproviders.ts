import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const watchprovidersHandler = new Hono()
  .get('/watchproviders/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/watchproviders/movies',
    sValidator('query', z.object({ watchRegion: z.string().meta({ examples: ['US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/tv',
    sValidator('query', z.object({ watchRegion: z.string().meta({ examples: ['US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
