import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  ISO8601DatetimeStringSchema,
  ListWavesResponseSchema,
  PaginationTokenSchema,
  PositiveIntegerSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveSchema,
  WaveAggregatedStatusSchema,
  WaveDescriptionSchema,
  WaveHealthStatusSchema,
  WaveIDSchema,
  WaveIDsFilterSchema,
  WaveNameSchema,
  WaveProgressStatusSchema,
  WavesListSchema,
} from '../../components/schemas'
import { ListwavesModel } from './model'

export const listwaves = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    ListWavesResponse: ListWavesResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    Wave: WaveSchema,
    WaveAggregatedStatus: WaveAggregatedStatusSchema,
    WaveDescription: WaveDescriptionSchema,
    WaveHealthStatus: WaveHealthStatusSchema,
    WaveID: WaveIDSchema,
    WaveIDsFilter: WaveIDsFilterSchema,
    WaveName: WaveNameSchema,
    WaveProgressStatus: WaveProgressStatusSchema,
    WavesList: WavesListSchema,
  })
  .post('/ListWaves', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListwavesModel.ListWavesQuery,
    headers: ListwavesModel.ListWavesHeaders,
    body: ListwavesModel.ListWavesBody,
    response: { 200: 'ListWavesResponse', 480: 'UninitializedAccountException' },
    detail: {
      tags: [],
      description: 'Retrieves all waves or multiple waves by ID.',
      operationId: 'ListWaves',
    },
  })
