import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { JsonObjectSchema, ErrorResponseResponse } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  describeRoute({
    operationId: 'Query',
    description: 'Query documents with a given filter.',
    tags: ['Search'],
    responses: {
      '200': {
        description: 'Ok',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  results: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'The "type" of the given document.',
                        }),
                        document: Schema.Struct({
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The primary name of the document (e.g. name, title, identifier, etc).',
                            }),
                          ),
                          text: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Free-form text of the document (e.g. description, content, etc).',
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
            ),
          },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
