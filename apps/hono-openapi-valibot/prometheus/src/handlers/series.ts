import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        'match[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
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
      v.pipe(
        v.strictObject({
          start: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The start time of the query.'),
              v.metadata({ examples: ['2023-07-21T20:00:00.000Z'] }),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The end time of the query.'),
              v.metadata({ examples: ['2023-07-21T21:00:00.000Z'] }),
            ),
          ),
          'match[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Form field: Series selector argument that selects the series to return.',
            ),
            v.metadata({ examples: [['{job="prometheus"}']] }),
          ),
          limit: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Form field: The maximum number of series to return.'),
              v.metadata({ examples: [100] }),
            ),
          ),
        }),
        v.description('POST request body for series query.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
