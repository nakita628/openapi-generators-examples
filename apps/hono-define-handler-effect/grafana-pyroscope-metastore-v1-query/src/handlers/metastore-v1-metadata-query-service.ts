import { Hono } from 'hono'
import {
  postMetastoreV1MetadataQueryServiceQueryMetadataHandler,
  postMetastoreV1MetadataQueryServiceQueryMetadataLabelsHandler,
} from '../routes'

export const metastoreV1MetadataQueryServiceHandler = new Hono()
  .post(
    '/metastore.v1.MetadataQueryService/QueryMetadata',
    postMetastoreV1MetadataQueryServiceQueryMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
    postMetastoreV1MetadataQueryServiceQueryMetadataLabelsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
