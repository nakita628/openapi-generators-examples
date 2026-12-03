import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'match[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      type({
        'start?': type('string').describe('Form field: The start time of the query.'),
        'end?': type('string').describe('Form field: The end time of the query.'),
        'match[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Form field: Series selector argument that selects the series to return.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Form field: The maximum number of series to return.'),
        '+': 'reject',
      }).describe('POST request body for series query.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
