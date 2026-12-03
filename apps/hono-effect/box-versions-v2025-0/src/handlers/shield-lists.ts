import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShieldListsCreateSchema, ShieldListsUpdateSchema } from '../components'

export const shieldListsHandler = new Hono()
  .get(
    '/shield_lists',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_lists',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShieldListsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_lists/:shield_list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_lists/:shield_list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShieldListsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_lists/:shield_list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
