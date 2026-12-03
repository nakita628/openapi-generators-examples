import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  QueryExemplarsOutputBodySchema,
  QueryExemplarsPostInputBodySchema,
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

export const queryExemplarsHandler = new Hono()
  .get(
    '/query_exemplars',
    describeRoute({
      tags: ['query'],
      summary: 'Query exemplars',
      operationId: 'query-exemplars',
      responses: {
        '200': {
          description: 'Exemplars retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueryExemplarsOutputBodySchema)),
              examples: {
                exemplarsResult: {
                  summary: 'Exemplars for a metric with trace IDs',
                  value: {
                    data: [
                      {
                        exemplars: [
                          {
                            labels: { traceID: 'abc123def456' },
                            timestamp: 1689956451.781,
                            value: '1.5',
                          },
                        ],
                        seriesLabels: {
                          __name__: 'http_requests_total',
                          job: 'api-server',
                          method: 'GET',
                        },
                      },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving exemplars.',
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
          start: Type.Optional(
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
          end: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query_exemplars',
    describeRoute({
      tags: ['query'],
      summary: 'Query exemplars',
      operationId: 'query-exemplars-post',
      responses: {
        '200': {
          description: 'Exemplars query completed successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueryExemplarsOutputBodySchema)),
              examples: {
                exemplarsResult: {
                  summary: 'Exemplars for a metric with trace IDs',
                  value: {
                    data: [
                      {
                        exemplars: [
                          {
                            labels: { traceID: 'abc123def456' },
                            timestamp: 1689956451.781,
                            value: '1.5',
                          },
                        ],
                        seriesLabels: {
                          __name__: 'http_requests_total',
                          job: 'api-server',
                          method: 'GET',
                        },
                      },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error processing exemplars query.',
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
    validator('form', toStandardSchemaV1(QueryExemplarsPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
