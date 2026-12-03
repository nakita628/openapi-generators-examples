import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const preprintProvidersHandler = new Hono()
  .get('/preprint_providers/', (c) => { throw new Error('Not implemented') })
  .get(
    '/preprint_providers/:preprint_provider_id/',
    tbValidator('param', Type.Object({ preprint_provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    tbValidator('param', Type.Object({ preprint_provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    tbValidator('param', Type.Object({ preprint_provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    tbValidator('param', Type.Object({ preprint_provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
