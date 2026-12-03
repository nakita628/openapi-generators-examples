import { Elysia } from 'elysia'
import {
  CountSchema,
  CreationDateSchema,
  DescribeThingRegistrationTaskResponseSchema,
  ErrorMessageSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LastModifiedDateSchema,
  ListThingRegistrationTaskReportsResponseSchema,
  ListThingRegistrationTasksResponseSchema,
  NextTokenSchema,
  PercentageSchema,
  RegistryS3BucketNameSchema,
  RegistryS3KeyNameSchema,
  ReportTypeSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3FileUrlSchema,
  S3FileUrlListSchema,
  StartThingRegistrationTaskResponseSchema,
  StatusSchema,
  StopThingRegistrationTaskResponseSchema,
  TaskIdSchema,
  TaskIdListSchema,
  TemplateBodySchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ThingRegistrationTasksModel } from './model'

export const thingRegistrationTasks = new Elysia()
  .model({
    Count: CountSchema,
    CreationDate: CreationDateSchema,
    DescribeThingRegistrationTaskResponse: DescribeThingRegistrationTaskResponseSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    ListThingRegistrationTaskReportsResponse: ListThingRegistrationTaskReportsResponseSchema,
    ListThingRegistrationTasksResponse: ListThingRegistrationTasksResponseSchema,
    NextToken: NextTokenSchema,
    Percentage: PercentageSchema,
    RegistryS3BucketName: RegistryS3BucketNameSchema,
    RegistryS3KeyName: RegistryS3KeyNameSchema,
    ReportType: ReportTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3FileUrl: S3FileUrlSchema,
    S3FileUrlList: S3FileUrlListSchema,
    StartThingRegistrationTaskResponse: StartThingRegistrationTaskResponseSchema,
    Status: StatusSchema,
    StopThingRegistrationTaskResponse: StopThingRegistrationTaskResponseSchema,
    TaskId: TaskIdSchema,
    TaskIdList: TaskIdListSchema,
    TemplateBody: TemplateBodySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/thing-registration-tasks/:taskId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ThingRegistrationTasksModel.DescribeThingRegistrationTaskParams,
    headers: ThingRegistrationTasksModel.DescribeThingRegistrationTaskHeaders,
    response: {
      200: 'DescribeThingRegistrationTaskResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'InternalFailureException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingRegistrationTask</a> action.</p>',
      operationId: 'DescribeThingRegistrationTask',
    },
  })
  .get('/thing-registration-tasks/:taskId/reports#reportType', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ThingRegistrationTasksModel.ListThingRegistrationTaskReportsParams,
    query: ThingRegistrationTasksModel.ListThingRegistrationTaskReportsQuery,
    headers: ThingRegistrationTasksModel.ListThingRegistrationTaskReportsHeaders,
    response: {
      200: 'ListThingRegistrationTaskReportsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Information about the thing registration tasks.',
      operationId: 'ListThingRegistrationTaskReports',
    },
  })
  .get('/thing-registration-tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ThingRegistrationTasksModel.ListThingRegistrationTasksQuery,
    headers: ThingRegistrationTasksModel.ListThingRegistrationTasksHeaders,
    response: {
      200: 'ListThingRegistrationTasksResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>List bulk thing provisioning tasks.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingRegistrationTasks</a> action.</p>',
      operationId: 'ListThingRegistrationTasks',
    },
  })
  .post('/thing-registration-tasks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ThingRegistrationTasksModel.StartThingRegistrationTaskHeaders,
    body: ThingRegistrationTasksModel.StartThingRegistrationTaskBody,
    response: {
      200: 'StartThingRegistrationTaskResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartThingRegistrationTask</a> action.</p>',
      operationId: 'StartThingRegistrationTask',
    },
  })
  .put('/thing-registration-tasks/:taskId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ThingRegistrationTasksModel.StopThingRegistrationTaskParams,
    headers: ThingRegistrationTasksModel.StopThingRegistrationTaskHeaders,
    response: {
      200: 'StopThingRegistrationTaskResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'InternalFailureException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StopThingRegistrationTask</a> action.</p>',
      operationId: 'StopThingRegistrationTask',
    },
  })
