import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  EmployerVerificationSchema,
  EmploymentVerificationSchema,
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
  EmploymentVerificationStatusSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  PlatformIdsSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { EmploymentModel } from './model'

export const employment = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    EmployerVerification: EmployerVerificationSchema,
    EmploymentVerification: EmploymentVerificationSchema,
    EmploymentVerificationGetRequest: EmploymentVerificationGetRequestSchema,
    EmploymentVerificationGetResponse: EmploymentVerificationGetResponseSchema,
    EmploymentVerificationStatus: EmploymentVerificationStatusSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    PlatformIds: PlatformIdsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/employment/verification/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmploymentVerificationGetRequest',
    response: { 200: 'EmploymentVerificationGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "(Deprecated) Retrieve a summary of an individual's employment information",
      description:
        '`/employment/verification/get` returns a list of employments through a user payroll that was verified by an end user.\n\nThis endpoint has been deprecated; new integrations should use `/credit/employment/get` instead.',
      operationId: 'employmentVerificationGet',
    },
  })
