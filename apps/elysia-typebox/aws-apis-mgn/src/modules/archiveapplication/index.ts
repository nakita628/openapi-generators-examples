import { Elysia } from 'elysia'
import {
  ARNSchema,
  ApplicationSchema,
  ApplicationAggregatedStatusSchema,
  ApplicationDescriptionSchema,
  ApplicationHealthStatusSchema,
  ApplicationIDSchema,
  ApplicationNameSchema,
  ApplicationProgressStatusSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  ISO8601DatetimeStringSchema,
  PositiveIntegerSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveIDSchema,
} from '../../components/schemas'
import { ArchiveapplicationModel } from './model'

export const archiveapplication = new Elysia()
  .model({
    ARN: ARNSchema,
    Application: ApplicationSchema,
    ApplicationAggregatedStatus: ApplicationAggregatedStatusSchema,
    ApplicationDescription: ApplicationDescriptionSchema,
    ApplicationHealthStatus: ApplicationHealthStatusSchema,
    ApplicationID: ApplicationIDSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationProgressStatus: ApplicationProgressStatusSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    WaveID: WaveIDSchema,
  })
  .post('/ArchiveApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ArchiveapplicationModel.ArchiveApplicationHeaders,
    body: ArchiveapplicationModel.ArchiveApplicationBody,
    response: {
      200: 'Application',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Archive application.', operationId: 'ArchiveApplication' },
  })
