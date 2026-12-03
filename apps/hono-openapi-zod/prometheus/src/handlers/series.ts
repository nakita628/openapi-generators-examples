import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(SeriesOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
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
              schema: resolver(SeriesOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      z
        .strictObject({
          start: z
            .string()
            .meta({
              description: 'Form field: The start time of the query.',
              examples: ['2023-07-21T20:00:00.000Z'],
            })
            .exactOptional(),
          end: z
            .string()
            .meta({
              description: 'Form field: The end time of the query.',
              examples: ['2023-07-21T21:00:00.000Z'],
            })
            .exactOptional(),
          'match[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Form field: Series selector argument that selects the series to return.',
              examples: [['{job="prometheus"}']],
            }),
          limit: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description: 'Form field: The maximum number of series to return.',
              examples: [100],
            })
            .exactOptional(),
        })
        .meta({ description: 'POST request body for series query.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
