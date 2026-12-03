import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DocGenTemplateCreateRequestSchema } from '../components'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docgen_templates',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocGenTemplateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docgen_templates/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_version_id: Schema.optionalKey(Schema.String),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
