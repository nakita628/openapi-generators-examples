import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const preprintProvidersHandler = new Hono()
  .get('/preprint_providers/', (c) => { throw new Error('Not implemented') })
  .get(
    '/preprint_providers/:preprint_provider_id/',
    sValidator('param', v.object({ preprint_provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    sValidator('param', v.object({ preprint_provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    sValidator('param', v.object({ preprint_provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    sValidator('param', v.object({ preprint_provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
