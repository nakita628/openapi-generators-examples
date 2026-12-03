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
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveIDSchema,
} from '../../components/schemas'
import { UpdateapplicationModel } from './model'

export const updateapplication = new Elysia()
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
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    WaveID: WaveIDSchema,
  })
  .post('/UpdateApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateapplicationModel.UpdateApplicationHeaders,
    body: UpdateapplicationModel.UpdateApplicationBody,
    response: {
      200: 'Application',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Update application.', operationId: 'UpdateApplication' },
  })
