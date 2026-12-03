import { Elysia, t } from 'elysia'
import {
  BoardingTokenRequestSchema,
  BoardingTokenResponseSchema,
  DefaultErrorResponseEntitySchema,
  InvalidFieldSchema,
  PaymentsAppDtoSchema,
  PaymentsAppResponseSchema,
  SubMerchantDataSchema,
} from '../../components/schemas'
import { MerchantsModel } from './model'

export const merchants = new Elysia()
  .model({
    BoardingTokenRequest: BoardingTokenRequestSchema,
    BoardingTokenResponse: BoardingTokenResponseSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    InvalidField: InvalidFieldSchema,
    PaymentsAppDto: PaymentsAppDtoSchema,
    PaymentsAppResponse: PaymentsAppResponseSchema,
    SubMerchantData: SubMerchantDataSchema,
  })
  .post('/merchants/:merchantId/generatePaymentsAppBoardingToken', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.postMerchantsMerchantIdGeneratePaymentsAppBoardingTokenParams,
    body: 'BoardingTokenRequest',
    response: {
      200: 'BoardingTokenResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments App'],
      summary: 'Create a boarding token - merchant level',
      description:
        'Creates a boarding token used to authenticate the installation of a Payments App instance on a device. The boarding token is created for the `boardingRequestToken` of the Payments App for the merchant account identified in the path. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'post-merchants-merchantId-generatePaymentsAppBoardingToken',
    },
  })
  .get('/merchants/:merchantId/paymentsApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.getMerchantsMerchantIdPaymentsAppsParams,
    query: MerchantsModel.getMerchantsMerchantIdPaymentsAppsQuery,
    response: {
      200: 'PaymentsAppResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments App'],
      summary: 'Get a list of Payments Apps - merchant level',
      description:
        'Returns the list of Payments App instances for the merchant account identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'get-merchants-merchantId-paymentsApps',
    },
  })
  .post('/merchants/:merchantId/paymentsApps/:installationId/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.postMerchantsMerchantIdPaymentsAppsInstallationIdRevokeParams,
    response: {
      200: t.Void(),
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments App'],
      summary: 'Revoke Payments App instance authentication',
      description:
        'Revokes the authentication of the Payments App instance for the `installationId` and merchant account identified in the path. This call revokes the authentication of the Payments App instance with the `installationId` identified in the path for both merchant accounts and stores.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'post-merchants-merchantId-paymentsApps-installationId-revoke',
    },
  })
  .post(
    '/merchants/:merchantId/stores/:storeId/generatePaymentsAppBoardingToken',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        MerchantsModel.postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenParams,
      body: 'BoardingTokenRequest',
      response: {
        200: 'BoardingTokenResponse',
        400: 'DefaultErrorResponseEntity',
        401: 'DefaultErrorResponseEntity',
        403: 'DefaultErrorResponseEntity',
        422: 'DefaultErrorResponseEntity',
        500: 'DefaultErrorResponseEntity',
      },
      detail: {
        tags: ['Payments App'],
        summary: 'Create a boarding token - store level',
        description:
          'Creates a boarding token used to authenticate the installation of a Payments App instance on a device. The boarding token is created for the `boardingRequestToken` of the Payments App for the store identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
        operationId: 'post-merchants-merchantId-stores-storeId-generatePaymentsAppBoardingToken',
      },
    },
  )
  .get('/merchants/:merchantId/stores/:storeId/paymentsApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.getMerchantsMerchantIdStoresStoreIdPaymentsAppsParams,
    query: MerchantsModel.getMerchantsMerchantIdStoresStoreIdPaymentsAppsQuery,
    response: {
      200: 'PaymentsAppResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments App'],
      summary: 'Get a list of Payments Apps - store level',
      description:
        'Returns the list of Payments App instances for the store identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'get-merchants-merchantId-stores-storeId-paymentsApps',
    },
  })
