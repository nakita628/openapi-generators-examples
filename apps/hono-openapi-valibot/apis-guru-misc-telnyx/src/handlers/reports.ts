import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        aggregation_type: v.pipe(
          v.picklist(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP']),
          v.metadata({ examples: ['no_aggregation'] }),
        ),
        product_breakdown: v.pipe(
          v.picklist([
            'NO_BREAKDOWN',
            'DID_VS_TOLL_FREE',
            'COUNTRY',
            'DID_VS_TOLL_FREE_PER_COUNTRY',
          ]),
          v.metadata({ examples: ['no_breakdown'] }),
        ),
        connections: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.metadata({ examples: [1234567890123] }),
                ),
              ),
            ),
            v.metadata({ examples: [1234567890123] }),
          ),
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        aggregation_type: v.pipe(
          v.picklist(['NO_AGGREGATION', 'PROFILE', 'TAGS']),
          v.metadata({ examples: ['profile'] }),
        ),
        profiles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: ['My profile'] }))),
            ),
            v.metadata({ examples: ['My profile'] }),
          ),
        ),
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
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          id: v.pipe(
            v.string(),
            v.description('Message uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
          direction: v.pipe(
            v.picklist(['INBOUND', 'OUTBOUND']),
            v.description('Direction (inbound or outbound)'),
            v.metadata({ examples: ['INBOUND'] }),
          ),
          profile: v.pipe(
            v.string(),
            v.description('Name of the profile'),
            v.metadata({ examples: ['My profile'] }),
          ),
          cld: v.pipe(
            v.string(),
            v.description('Destination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
          cli: v.pipe(
            v.string(),
            v.description('Origination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
          status: v.pipe(
            v.picklist([
              'GW_TIMEOUT',
              'DELIVERED',
              'DLR_UNCONFIRMED',
              'DLR_TIMEOUT',
              'RECEIVED',
              'GW_REJECT',
              'FAILED',
            ]),
            v.description('Message status'),
            v.metadata({ examples: ['DELIVERED'] }),
          ),
          message_type: v.pipe(
            v.picklist(['SMS', 'MMS']),
            v.description('Type of message'),
            v.metadata({ examples: ['SMS'] }),
          ),
        }),
      ),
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
      v.object({
        start_date: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2021-05-01T00:00:00Z'] })),
        ),
        end_date: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2021-06-01T00:00:00Z'] })),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('WDR uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
        ),
        mcc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile country code'),
            v.metadata({ examples: ['204'] }),
          ),
        ),
        mnc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile network code'),
            v.metadata({ examples: ['01'] }),
          ),
        ),
        imsi: v.optional(
          v.pipe(
            v.string(),
            v.description('International mobile subscriber identity'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        sim_group_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim group name'),
            v.metadata({ examples: ['sim name'] }),
          ),
        ),
        sim_group_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim group unique identifier'),
            v.metadata({ examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'] }),
          ),
        ),
        sim_card_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim card unique identifier'),
            v.metadata({ examples: ['877f80a6-e5b2-4687-9a04-88076265720f'] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number'),
            v.metadata({ examples: ['+12345678910'] }),
          ),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            ),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
