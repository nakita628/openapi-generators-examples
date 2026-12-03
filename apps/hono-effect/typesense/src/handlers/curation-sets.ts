import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CurationItemCreateSchemaSchema, CurationSetCreateSchemaSchema } from '../components'

export const curationSetsHandler = new Hono()
  .get('/curation_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/curation_sets/:curationSetName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurationSetCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurationItemCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
