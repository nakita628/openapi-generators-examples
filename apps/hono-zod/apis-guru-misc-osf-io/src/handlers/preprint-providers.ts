import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const preprintProvidersHandler = new Hono()
  .get('/preprint_providers/', (c) => { throw new Error('Not implemented') })
  .get(
    '/preprint_providers/:preprint_provider_id/',
    sValidator('param', z.object({ preprint_provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    sValidator('param', z.object({ preprint_provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    sValidator('param', z.object({ preprint_provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    sValidator('param', z.object({ preprint_provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
