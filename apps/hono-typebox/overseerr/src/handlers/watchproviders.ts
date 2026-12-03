import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const watchprovidersHandler = new Hono()
  .get('/watchproviders/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/watchproviders/movies',
    tbValidator('query', Type.Object({ watchRegion: Type.String({ examples: ['US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/tv',
    tbValidator('query', Type.Object({ watchRegion: Type.String({ examples: ['US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
