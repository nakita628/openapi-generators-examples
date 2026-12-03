import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TaxonomyIdSchema } from '../components'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/view/:taxonomyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/enable/:taxonomyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/disable/:taxonomyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/taxonomies/update', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/taxonomy_tags/:taxonomyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/export/:taxonomyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
