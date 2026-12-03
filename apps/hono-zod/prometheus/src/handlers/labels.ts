import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    sValidator(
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
  .post(
    '/labels',
    sValidator(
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
                'Form field: Series selector argument that selects the series from which to read the label names.',
              examples: [['{job="prometheus"}']],
            })
            .exactOptional(),
          limit: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description: 'Form field: The maximum number of label names to return.',
              examples: [100],
            })
            .exactOptional(),
        })
        .meta({ description: 'POST request body for labels query.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
