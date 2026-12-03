import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  MetastoreV1AddBlockRequestSchema,
  MetastoreV1AddBlockResponseSchema,
  MetastoreV1BlockListSchema,
  MetastoreV1BlockMetaSchema,
  MetastoreV1DatasetSchema,
  MetastoreV1GetBlockMetadataRequestSchema,
  MetastoreV1GetBlockMetadataResponseSchema,
} from '../../components/schemas'
import { MetastoreV1IndexserviceModel } from './model'

export const metastoreV1Indexservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    MetastoreV1AddBlockRequest: MetastoreV1AddBlockRequestSchema,
    MetastoreV1AddBlockResponse: MetastoreV1AddBlockResponseSchema,
    MetastoreV1BlockList: MetastoreV1BlockListSchema,
    MetastoreV1BlockMeta: MetastoreV1BlockMetaSchema,
    MetastoreV1Dataset: MetastoreV1DatasetSchema,
    MetastoreV1GetBlockMetadataRequest: MetastoreV1GetBlockMetadataRequestSchema,
    MetastoreV1GetBlockMetadataResponse: MetastoreV1GetBlockMetadataResponseSchema,
  })
  .post('/metastore.v1.IndexService/AddBlock', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetastoreV1IndexserviceModel.metastoreV1IndexServiceAddBlockHeaders,
    body: 'MetastoreV1AddBlockRequest',
    response: { 200: 'MetastoreV1AddBlockResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.IndexService'],
      summary: 'AddBlock',
      operationId: 'metastore.v1.IndexService.AddBlock',
    },
  })
  .post('/metastore.v1.IndexService/GetBlockMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetastoreV1IndexserviceModel.metastoreV1IndexServiceGetBlockMetadataHeaders,
    body: 'MetastoreV1GetBlockMetadataRequest',
    response: { 200: 'MetastoreV1GetBlockMetadataResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.IndexService'],
      summary: 'GetBlockMetadata',
      operationId: 'metastore.v1.IndexService.GetBlockMetadata',
    },
  })
