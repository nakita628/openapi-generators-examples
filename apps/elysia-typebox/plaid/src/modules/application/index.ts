import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  ApplicationSchema,
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
  ApplicationIDSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { ApplicationModel } from './model'

export const application = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    Application: ApplicationSchema,
    ApplicationGetRequest: ApplicationGetRequestSchema,
    ApplicationGetResponse: ApplicationGetResponseSchema,
    ApplicationID: ApplicationIDSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/application/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationGetRequest',
    response: { 200: 'ApplicationGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve information about a Plaid application',
      description:
        'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
      operationId: 'applicationGet',
    },
  })
