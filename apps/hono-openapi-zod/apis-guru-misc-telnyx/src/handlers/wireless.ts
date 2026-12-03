import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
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
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
