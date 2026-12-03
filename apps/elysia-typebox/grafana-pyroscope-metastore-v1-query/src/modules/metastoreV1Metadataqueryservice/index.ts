import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  MetastoreV1BlockMetaSchema,
  MetastoreV1DatasetSchema,
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataLabelsResponseSchema,
  MetastoreV1QueryMetadataRequestSchema,
  MetastoreV1QueryMetadataResponseSchema,
  TypesV1LabelPairSchema,
  TypesV1LabelsSchema,
} from '../../components/schemas'
import { MetastoreV1MetadataqueryserviceModel } from './model'

export const metastoreV1Metadataqueryservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    MetastoreV1BlockMeta: MetastoreV1BlockMetaSchema,
    MetastoreV1Dataset: MetastoreV1DatasetSchema,
    MetastoreV1QueryMetadataLabelsRequest: MetastoreV1QueryMetadataLabelsRequestSchema,
    MetastoreV1QueryMetadataLabelsResponse: MetastoreV1QueryMetadataLabelsResponseSchema,
    MetastoreV1QueryMetadataRequest: MetastoreV1QueryMetadataRequestSchema,
    MetastoreV1QueryMetadataResponse: MetastoreV1QueryMetadataResponseSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
    TypesV1Labels: TypesV1LabelsSchema,
  })
  .post('/metastore.v1.MetadataQueryService/QueryMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      MetastoreV1MetadataqueryserviceModel.metastoreV1MetadataQueryServiceQueryMetadataHeaders,
    body: 'MetastoreV1QueryMetadataRequest',
    response: { 200: 'MetastoreV1QueryMetadataResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.MetadataQueryService'],
      summary: 'QueryMetadata',
      operationId: 'metastore.v1.MetadataQueryService.QueryMetadata',
    },
  })
  .post('/metastore.v1.MetadataQueryService/QueryMetadataLabels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      MetastoreV1MetadataqueryserviceModel.metastoreV1MetadataQueryServiceQueryMetadataLabelsHeaders,
    body: 'MetastoreV1QueryMetadataLabelsRequest',
    response: { 200: 'MetastoreV1QueryMetadataLabelsResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.MetadataQueryService'],
      summary: 'QueryMetadataLabels',
      operationId: 'metastore.v1.MetadataQueryService.QueryMetadataLabels',
    },
  })
