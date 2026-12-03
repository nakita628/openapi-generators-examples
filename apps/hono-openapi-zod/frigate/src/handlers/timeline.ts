import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

export const timelineHandler = new Hono()
  .get(
    '/timeline',
    describeRoute({
      tags: ['App'],
      summary: 'Timeline',
      operationId: 'timeline_timeline_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator(
      'query',
      z.object({
        camera: z.string().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        source_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timeline/hourly',
    describeRoute({
      tags: ['App'],
      summary: 'Hourly Timeline',
      description: '**Access:** Any authenticated user.\n\nGet hourly summary for timeline.',
      operationId: 'hourly_timeline_timeline_hourly_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        labels: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(200)
              .nullable(),
          )
          .exactOptional(),
        timezone: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('UTC')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
