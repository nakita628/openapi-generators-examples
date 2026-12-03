import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1BlockStatsSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  TypesV1BlockCompactionSchema,
  TypesV1BlockInfoSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelPairSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
  TypesV1LabelsSchema,
  TypesV1ProfileTypeSchema,
} from '../../components/schemas'
import { StoregatewayV1StoregatewayserviceModel } from './model'

export const storegatewayV1Storegatewayservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    IngesterV1BlockMetadataRequest: IngesterV1BlockMetadataRequestSchema,
    IngesterV1BlockMetadataResponse: IngesterV1BlockMetadataResponseSchema,
    IngesterV1BlockStats: IngesterV1BlockStatsSchema,
    IngesterV1GetBlockStatsRequest: IngesterV1GetBlockStatsRequestSchema,
    IngesterV1GetBlockStatsResponse: IngesterV1GetBlockStatsResponseSchema,
    IngesterV1ProfileTypesRequest: IngesterV1ProfileTypesRequestSchema,
    IngesterV1ProfileTypesResponse: IngesterV1ProfileTypesResponseSchema,
    IngesterV1SeriesRequest: IngesterV1SeriesRequestSchema,
    IngesterV1SeriesResponse: IngesterV1SeriesResponseSchema,
    TypesV1BlockCompaction: TypesV1BlockCompactionSchema,
    TypesV1BlockInfo: TypesV1BlockInfoSchema,
    TypesV1LabelNamesRequest: TypesV1LabelNamesRequestSchema,
    TypesV1LabelNamesResponse: TypesV1LabelNamesResponseSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
    TypesV1LabelValuesRequest: TypesV1LabelValuesRequestSchema,
    TypesV1LabelValuesResponse: TypesV1LabelValuesResponseSchema,
    TypesV1Labels: TypesV1LabelsSchema,
    TypesV1ProfileType: TypesV1ProfileTypeSchema,
  })
  .post('/storegateway.v1.StoreGatewayService/BlockMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      StoregatewayV1StoregatewayserviceModel.storegatewayV1StoreGatewayServiceBlockMetadataHeaders,
    body: 'IngesterV1BlockMetadataRequest',
    response: { 200: 'IngesterV1BlockMetadataResponse', default: 'ConnectError' },
    detail: {
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'BlockMetadata',
      operationId: 'storegateway.v1.StoreGatewayService.BlockMetadata',
    },
  })
  .post('/storegateway.v1.StoreGatewayService/GetBlockStats', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      StoregatewayV1StoregatewayserviceModel.storegatewayV1StoreGatewayServiceGetBlockStatsHeaders,
    body: 'IngesterV1GetBlockStatsRequest',
    response: { 200: 'IngesterV1GetBlockStatsResponse', default: 'ConnectError' },
    detail: {
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'GetBlockStats',
      operationId: 'storegateway.v1.StoreGatewayService.GetBlockStats',
    },
  })
  .post('/storegateway.v1.StoreGatewayService/LabelNames', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      StoregatewayV1StoregatewayserviceModel.storegatewayV1StoreGatewayServiceLabelNamesHeaders,
    body: 'TypesV1LabelNamesRequest',
    response: { 200: 'TypesV1LabelNamesResponse', default: 'ConnectError' },
    detail: {
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'LabelNames',
      operationId: 'storegateway.v1.StoreGatewayService.LabelNames',
    },
  })
  .post('/storegateway.v1.StoreGatewayService/LabelValues', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      StoregatewayV1StoregatewayserviceModel.storegatewayV1StoreGatewayServiceLabelValuesHeaders,
    body: 'TypesV1LabelValuesRequest',
    response: { 200: 'TypesV1LabelValuesResponse', default: 'ConnectError' },
    detail: {
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'LabelValues',
      operationId: 'storegateway.v1.StoreGatewayService.LabelValues',
    },
  })
  .post('/storegateway.v1.StoreGatewayService/ProfileTypes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      StoregatewayV1StoregatewayserviceModel.storegatewayV1StoreGatewayServiceProfileTypesHeaders,
    body: 'IngesterV1ProfileTypesRequest',
    response: { 200: 'IngesterV1ProfileTypesResponse', default: 'ConnectError' },
    detail: {
      tags: ['storegateway.v1.StoreGatewayService'],
      summary:
        'Deprecated: ProfileType call is deprecated in the store components  TODO: Remove this call in release v1.4',
      description:
        'Deprecated: ProfileType call is deprecated in the store components\n TODO: Remove this call in release v1.4',
      operationId: 'storegateway.v1.StoreGatewayService.ProfileTypes',
    },
  })
  .post('/storegateway.v1.StoreGatewayService/Series', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StoregatewayV1StoregatewayserviceModel.storegatewayV1StoreGatewayServiceSeriesHeaders,
    body: 'IngesterV1SeriesRequest',
    response: { 200: 'IngesterV1SeriesResponse', default: 'ConnectError' },
    detail: {
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'Series',
      operationId: 'storegateway.v1.StoreGatewayService.Series',
    },
  })
