import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SynonymItemUpsertSchemaSchema, SynonymSetCreateSchemaSchema } from '../components'

export const synonymSetsHandler = new Hono()
  .get('/synonym_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/synonym_sets/:synonymSetName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SynonymSetCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SynonymItemUpsertSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
