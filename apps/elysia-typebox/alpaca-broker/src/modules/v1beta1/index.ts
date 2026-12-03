import { Elysia, t } from 'elysia'
import {
  AcatsAccountTypeSchema,
  AcatsAssetSchema,
  AcatsCashBalanceSchema,
  AcatsContraAccountDetailsSchema,
  AcatsContraBrokerSchema,
  AcatsContraBrokerTypeSchema,
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsEquitySchema,
  AcatsErrorSchema,
  AcatsInitiateTransferDetailsSchema,
  AcatsInitiateTransferRequestSchema,
  AcatsInitiateTransferResponseSchema,
  AcatsInitiateTransferTypeSchema,
  AcatsListAssetsResponseSchema,
  AcatsListContraBrokersResponseSchema,
  AcatsListTransfersResponseSchema,
  AcatsPageTokenSchema,
  AcatsPositionSchema,
  AcatsRejectionDetailsSchema,
  AcatsSecuritiesSchema,
  AcatsStatusDetailsSchema,
  AcatsTimestampSchema,
  AcatsTransferSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferStatusSchema,
  FullTransferSchema,
  PartialTransferSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AcatsAccountType: AcatsAccountTypeSchema,
    AcatsAsset: AcatsAssetSchema,
    AcatsCashBalance: AcatsCashBalanceSchema,
    AcatsContraAccountDetails: AcatsContraAccountDetailsSchema,
    AcatsContraBroker: AcatsContraBrokerSchema,
    AcatsContraBrokerType: AcatsContraBrokerTypeSchema,
    AcatsDtccStatus: AcatsDtccStatusSchema,
    AcatsDtccTransferType: AcatsDtccTransferTypeSchema,
    AcatsEquity: AcatsEquitySchema,
    AcatsError: AcatsErrorSchema,
    AcatsInitiateTransferDetails: AcatsInitiateTransferDetailsSchema,
    AcatsInitiateTransferRequest: AcatsInitiateTransferRequestSchema,
    AcatsInitiateTransferResponse: AcatsInitiateTransferResponseSchema,
    AcatsInitiateTransferType: AcatsInitiateTransferTypeSchema,
    AcatsListAssetsResponse: AcatsListAssetsResponseSchema,
    AcatsListContraBrokersResponse: AcatsListContraBrokersResponseSchema,
    AcatsListTransfersResponse: AcatsListTransfersResponseSchema,
    AcatsPageToken: AcatsPageTokenSchema,
    AcatsPosition: AcatsPositionSchema,
    AcatsRejectionDetails: AcatsRejectionDetailsSchema,
    AcatsSecurities: AcatsSecuritiesSchema,
    AcatsStatusDetails: AcatsStatusDetailsSchema,
    AcatsTimestamp: AcatsTimestampSchema,
    AcatsTransfer: AcatsTransferSchema,
    AcatsTransferDirection: AcatsTransferDirectionSchema,
    AcatsTransferStatus: AcatsTransferStatusSchema,
    FullTransfer: FullTransferSchema,
    PartialTransfer: PartialTransferSchema,
  })
  .get('/v1beta1/acats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.listACATSTransfersQuery,
    response: {
      200: 'AcatsListTransfersResponse',
      400: 'AcatsError',
      403: 'AcatsError',
      500: 'AcatsError',
    },
    detail: {
      tags: ['ACATS'],
      summary: 'List transfers',
      description:
        'List all incoming and outgoing transfers, for all accounts. The list may include transfers not initiated using this API. The list is paginated: use the `page_token` query parameter with the value returned in the response to continue listing transfers.',
      operationId: 'listACATSTransfers',
    },
  })
  .get('/v1beta1/acats/:account_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.listACATSTransfersByAccountParams,
    query: V1beta1Model.listACATSTransfersByAccountQuery,
    response: { 200: 'AcatsListTransfersResponse', 403: 'AcatsError', 500: 'AcatsError' },
    detail: {
      tags: ['ACATS'],
      summary: 'List transfers for an account',
      description:
        'List all incoming and outgoing transfers where the account was one of the parties. The list may include transfers not initiated using this API. By default, the response includes all transfers for the account for backwards compatibility. To paginate results, provide the `limit` query parameter and use the `page_token` value returned in the response to continue listing transfers.',
      operationId: 'listACATSTransfersByAccount',
    },
  })
  .post('/v1beta1/acats/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.requestACATSTransferParams,
    body: 'AcatsInitiateTransferRequest',
    response: {
      202: 'AcatsInitiateTransferResponse',
      400: 'AcatsError',
      403: 'AcatsError',
      422: 'AcatsError',
      500: 'AcatsError',
    },
    detail: {
      tags: ['ACATS'],
      summary: 'Initiate an incoming transfer',
      description:
        'This endpoint allows you to create new incoming ACATS requests. We currently support full and partial transfer types, for US equities and cash. Note that after submitting a request, it might take some time for the transfer to show up on the other endpoints. Transfers are not immediately sent to DTCC, and will appear in the `PENDING` state initially.',
      operationId: 'requestACATSTransfer',
    },
  })
  .get('/v1beta1/acats/:account_id/:acats_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.getACATSTransferParams,
    response: { 200: 'AcatsTransfer', 403: 'AcatsError', 404: 'AcatsError', 500: 'AcatsError' },
    detail: {
      tags: ['ACATS'],
      summary: 'Get transfer details',
      description:
        'Includes the same information returned by the list transfers endpoints, but for just one transfer.',
      operationId: 'getACATSTransfer',
    },
  })
  .get('/v1beta1/acats/:account_id/:acats_id/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.listACATSAssetsParams,
    response: {
      200: 'AcatsListAssetsResponse',
      403: 'AcatsError',
      404: 'AcatsError',
      500: 'AcatsError',
    },
    detail: {
      tags: ['ACATS'],
      summary: 'List assets for a transfer',
      description:
        'Assets are only available for partial transfers and for transfers where the deliverer has already responded with the list of assets. The asset list may change as the transfer is updated by the deliverer, all the way up until the transfer settles.',
      operationId: 'listACATSAssets',
    },
  })
  .get('/v1beta1/acats/contrabrokers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AcatsListContraBrokersResponse', 403: 'AcatsError', 500: 'AcatsError' },
    detail: {
      tags: ['ACATS'],
      summary: 'List contra brokers',
      description:
        'This information is provided based on the latest ACATS Participant Master File, and contains the DTCC account numbers of valid contra brokers. Only participants that are either brokers or banks are returned. These numbers are the valid values for the `broker_number` property that is required for initiating transfers.',
      operationId: 'listACATSContraBrokers',
    },
  })
  .get('/v1beta1/logos/:symbol', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.getV1beta1LogosSymbolParams,
    query: V1beta1Model.getV1beta1LogosSymbolQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Logos'],
      summary: 'Get Logo',
      description:
        "Alpaca's Logo API serves uniform logo images for select stock and crypto symbols.\n\nNote: For Logo API pricing details, reach out to sales@alpaca.markets\n\nThe API response will return the raw image as a binary",
      operationId: 'get-v1beta1-logos-symbol',
    },
  })
