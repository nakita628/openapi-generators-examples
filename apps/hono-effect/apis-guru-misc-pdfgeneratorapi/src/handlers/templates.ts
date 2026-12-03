import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { BatchDataSchema, DataSchema, TemplateDefinitionNewSchema } from '../components'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/templates',
    sValidator('json', Schema.toStandardSchemaV1(TemplateDefinitionNewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/output',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
          format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
            .annotate({ jsonSchemaExamples: ['pdf'] }),
          output: Schema.Literals(['base64', 'url', 'I'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
            .annotate({ jsonSchemaExamples: ['base64'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/templateId',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/templateId',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateDefinitionNewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/templateId',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/copy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [19375] }),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/editor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [19375] }),
          language: Schema.optionalKey(Schema.Literals(['en', 'et', 'cs', 'sk', 'ru'])),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ jsonSchemaExamples: [{ id: 12312, name: 'Sample Data' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/output',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [19375] }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
          format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
            .annotate({ jsonSchemaExamples: ['pdf'] }),
          output: Schema.Literals(['base64', 'url', 'I'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
            .annotate({ jsonSchemaExamples: ['base64'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
