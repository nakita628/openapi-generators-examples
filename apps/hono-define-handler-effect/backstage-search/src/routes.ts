import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({ name: Schema.String, message: Schema.String }),
  request: Schema.Struct({ method: Schema.String, url: Schema.String }),
  response: Schema.Struct({ statusCode: Schema.Number }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const JsonObjectSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) =>
    Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
  ),
)

export type JsonObject = Schema.Schema.Type<typeof JsonObjectSchema>

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      filters: Schema.optionalKey(JsonObjectSchema),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pageCursor: Schema.optionalKey(Schema.String),
      pageLimit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      unknown: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.String.annotate({ description: 'The "type" of the given document.' }),
            document: Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The primary name of the document (e.g. name, title, identifier, etc).',
                }),
              ),
              text: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Free-form text of the document (e.g. description, content, etc).',
                }),
              ),
              location: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The relative or absolute URL of the document (target when a search result is clicked).',
                }),
              ),
            }).annotate({ description: 'The raw value of the document, as indexed.' }),
            highlight: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
              }),
            ),
            rank: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'document', 'highlight', 'rank'].includes(key),
            ),
          ),
        ),
      ),
      nextPageCursor: Schema.optionalKey(Schema.String),
      previousPageCursor: Schema.optionalKey(Schema.String),
      numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})
