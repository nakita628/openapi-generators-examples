import { Elysia } from 'elysia'
import {
  ApplicationStateSchema,
  ApplicationSummariesSchema,
  ApplicationSummarySchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateApplicationResponseSchema,
  DeleteApplicationResponseSchema,
  DescribeApplicationResponseSchema,
  DescriptionSchema,
  ErrorMessageSchema,
  IdSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListApplicationsResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SsoClientIdSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateApplicationResponseSchema,
  UrlSchema,
} from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({
    ApplicationState: ApplicationStateSchema,
    ApplicationSummaries: ApplicationSummariesSchema,
    ApplicationSummary: ApplicationSummarySchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateApplicationResponse: CreateApplicationResponseSchema,
    DeleteApplicationResponse: DeleteApplicationResponseSchema,
    DescribeApplicationResponse: DescribeApplicationResponseSchema,
    Description: DescriptionSchema,
    ErrorMessage: ErrorMessageSchema,
    Id: IdSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListApplicationsResponse: ListApplicationsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsoClientId: SsoClientIdSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateApplicationResponse: UpdateApplicationResponseSchema,
    Url: UrlSchema,
  })
  .get('/applications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApplicationsModel.ListApplicationsQuery,
    headers: ApplicationsModel.ListApplicationsHeaders,
    response: {
      200: 'ListApplicationsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of Fleet Hub for AWS IoT Device Management web applications for the current account.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      operationId: 'ListApplications',
    },
  })
  .post('/applications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApplicationsModel.CreateApplicationHeaders,
    body: ApplicationsModel.CreateApplicationBody,
    response: {
      201: 'CreateApplicationResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a Fleet Hub for AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      operationId: 'CreateApplication',
    },
  })
  .get('/applications/:applicationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.DescribeApplicationParams,
    headers: ApplicationsModel.DescribeApplicationHeaders,
    response: {
      200: 'DescribeApplicationResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a Fleet Hub for AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      operationId: 'DescribeApplication',
    },
  })
  .delete('/applications/:applicationId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.DeleteApplicationParams,
    query: ApplicationsModel.DeleteApplicationQuery,
    headers: ApplicationsModel.DeleteApplicationHeaders,
    response: {
      204: 'DeleteApplicationResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a Fleet Hub for AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      operationId: 'DeleteApplication',
    },
  })
  .patch('/applications/:applicationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.UpdateApplicationParams,
    headers: ApplicationsModel.UpdateApplicationHeaders,
    body: ApplicationsModel.UpdateApplicationBody,
    response: {
      202: 'UpdateApplicationResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ConflictException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates information about a Fleet Hub for a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      operationId: 'UpdateApplication',
    },
  })
