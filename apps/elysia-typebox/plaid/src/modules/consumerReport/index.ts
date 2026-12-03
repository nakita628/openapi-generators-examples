import { Elysia, t } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  ConsumerReportPDFGetRequestSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  UserTokenSchema,
} from '../../components/schemas'
import { ConsumerReportModel } from './model'

export const consumerReport = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    ConsumerReportPDFGetRequest: ConsumerReportPDFGetRequestSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    UserToken: UserTokenSchema,
  })
  .post('/consumer_report/pdf/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConsumerReportPDFGetRequest',
    response: { 200: t.Void(), default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve PDF Reports',
      description:
        'Retrieves all existing CRB Bank Income and Base reports for the consumer in PDF format.\n\nResponse is PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.',
      operationId: 'consumerReportPdfGet',
    },
  })
