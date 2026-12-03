import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TaxonomyIdSchema } from '../components'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/view/:taxonomyId',
    sValidator('param', v.object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/enable/:taxonomyId',
    sValidator('param', v.object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/disable/:taxonomyId',
    sValidator('param', v.object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/taxonomies/update', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/taxonomy_tags/:taxonomyId',
    sValidator('param', v.object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/export/:taxonomyId',
    sValidator('param', v.object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
