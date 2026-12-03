import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        include_v1_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
                v.intersect([ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema]),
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
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        project_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))),
            v.minLength(0),
            v.maxLength(100),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        include_v1_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
