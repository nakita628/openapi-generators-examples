import { Elysia } from 'elysia'
import {
  CommonByteCountSchema,
  CommonErrorCauseSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  CommonVersionStringSchema,
  CommonUintSchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonUpgradeStatusSchema,
  IndicesCommonUpgradeVersionStatusSchema,
} from '../../components/schemas'
import { UpgradeModel } from './model'

export const upgrade = new Elysia()
  .model({
    CommonByteCount: CommonByteCountSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonShardsOperationResponseBase: CommonShardsOperationResponseBaseSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonVersionString: CommonVersionStringSchema,
    CommonUint: CommonUintSchema,
    IndicesCommonIndexGetUpgradeStatus: IndicesCommonIndexGetUpgradeStatusSchema,
    IndicesCommonUpgradeStatus: IndicesCommonUpgradeStatusSchema,
    IndicesCommonUpgradeVersionStatus: IndicesCommonUpgradeVersionStatusSchema,
  })
  .get('/_upgrade', ({ query }) => { throw new Error('Not implemented') }, {
    query: UpgradeModel.indicesGetUpgrade0Query,
    response: { 200: 'IndicesCommonIndexGetUpgradeStatus' },
    detail: {
      tags: [],
      description: 'The `_upgrade` API is no longer useful and will be removed.',
      operationId: 'indices.get_upgrade.0',
    },
  })
  .post('/_upgrade', ({ query }) => { throw new Error('Not implemented') }, {
    query: UpgradeModel.indicesUpgrade0Query,
    response: { 200: UpgradeModel.indicesUpgrade0Response200 },
    detail: {
      tags: [],
      description: 'The `_upgrade` API is no longer useful and will be removed.',
      operationId: 'indices.upgrade.0',
    },
  })
  .get('/:alias/_upgrade', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UpgradeModel.indicesGetUpgrade1Params,
    query: UpgradeModel.indicesGetUpgrade1Query,
    response: { 200: 'IndicesCommonIndexGetUpgradeStatus' },
    detail: {
      tags: [],
      description: 'The `_upgrade` API is no longer useful and will be removed.',
      operationId: 'indices.get_upgrade.1',
    },
  })
  .post('/:alias/_upgrade', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UpgradeModel.indicesUpgrade1Params,
    query: UpgradeModel.indicesUpgrade1Query,
    response: { 200: UpgradeModel.indicesUpgrade1Response200 },
    detail: {
      tags: [],
      description: 'The `_upgrade` API is no longer useful and will be removed.',
      operationId: 'indices.upgrade.1',
    },
  })
