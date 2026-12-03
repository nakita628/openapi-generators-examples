import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  ISO8601DatetimeStringSchema,
  PositiveIntegerSchema,
  ResourceNotFoundExceptionSchema,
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
import { UpdatewaveModel } from './model'

export const updatewave = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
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
  .post('/UpdateWave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatewaveModel.UpdateWaveHeaders,
    body: UpdatewaveModel.UpdateWaveBody,
    response: {
      200: 'Wave',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Update wave.', operationId: 'UpdateWave' },
  })
