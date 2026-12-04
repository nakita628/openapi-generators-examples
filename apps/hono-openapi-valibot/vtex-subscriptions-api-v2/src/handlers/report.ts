import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const reportHandler = new Hono()
  .get(
    '/report/reportStatus/:reportId',
    describeRoute({
      deprecated: false,
      description: "Retrieves the Subscription's report status, filtering by its reportId.",
      operationId: 'GetreportstatusbyID',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get report status by ID',
      tags: ['Report'],
    }),
    validator('param', v.object({ reportId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsByDate',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a report with the subscriptions created at the date interval requested',
      operationId: 'Requestreportbydate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by date',
      tags: ['Report'],
    }),
    validator(
      'query',
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsByStatus',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves Subscriptions' reports, filtering by status. The report will be sent by email, to the address inserted in the API's path.",
      operationId: 'RequestreportbyStatus',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by Status',
      tags: ['Report'],
    }),
    validator(
      'query',
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        status: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [1],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsOrderByDate',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a report regarding the Subscriptions created during the date interval of orders.',
      operationId: 'Requestreportbyorderdate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by order date',
      tags: ['Report'],
    }),
    validator(
      'query',
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsScheduled',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a report regarding the Subscriptions scheduled to execute at the date interval requested',
      operationId: 'Requestreportbyschedule',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by schedule',
      tags: ['Report'],
    }),
    validator(
      'query',
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsUpdated',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves a report regarding Subscriptions updated in the date interval chosen. The report will be sent by email, to the address inserted in the API's path.",
      operationId: 'Requestreportbyupdate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Request report by update',
      tags: ['Report'],
    }),
    validator(
      'query',
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
