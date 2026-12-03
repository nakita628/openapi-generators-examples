import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationResponseSchema,
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  ConsumptionHistoryGranularitySchema,
  GeneralErrorSchema,
  GeneralErrorResponse,
} from '../components'

export const consumptionHistoryHandler = new Hono()
  .get(
    '/consumption_history/account',
    describeRoute({
      summary: 'Get account consumption metrics',
      description:
        'Retrieves consumption metrics for Scale and Business plan accounts. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\n',
      tags: ['Consumption'],
      operationId: 'getConsumptionHistoryPerAccount',
      responses: {
        '200': {
          description: 'Returned consumption metrics for the Neon account',
          content: {
            'application/json': { schema: resolver(ConsumptionHistoryPerAccountResponseSchema) },
          },
        },
        '403': {
          description:
            'This endpoint is not available. It is only supported for Scale and Business plan accounts.',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        '404': {
          description: 'Account is not a member of the organization specified by `org_id`.',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        '406': {
          description:
            'The specified `date-time` range is outside the boundaries of the specified `granularity`.\nAdjust your `from` and `to` values or select a different `granularity`.\n',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        include_v1_metrics: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumption_history/projects',
    describeRoute({
      summary: 'Get consumption metrics for each project',
      description:
        "Retrieves consumption metrics for Scale and Business plan projects. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\nIssuing a call to this API does not wake a project's compute endpoint.\n",
      tags: ['Consumption'],
      operationId: 'getConsumptionHistoryPerProject',
      responses: {
        '200': {
          description: 'Returned project consumption metrics for the Neon account',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ConsumptionHistoryPerProjectResponseSchema,
                  PaginationResponseSchema,
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This endpoint is not available. It is only supported with Scale and Business plan accounts.',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        '404': {
          description: 'Account is not a member of the organization specified by `org_id`.',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        '406': {
          description:
            'The specified `date-time` range is outside the boundaries of the specified `granularity`.\nAdjust your `from` and `to` values or select a different `granularity`.\n',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        project_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string().regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))
              .min(0)
              .max(100),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        include_v1_metrics: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
