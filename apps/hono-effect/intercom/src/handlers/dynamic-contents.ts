import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  DynamicContentCreateRequestSchema,
  DynamicContentUpdateRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const dynamicContentsHandler = new Hono()
  .get(
    '/dynamic_contents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamic_contents',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dynamic_contents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dynamic_contents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic_contents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
