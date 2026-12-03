import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const watchprovidersHandler = new Hono()
  .get('/watchproviders/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/watchproviders/movies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/tv',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
