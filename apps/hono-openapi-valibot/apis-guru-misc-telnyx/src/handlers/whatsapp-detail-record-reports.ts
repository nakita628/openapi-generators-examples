import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
} from '../components'

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    describeRoute({
      description:
        'Fetch all previous requests for WhatsApp detail reports. WhatsApp detail reports are reports for pulling all WhatsApp records. ',
      operationId: 'getRequests',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(WhatsAppGetAllDetailReportResponseSchema) },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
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
    '/whatsapp_detail_record_reports',
    describeRoute({
      description:
        'Submit a request for new WhatsApp detail report. WhatsApp detail report pulls all raw WhatsApp data according to defined filters.',
      operationId: 'submitRequest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WhatsAppDetailReportResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    validator('json', WhatsAppReportsReqSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp_detail_record_reports/:id',
    describeRoute({
      description: 'Fetch single whatsapp detail report by id.',
      operationId: 'getRequest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WhatsAppDetailReportResponseSchema) } },
          description: 'Successful',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Resource not found',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_detail_record_reports/:id',
    describeRoute({
      description: 'Delete generated WhatsApp detail report by id',
      operationId: 'deleteRequest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WhatsAppDetailReportResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
