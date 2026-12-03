import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  ISO8601DatetimeStringSchema,
  PositiveIntegerSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveSchema,
  WaveAggregatedStatusSchema,
  WaveDescriptionSchema,
  WaveHealthStatusSchema,
  WaveIDSchema,
  WaveNameSchema,
  WaveProgressStatusSchema,
} from '../../components/schemas'
import { UnarchivewaveModel } from './model'

export const unarchivewave = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    Wave: WaveSchema,
    WaveAggregatedStatus: WaveAggregatedStatusSchema,
    WaveDescription: WaveDescriptionSchema,
    WaveHealthStatus: WaveHealthStatusSchema,
    WaveID: WaveIDSchema,
    WaveName: WaveNameSchema,
    WaveProgressStatus: WaveProgressStatusSchema,
  })
  .post('/UnarchiveWave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnarchivewaveModel.UnarchiveWaveHeaders,
    body: UnarchivewaveModel.UnarchiveWaveBody,
    response: {
      200: 'Wave',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
    },
    detail: { tags: [], description: 'Unarchive wave.', operationId: 'UnarchiveWave' },
  })
