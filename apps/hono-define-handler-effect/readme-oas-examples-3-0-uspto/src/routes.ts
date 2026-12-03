import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DataSetListSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  apis: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        apiKey: Schema.optionalKey(
          Schema.String.annotate({ description: 'To be used as a dataset parameter value' }),
        ),
        apiVersionNumber: Schema.optionalKey(
          Schema.String.annotate({ description: 'To be used as a version parameter value' }),
        ),
        apiUrl: Schema.optionalKey(
          Schema.String.annotate({ description: "The URL describing the dataset's fields" }),
        ),
        apiDocumentationUrl: Schema.optionalKey(
          Schema.String.annotate({ description: 'A URL to the API console for each API' }),
        ),
      }),
    ),
  ),
})

export type DataSetList = Schema.Schema.Type<typeof DataSetListSchema>

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(DataSetListSchema) })

export const getDatasetVersionFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dataset: Schema.String, version: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postDatasetVersionRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      dataset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('oa_citations'))),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      criteria: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*:*'))).annotate({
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
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Record(Schema.String, Schema.Struct({}))),
  ),
})
