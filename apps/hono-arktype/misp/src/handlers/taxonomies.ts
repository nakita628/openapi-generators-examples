import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TaxonomyIdSchema } from '../components'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/view/:taxonomyId',
    sValidator('param', type({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/enable/:taxonomyId',
    sValidator('param', type({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/disable/:taxonomyId',
    sValidator('param', type({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/taxonomies/update', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/taxonomy_tags/:taxonomyId',
    sValidator('param', type({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/export/:taxonomyId',
    sValidator('param', type({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
