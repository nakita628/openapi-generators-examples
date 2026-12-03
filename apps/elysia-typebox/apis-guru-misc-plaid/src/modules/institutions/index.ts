import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AuthMetadataSchema,
  AuthSupportedMethodsSchema,
  CountryCodeSchema,
  HealthIncidentSchema,
  IncidentUpdateSchema,
  InstitutionSchema,
  InstitutionStatusSchema,
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdRequestOptionsSchema,
  InstitutionsGetByIdResponseSchema,
  InstitutionsGetRequestSchema,
  InstitutionsGetRequestOptionsSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchPaymentInitiationOptionsSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchRequestOptionsSchema,
  InstitutionsSearchResponseSchema,
  PaymentInitiationMaximumPaymentAmountSchema,
  PaymentInitiationMetadataSchema,
  PaymentInitiationStandingOrderMetadataSchema,
  PaymentScheduleIntervalSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductStatusSchema,
  ProductStatusBreakdownSchema,
  ProductsSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { InstitutionsModel } from './model'

export const institutions = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AuthMetadata: AuthMetadataSchema,
    AuthSupportedMethods: AuthSupportedMethodsSchema,
    CountryCode: CountryCodeSchema,
    HealthIncident: HealthIncidentSchema,
    IncidentUpdate: IncidentUpdateSchema,
    Institution: InstitutionSchema,
    InstitutionStatus: InstitutionStatusSchema,
    InstitutionsGetByIdRequest: InstitutionsGetByIdRequestSchema,
    InstitutionsGetByIdRequestOptions: InstitutionsGetByIdRequestOptionsSchema,
    InstitutionsGetByIdResponse: InstitutionsGetByIdResponseSchema,
    InstitutionsGetRequest: InstitutionsGetRequestSchema,
    InstitutionsGetRequestOptions: InstitutionsGetRequestOptionsSchema,
    InstitutionsGetResponse: InstitutionsGetResponseSchema,
    InstitutionsSearchPaymentInitiationOptions: InstitutionsSearchPaymentInitiationOptionsSchema,
    InstitutionsSearchRequest: InstitutionsSearchRequestSchema,
    InstitutionsSearchRequestOptions: InstitutionsSearchRequestOptionsSchema,
    InstitutionsSearchResponse: InstitutionsSearchResponseSchema,
    PaymentInitiationMaximumPaymentAmount: PaymentInitiationMaximumPaymentAmountSchema,
    PaymentInitiationMetadata: PaymentInitiationMetadataSchema,
    PaymentInitiationStandingOrderMetadata: PaymentInitiationStandingOrderMetadataSchema,
    PaymentScheduleInterval: PaymentScheduleIntervalSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    ProductStatus: ProductStatusSchema,
    ProductStatusBreakdown: ProductStatusBreakdownSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/institutions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InstitutionsGetRequest',
    response: { 200: 'InstitutionsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get details of all supported institutions',
      description:
        'Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution’s enabled products and a client’s enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.',
      operationId: 'institutionsGet',
    },
  })
  .post('/institutions/get_by_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InstitutionsGetByIdRequest',
    response: { 200: 'InstitutionsGetByIdResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get details of an institution',
      description:
        'Returns a JSON response containing details on a specified financial institution currently supported by Plaid.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
      operationId: 'institutionsGetById',
    },
  })
  .post('/institutions/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InstitutionsSearchRequest',
    response: { 200: 'InstitutionsSearchResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Search institutions',
      description:
        'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
      operationId: 'institutionsSearch',
    },
  })
