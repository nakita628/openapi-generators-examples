import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

export const logsHandler = new Hono().get(
  '/logs/:service',
  describeRoute({
    tags: ['App', 'Logs'],
    summary: 'Logs',
    description:
      '**Access:** Admin role required.\n\nGet logs for the requested service (frigate/nginx/go2rtc)',
    operationId: 'logs_logs__service__get',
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
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('param', z.object({ service: z.enum(['frigate', 'nginx', 'go2rtc']) })),
  validator(
    'query',
    z.object({
      download: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      stream: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .default(false)
            .nullable(),
        )
        .exactOptional(),
      start: z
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
            .default(0)
            .nullable(),
        )
        .exactOptional(),
      end: z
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
            .nullable(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
