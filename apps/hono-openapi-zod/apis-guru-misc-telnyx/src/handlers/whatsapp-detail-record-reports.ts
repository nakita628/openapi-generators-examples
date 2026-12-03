import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
