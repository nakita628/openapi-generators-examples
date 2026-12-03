import { Hono } from 'hono'
import {
  postStoregatewayV1StoreGatewayServiceBlockMetadataHandler,
  postStoregatewayV1StoreGatewayServiceGetBlockStatsHandler,
  postStoregatewayV1StoreGatewayServiceLabelNamesHandler,
  postStoregatewayV1StoreGatewayServiceLabelValuesHandler,
  postStoregatewayV1StoreGatewayServiceProfileTypesHandler,
  postStoregatewayV1StoreGatewayServiceSeriesHandler,
} from '../routes'

export const storegatewayV1StoreGatewayServiceHandler = new Hono()
  .post(
    '/storegateway.v1.StoreGatewayService/BlockMetadata',
    postStoregatewayV1StoreGatewayServiceBlockMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storegateway.v1.StoreGatewayService/GetBlockStats',
    postStoregatewayV1StoreGatewayServiceGetBlockStatsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storegateway.v1.StoreGatewayService/LabelNames',
    postStoregatewayV1StoreGatewayServiceLabelNamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storegateway.v1.StoreGatewayService/LabelValues',
    postStoregatewayV1StoreGatewayServiceLabelValuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storegateway.v1.StoreGatewayService/ProfileTypes',
    postStoregatewayV1StoreGatewayServiceProfileTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storegateway.v1.StoreGatewayService/Series',
    postStoregatewayV1StoreGatewayServiceSeriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
