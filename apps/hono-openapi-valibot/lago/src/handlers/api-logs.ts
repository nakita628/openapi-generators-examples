import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiLogsPaginatedSchema,
  ApiLogSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
} from '../components'

export const apiLogsHandler = new Hono()
  .get(
    '/api_logs',
    describeRoute({
      tags: ['api_logs'],
      summary: 'List all API logs',
      description:
        "This endpoint retrieves all existing API logs, which represent the requests made to Lago's API. Logs are returned from the most recent to the oldest. Logs older than the retention period of your organization are left out. The retention period is 30 days unless another one was set for your organization.",
      operationId: 'findAllApiLogs',
      responses: {
        '200': {
          description: 'List of API logs',
          content: { 'application/json': { schema: resolver(ApiLogsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          from_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-09'] }),
          ),
          to_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-09'] }),
          ),
          'http_methods[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['post', 'put', 'patch', 'delete'])),
            ),
            v.metadata({ examples: [['post', 'put']] }),
          ),
          'http_statuses[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.union([
                  v.picklist(['succeeded', 'failed']),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 100, maximum: 599 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(100),
                    v.maxValue(599),
                  ),
                ]),
              ),
            ),
            v.metadata({ examples: [['failed', 'succeeded', 404]] }),
          ),
          api_version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
          'request_paths[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] }),
          ),
          'clients[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['Lago Ruby v1.26.0']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_logs/:request_id',
    describeRoute({
      tags: ['api_logs'],
      summary: 'Retrieve an API log',
      description:
        "This endpoint retrieves an existing API log, which represents a request made to Lago's API. The API log is identified by its request id.",
      operationId: 'findApiLog',
      responses: {
        '200': {
          description: 'API log',
          content: { 'application/json': { schema: resolver(ApiLogSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        request_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
