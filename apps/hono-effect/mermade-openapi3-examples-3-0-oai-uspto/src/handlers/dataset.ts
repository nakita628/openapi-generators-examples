import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const datasetHandler = new Hono()
  .get(
    '/:dataset/:version/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dataset: Schema.String, version: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:dataset/:version/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
          dataset: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('oa_citations')),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          criteria: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('*:*')),
          ).annotate({
            description:
              "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
          }),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Starting record number. Default value is 0.' }),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
