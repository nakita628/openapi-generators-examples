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
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveIDSchema,
} from '../../components/schemas'
import { CreateapplicationModel } from './model'

export const createapplication = new Elysia()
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
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    WaveID: WaveIDSchema,
  })
  .post('/CreateApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateapplicationModel.CreateApplicationHeaders,
    body: CreateapplicationModel.CreateApplicationBody,
    response: {
      201: 'Application',
      480: 'UninitializedAccountException',
      481: 'ServiceQuotaExceededException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Create application.', operationId: 'CreateApplication' },
  })
