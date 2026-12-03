import { Hono } from 'hono'
import {
  postIngesterV1IngesterServiceBlockMetadataHandler,
  postIngesterV1IngesterServiceFlushHandler,
  postIngesterV1IngesterServiceGetBlockStatsHandler,
  postIngesterV1IngesterServiceGetProfileStatsHandler,
  postIngesterV1IngesterServiceLabelNamesHandler,
  postIngesterV1IngesterServiceLabelValuesHandler,
  postIngesterV1IngesterServiceProfileTypesHandler,
  postIngesterV1IngesterServicePushHandler,
  postIngesterV1IngesterServiceSeriesHandler,
} from '../routes'

export const ingesterV1IngesterServiceHandler = new Hono()
  .post(
    '/ingester.v1.IngesterService/BlockMetadata',
    postIngesterV1IngesterServiceBlockMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/Flush',
    postIngesterV1IngesterServiceFlushHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/GetBlockStats',
    postIngesterV1IngesterServiceGetBlockStatsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/GetProfileStats',
    postIngesterV1IngesterServiceGetProfileStatsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/LabelNames',
    postIngesterV1IngesterServiceLabelNamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/LabelValues',
    postIngesterV1IngesterServiceLabelValuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/ProfileTypes',
    postIngesterV1IngesterServiceProfileTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/Push',
    postIngesterV1IngesterServicePushHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ingester.v1.IngesterService/Series',
    postIngesterV1IngesterServiceSeriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
