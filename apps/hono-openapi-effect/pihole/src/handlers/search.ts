import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const searchHandler = new Hono().get(
  '/search/:domain',
  describeRoute({
    summary: "Search domains in Pi-hole's lists",
    tags: ['List management'],
    operationId: 'get_search',
    description:
      "Search for domains in Pi-hole's list. The specified domain is automatically converted to lowercase.\nThe optional parameters `N` and `partial` limit the maximum number of returned records and whether partial matches should be returned, respectively.\nThere is a hard upper limit of `N` defined in FTL (currently set to 10,000) to ensure that the response is not too large.\nABP-style entries (`||domain^`) are matched against every parent domain of the search term, for partial and exact searches alike.\nInternational domains names (IDNs) are internally converted to punycode before matching.\n",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.Struct({
                    search: Schema.optionalKey(
                      Schema.Struct({
                        domains: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              domain: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['blockeddomain.com'],
                                }),
                              ),
                              comment: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Optional comment',
                                  jsonSchemaExamples: ['I needed to block this because of XYZ'],
                                }),
                              ),
                              enabled: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Whether this entry is enabled',
                                  jsonSchemaExamples: [true],
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals(['allow', 'deny']).annotate({
                                  description: 'String specifying domain type',
                                  jsonSchemaExamples: ['allow'],
                                }),
                              ),
                              kind: Schema.optionalKey(
                                Schema.Literals(['exact', 'regex']).annotate({
                                  description: 'String specifying domain kind',
                                  jsonSchemaExamples: ['exact'],
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Database ID',
                                  jsonSchemaExamples: [7],
                                }),
                              ),
                              date_added: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of addition',
                                  jsonSchemaExamples: [1664624500],
                                }),
                              ),
                              date_modified: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of last modification',
                                  jsonSchemaExamples: [1664624500],
                                }),
                              ),
                              groups: Schema.optionalKey(
                                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                  description: 'Array of IDs corresponding to associated groups',
                                  jsonSchemaExamples: [[0, 1, 2]],
                                }),
                              ),
                            }),
                          ),
                        ),
                        gravity: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              domain: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['doubleclick.net'] }),
                              ),
                              address: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Address of the list this domain was found on',
                                  jsonSchemaExamples: [
                                    'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                  ],
                                }),
                              ),
                              comment: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Optional comment of the list',
                                  jsonSchemaExamples: ['I needed to block this because of XYZ'],
                                }),
                              ),
                              enabled: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Whether this list is enabled',
                                  jsonSchemaExamples: [true],
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Database ID of the associated list',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals(['allow', 'block']).annotate({
                                  description: 'String specifying list type',
                                }),
                              ),
                              date_added: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of list addition',
                                  jsonSchemaExamples: [1664624500],
                                }),
                              ),
                              date_modified: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of last list modification',
                                  jsonSchemaExamples: [1664624500],
                                }),
                              ),
                              date_updated: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of last local update of this list',
                                  jsonSchemaExamples: [1664624500],
                                }),
                              ),
                              number: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of entries in the list',
                                  jsonSchemaExamples: [7],
                                }),
                              ),
                              invalid_domains: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of invalid domains in the list',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              abp_entries: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of ABP entries in the list',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Status of the list',
                                  jsonSchemaExamples: [1],
                                }),
                              ),
                              groups: Schema.optionalKey(
                                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                  description: 'Array of IDs corresponding to associated groups',
                                  jsonSchemaExamples: [[0, 1, 2]],
                                }),
                              ),
                            }),
                          ),
                        ),
                        parameters: Schema.optionalKey(
                          Schema.Struct({
                            partial: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                                jsonSchemaExamples: [false],
                              }),
                            ),
                            N: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Maximum number of results to be returned (per type)',
                                jsonSchemaExamples: [20],
                              }),
                            ),
                            domain: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '(Part of) domain to be searched for',
                                jsonSchemaExamples: ['doubleclick.net'],
                              }),
                            ),
                            debug: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether debug information was requested',
                                jsonSchemaExamples: [false],
                              }),
                            ),
                          }),
                        ),
                        results: Schema.optionalKey(
                          Schema.Struct({
                            domains: Schema.optionalKey(
                              Schema.Struct({
                                exact: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number of exactly matching domains',
                                    jsonSchemaExamples: [1],
                                  }),
                                ),
                                regex: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number of regex matching domains',
                                    jsonSchemaExamples: [2],
                                  }),
                                ),
                              }),
                            ),
                            gravity: Schema.optionalKey(
                              Schema.Struct({
                                allow: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number of allow matches (antigravity)',
                                    jsonSchemaExamples: [0],
                                  }),
                                ),
                                block: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number of block matches (gravity)',
                                    jsonSchemaExamples: [1],
                                  }),
                                ),
                              }),
                            ),
                            total: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total number of matches',
                                jsonSchemaExamples: [4],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  })
                  const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.suspend(
                    () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  )
                  const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        domain: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
          jsonSchemaExamples: ['doubleclick.net'],
        }),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        partial: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({ jsonSchemaExamples: [false] }),
        N: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
          .annotate({ jsonSchemaExamples: [20] }),
        debug: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({ jsonSchemaExamples: [false] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
