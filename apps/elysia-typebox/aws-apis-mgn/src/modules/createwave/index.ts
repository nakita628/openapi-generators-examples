import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  ISO8601DatetimeStringSchema,
  PositiveIntegerSchema,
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
import { CreatewaveModel } from './model'

export const createwave = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PositiveInteger: PositiveIntegerSchema,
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
  .post('/CreateWave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatewaveModel.CreateWaveHeaders,
    body: CreatewaveModel.CreateWaveBody,
    response: {
      201: 'Wave',
      480: 'UninitializedAccountException',
      481: 'ServiceQuotaExceededException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Create wave.', operationId: 'CreateWave' },
  })
