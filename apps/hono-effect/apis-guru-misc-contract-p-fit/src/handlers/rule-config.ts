import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RuleConfigModelSchema, DictionarySchema } from '../components'

export const ruleConfigHandler = new Hono()
  .get(
    '/rule_config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/rule_entity/',
    sValidator('json', Schema.toStandardSchemaV1(DictionarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/rule_entity/:document_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DictionarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/where_to_search/:document_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DictionarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rule_config/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rule_config/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rule_config/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RuleConfigModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
