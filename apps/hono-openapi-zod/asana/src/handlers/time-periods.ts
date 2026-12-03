import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NextPageSchema,
  TimePeriodBaseSchema,
  TimePeriodCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const timePeriodsHandler = new Hono()
  .get(
    '/time_periods/:time_period_gid',
    describeRoute({
      summary: 'Get a time period',
      description: 'Returns the full record for a single time period.',
      tags: ['Time periods'],
      operationId: 'getTimePeriod',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single time period.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TimePeriodBaseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ time_period_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'display_name',
                'end_on',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'period',
                'start_on',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_periods',
    describeRoute({
      summary: 'Get time periods',
      description: 'Returns compact time period records.',
      tags: ['Time periods'],
      operationId: 'getTimePeriods',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time periods.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TimePeriodCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        start_on: z.iso.date().exactOptional(),
        end_on: z.iso.date().exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'display_name',
                'end_on',
                'offset',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'path',
                'period',
                'start_on',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
