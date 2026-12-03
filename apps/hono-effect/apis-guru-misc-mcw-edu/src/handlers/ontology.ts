import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/ont/:accId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId1/:accId2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accId1: Schema.String, accId2: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
