import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CdrGetSyncUsageReportResponseSchema,
  ExternalWdrGetDetailResponseSchema,
  MdrDeleteDetailReportResponseSchema,
  MdrDeleteUsageReportsResponseSchema,
  MdrGetDetailReportByIdResponseSchema,
  MdrGetDetailReportResponseSchema,
  MdrGetDetailResponseSchema,
  MdrGetSyncUsageReportResponseSchema,
  MdrGetUsageReportsByIdResponseSchema,
  MdrGetUsageReportsResponseSchema,
  MdrPostDetailReportRequestSchema,
  MdrPostDetailReportResponseSchema,
  MdrPostUsageReportsResponseSchema,
} from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports/batch_mdr_reports',
    describeRoute({
      description:
        'Fetch all previous requests for messaging detail reports. Messaging detail reports are reports for pulling all messaging records. ',
      operationId: 'getCdrRequests',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrGetDetailReportResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Detail Reports'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/batch_mdr_reports',
    describeRoute({
      description:
        'Submit a request for new messaging detail report. Messaging detail report pulls all raw messaging data according to defined filters.',
      operationId: 'submitMdrRequest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrPostDetailReportResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Detail Reports'],
    }),
    validator('json', MdrPostDetailReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/batch_mdr_reports/:id',
    describeRoute({
      description: 'Fetch single messaging detail report by id.',
      operationId: 'getMdrRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MdrGetDetailReportByIdResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Detail Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/batch_mdr_reports/:id',
    describeRoute({
      description: 'Delete generated messaging detail report by id',
      operationId: 'deleteMdrRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MdrDeleteDetailReportResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Detail Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/cdr_usage_reports/sync',
    describeRoute({
      description:
        'Generate and fetch voice usage report synchronously. This endpoint will both generate and fetch the voice report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
      operationId: 'getUsageReportSync',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CdrGetSyncUsageReportResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['CDR Usage Reports'],
    }),
    validator(
      'query',
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: "'NO_AGGREGATION' | 'CONNECTION' | 'TAG' | 'BILLING_GROUP'",
        product_breakdown:
          "'NO_BREAKDOWN' | 'DID_VS_TOLL_FREE' | 'COUNTRY' | 'DID_VS_TOLL_FREE_PER_COUNTRY'",
        'connections?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/mdr_usage_reports',
    describeRoute({
      description:
        'Fetch all messaging usage reports. Usage reports are aggregated messaging data for specified time period and breakdown',
      operationId: 'getUsageReports',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrGetUsageReportsResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Usage Reports'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/mdr_usage_reports',
    describeRoute({
      description:
        'Submit request for new new messaging usage report. This endpoint will pull and aggregate messaging data in specified time period. ',
      operationId: 'submitUsageReport',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrPostUsageReportsResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Usage Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/mdr_usage_reports/sync',
    describeRoute({
      description:
        'Generate and fetch messaging usage report synchronously. This endpoint will both generate and fetch the messaging report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
      operationId: 'getUsageReportSync_1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MdrGetSyncUsageReportResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Usage Reports'],
    }),
    validator(
      'query',
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: "'NO_AGGREGATION' | 'PROFILE' | 'TAGS'",
        'profiles?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/mdr_usage_reports/:id',
    describeRoute({
      description: 'Fetch a single messaging usage report by id',
      operationId: 'getUsageReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MdrGetUsageReportsByIdResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Usage Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/mdr_usage_reports/:id',
    describeRoute({
      description: 'Delete messaging usage report by id',
      operationId: 'deleteUsageReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MdrDeleteUsageReportsResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Usage Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/mdrs',
    describeRoute({
      description: 'Fetch all Mdr records ',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrGetDetailResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['MDR Detail Reports'],
    }),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'id?': type('string').describe('Message uuid'),
        'direction?': type("'INBOUND' | 'OUTBOUND'").describe('Direction (inbound or outbound)'),
        'profile?': type('string').describe('Name of the profile'),
        'cld?': type('string').describe('Destination number'),
        'cli?': type('string').describe('Origination number'),
        'status?': type(
          "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
        ).describe('Message status'),
        'message_type?': type("'SMS' | 'MMS'").describe('Type of message'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/wdrs',
    describeRoute({
      description: 'Fetch all Wdr records ',
      operationId: 'getPaginatedWdrs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExternalWdrGetDetailResponseSchema) } },
          description: 'Successful',
        },
      },
      tags: ['WDR Detail Reports'],
    }),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'id?': type('string').describe('WDR uuid'),
        'mcc?': type('string').describe('Mobile country code'),
        'mnc?': type('string').describe('Mobile network code'),
        'imsi?': type('string').describe('International mobile subscriber identity'),
        'sim_group_name?': type('string').describe('Sim group name'),
        'sim_group_id?': type('string').describe('Sim group unique identifier'),
        'sim_card_id?': type('string').describe('Sim card unique identifier'),
        'phone_number?': type('string').describe('Phone number'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "Field used to order the data. If no field is specified, default value is 'created_at'",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
