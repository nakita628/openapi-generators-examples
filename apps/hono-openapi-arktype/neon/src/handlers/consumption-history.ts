import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        'org_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        'include_v1_metrics?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type(ConsumptionHistoryPerProjectResponseSchema).and(PaginationResponseSchema),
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
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'project_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(type('string').and(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/)).array(),
          ).and(type('0 <= unknown[] <= 100')),
        ),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        'org_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        'include_v1_metrics?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
