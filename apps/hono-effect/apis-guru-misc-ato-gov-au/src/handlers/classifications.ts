import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const classificationsHandler = new Hono()
  .get(
    '/classifications/address-types',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/business-name-lifecycle-states',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/electronic-address-types',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/genders',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/legal-entity-types',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-lifecycle-states',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-types',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-directions',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-prefixes',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-types',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/registered-identifier-types',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/roles',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
