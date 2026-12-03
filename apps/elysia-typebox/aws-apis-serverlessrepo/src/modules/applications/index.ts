import { Elysia, t } from 'elysia'
import {
  ApplicationDependencySummarySchema,
  ApplicationPolicyStatementSchema,
  ApplicationSummarySchema,
  BadRequestExceptionSchema,
  CapabilitySchema,
  ConflictExceptionSchema,
  CreateApplicationResponseSchema,
  CreateApplicationVersionResponseSchema,
  CreateCloudFormationChangeSetResponseSchema,
  CreateCloudFormationTemplateResponseSchema,
  ForbiddenExceptionSchema,
  GetApplicationPolicyResponseSchema,
  GetApplicationResponseSchema,
  GetCloudFormationTemplateResponseSchema,
  InternalServerErrorExceptionSchema,
  ListApplicationDependenciesResponseSchema,
  ListApplicationVersionsResponseSchema,
  ListApplicationsResponseSchema,
  NotFoundExceptionSchema,
  ParameterDefinitionSchema,
  ParameterValueSchema,
  PutApplicationPolicyResponseSchema,
  RollbackTriggerSchema,
  StatusSchema,
  TagSchema,
  TooManyRequestsExceptionSchema,
  UpdateApplicationResponseSchema,
  VersionSchema,
  VersionSummarySchema,
  BooleanSchema,
  IntegerSchema,
  ListOfApplicationDependencySummarySchema,
  ListOfApplicationPolicyStatementSchema,
  ListOfApplicationSummarySchema,
  ListOfCapabilitySchema,
  ListOfParameterDefinitionSchema,
  ListOfRollbackTriggerSchema,
  ListOfVersionSummarySchema,
  ListOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({
    ApplicationDependencySummary: ApplicationDependencySummarySchema,
    ApplicationPolicyStatement: ApplicationPolicyStatementSchema,
    ApplicationSummary: ApplicationSummarySchema,
    BadRequestException: BadRequestExceptionSchema,
    Capability: CapabilitySchema,
    ConflictException: ConflictExceptionSchema,
    CreateApplicationResponse: CreateApplicationResponseSchema,
    CreateApplicationVersionResponse: CreateApplicationVersionResponseSchema,
    CreateCloudFormationChangeSetResponse: CreateCloudFormationChangeSetResponseSchema,
    CreateCloudFormationTemplateResponse: CreateCloudFormationTemplateResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetApplicationPolicyResponse: GetApplicationPolicyResponseSchema,
    GetApplicationResponse: GetApplicationResponseSchema,
    GetCloudFormationTemplateResponse: GetCloudFormationTemplateResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListApplicationDependenciesResponse: ListApplicationDependenciesResponseSchema,
    ListApplicationVersionsResponse: ListApplicationVersionsResponseSchema,
    ListApplicationsResponse: ListApplicationsResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    ParameterDefinition: ParameterDefinitionSchema,
    ParameterValue: ParameterValueSchema,
    PutApplicationPolicyResponse: PutApplicationPolicyResponseSchema,
    RollbackTrigger: RollbackTriggerSchema,
    Status: StatusSchema,
    Tag: TagSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateApplicationResponse: UpdateApplicationResponseSchema,
    Version: VersionSchema,
    VersionSummary: VersionSummarySchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    ListOfApplicationDependencySummary: ListOfApplicationDependencySummarySchema,
    ListOfApplicationPolicyStatement: ListOfApplicationPolicyStatementSchema,
    ListOfApplicationSummary: ListOfApplicationSummarySchema,
    ListOfCapability: ListOfCapabilitySchema,
    ListOfParameterDefinition: ListOfParameterDefinitionSchema,
    ListOfRollbackTrigger: ListOfRollbackTriggerSchema,
    ListOfVersionSummary: ListOfVersionSummarySchema,
    ListOfString: ListOfStringSchema,
    String: StringSchema,
  })
  .get('/applications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApplicationsModel.ListApplicationsQuery,
    headers: ApplicationsModel.ListApplicationsHeaders,
    response: {
      200: 'ListApplicationsResponse',
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
      483: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Lists applications owned by the requester.',
      operationId: 'ListApplications',
    },
  })
  .post('/applications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApplicationsModel.CreateApplicationHeaders,
    body: ApplicationsModel.CreateApplicationBody,
    response: {
      201: 'CreateApplicationResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
      483: 'ConflictException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description:
        'Creates an application, optionally including an AWS SAM file to create the first application version in the same call.',
      operationId: 'CreateApplication',
    },
  })
  .put(
    '/applications/:applicationId/versions/:semanticVersion',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.CreateApplicationVersionParams,
      headers: ApplicationsModel.CreateApplicationVersionHeaders,
      body: ApplicationsModel.CreateApplicationVersionBody,
      response: {
        201: 'CreateApplicationVersionResponse',
        480: 'TooManyRequestsException',
        481: 'BadRequestException',
        482: 'InternalServerErrorException',
        483: 'ConflictException',
        484: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description: 'Creates an application version.',
        operationId: 'CreateApplicationVersion',
      },
    },
  )
  .post('/applications/:applicationId/changesets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.CreateCloudFormationChangeSetParams,
    headers: ApplicationsModel.CreateCloudFormationChangeSetHeaders,
    body: ApplicationsModel.CreateCloudFormationChangeSetBody,
    response: {
      201: 'CreateCloudFormationChangeSetResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
      483: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Creates an AWS CloudFormation change set for the given application.',
      operationId: 'CreateCloudFormationChangeSet',
    },
  })
  .post('/applications/:applicationId/templates', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.CreateCloudFormationTemplateParams,
    headers: ApplicationsModel.CreateCloudFormationTemplateHeaders,
    body: ApplicationsModel.CreateCloudFormationTemplateBody,
    response: {
      201: 'CreateCloudFormationTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Creates an AWS CloudFormation template.',
      operationId: 'CreateCloudFormationTemplate',
    },
  })
  .get('/applications/:applicationId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetApplicationParams,
    query: ApplicationsModel.GetApplicationQuery,
    headers: ApplicationsModel.GetApplicationHeaders,
    response: {
      200: 'GetApplicationResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Gets the specified application.',
      operationId: 'GetApplication',
    },
  })
  .delete('/applications/:applicationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.DeleteApplicationParams,
    headers: ApplicationsModel.DeleteApplicationHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'TooManyRequestsException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified application.',
      operationId: 'DeleteApplication',
    },
  })
  .patch('/applications/:applicationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.UpdateApplicationParams,
    headers: ApplicationsModel.UpdateApplicationHeaders,
    body: ApplicationsModel.UpdateApplicationBody,
    response: {
      200: 'UpdateApplicationResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'TooManyRequestsException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified application.',
      operationId: 'UpdateApplication',
    },
  })
  .get('/applications/:applicationId/policy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetApplicationPolicyParams,
    headers: ApplicationsModel.GetApplicationPolicyHeaders,
    response: {
      200: 'GetApplicationPolicyResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the policy for the application.',
      operationId: 'GetApplicationPolicy',
    },
  })
  .put('/applications/:applicationId/policy', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.PutApplicationPolicyParams,
    headers: ApplicationsModel.PutApplicationPolicyHeaders,
    body: ApplicationsModel.PutApplicationPolicyBody,
    response: {
      200: 'PutApplicationPolicyResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description:
        'Sets the permission policy for an application. For the list of actions supported for this operation, see\n <a href="https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions">Application \n Permissions</a>\n .',
      operationId: 'PutApplicationPolicy',
    },
  })
  .get('/applications/:applicationId/templates/:templateId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetCloudFormationTemplateParams,
    headers: ApplicationsModel.GetCloudFormationTemplateHeaders,
    response: {
      200: 'GetCloudFormationTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Gets the specified AWS CloudFormation template.',
      operationId: 'GetCloudFormationTemplate',
    },
  })
  .get('/applications/:applicationId/dependencies', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListApplicationDependenciesParams,
    query: ApplicationsModel.ListApplicationDependenciesQuery,
    headers: ApplicationsModel.ListApplicationDependenciesHeaders,
    response: {
      200: 'ListApplicationDependenciesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the list of applications nested in the containing application.',
      operationId: 'ListApplicationDependencies',
    },
  })
  .get('/applications/:applicationId/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListApplicationVersionsParams,
    query: ApplicationsModel.ListApplicationVersionsQuery,
    headers: ApplicationsModel.ListApplicationVersionsHeaders,
    response: {
      200: 'ListApplicationVersionsResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Lists versions for the specified application.',
      operationId: 'ListApplicationVersions',
    },
  })
  .post('/applications/:applicationId/unshare', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.UnshareApplicationParams,
    headers: ApplicationsModel.UnshareApplicationHeaders,
    body: ApplicationsModel.UnshareApplicationBody,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description:
        "<p>Unshares an application from an AWS Organization.</p><p>This operation can be called only from the organization's master account.</p>",
      operationId: 'UnshareApplication',
    },
  })
