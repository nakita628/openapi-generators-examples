import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClassificationSchema,
  LinksSchema,
  ResourceLinkSchema,
  ForbiddenResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  RateLimitExceededResponse,
  UnauthorizedResponse,
} from '../components'

export const classificationsHandler = new Hono()
  .get(
    '/classifications',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ClassificationSchema)),
                    links: Schema.optionalKey(LinksSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'An application-specific error code, expressed as a string value',
                            }),
                          ),
                          detail: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A human-readable explanation specific to this occurrence of the problem. Like title, this field’s value can be localized.\n',
                              jsonSchemaExamples: [
                                'Required query parameter “series_id” is missing',
                              ],
                            }),
                          ),
                          source: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                parameter: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'A string indicating which URI query parameter caused the error.',
                                    jsonSchemaExamples: ['series_id'],
                                  }),
                                ),
                                pointer: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'A JSON Pointer [RFC6901](https://tools.ietf.org/html/rfc6901) to the associated entity in the request document (e.g. `/data` for a primary data object, or `/data/attributes/title` for a specific attribute).\n',
                                    jsonSchemaExamples: ['/data/attributes/name'],
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'An object containing references to the source of the error, optionally including any of the following members.\n',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The HTTP status code applicable to this problem, expressed as a string value: 400',
                              jsonSchemaExamples: ['400'],
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the\nproblem, except for purposes of localization.\n',
                              jsonSchemaExamples: ['Bad Request'],
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'An error object describing the problem. Please check out the\n[JSON:API Error document reference](https://jsonapi.org/format/#error-objects) for a full\ndescription of the returned object.\n',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad Request\n\nParameters requiring a specific format must adhere to that format.\nPagination must have a positive page number and a page size no larger than 100. Filtering by type for AudienceSegment, AudienceTag, ListeningPlatform, and UserDevice is no longer supported.\n',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '406': NotAcceptableResponse,
        '429': RateLimitExceededResponse,
      },
      security: [{ api_key: [] }],
      summary: 'Get a list of classifications',
      tags: ['Classification'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
              ),
            ),
          ),
          'page[number]': Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          'page[size]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
          ),
          q: Schema.optionalKey(Schema.String),
          is_country: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['created_at', 'updated_at', 'value']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(ClassificationSchema),
                    links: Schema.optionalKey(ResourceLinkSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '429': RateLimitExceededResponse,
      },
      security: [{ api_key: [] }],
      summary: 'Get a specific classification',
      tags: ['Classification'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
