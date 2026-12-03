import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerCreateResponseSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerEnableResponseSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerGetResponseSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
  PartnerCustomerOAuthInstitutionsGetResponseSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerRemoveResponseSchema,
  PartnerEndCustomerSchema,
  PartnerEndCustomerAddressSchema,
  PartnerEndCustomerAssetsUnderManagementSchema,
  PartnerEndCustomerBillingContactSchema,
  PartnerEndCustomerCustomerSupportInfoSchema,
  PartnerEndCustomerFlowdownStatusSchema,
  PartnerEndCustomerOAuthInstitutionSchema,
  PartnerEndCustomerOAuthInstitutionApplicationStatusSchema,
  PartnerEndCustomerOAuthInstitutionEnvironmentsSchema,
  PartnerEndCustomerQuestionnaireStatusSchema,
  PartnerEndCustomerSecretsSchema,
  PartnerEndCustomerStatusSchema,
  PartnerEndCustomerTechnicalContactSchema,
  PartnerEndCustomerWithSecretsSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductsSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { PartnerModel } from './model'

export const partner = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    PartnerCustomerCreateRequest: PartnerCustomerCreateRequestSchema,
    PartnerCustomerCreateResponse: PartnerCustomerCreateResponseSchema,
    PartnerCustomerEnableRequest: PartnerCustomerEnableRequestSchema,
    PartnerCustomerEnableResponse: PartnerCustomerEnableResponseSchema,
    PartnerCustomerGetRequest: PartnerCustomerGetRequestSchema,
    PartnerCustomerGetResponse: PartnerCustomerGetResponseSchema,
    PartnerCustomerOAuthInstitutionsGetRequest: PartnerCustomerOAuthInstitutionsGetRequestSchema,
    PartnerCustomerOAuthInstitutionsGetResponse: PartnerCustomerOAuthInstitutionsGetResponseSchema,
    PartnerCustomerRemoveRequest: PartnerCustomerRemoveRequestSchema,
    PartnerCustomerRemoveResponse: PartnerCustomerRemoveResponseSchema,
    PartnerEndCustomer: PartnerEndCustomerSchema,
    PartnerEndCustomerAddress: PartnerEndCustomerAddressSchema,
    PartnerEndCustomerAssetsUnderManagement: PartnerEndCustomerAssetsUnderManagementSchema,
    PartnerEndCustomerBillingContact: PartnerEndCustomerBillingContactSchema,
    PartnerEndCustomerCustomerSupportInfo: PartnerEndCustomerCustomerSupportInfoSchema,
    PartnerEndCustomerFlowdownStatus: PartnerEndCustomerFlowdownStatusSchema,
    PartnerEndCustomerOAuthInstitution: PartnerEndCustomerOAuthInstitutionSchema,
    PartnerEndCustomerOAuthInstitutionApplicationStatus:
      PartnerEndCustomerOAuthInstitutionApplicationStatusSchema,
    PartnerEndCustomerOAuthInstitutionEnvironments:
      PartnerEndCustomerOAuthInstitutionEnvironmentsSchema,
    PartnerEndCustomerQuestionnaireStatus: PartnerEndCustomerQuestionnaireStatusSchema,
    PartnerEndCustomerSecrets: PartnerEndCustomerSecretsSchema,
    PartnerEndCustomerStatus: PartnerEndCustomerStatusSchema,
    PartnerEndCustomerTechnicalContact: PartnerEndCustomerTechnicalContactSchema,
    PartnerEndCustomerWithSecrets: PartnerEndCustomerWithSecretsSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/partner/customer/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerCustomerCreateRequest',
    response: { 200: 'PartnerCustomerCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Creates a new end customer for a Plaid reseller.',
      description:
        'The `/partner/customer/create` endpoint is used by reseller partners to create end customers. To create end customers, it should be called in the Production environment only, even when creating Sandbox API keys. If called in the Sandbox environment, it will return a sample response, but no customer will be created and the API keys will not be valid.',
      operationId: 'partnerCustomerCreate',
    },
  })
  .post('/partner/customer/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerCustomerGetRequest',
    response: { 200: 'PartnerCustomerGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Returns a Plaid reseller's end customer.",
      description:
        'The `/partner/customer/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
      operationId: 'partnerCustomerGet',
    },
  })
  .post('/partner/customer/enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerCustomerEnableRequest',
    response: { 200: 'PartnerCustomerEnableResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      description:
        'The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
      operationId: 'partnerCustomerEnable',
    },
  })
  .post('/partner/customer/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerCustomerRemoveRequest',
    response: { 200: 'PartnerCustomerRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Removes a Plaid reseller's end customer.",
      description:
        'The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in full Production.',
      operationId: 'partnerCustomerRemove',
    },
  })
  .post('/partner/customer/oauth_institutions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerCustomerOAuthInstitutionsGetRequest',
    response: { 200: 'PartnerCustomerOAuthInstitutionsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Returns OAuth-institution registration information for a given end customer.',
      description:
        'The `/partner/customer/oauth_institutions/get` endpoint is used by reseller partners to retrieve OAuth-institution registration information about a single end customer. To learn how to set up a webhook to listen to status update events, visit the [reseller documentation](https://plaid.com/docs/account/resellers/#enabling-end-customers).',
      operationId: 'partnerCustomerOauthInstitutionsGet',
    },
  })
