import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AddressDataSchema,
  AddressDataNullableSchema,
  EmployerSchema,
  EmployersSearchRequestSchema,
  EmployersSearchResponseSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { EmployersModel } from './model'

export const employers = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AddressData: AddressDataSchema,
    AddressDataNullable: AddressDataNullableSchema,
    Employer: EmployerSchema,
    EmployersSearchRequest: EmployersSearchRequestSchema,
    EmployersSearchResponse: EmployersSearchResponseSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/employers/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmployersSearchRequest',
    response: { 200: 'EmployersSearchResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Search employer database',
      description:
        "`/employers/search` allows you the ability to search Plaid's database of known employers, for use with Deposit Switch. You can use this endpoint to look up a user's employer in order to confirm that they are supported. Users with non-supported employers can then be routed out of the Deposit Switch flow.\n\nThe data in the employer database is currently limited. As the Deposit Switch and Income products progress through their respective beta periods, more employers are being regularly added. Because the employer database is frequently updated, we recommend that you do not cache or store data from this endpoint for more than a day.",
      operationId: 'employersSearch',
    },
  })
