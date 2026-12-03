import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  ConflictExceptionSchema,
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
import { ArchivewaveModel } from './model'

export const archivewave = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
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
  .post('/ArchiveWave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ArchivewaveModel.ArchiveWaveHeaders,
    body: ArchivewaveModel.ArchiveWaveBody,
    response: {
      200: 'Wave',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Archive wave.', operationId: 'ArchiveWave' },
  })
