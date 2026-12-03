import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TaxonomyIdSchema } from '../components'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/view/:taxonomyId',
    tbValidator('param', Type.Object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/enable/:taxonomyId',
    tbValidator('param', Type.Object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/disable/:taxonomyId',
    tbValidator('param', Type.Object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/taxonomies/update', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/taxonomy_tags/:taxonomyId',
    tbValidator('param', Type.Object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/export/:taxonomyId',
    tbValidator('param', Type.Object({ taxonomyId: TaxonomyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
