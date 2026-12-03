import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UrlMappingSchema } from '../components'

export const urlMappingsHandler = new Hono()
  .get('/url-mappings/2026-09/url-mappings', (c) => { throw new Error('Not implemented') })
  .post('/url-mappings/2026-09/url-mappings', sValidator('json', UrlMappingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/url-mappings/2026-09/url-mappings/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/url-mappings/2026-09/url-mappings/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
