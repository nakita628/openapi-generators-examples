import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        aggregation_type: z
          .enum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'])
          .meta({ examples: ['no_aggregation'] }),
        product_breakdown: z
          .enum(['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'])
          .meta({ examples: ['no_breakdown'] }),
        connections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({ examples: [1234567890123] }),
            ),
          )
          .meta({ examples: [1234567890123] })
          .exactOptional(),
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        aggregation_type: z
          .enum(['NO_AGGREGATION', 'PROFILE', 'TAGS'])
          .meta({ examples: ['profile'] }),
        profiles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['My profile'] })),
          )
          .meta({ examples: ['My profile'] })
          .exactOptional(),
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
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        id: z
          .string()
          .meta({ description: 'Message uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        direction: z
          .enum(['INBOUND', 'OUTBOUND'])
          .meta({ description: 'Direction (inbound or outbound)', examples: ['INBOUND'] })
          .exactOptional(),
        profile: z
          .string()
          .meta({ description: 'Name of the profile', examples: ['My profile'] })
          .exactOptional(),
        cld: z
          .string()
          .meta({ description: 'Destination number', examples: ['+15551237654'] })
          .exactOptional(),
        cli: z
          .string()
          .meta({ description: 'Origination number', examples: ['+15551237654'] })
          .exactOptional(),
        status: z
          .enum([
            'GW_TIMEOUT',
            'DELIVERED',
            'DLR_UNCONFIRMED',
            'DLR_TIMEOUT',
            'RECEIVED',
            'GW_REJECT',
            'FAILED',
          ])
          .meta({ description: 'Message status', examples: ['DELIVERED'] })
          .exactOptional(),
        message_type: z
          .enum(['SMS', 'MMS'])
          .meta({ description: 'Type of message', examples: ['SMS'] })
          .exactOptional(),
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
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2021-05-01T00:00:00Z'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2021-06-01T00:00:00Z'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'WDR uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        mcc: z
          .string()
          .meta({ description: 'Mobile country code', examples: ['204'] })
          .exactOptional(),
        mnc: z
          .string()
          .meta({ description: 'Mobile network code', examples: ['01'] })
          .exactOptional(),
        imsi: z
          .string()
          .meta({ description: 'International mobile subscriber identity', examples: ['123456'] })
          .exactOptional(),
        sim_group_name: z
          .string()
          .meta({ description: 'Sim group name', examples: ['sim name'] })
          .exactOptional(),
        sim_group_id: z
          .string()
          .meta({
            description: 'Sim group unique identifier',
            examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
          })
          .exactOptional(),
        sim_card_id: z
          .string()
          .meta({
            description: 'Sim card unique identifier',
            examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
          })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Phone number', examples: ['+12345678910'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
