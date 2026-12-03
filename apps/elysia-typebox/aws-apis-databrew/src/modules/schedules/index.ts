import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateScheduleResponseSchema,
  CreatedBySchema,
  CronExpressionSchema,
  DateSchema,
  DeleteScheduleResponseSchema,
  DescribeScheduleResponseSchema,
  JobNameSchema,
  JobNameListSchema,
  LastModifiedBySchema,
  ListSchedulesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ScheduleSchema,
  ScheduleListSchema,
  ScheduleNameSchema,
  ServiceQuotaExceededExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  UpdateScheduleResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateScheduleResponse: CreateScheduleResponseSchema,
    CreatedBy: CreatedBySchema,
    CronExpression: CronExpressionSchema,
    Date: DateSchema,
    DeleteScheduleResponse: DeleteScheduleResponseSchema,
    DescribeScheduleResponse: DescribeScheduleResponseSchema,
    JobName: JobNameSchema,
    JobNameList: JobNameListSchema,
    LastModifiedBy: LastModifiedBySchema,
    ListSchedulesResponse: ListSchedulesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Schedule: ScheduleSchema,
    ScheduleList: ScheduleListSchema,
    ScheduleName: ScheduleNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    UpdateScheduleResponse: UpdateScheduleResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/schedules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.ListSchedulesQuery,
    headers: SchedulesModel.ListSchedulesHeaders,
    response: { 200: 'ListSchedulesResponse', 480: 'ValidationException' },
    detail: {
      tags: [],
      description: 'Lists the DataBrew schedules that are defined.',
      operationId: 'ListSchedules',
    },
  })
  .post('/schedules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SchedulesModel.CreateScheduleHeaders,
    body: SchedulesModel.CreateScheduleBody,
    response: {
      200: 'CreateScheduleResponse',
      480: 'ConflictException',
      481: 'ServiceQuotaExceededException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and time, or at regular intervals.',
      operationId: 'CreateSchedule',
    },
  })
  .get('/schedules/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.DescribeScheduleParams,
    headers: SchedulesModel.DescribeScheduleHeaders,
    response: {
      200: 'DescribeScheduleResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Returns the definition of a specific DataBrew schedule.',
      operationId: 'DescribeSchedule',
    },
  })
  .put('/schedules/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.UpdateScheduleParams,
    headers: SchedulesModel.UpdateScheduleHeaders,
    body: SchedulesModel.UpdateScheduleBody,
    response: {
      200: 'UpdateScheduleResponse',
      480: 'ResourceNotFoundException',
      481: 'ServiceQuotaExceededException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Modifies the definition of an existing DataBrew schedule.',
      operationId: 'UpdateSchedule',
    },
  })
  .delete('/schedules/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.DeleteScheduleParams,
    headers: SchedulesModel.DeleteScheduleHeaders,
    response: {
      200: 'DeleteScheduleResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified DataBrew schedule.',
      operationId: 'DeleteSchedule',
    },
  })
