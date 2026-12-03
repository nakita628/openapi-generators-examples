import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  PlaidErrorSchema,
  ConsumerReportPDFGetRequestSchema,
  ConsumerReportPDFGetResponseSchema,
} from '../components'

export const consumerReportHandler = new Hono().post(
  '/consumer_report/pdf/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'Retrieve PDF Reports',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/pdf': { schema: resolver(ConsumerReportPDFGetResponseSchema) } },
      },
      default: {
        description: 'Error response',
        content: { 'application/json': { schema: resolver(PlaidErrorSchema) } },
      },
    },
    operationId: 'consumerReportPdfGet',
    externalDocs: { url: '/none/' },
    description:
      'Retrieves all existing CRB Bank Income and Base reports for the consumer in PDF format.\n\nResponse is PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.',
  }),
  validator('json', ConsumerReportPDFGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
