import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, SeriesOutputBodySchema } from '../components'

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

export const seriesHandler = new Hono()
  .get(
    '/series',
    describeRoute({
      tags: ['series'],
      summary: 'Find series by label matchers',
      operationId: 'series',
      responses: {
        '200': {
          description: 'Series returned matching the provided label matchers.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SeriesOutputBodySchema)),
              examples: {
                seriesList: {
                  summary: 'List of series matching the selector',
                  value: {
                    data: [
                      {
                        __name__: 'up',
                        env: 'demo',
                        instance: 'demo.prometheus.io:8080',
                        job: 'cadvisor',
                      },
                      {
                        __name__: 'up',
                        env: 'demo',
                        instance: 'demo.prometheus.io:9093',
                        job: 'alertmanager',
                      },
                      {
                        __name__: 'up',
                        env: 'demo',
                        instance: 'demo.prometheus.io:9100',
                        job: 'node',
                      },
                      { __name__: 'up', instance: 'demo.prometheus.io:3000', job: 'grafana' },
                      { __name__: 'up', instance: 'demo.prometheus.io:8996', job: 'random' },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving series.',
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
          'match[]': Type.Array(Type.String()),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series',
    describeRoute({
      tags: ['series'],
      summary: 'Find series by label matchers',
      operationId: 'series-post',
      responses: {
        '200': {
          description: 'Series returned matching the provided label matchers via POST.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SeriesOutputBodySchema)),
              examples: {
                seriesList: {
                  summary: 'List of series matching the selector',
                  value: {
                    data: [
                      {
                        __name__: 'up',
                        env: 'demo',
                        instance: 'demo.prometheus.io:8080',
                        job: 'cadvisor',
                      },
                      {
                        __name__: 'up',
                        env: 'demo',
                        instance: 'demo.prometheus.io:9093',
                        job: 'alertmanager',
                      },
                      {
                        __name__: 'up',
                        env: 'demo',
                        instance: 'demo.prometheus.io:9100',
                        job: 'node',
                      },
                      { __name__: 'up', instance: 'demo.prometheus.io:3000', job: 'grafana' },
                      { __name__: 'up', instance: 'demo.prometheus.io:8996', job: 'random' },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving series via POST.',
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
            start: Type.Optional(
              Type.String({
                description: 'Form field: The start time of the query.',
                examples: ['2023-07-21T20:00:00.000Z'],
              }),
            ),
            end: Type.Optional(
              Type.String({
                description: 'Form field: The end time of the query.',
                examples: ['2023-07-21T21:00:00.000Z'],
              }),
            ),
            'match[]': Type.Array(Type.String(), {
              description:
                'Form field: Series selector argument that selects the series to return.',
              examples: [['{job="prometheus"}']],
            }),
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
          },
          { additionalProperties: false, description: 'POST request body for series query.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
