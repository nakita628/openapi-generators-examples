import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1BlockStatsSchema,
  IngesterV1FlushRequestSchema,
  IngesterV1FlushResponseSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  PushV1PushRequestSchema,
  PushV1PushResponseSchema,
  PushV1RawProfileSeriesSchema,
  PushV1RawSampleSchema,
  TypesV1BlockCompactionSchema,
  TypesV1BlockInfoSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelPairSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
  TypesV1LabelsSchema,
  TypesV1ProfileAnnotationSchema,
  TypesV1ProfileTypeSchema,
} from '../../components/schemas'
import { IngesterV1IngesterserviceModel } from './model'

export const ingesterV1Ingesterservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    IngesterV1BlockMetadataRequest: IngesterV1BlockMetadataRequestSchema,
    IngesterV1BlockMetadataResponse: IngesterV1BlockMetadataResponseSchema,
    IngesterV1BlockStats: IngesterV1BlockStatsSchema,
    IngesterV1FlushRequest: IngesterV1FlushRequestSchema,
    IngesterV1FlushResponse: IngesterV1FlushResponseSchema,
    IngesterV1GetBlockStatsRequest: IngesterV1GetBlockStatsRequestSchema,
    IngesterV1GetBlockStatsResponse: IngesterV1GetBlockStatsResponseSchema,
    IngesterV1ProfileTypesRequest: IngesterV1ProfileTypesRequestSchema,
    IngesterV1ProfileTypesResponse: IngesterV1ProfileTypesResponseSchema,
    IngesterV1SeriesRequest: IngesterV1SeriesRequestSchema,
    IngesterV1SeriesResponse: IngesterV1SeriesResponseSchema,
    PushV1PushRequest: PushV1PushRequestSchema,
    PushV1PushResponse: PushV1PushResponseSchema,
    PushV1RawProfileSeries: PushV1RawProfileSeriesSchema,
    PushV1RawSample: PushV1RawSampleSchema,
    TypesV1BlockCompaction: TypesV1BlockCompactionSchema,
    TypesV1BlockInfo: TypesV1BlockInfoSchema,
    TypesV1GetProfileStatsRequest: TypesV1GetProfileStatsRequestSchema,
    TypesV1GetProfileStatsResponse: TypesV1GetProfileStatsResponseSchema,
    TypesV1LabelNamesRequest: TypesV1LabelNamesRequestSchema,
    TypesV1LabelNamesResponse: TypesV1LabelNamesResponseSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
    TypesV1LabelValuesRequest: TypesV1LabelValuesRequestSchema,
    TypesV1LabelValuesResponse: TypesV1LabelValuesResponseSchema,
    TypesV1Labels: TypesV1LabelsSchema,
    TypesV1ProfileAnnotation: TypesV1ProfileAnnotationSchema,
    TypesV1ProfileType: TypesV1ProfileTypeSchema,
  })
  .post('/ingester.v1.IngesterService/BlockMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceBlockMetadataHeaders,
    body: 'IngesterV1BlockMetadataRequest',
    response: { 200: 'IngesterV1BlockMetadataResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'BlockMetadata',
      operationId: 'ingester.v1.IngesterService.BlockMetadata',
    },
  })
  .post('/ingester.v1.IngesterService/Flush', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceFlushHeaders,
    body: 'IngesterV1FlushRequest',
    response: { 200: 'IngesterV1FlushResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'Flush',
      operationId: 'ingester.v1.IngesterService.Flush',
    },
  })
  .post('/ingester.v1.IngesterService/GetBlockStats', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceGetBlockStatsHeaders,
    body: 'IngesterV1GetBlockStatsRequest',
    response: { 200: 'IngesterV1GetBlockStatsResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'GetBlockStats',
      operationId: 'ingester.v1.IngesterService.GetBlockStats',
    },
  })
  .post('/ingester.v1.IngesterService/GetProfileStats', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceGetProfileStatsHeaders,
    body: 'TypesV1GetProfileStatsRequest',
    response: { 200: 'TypesV1GetProfileStatsResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'GetProfileStats returns profile stats for the current tenant.',
      description: 'GetProfileStats returns profile stats for the current tenant.',
      operationId: 'ingester.v1.IngesterService.GetProfileStats',
    },
  })
  .post('/ingester.v1.IngesterService/LabelNames', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceLabelNamesHeaders,
    body: 'TypesV1LabelNamesRequest',
    response: { 200: 'TypesV1LabelNamesResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'LabelNames',
      operationId: 'ingester.v1.IngesterService.LabelNames',
    },
  })
  .post('/ingester.v1.IngesterService/LabelValues', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceLabelValuesHeaders,
    body: 'TypesV1LabelValuesRequest',
    response: { 200: 'TypesV1LabelValuesResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'LabelValues',
      operationId: 'ingester.v1.IngesterService.LabelValues',
    },
  })
  .post('/ingester.v1.IngesterService/ProfileTypes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceProfileTypesHeaders,
    body: 'IngesterV1ProfileTypesRequest',
    response: { 200: 'IngesterV1ProfileTypesResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary:
        'Deprecated: ProfileType call is deprecated in the store components  TODO: Remove this call in release v1.4',
      description:
        'Deprecated: ProfileType call is deprecated in the store components\n TODO: Remove this call in release v1.4',
      operationId: 'ingester.v1.IngesterService.ProfileTypes',
    },
  })
  .post('/ingester.v1.IngesterService/Push', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServicePushHeaders,
    body: 'PushV1PushRequest',
    response: { 200: 'PushV1PushResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'Push',
      operationId: 'ingester.v1.IngesterService.Push',
    },
  })
  .post('/ingester.v1.IngesterService/Series', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IngesterV1IngesterserviceModel.ingesterV1IngesterServiceSeriesHeaders,
    body: 'IngesterV1SeriesRequest',
    response: { 200: 'IngesterV1SeriesResponse', default: 'ConnectError' },
    detail: {
      tags: ['ingester.v1.IngesterService'],
      summary: 'Series',
      operationId: 'ingester.v1.IngesterService.Series',
    },
  })
