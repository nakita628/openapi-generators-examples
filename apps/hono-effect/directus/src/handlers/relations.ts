import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const relationsHandler = new Hono()
  .get('/relations', (c) => { throw new Error('Not implemented') })
  .post(
    '/relations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_many: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection that has the field that holds the foreign key.',
              jsonSchemaExamples: ['articles'],
            }),
          ),
          collection_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection on the _one_ side of the relationship.',
              jsonSchemaExamples: ['authors'],
            }),
          ),
          field_many: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Foreign key. Field that holds the primary key of the related collection.',
              jsonSchemaExamples: ['author'],
            }),
          ),
          field_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alias column that serves as the _one_ side of the relationship.',
              jsonSchemaExamples: ['books'],
            }),
          ),
          junction_field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Field on the junction table that holds the primary key of the related collection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_many: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection that has the field that holds the foreign key.',
            }),
          ),
          collection_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection on the _one_ side of the relationship.',
            }),
          ),
          field_many: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Foreign key. Field that holds the primary key of the related collection.',
            }),
          ),
          field_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alias column that serves as the _one_ side of the relationship.',
              jsonSchemaExamples: ['books'],
            }),
          ),
          junction_field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Field on the junction table that holds the primary key of the related collection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
