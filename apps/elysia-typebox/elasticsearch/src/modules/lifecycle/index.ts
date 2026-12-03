import { Elysia } from 'elysia'
import {
  TypesByteSizeSchema,
  TypesDataStreamNameSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesDurationLargeSchema,
  TypesDurationValueUnitMillisSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndexNameSchema,
  TypesUnitMillisSchema,
  IndicesTypesDataStreamLifecycleSchema,
  IndicesTypesDataStreamLifecycleRolloverConditionsSchema,
  IndicesTypesDataStreamLifecycleWithRolloverSchema,
  IndicesTypesDownsamplingRoundSchema,
  IndicesTypesRetentionSourceSchema,
  IndicesTypesSamplingMethodSchema,
  IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
} from '../../components/schemas'
import { LifecycleModel } from './model'

export const lifecycle = new Elysia()
  .model({
    TypesByteSize: TypesByteSizeSchema,
    TypesDataStreamName: TypesDataStreamNameSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesDuration: TypesDurationSchema,
    TypesDurationLarge: TypesDurationLargeSchema,
    TypesDurationValueUnitMillis: TypesDurationValueUnitMillisSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    IndicesTypesDataStreamLifecycle: IndicesTypesDataStreamLifecycleSchema,
    IndicesTypesDataStreamLifecycleRolloverConditions:
      IndicesTypesDataStreamLifecycleRolloverConditionsSchema,
    IndicesTypesDataStreamLifecycleWithRollover: IndicesTypesDataStreamLifecycleWithRolloverSchema,
    IndicesTypesDownsamplingRound: IndicesTypesDownsamplingRoundSchema,
    IndicesTypesRetentionSource: IndicesTypesRetentionSourceSchema,
    IndicesTypesSamplingMethod: IndicesTypesSamplingMethodSchema,
    IndicesExplainDataLifecycleDataStreamLifecycleExplain:
      IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
    IndicesGetDataLifecycleStatsDataStreamStats: IndicesGetDataLifecycleStatsDataStreamStatsSchema,
  })
  .get('/:alias/_lifecycle/explain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.indicesExplainDataLifecycleParams,
    query: LifecycleModel.indicesExplainDataLifecycleQuery,
    response: { 200: LifecycleModel.indicesExplainDataLifecycleResponse200 },
    detail: {
      tags: ['data stream'],
      summary: 'Get the status for a data stream lifecycle',
      description:
        "Get information about an index or data stream's current data stream lifecycle status, such as time since index creation, time since rollover, the lifecycle configuration managing the index, or any errors encountered during lifecycle execution.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
      operationId: 'indices-explain-data-lifecycle',
    },
  })
  .get('/_lifecycle/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: LifecycleModel.indicesGetDataLifecycleStatsResponse200 },
    detail: {
      tags: ['data stream'],
      summary: 'Get data stream lifecycle stats',
      description:
        'Get statistics about the data streams that are managed by a data stream lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'indices-get-data-lifecycle-stats',
    },
  })
