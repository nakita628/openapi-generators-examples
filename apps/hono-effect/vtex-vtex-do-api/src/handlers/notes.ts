import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const notesHandler = new Hono()
  .get(
    '/notes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'target.id': Schema.String.annotate({
            description: 'ID of the order.',
            jsonSchemaExamples: ['1172452900788-01'],
          }),
          perPage: Schema.optionalKey(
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
              .annotate({
                description: 'Number of notes per page. Maximum: 30.',
                jsonSchemaExamples: [20],
              }),
          ),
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
              .annotate({
                description: 'Number of the page to be retrieved.',
                jsonSchemaExamples: [3],
              }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String.annotate({
            description: 'Note description. Maximum number of characters: 2000.',
            jsonSchemaExamples: ['Order ID in the marketplace is 786-09.'],
          }),
          domain: Schema.String.annotate({
            description: 'Note domain.',
            jsonSchemaExamples: ['oms'],
          }),
          target: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target ID.',
                jsonSchemaExamples: ['v964735bdev-01'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target type.',
                jsonSchemaExamples: ['order'],
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target URL.',
                jsonSchemaExamples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              }),
            ),
          }).annotate({ description: 'Target.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notes/:noteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          noteId: Schema.String.annotate({
            description: "Note's ID.",
            jsonSchemaExamples: ['654321cba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
