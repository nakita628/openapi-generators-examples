import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const preprintProvidersHandler = new Hono()
  .get('/preprint_providers/', (c) => { throw new Error('Not implemented') })
  .get(
    '/preprint_providers/:preprint_provider_id/',
    sValidator('param', type({ preprint_provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    sValidator('param', type({ preprint_provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    sValidator('param', type({ preprint_provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    sValidator('param', type({ preprint_provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
