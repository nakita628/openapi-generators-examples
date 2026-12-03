import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
