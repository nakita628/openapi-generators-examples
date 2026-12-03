import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WdrReportRequestSchema,
  CreateWdrReportResponseResponse,
  DeleteWdrReportResponseResponse,
  GenericErrorResponseResponse,
  GetWdrReportResponseResponse,
  GetWdrReportsResponseResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
} from '../components'

export const wirelessHandler = new Hono()
  .get(
    '/wireless/detail_records_reports',
    describeRoute({
      description: 'Returns the WDR Reports that match the given parameters.',
      operationId: 'getWdrReports',
      responses: { '200': GetWdrReportsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get all Wireless Detail Records (WDRs) Reports',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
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
    '/wireless/detail_records_reports',
    describeRoute({
      description:
        'Asynchronously create a report containing Wireless Detail Records (WDRs) for the SIM cards that consumed wireless data in the given time period.\n',
      operationId: 'createWdrReport',
      responses: {
        '201': CreateWdrReportResponseResponse,
        '422': UnprocessableEntityResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a Wireless Detail Records (WDRs) Report',
      tags: ['Reporting'],
    }),
    validator('json', WdrReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/detail_records_reports/:id',
    describeRoute({
      description: 'Returns one specific WDR report',
      operationId: 'getWdrReport',
      responses: {
        '200': GetWdrReportResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get a Wireless Detail Record (WDR) Report',
      tags: ['Reporting'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/detail_records_reports/:id',
    describeRoute({
      description: 'Deletes one specific WDR report',
      operationId: 'deleteWdrReport',
      responses: {
        '200': DeleteWdrReportResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a Wireless Detail Record (WDR) Report',
      tags: ['Reporting'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
