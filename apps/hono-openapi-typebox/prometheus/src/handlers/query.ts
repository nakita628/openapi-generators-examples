import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, QueryOutputBodySchema } from '../components'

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
  .get(
    '/query',
    describeRoute({
      tags: ['query'],
      summary: 'Evaluate an instant query',
      operationId: 'query',
      responses: {
        '200': {
          description: 'Query executed successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueryOutputBodySchema)),
              examples: {
                vectorResult: {
                  summary: 'Instant vector query: up',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          value: [1767436620, '1'],
                        },
                        {
                          metric: {
                            __name__: 'up',
                            env: 'demo',
                            instance: 'demo.prometheus.io:9093',
                            job: 'alertmanager',
                          },
                          value: [1767436620, '1'],
                        },
                      ],
                    },
                  },
                },
                scalarResult: {
                  summary: 'Scalar query: scalar(42)',
                  value: {
                    data: { result: [1767436620, '42'], resultType: 'scalar' },
                    status: 'success',
                  },
                },
                matrixResult: {
                  summary: 'Range vector query: up[5m]',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'matrix',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          values: [
                            [1767436320, '1'],
                            [1767436620, '1'],
                          ],
                        },
                      ],
                    },
                  },
                },
                histogramResult: {
                  summary: 'Instant vector query with native histograms',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'http_request_duration_seconds',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          histogram: [
                            1767436620,
                            {
                              count: '12.5',
                              sum: '42.1',
                              buckets: [
                                [0, '0.7071067811865475', '1', '5'],
                                [0, '1', '1.414213562373095', '7.5'],
                              ],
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
        default: {
          description: 'Error executing query.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          time: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
          query: Type.String(),
          timeout: Type.Optional(
            Type.Union(
              [
                Type.String({
                  description:
                    'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
                }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Duration in human-readable or numeric format.' },
            ),
          ),
          lookback_delta: Type.Optional(
            Type.Union(
              [
                Type.String({
                  description:
                    'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
                }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Duration in human-readable or numeric format.' },
            ),
          ),
          stats: Type.Optional(Type.String()),
          cost: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          max_series: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_samples_read: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_query_duration: Type.Optional(
            Type.Union(
              [
                Type.String({
                  description:
                    'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
                }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Duration in human-readable or numeric format.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query',
    describeRoute({
      tags: ['query'],
      summary: 'Evaluate an instant query',
      operationId: 'query-post',
      responses: {
        '200': {
          description: 'Instant query executed successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueryOutputBodySchema)),
              examples: {
                vectorResult: {
                  summary: 'Instant vector query: up',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          value: [1767436620, '1'],
                        },
                        {
                          metric: {
                            __name__: 'up',
                            env: 'demo',
                            instance: 'demo.prometheus.io:9093',
                            job: 'alertmanager',
                          },
                          value: [1767436620, '1'],
                        },
                      ],
                    },
                  },
                },
                scalarResult: {
                  summary: 'Scalar query: scalar(42)',
                  value: {
                    data: { result: [1767436620, '42'], resultType: 'scalar' },
                    status: 'success',
                  },
                },
                matrixResult: {
                  summary: 'Range vector query: up[5m]',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'matrix',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          values: [
                            [1767436320, '1'],
                            [1767436620, '1'],
                          ],
                        },
                      ],
                    },
                  },
                },
                histogramResult: {
                  summary: 'Instant vector query with native histograms',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'http_request_duration_seconds',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          histogram: [
                            1767436620,
                            {
                              count: '12.5',
                              sum: '42.1',
                              buckets: [
                                [0, '0.7071067811865475', '1', '5'],
                                [0, '1', '1.414213562373095', '7.5'],
                              ],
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
        default: {
          description: 'Error executing instant query.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            query: Type.String({
              description: 'Form field: The PromQL query to execute.',
              examples: ['up'],
            }),
            time: Type.Optional(
              Type.String({
                description:
                  'Form field: The evaluation timestamp (optional, defaults to current time).',
                examples: ['2023-07-21T20:10:51.781Z'],
              }),
            ),
            limit: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            timeout: Type.Optional(
              Type.String({
                description:
                  'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
                examples: ['30s'],
              }),
            ),
            lookback_delta: Type.Optional(
              Type.String({
                description: 'Form field: Override the lookback period for this query (optional).',
                examples: ['5m'],
              }),
            ),
            stats: Type.Optional(
              Type.String({
                description:
                  "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
                examples: ['all'],
              }),
            ),
            cost: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            max_series: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            max_samples_read: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            max_query_duration: Type.Optional(
              Type.String({
                description:
                  'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
                examples: ['30s'],
              }),
            ),
          },
          { additionalProperties: false, description: 'POST request body for instant query.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
