import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, LabelValuesOutputBodySchema } from '../components'

export const labelHandler = new Hono().get(
  '/label/:name/values',
  describeRoute({
    tags: ['labels'],
    summary: 'Get label values',
    operationId: 'label-values',
    responses: {
      '200': {
        description: 'Label values retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(LabelValuesOutputBodySchema),
            examples: {
              labelValues: {
                summary: 'List of values for a label',
                value: {
                  data: [
                    'alertmanager',
                    'blackbox',
                    'caddy',
                    'cadvisor',
                    'grafana',
                    'node',
                    'prometheus',
                    'random',
                  ],
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving label values.',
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
  validator('param', z.object({ name: z.string() })),
  validator(
    'query',
    z.object({
      start: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
