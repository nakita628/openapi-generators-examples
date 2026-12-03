import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommitteeReports2Schema,
  CommitteeReportsNumberSchema,
  CommitteeReportsTextSchema,
} from '../components'

export const committeeReportHandler = new Hono()
  .get(
    '/committee-report',
    describeRoute({
      operationId: 'getCommitteeReports',
      tags: ['committee-report'],
      summary: 'Returns the list of committee reports.',
      description: 'Returns the list of committee reports.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeReports2Schema) },
            'application/xml': { schema: resolver(CommitteeReports2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        conference: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-report/:congress',
    describeRoute({
      operationId: 'getCommitteeReportByCongress',
      tags: ['committee-report'],
      summary: 'Returns the list of committee reports filtered by specified congress.',
      description: 'Returns the list of committee reports filtered by specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeReports2Schema) },
            'application/xml': { schema: resolver(CommitteeReports2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        conference: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-report/:congress/:reportType',
    describeRoute({
      operationId: 'getCommitteeReportsByCongressAndType',
      tags: ['committee-report'],
      summary:
        'Returns the list of committee reports filtered by specified congress and report type.',
      description:
        'Returns the list of committee reports filtered by specified congress and report type.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeReports2Schema) },
            'application/xml': { schema: resolver(CommitteeReports2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
        reportType: z.enum(['hrpt', 'srpt', 'erpt']),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        conference: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-report/:congress/:reportType/:reportNumber',
    describeRoute({
      operationId: 'getCommitteeReportByCongressTypeAndNumber',
      tags: ['committee-report'],
      summary: 'Returns detailed information for a specified committee report.',
      description: 'Returns detailed information for a specified committee report.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeReportsNumberSchema) },
            'application/xml': { schema: resolver(CommitteeReportsNumberSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
        reportType: z.enum(['hrpt', 'srpt', 'erpt']),
        reportNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ format: z.enum(['xml', 'json']).default('xml').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-report/:congress/:reportType/:reportNumber/text',
    describeRoute({
      operationId: 'getCommitteeReportText',
      tags: ['committee-report'],
      summary: 'Returns the list of texts for a specified committee report.',
      description: 'Returns the list of texts for a specified committee report.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeReportsTextSchema) },
            'application/xml': { schema: resolver(CommitteeReportsTextSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
        reportType: z.enum(['hrpt', 'srpt', 'erpt']),
        reportNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
