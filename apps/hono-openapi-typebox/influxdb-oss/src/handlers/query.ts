import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LanguageRequestSchema,
  QuerySchema,
  FluxSuggestionsSchema,
  FluxSuggestionSchema,
  ErrorSchema,
  AnalyzeQueryResponseSchema,
  ASTResponseSchema,
  AuthorizationErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const queryHandler = new Hono()
  .post(
    '/query/ast',
    describeRoute({
      operationId: 'PostQueryAst',
      tags: ['Query'],
      summary: 'Generate a query Abstract Syntax Tree (AST)',
      description:
        'Analyzes a Flux query and returns a complete package source [Abstract Syntax\nTree (AST)](https://docs.influxdata.com/influxdb/latest/reference/glossary/#abstract-syntax-tree-ast)\nfor the query.\n\nUse this endpoint for deep query analysis such as debugging unexpected query\nresults.\n\nA Flux query AST provides a semantic, tree-like representation with contextual\ninformation about the query. The AST illustrates how the query is distributed\ninto different components for execution.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n    The following sample Flux query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```js\n    from(foo: "iot_center")\n        |> range(start: -90d)\n        |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following sample JSON shows how to pass the query in the request body:\n\n    ```js\n    from(foo: "iot_center")\n    |> range(start: -90d)\n    |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following code sample shows how to pass the query as JSON in the request body:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                    |> range(start: -90d)\\\n                    |> filter(fn: (r) => r._measurement == \\"environment\\")"\n    }\n    ```\n\n    Passing this to `/api/v2/query/ast` will return a successful response\n    with a generated AST.\n',
      responses: {
        '200': {
          description:
            'Success.\nThe response body contains an Abstract Syntax Tree (AST) of the Flux query.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ASTResponseSchema)),
              examples: {
                successResponse: {
                  value: {
                    ast: {
                      type: 'Package',
                      package: 'main',
                      files: [
                        {
                          type: 'File',
                          location: {
                            start: { line: 1, column: 1 },
                            end: { line: 1, column: 109 },
                            source:
                              'from(bucket: "example-bucket") |> range(start: -5m) |> filter(fn: (r) => r._measurement == "example-measurement")',
                          },
                          metadata: 'parser-type=rust',
                          package: null,
                          imports: null,
                          body: [
                            {
                              type: 'ExpressionStatement',
                              location: {
                                start: { line: 1, column: 1 },
                                end: { line: 1, column: 109 },
                                source:
                                  'from(bucket: "example-bucket") |> range(start: -5m) |> filter(fn: (r) => r._measurement == "example-measurement")',
                              },
                              expression: {
                                type: 'PipeExpression',
                                location: {
                                  start: { line: 1, column: 1 },
                                  end: { line: 1, column: 109 },
                                  source:
                                    'from(bucket: "example-bucket") |> range(start: -5m) |> filter(fn: (r) => r._measurement == "example-measurement")',
                                },
                                argument: {
                                  type: 'PipeExpression',
                                  location: {
                                    start: { line: 1, column: 1 },
                                    end: { line: 1, column: 47 },
                                    source: 'from(bucket: "example-bucket") |> range(start: -5m)',
                                  },
                                  argument: {
                                    type: 'CallExpression',
                                    location: {
                                      start: { line: 1, column: 1 },
                                      end: { line: 1, column: 26 },
                                      source: 'from(bucket: "example-bucket")',
                                    },
                                    callee: {
                                      type: 'Identifier',
                                      location: {
                                        start: { line: 1, column: 1 },
                                        end: { line: 1, column: 5 },
                                        source: 'from',
                                      },
                                      name: 'from',
                                    },
                                    arguments: [
                                      {
                                        type: 'ObjectExpression',
                                        location: {
                                          start: { line: 1, column: 6 },
                                          end: { line: 1, column: 25 },
                                          source: 'bucket: "example-bucket"',
                                        },
                                        properties: [
                                          {
                                            type: 'Property',
                                            location: {
                                              start: { line: 1, column: 6 },
                                              end: { line: 1, column: 25 },
                                              source: 'bucket: "example-bucket"',
                                            },
                                            key: {
                                              type: 'Identifier',
                                              location: {
                                                start: { line: 1, column: 6 },
                                                end: { line: 1, column: 12 },
                                                source: 'bucket',
                                              },
                                              name: 'bucket',
                                            },
                                            value: {
                                              type: 'StringLiteral',
                                              location: {
                                                start: { line: 1, column: 14 },
                                                end: { line: 1, column: 25 },
                                                source: '"example-bucket"',
                                              },
                                              value: 'example-bucket',
                                            },
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  call: {
                                    type: 'CallExpression',
                                    location: {
                                      start: { line: 1, column: 30 },
                                      end: { line: 1, column: 47 },
                                      source: 'range(start: -5m)',
                                    },
                                    callee: {
                                      type: 'Identifier',
                                      location: {
                                        start: { line: 1, column: 30 },
                                        end: { line: 1, column: 35 },
                                        source: 'range',
                                      },
                                      name: 'range',
                                    },
                                    arguments: [
                                      {
                                        type: 'ObjectExpression',
                                        location: {
                                          start: { line: 1, column: 36 },
                                          end: { line: 1, column: 46 },
                                          source: 'start: -5m',
                                        },
                                        properties: [
                                          {
                                            type: 'Property',
                                            location: {
                                              start: { line: 1, column: 36 },
                                              end: { line: 1, column: 46 },
                                              source: 'start: -5m',
                                            },
                                            key: {
                                              type: 'Identifier',
                                              location: {
                                                start: { line: 1, column: 36 },
                                                end: { line: 1, column: 41 },
                                                source: 'start',
                                              },
                                              name: 'start',
                                            },
                                            value: {
                                              type: 'UnaryExpression',
                                              location: {
                                                start: { line: 1, column: 43 },
                                                end: { line: 1, column: 46 },
                                                source: '-5m',
                                              },
                                              operator: '-',
                                              argument: {
                                                type: 'DurationLiteral',
                                                location: {
                                                  start: { line: 1, column: 44 },
                                                  end: { line: 1, column: 46 },
                                                  source: '5m',
                                                },
                                                values: [{ magnitude: 5, unit: 'm' }],
                                              },
                                            },
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                },
                                call: {
                                  type: 'CallExpression',
                                  location: {
                                    start: { line: 1, column: 51 },
                                    end: { line: 1, column: 109 },
                                    source:
                                      'filter(fn: (r) => r._measurement == "example-measurement")',
                                  },
                                  callee: {
                                    type: 'Identifier',
                                    location: {
                                      start: { line: 1, column: 51 },
                                      end: { line: 1, column: 57 },
                                      source: 'filter',
                                    },
                                    name: 'filter',
                                  },
                                  arguments: [
                                    {
                                      type: 'ObjectExpression',
                                      location: {
                                        start: { line: 1, column: 58 },
                                        end: { line: 1, column: 108 },
                                        source:
                                          'fn: (r) => r._measurement == "example-measurement"',
                                      },
                                      properties: [
                                        {
                                          type: 'Property',
                                          location: {
                                            start: { line: 1, column: 58 },
                                            end: { line: 1, column: 108 },
                                            source:
                                              'fn: (r) => r._measurement == "example-measurement"',
                                          },
                                          key: {
                                            type: 'Identifier',
                                            location: {
                                              start: { line: 1, column: 58 },
                                              end: { line: 1, column: 60 },
                                              source: 'fn',
                                            },
                                            name: 'fn',
                                          },
                                          value: {
                                            type: 'FunctionExpression',
                                            location: {
                                              start: { line: 1, column: 62 },
                                              end: { line: 1, column: 108 },
                                              source:
                                                '(r) => r._measurement == "example-measurement"',
                                            },
                                            params: [
                                              {
                                                type: 'Property',
                                                location: {
                                                  start: { line: 1, column: 63 },
                                                  end: { line: 1, column: 64 },
                                                  source: 'r',
                                                },
                                                key: {
                                                  type: 'Identifier',
                                                  location: {
                                                    start: { line: 1, column: 63 },
                                                    end: { line: 1, column: 64 },
                                                    source: 'r',
                                                  },
                                                  name: 'r',
                                                },
                                                value: null,
                                              },
                                            ],
                                            body: {
                                              type: 'BinaryExpression',
                                              location: {
                                                start: { line: 1, column: 69 },
                                                end: { line: 1, column: 108 },
                                                source: 'r._measurement == "example-measurement"',
                                              },
                                              operator: '==',
                                              left: {
                                                type: 'MemberExpression',
                                                location: {
                                                  start: { line: 1, column: 69 },
                                                  end: { line: 1, column: 83 },
                                                  source: 'r._measurement',
                                                },
                                                object: {
                                                  type: 'Identifier',
                                                  location: {
                                                    start: { line: 1, column: 69 },
                                                    end: { line: 1, column: 70 },
                                                    source: 'r',
                                                  },
                                                  name: 'r',
                                                },
                                                property: {
                                                  type: 'Identifier',
                                                  location: {
                                                    start: { line: 1, column: 71 },
                                                    end: { line: 1, column: 83 },
                                                    source: '_measurement',
                                                  },
                                                  name: '_measurement',
                                                },
                                              },
                                              right: {
                                                type: 'StringLiteral',
                                                location: {
                                                  start: { line: 1, column: 87 },
                                                  end: { line: 1, column: 108 },
                                                  source: '"example-measurement"',
                                                },
                                                value: 'example-measurement',
                                              },
                                            },
                                          },
                                        },
                                      ],
                                    },
                                  ],
                                },
                              },
                            },
                          ],
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request.\nInfluxDB is unable to parse the request.\nThe response body contains detail about the problem.\n',
          headers: {
            'X-Platform-Error-Code': {
              description: 'The reason for the error.\n',
              schema: { type: 'string', example: 'invalid' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidASTValue: {
                  summary: 'Invalid AST',
                  description:
                    'If the request body contains a missing property key in `from()`,\nreturns `invalid` and problem detail.\n',
                  value: {
                    code: 'invalid',
                    message: 'invalid AST: loc 1:6-1:19: missing property key',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Internal server error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-type': Type.Optional(Type.Literal('application/json')),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LanguageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    describeRoute({
      operationId: 'GetQuerySuggestions',
      tags: ['Query'],
      summary: 'List Flux query suggestions',
      description:
        'Lists Flux query suggestions. Each suggestion contains a\n[Flux function](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\nname and parameters.\n\nUse this endpoint to retrieve a list of Flux query suggestions used in the\nInfluxDB Flux Query Builder.\n\n#### Limitations\n\n- When writing a query, avoid using `_functionName()` helper functions\nexposed by this endpoint.  Helper function names have an underscore (`_`)\nprefix and aren\'t meant to be used directly in queries--for example:\n\n  - To sort on a column and keep the top n records, use the\n    `top(n, columns=["_value"], tables=<-)` function instead of the `_sortLimit`\n    helper function. `top` uses `_sortLimit`.\n\n#### Related Guides\n\n- [List of all Flux functions](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\n',
      responses: {
        '200': {
          description:
            'Success.\nThe response body contains a list of Flux query suggestions--function\nnames used in the Flux Query Builder autocomplete suggestions.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FluxSuggestionsSchema)),
              examples: {
                successResponse: {
                  value: {
                    funcs: [
                      { name: '_fillEmpty', params: { createEmpty: 'bool', tables: 'stream' } },
                      {
                        name: '_highestOrLowest',
                        params: {
                          _sortLimit: 'function',
                          column: 'invalid',
                          groupColumns: 'array',
                          n: 'invalid',
                          reducer: 'function',
                          tables: 'stream',
                        },
                      },
                      {
                        name: '_hourSelection',
                        params: {
                          location: 'object',
                          start: 'int',
                          stop: 'int',
                          tables: 'stream',
                          timeColumn: 'string',
                        },
                      },
                      {
                        name: '_sortLimit',
                        params: { columns: 'array', desc: 'bool', n: 'int', tables: 'stream' },
                      },
                      {
                        name: '_window',
                        params: {
                          createEmpty: 'bool',
                          every: 'duration',
                          location: 'object',
                          offset: 'duration',
                          period: 'duration',
                          startColumn: 'string',
                          stopColumn: 'string',
                          tables: 'stream',
                          timeColumn: 'string',
                        },
                      },
                      {
                        name: 'aggregateWindow',
                        params: {
                          column: 'invalid',
                          createEmpty: 'bool',
                          every: 'duration',
                          fn: 'function',
                          location: 'object',
                          offset: 'duration',
                          period: 'duration',
                          tables: 'stream',
                          timeDst: 'string',
                          timeSrc: 'string',
                        },
                      },
                      { name: 'bool', params: { v: 'invalid' } },
                      { name: 'bottom', params: { columns: 'array', n: 'int', tables: 'stream' } },
                      {
                        name: 'buckets',
                        params: { host: 'string', org: 'string', orgID: 'string', token: 'string' },
                      },
                      { name: 'bytes', params: { v: 'invalid' } },
                      {
                        name: 'cardinality',
                        params: {
                          bucket: 'string',
                          bucketID: 'string',
                          host: 'string',
                          org: 'string',
                          orgID: 'string',
                          predicate: 'function',
                          start: 'invalid',
                          stop: 'invalid',
                          token: 'string',
                        },
                      },
                      {
                        name: 'chandeMomentumOscillator',
                        params: { columns: 'array', n: 'int', tables: 'stream' },
                      },
                      { name: 'columns', params: { column: 'string', tables: 'stream' } },
                      { name: 'contains', params: { set: 'array', value: 'invalid' } },
                      { name: 'count', params: { column: 'string', tables: 'stream' } },
                      {
                        name: 'cov',
                        params: { on: 'array', pearsonr: 'bool', x: 'invalid', y: 'invalid' },
                      },
                      {
                        name: 'covariance',
                        params: {
                          columns: 'array',
                          pearsonr: 'bool',
                          tables: 'stream',
                          valueDst: 'string',
                        },
                      },
                      { name: 'cumulativeSum', params: { columns: 'array', tables: 'stream' } },
                      {
                        name: 'derivative',
                        params: {
                          columns: 'array',
                          initialZero: 'bool',
                          nonNegative: 'bool',
                          tables: 'stream',
                          timeColumn: 'string',
                          unit: 'duration',
                        },
                      },
                      { name: 'die', params: { msg: 'string' } },
                      {
                        name: 'difference',
                        params: {
                          columns: 'array',
                          initialZero: 'bool',
                          keepFirst: 'bool',
                          nonNegative: 'bool',
                          tables: 'stream',
                        },
                      },
                      { name: 'display', params: { v: 'invalid' } },
                      { name: 'distinct', params: { column: 'string', tables: 'stream' } },
                      { name: 'doubleEMA', params: { n: 'int', tables: 'stream' } },
                      {
                        name: 'drop',
                        params: { columns: 'array', fn: 'function', tables: 'stream' },
                      },
                      {
                        name: 'duplicate',
                        params: { as: 'string', column: 'string', tables: 'stream' },
                      },
                      { name: 'duration', params: { v: 'invalid' } },
                      {
                        name: 'elapsed',
                        params: {
                          columnName: 'string',
                          tables: 'stream',
                          timeColumn: 'string',
                          unit: 'duration',
                        },
                      },
                      { name: 'exponentialMovingAverage', params: { n: 'int', tables: 'stream' } },
                      {
                        name: 'fill',
                        params: {
                          column: 'string',
                          tables: 'stream',
                          usePrevious: 'bool',
                          value: 'invalid',
                        },
                      },
                      {
                        name: 'filter',
                        params: { fn: 'function', onEmpty: 'string', tables: 'stream' },
                      },
                      {
                        name: 'findColumn',
                        params: { column: 'string', fn: 'function', tables: 'stream' },
                      },
                      {
                        name: 'findRecord',
                        params: { fn: 'function', idx: 'int', tables: 'stream' },
                      },
                      { name: 'first', params: { column: 'string', tables: 'stream' } },
                      { name: 'float', params: { v: 'invalid' } },
                      {
                        name: 'from',
                        params: {
                          bucket: 'string',
                          bucketID: 'string',
                          host: 'string',
                          org: 'string',
                          orgID: 'string',
                          token: 'string',
                        },
                      },
                      { name: 'getColumn', params: { column: 'string' } },
                      { name: 'getRecord', params: { idx: 'int' } },
                      {
                        name: 'group',
                        params: { columns: 'array', mode: 'string', tables: 'stream' },
                      },
                      {
                        name: 'highestAverage',
                        params: {
                          column: 'string',
                          groupColumns: 'array',
                          n: 'int',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'highestCurrent',
                        params: {
                          column: 'string',
                          groupColumns: 'array',
                          n: 'int',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'highestMax',
                        params: {
                          column: 'string',
                          groupColumns: 'array',
                          n: 'int',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'histogram',
                        params: {
                          bins: 'array',
                          column: 'string',
                          countColumn: 'string',
                          normalize: 'bool',
                          tables: 'stream',
                          upperBoundColumn: 'string',
                        },
                      },
                      {
                        name: 'histogramQuantile',
                        params: {
                          countColumn: 'string',
                          minValue: 'float',
                          quantile: 'float',
                          tables: 'stream',
                          upperBoundColumn: 'string',
                          valueColumn: 'string',
                        },
                      },
                      {
                        name: 'holtWinters',
                        params: {
                          column: 'string',
                          interval: 'duration',
                          n: 'int',
                          seasonality: 'int',
                          tables: 'stream',
                          timeColumn: 'string',
                          withFit: 'bool',
                        },
                      },
                      {
                        name: 'hourSelection',
                        params: {
                          location: 'object',
                          start: 'int',
                          stop: 'int',
                          tables: 'stream',
                          timeColumn: 'string',
                        },
                      },
                      { name: 'increase', params: { columns: 'array', tables: 'stream' } },
                      { name: 'int', params: { v: 'invalid' } },
                      {
                        name: 'integral',
                        params: {
                          column: 'string',
                          interpolate: 'string',
                          tables: 'stream',
                          timeColumn: 'string',
                          unit: 'duration',
                        },
                      },
                      {
                        name: 'join',
                        params: { method: 'string', on: 'array', tables: 'invalid' },
                      },
                      {
                        name: 'kaufmansAMA',
                        params: { column: 'string', n: 'int', tables: 'stream' },
                      },
                      { name: 'kaufmansER', params: { n: 'int', tables: 'stream' } },
                      {
                        name: 'keep',
                        params: { columns: 'array', fn: 'function', tables: 'stream' },
                      },
                      { name: 'keyValues', params: { keyColumns: 'array', tables: 'stream' } },
                      { name: 'keys', params: { column: 'string', tables: 'stream' } },
                      { name: 'last', params: { column: 'string', tables: 'stream' } },
                      { name: 'length', params: { arr: 'array' } },
                      { name: 'limit', params: { n: 'int', offset: 'int', tables: 'stream' } },
                      {
                        name: 'linearBins',
                        params: { count: 'int', infinity: 'bool', start: 'float', width: 'float' },
                      },
                      {
                        name: 'logarithmicBins',
                        params: { count: 'int', factor: 'float', infinity: 'bool', start: 'float' },
                      },
                      {
                        name: 'lowestAverage',
                        params: {
                          column: 'string',
                          groupColumns: 'array',
                          n: 'int',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'lowestCurrent',
                        params: {
                          column: 'string',
                          groupColumns: 'array',
                          n: 'int',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'lowestMin',
                        params: {
                          column: 'string',
                          groupColumns: 'array',
                          n: 'int',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'map',
                        params: { fn: 'function', mergeKey: 'bool', tables: 'stream' },
                      },
                      { name: 'max', params: { column: 'string', tables: 'stream' } },
                      { name: 'mean', params: { column: 'string', tables: 'stream' } },
                      {
                        name: 'median',
                        params: {
                          column: 'string',
                          compression: 'float',
                          method: 'string',
                          tables: 'stream',
                        },
                      },
                      { name: 'min', params: { column: 'string', tables: 'stream' } },
                      { name: 'mode', params: { column: 'string', tables: 'stream' } },
                      { name: 'movingAverage', params: { n: 'int', tables: 'stream' } },
                      { name: 'now', params: {} },
                      { name: 'pearsonr', params: { on: 'array', x: 'invalid', y: 'invalid' } },
                      {
                        name: 'pivot',
                        params: {
                          columnKey: 'array',
                          rowKey: 'array',
                          tables: 'stream',
                          valueColumn: 'string',
                        },
                      },
                      {
                        name: 'quantile',
                        params: {
                          column: 'string',
                          compression: 'float',
                          method: 'string',
                          q: 'float',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'range',
                        params: { start: 'invalid', stop: 'invalid', tables: 'stream' },
                      },
                      {
                        name: 'reduce',
                        params: { fn: 'function', identity: 'invalid', tables: 'stream' },
                      },
                      {
                        name: 'relativeStrengthIndex',
                        params: { columns: 'array', n: 'int', tables: 'stream' },
                      },
                      {
                        name: 'rename',
                        params: { columns: 'invalid', fn: 'function', tables: 'stream' },
                      },
                      {
                        name: 'sample',
                        params: { column: 'string', n: 'int', pos: 'int', tables: 'stream' },
                      },
                      { name: 'set', params: { key: 'string', tables: 'stream', value: 'string' } },
                      { name: 'skew', params: { column: 'string', tables: 'stream' } },
                      {
                        name: 'sort',
                        params: { columns: 'array', desc: 'bool', tables: 'stream' },
                      },
                      { name: 'spread', params: { column: 'string', tables: 'stream' } },
                      {
                        name: 'stateCount',
                        params: { column: 'string', fn: 'function', tables: 'stream' },
                      },
                      {
                        name: 'stateDuration',
                        params: {
                          column: 'string',
                          fn: 'function',
                          tables: 'stream',
                          timeColumn: 'string',
                          unit: 'duration',
                        },
                      },
                      {
                        name: 'stateTracking',
                        params: {
                          countColumn: 'string',
                          durationColumn: 'string',
                          durationUnit: 'duration',
                          fn: 'function',
                          tables: 'stream',
                          timeColumn: 'string',
                        },
                      },
                      {
                        name: 'stddev',
                        params: { column: 'string', mode: 'string', tables: 'stream' },
                      },
                      { name: 'string', params: { v: 'invalid' } },
                      { name: 'sum', params: { column: 'string', tables: 'stream' } },
                      { name: 'tableFind', params: { fn: 'function', tables: 'stream' } },
                      { name: 'tail', params: { n: 'int', offset: 'int', tables: 'stream' } },
                      { name: 'time', params: { v: 'invalid' } },
                      {
                        name: 'timeShift',
                        params: { columns: 'array', duration: 'duration', tables: 'stream' },
                      },
                      { name: 'timeWeightedAvg', params: { tables: 'stream', unit: 'duration' } },
                      {
                        name: 'timedMovingAverage',
                        params: {
                          column: 'string',
                          every: 'duration',
                          period: 'duration',
                          tables: 'stream',
                        },
                      },
                      {
                        name: 'to',
                        params: {
                          bucket: 'string',
                          bucketID: 'string',
                          fieldFn: 'function',
                          host: 'string',
                          measurementColumn: 'string',
                          org: 'string',
                          orgID: 'string',
                          tables: 'stream',
                          tagColumns: 'array',
                          timeColumn: 'string',
                          token: 'string',
                        },
                      },
                      { name: 'toBool', params: { tables: 'stream' } },
                      { name: 'toFloat', params: { tables: 'stream' } },
                      { name: 'toInt', params: { tables: 'stream' } },
                      { name: 'toString', params: { tables: 'stream' } },
                      { name: 'toTime', params: { tables: 'stream' } },
                      { name: 'toUInt', params: { tables: 'stream' } },
                      { name: 'today', params: {} },
                      { name: 'top', params: { columns: 'array', n: 'int', tables: 'stream' } },
                      { name: 'tripleEMA', params: { n: 'int', tables: 'stream' } },
                      {
                        name: 'tripleExponentialDerivative',
                        params: { n: 'int', tables: 'stream' },
                      },
                      {
                        name: 'truncateTimeColumn',
                        params: { tables: 'stream', timeColumn: 'invalid', unit: 'duration' },
                      },
                      { name: 'uint', params: { v: 'invalid' } },
                      { name: 'union', params: { tables: 'array' } },
                      { name: 'unique', params: { column: 'string', tables: 'stream' } },
                      {
                        name: 'wideTo',
                        params: {
                          bucket: 'string',
                          bucketID: 'string',
                          host: 'string',
                          org: 'string',
                          orgID: 'string',
                          tables: 'stream',
                          token: 'string',
                        },
                      },
                      {
                        name: 'window',
                        params: {
                          createEmpty: 'bool',
                          every: 'duration',
                          location: 'object',
                          offset: 'duration',
                          period: 'duration',
                          startColumn: 'string',
                          stopColumn: 'string',
                          tables: 'stream',
                          timeColumn: 'string',
                        },
                      },
                      { name: 'yield', params: { name: 'string', tables: 'stream' } },
                    ],
                  },
                },
              },
            },
          },
        },
        '301': {
          description:
            'Moved Permanently.\nInfluxData has moved the URL of the endpoint.\nUse `/api/v2/query/suggestions` (without a trailing slash).\n',
          content: {
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    body: Type.Optional(
                      Type.String({
                        description: 'Response message with URL of requested resource.',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                movedPermanently: {
                  summary: 'Invalid URL',
                  description:
                    'The URL has been permanently moved. Use `/api/v2/query/suggestions`.\n',
                  value:
                    '<a href="/api/v2/query/suggestions?orgID=INFLUX_ORG_ID">Moved Permanently</a>\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Internal server error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions/:name',
    describeRoute({
      operationId: 'GetQuerySuggestionsName',
      tags: ['Query'],
      summary: 'Retrieve a query suggestion for a branching suggestion',
      description:
        'Retrieves a query suggestion that contains the name and parameters of the\nrequested function.\n\nUse this endpoint to pass a branching suggestion (a Flux function name) and\nretrieve the parameters of the requested function.\n\n#### Limitations\n\n- Use `/api/v2/query/suggestions/{name}` (without a trailing slash).\n`/api/v2/query/suggestions/{name}/` (note the trailing slash) results in a\nHTTP `301 Moved Permanently` status.\n\n- The function `name` must exist and must be spelled correctly.\n\n#### Related Guides\n\n- [List of all Flux functions](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\n',
      responses: {
        '200': {
          description: 'Success.\nThe response body contains the function name and parameters.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FluxSuggestionSchema)),
              examples: {
                successResponse: {
                  value: { name: 'sum', params: { column: 'string', tables: 'stream' } },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal server error.\nThe value passed for _`name`_ may have been misspelled.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                internalError: {
                  summary: 'Invalid function',
                  description: "The requested function doesn't exist.\n",
                  value: { code: 'internal error', message: 'An internal error has occurred' },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    describeRoute({
      operationId: 'PostQueryAnalyze',
      tags: ['Query'],
      summary: 'Analyze a Flux query',
      description:
        'Analyzes a [Flux query](https://docs.influxdata.com/flux/v0.x/) for syntax\nerrors and returns the list of errors.\n\nIn the following sample query, `from()` is missing the property key.\n\n    ```json\n    { "query": "from(: \\"iot_center\\")\\\n                |> range(start: -90d)\\\n                |> filter(fn: (r) => r._measurement == \\"environment\\")",\n      "type": "flux"\n    }\n    ```\n\nIf you pass this in a request to the `/api/v2/analyze` endpoint,\nInfluxDB returns an `errors` list that contains an error object for the missing key.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n  - The following sample query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                |> range(start: -90d)\\\n                |> filter(fn: (r) => r._measurement == \\"environment\\")",\n      "type": "flux"\n    }\n    ```\n\n    If you pass this in a request to the `/api/v2/analyze` endpoint,\n    InfluxDB returns an empty `errors` list.\n',
      responses: {
        '200': {
          description:
            'Success.\nThe response body contains the list of `errors`.\nIf the query syntax is valid, the endpoint returns an empty `errors` list.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyzeQueryResponseSchema)),
              examples: {
                missingQueryPropertyKey: {
                  summary: 'Missing property key error',
                  description:
                    'Returns an error object if the Flux query is missing a property key.\n\nThe following sample query is missing the _`bucket`_ property key:\n\n```json\n{\n  "query": "from(: \\"iot_center\\")\\\n  ...\n}\n```\n',
                  value: {
                    errors: [{ line: 1, column: 6, character: 0, message: 'missing property key' }],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request.\nInfluxDB is unable to parse the request.\nThe response body contains detail about the problem.\n',
          headers: {
            'X-Platform-Error-Code': {
              description: 'The reason for the error.\n',
              schema: { type: 'string', example: 'invalid' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidJSONStringValue: {
                  summary: 'Invalid JSON',
                  description:
                    'If the request body contains invalid JSON, returns `invalid` and problem detail.',
                  value: {
                    code: 'invalid',
                    message: "invalid json: invalid character '\\'' looking for beginning of value",
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Internal server error',
          headers: {
            'X-Platform-Error-Code': {
              description: 'The reason for the error.',
              schema: { type: 'string', example: 'internal error' },
            },
            'X-Influx-Error': {
              description: 'A string that describes the problem.',
              schema: { type: 'string' },
            },
            'X-Influx-Reference': {
              description: 'The numeric reference code for the error type.',
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                emptyJSONObject: {
                  summary: 'Empty JSON object in request body',
                  description:
                    'If the request body contains an empty JSON object, returns `internal error`.\n',
                  value: {
                    code: 'internal error',
                    message: 'An internal error has occurred - check server logs',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-type': Type.Optional(Type.Literal('application/json')),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query',
    describeRoute({
      operationId: 'PostQuery',
      tags: ['Data I/O endpoints', 'Query'],
      summary: 'Query data',
      description:
        'Retrieves data from buckets.\n\nUse this endpoint to send a Flux query request and retrieve data from a bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`read` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Query with the InfluxDB API](https://docs.influxdata.com/influxdb/latest/query-data/execute-queries/influx-api/)\n- [Get started with Flux](https://docs.influxdata.com/flux/v0.x/get-started/)\n',
      responses: {
        '200': {
          description: 'Success. The response body contains query results.',
          headers: {
            'Content-Encoding': {
              description:
                'Lists encodings (usually compression algorithms) that have been applied to the response payload.',
              schema: {
                type: 'string',
                description:
                  'The content coding: `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
                default: 'identity',
                enum: ['gzip', 'identity'],
              },
            },
            'Trace-Id': {
              description: 'The trace ID, if generated, of the request.',
              schema: { type: 'string', description: 'Trace ID of a request.' },
            },
          },
          content: {
            'application/csv': {
              schema: resolver(toStandardSchemaV1(Type.String())),
              example:
                'result,table,_start,_stop,_time,region,host,_value\nmean,0,2018-05-08T20:50:00Z,2018-05-08T20:51:00Z,2018-05-08T20:50:00Z,east,A,15.43\nmean,0,2018-05-08T20:50:00Z,2018-05-08T20:51:00Z,2018-05-08T20:50:20Z,east,B,59.25\nmean,0,2018-05-08T20:50:00Z,2018-05-08T20:51:00Z,2018-05-08T20:50:40Z,east,C,52.62\n',
            },
          },
        },
        '400': {
          description:
            "Bad request.\nThe response body contains detail about the error.\n\n#### InfluxDB OSS\n\n- Returns this error if the `org` parameter or `orgID` parameter doesn't match an organization.\n",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                orgNotFound: {
                  summary: 'Organization not found',
                  value: {
                    code: 'invalid',
                    message: 'failed to decode request body: organization not found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '429': {
          description:
            "#### InfluxDB Cloud:\n  - returns this error if a **read** or **write** request exceeds your\n    plan's [adjustable service quotas](https://docs.influxdata.com/influxdb/latest/account-management/limits/#adjustable-service-quotas)\n    or if a **delete** request exceeds the maximum\n    [global limit](https://docs.influxdata.com/influxdb/latest/account-management/limits/#global-limits)\n  - returns `Retry-After` header that describes when to try the write again.\n\n#### InfluxDB OSS:\n  - doesn't return this error.\n",
          headers: {
            'Retry-After': {
              description:
                'Non-negative decimal integer indicating seconds to wait before retrying the request.',
              schema: { type: 'integer', format: 'int32' },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ org: Type.Optional(Type.String()), orgID: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'accept-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
              default: 'identity',
            }),
          ),
          'content-type': Type.Optional(
            Type.Union([Type.Literal('application/json'), Type.Literal('application/vnd.flux')]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
