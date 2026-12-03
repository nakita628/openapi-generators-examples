import { Elysia } from 'elysia'
import {
  ARNSchema,
  ApplicationSchema,
  ApplicationAggregatedStatusSchema,
  ApplicationDescriptionSchema,
  ApplicationHealthStatusSchema,
  ApplicationIDSchema,
  ApplicationIDsFilterSchema,
  ApplicationNameSchema,
  ApplicationProgressStatusSchema,
  ApplicationsListSchema,
  BooleanSchema,
  ISO8601DatetimeStringSchema,
  ListApplicationsResponseSchema,
  PaginationTokenSchema,
  PositiveIntegerSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  WaveIDSchema,
  WaveIDsFilterSchema,
} from '../../components/schemas'
import { ListapplicationsModel } from './model'

export const listapplications = new Elysia()
  .model({
    ARN: ARNSchema,
    Application: ApplicationSchema,
    ApplicationAggregatedStatus: ApplicationAggregatedStatusSchema,
    ApplicationDescription: ApplicationDescriptionSchema,
    ApplicationHealthStatus: ApplicationHealthStatusSchema,
    ApplicationID: ApplicationIDSchema,
    ApplicationIDsFilter: ApplicationIDsFilterSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationProgressStatus: ApplicationProgressStatusSchema,
    ApplicationsList: ApplicationsListSchema,
    Boolean: BooleanSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    ListApplicationsResponse: ListApplicationsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    WaveID: WaveIDSchema,
    WaveIDsFilter: WaveIDsFilterSchema,
  })
  .post('/ListApplications', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListapplicationsModel.ListApplicationsQuery,
    headers: ListapplicationsModel.ListApplicationsHeaders,
    body: ListapplicationsModel.ListApplicationsBody,
    response: { 200: 'ListApplicationsResponse', 480: 'UninitializedAccountException' },
    detail: {
      tags: [],
      description: 'Retrieves all applications or multiple applications by ID.',
      operationId: 'ListApplications',
    },
  })
