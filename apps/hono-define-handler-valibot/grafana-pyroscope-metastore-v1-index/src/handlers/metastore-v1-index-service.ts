import { Hono } from 'hono'
import {
  postMetastoreV1IndexServiceAddBlockHandler,
  postMetastoreV1IndexServiceGetBlockMetadataHandler,
} from '../routes'

export const metastoreV1IndexServiceHandler = new Hono()
  .post(
    '/metastore.v1.IndexService/AddBlock',
    postMetastoreV1IndexServiceAddBlockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metastore.v1.IndexService/GetBlockMetadata',
    postMetastoreV1IndexServiceGetBlockMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
