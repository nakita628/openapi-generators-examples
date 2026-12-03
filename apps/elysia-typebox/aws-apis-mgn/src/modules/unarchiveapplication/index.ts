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
  ISO8601DatetimeStringSchema,
  PositiveIntegerSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveIDSchema,
} from '../../components/schemas'
import { UnarchiveapplicationModel } from './model'

export const unarchiveapplication = new Elysia()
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
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    WaveID: WaveIDSchema,
  })
  .post('/UnarchiveApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnarchiveapplicationModel.UnarchiveApplicationHeaders,
    body: UnarchiveapplicationModel.UnarchiveApplicationBody,
    response: {
      200: 'Application',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description: 'Unarchive application.',
      operationId: 'UnarchiveApplication',
    },
  })
