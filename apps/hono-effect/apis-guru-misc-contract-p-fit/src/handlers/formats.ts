import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FormatModelPatchSchema, FormatModelPostSchema } from '../components'

export const formatsHandler = new Hono()
  .get('/formats', (c) => { throw new Error('Not implemented') })
  .post('/formats', sValidator('json', Schema.toStandardSchemaV1(FormatModelPostSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/formats/document_types',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:format_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ format_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/formats/:format_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ format_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formats/:format_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ format_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FormatModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:scope/tag_fields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
