import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, SeriesOutputBodySchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(SeriesOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(SeriesOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The start time of the query.',
                jsonSchemaExamples: ['2023-07-21T20:00:00.000Z'],
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The end time of the query.',
                jsonSchemaExamples: ['2023-07-21T21:00:00.000Z'],
              }),
            ),
            'match[]': Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Form field: Series selector argument that selects the series to return.',
              jsonSchemaExamples: [['{job="prometheus"}']],
            }),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description: 'Form field: The maximum number of series to return.',
                jsonSchemaExamples: [100],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['start', 'end', 'match[]', 'limit'].includes(key)),
            ),
          )
          .annotate({ description: 'POST request body for series query.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
