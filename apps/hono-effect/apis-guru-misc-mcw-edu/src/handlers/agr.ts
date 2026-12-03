import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/alleles/:taxonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/expression/:taxonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/phenotypes/:taxonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/variants/:taxonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/:taxonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
