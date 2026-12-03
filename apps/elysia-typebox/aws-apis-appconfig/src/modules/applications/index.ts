import { Elysia, t } from 'elysia'
import {
  ActionInvocationSchema,
  ActionInvocationsSchema,
  ApplicationSchema,
  ApplicationListSchema,
  ApplicationsSchema,
  AppliedExtensionSchema,
  AppliedExtensionsSchema,
  ArnSchema,
  BadRequestExceptionSchema,
  BlobSchema,
  ConfigurationProfileSchema,
  ConfigurationProfileSummarySchema,
  ConfigurationProfileSummaryListSchema,
  ConfigurationProfileTypeSchema,
  ConfigurationProfilesSchema,
  ConflictExceptionSchema,
  DeploymentSchema,
  DeploymentEventSchema,
  DeploymentEventTypeSchema,
  DeploymentEventsSchema,
  DeploymentListSchema,
  DeploymentStateSchema,
  DeploymentSummarySchema,
  DeploymentsSchema,
  DescriptionSchema,
  EnvironmentSchema,
  EnvironmentListSchema,
  EnvironmentStateSchema,
  EnvironmentsSchema,
  GrowthTypeSchema,
  HostedConfigurationVersionSchema,
  HostedConfigurationVersionSummarySchema,
  HostedConfigurationVersionSummaryListSchema,
  HostedConfigurationVersionsSchema,
  IdSchema,
  IdentifierSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  Iso8601DateTimeSchema,
  LongNameSchema,
  MinutesBetween0And24HoursSchema,
  MonitorSchema,
  MonitorListSchema,
  NameSchema,
  NextTokenSchema,
  ParameterValueMapSchema,
  PayloadTooLargeExceptionSchema,
  PercentageSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  StringWithLengthBetween0And32768Schema,
  StringWithLengthBetween1And2048Schema,
  StringWithLengthBetween1And255Schema,
  TagValueSchema,
  TriggeredBySchema,
  UriSchema,
  ValidatorSchema,
  ValidatorListSchema,
  ValidatorTypeSchema,
  ValidatorTypeListSchema,
  VersionSchema,
  VersionLabelSchema,
} from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({
    ActionInvocation: ActionInvocationSchema,
    ActionInvocations: ActionInvocationsSchema,
    Application: ApplicationSchema,
    ApplicationList: ApplicationListSchema,
    Applications: ApplicationsSchema,
    AppliedExtension: AppliedExtensionSchema,
    AppliedExtensions: AppliedExtensionsSchema,
    Arn: ArnSchema,
    BadRequestException: BadRequestExceptionSchema,
    Blob: BlobSchema,
    ConfigurationProfile: ConfigurationProfileSchema,
    ConfigurationProfileSummary: ConfigurationProfileSummarySchema,
    ConfigurationProfileSummaryList: ConfigurationProfileSummaryListSchema,
    ConfigurationProfileType: ConfigurationProfileTypeSchema,
    ConfigurationProfiles: ConfigurationProfilesSchema,
    ConflictException: ConflictExceptionSchema,
    Deployment: DeploymentSchema,
    DeploymentEvent: DeploymentEventSchema,
    DeploymentEventType: DeploymentEventTypeSchema,
    DeploymentEvents: DeploymentEventsSchema,
    DeploymentList: DeploymentListSchema,
    DeploymentState: DeploymentStateSchema,
    DeploymentSummary: DeploymentSummarySchema,
    Deployments: DeploymentsSchema,
    Description: DescriptionSchema,
    Environment: EnvironmentSchema,
    EnvironmentList: EnvironmentListSchema,
    EnvironmentState: EnvironmentStateSchema,
    Environments: EnvironmentsSchema,
    GrowthType: GrowthTypeSchema,
    HostedConfigurationVersion: HostedConfigurationVersionSchema,
    HostedConfigurationVersionSummary: HostedConfigurationVersionSummarySchema,
    HostedConfigurationVersionSummaryList: HostedConfigurationVersionSummaryListSchema,
    HostedConfigurationVersions: HostedConfigurationVersionsSchema,
    Id: IdSchema,
    Identifier: IdentifierSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    Iso8601DateTime: Iso8601DateTimeSchema,
    LongName: LongNameSchema,
    MinutesBetween0And24Hours: MinutesBetween0And24HoursSchema,
    Monitor: MonitorSchema,
    MonitorList: MonitorListSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ParameterValueMap: ParameterValueMapSchema,
    PayloadTooLargeException: PayloadTooLargeExceptionSchema,
    Percentage: PercentageSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    StringWithLengthBetween0And32768: StringWithLengthBetween0And32768Schema,
    StringWithLengthBetween1And2048: StringWithLengthBetween1And2048Schema,
    StringWithLengthBetween1And255: StringWithLengthBetween1And255Schema,
    TagValue: TagValueSchema,
    TriggeredBy: TriggeredBySchema,
    Uri: UriSchema,
    Validator: ValidatorSchema,
    ValidatorList: ValidatorListSchema,
    ValidatorType: ValidatorTypeSchema,
    ValidatorTypeList: ValidatorTypeListSchema,
    Version: VersionSchema,
    VersionLabel: VersionLabelSchema,
  })
  .get('/applications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApplicationsModel.ListApplicationsQuery,
    headers: ApplicationsModel.ListApplicationsHeaders,
    response: { 200: 'Applications', 480: 'InternalServerException', 481: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Lists all applications in your Amazon Web Services account.',
      operationId: 'ListApplications',
    },
  })
  .post('/applications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApplicationsModel.CreateApplicationHeaders,
    body: ApplicationsModel.CreateApplicationBody,
    response: { 201: 'Application', 480: 'BadRequestException', 481: 'InternalServerException' },
    detail: {
      tags: [],
      description:
        'Creates an application. In AppConfig, an application is simply an organizational construct like a folder. This organizational construct has a relationship with some unit of executable code. For example, you could create an application called MyMobileApp to organize and manage configuration data for a mobile application installed by your users.',
      operationId: 'CreateApplication',
    },
  })
  .get('/applications/:ApplicationId/configurationprofiles', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListConfigurationProfilesParams,
    query: ApplicationsModel.ListConfigurationProfilesQuery,
    headers: ApplicationsModel.ListConfigurationProfilesHeaders,
    response: {
      200: 'ConfigurationProfiles',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists the configuration profiles for an application.',
      operationId: 'ListConfigurationProfiles',
    },
  })
  .post('/applications/:ApplicationId/configurationprofiles', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.CreateConfigurationProfileParams,
    headers: ApplicationsModel.CreateConfigurationProfileHeaders,
    body: ApplicationsModel.CreateConfigurationProfileBody,
    response: {
      201: 'ConfigurationProfile',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a configuration profile, which is information that enables AppConfig to access the configuration source. Valid configuration sources include the following:</p> <ul> <li> <p>Configuration data in YAML, JSON, and other formats stored in the AppConfig hosted configuration store</p> </li> <li> <p>Configuration data stored as objects in an Amazon Simple Storage Service (Amazon S3) bucket</p> </li> <li> <p>Pipelines stored in CodePipeline</p> </li> <li> <p>Secrets stored in Secrets Manager</p> </li> <li> <p>Standard and secure string parameters stored in Amazon Web Services Systems Manager Parameter Store</p> </li> <li> <p>Configuration data in SSM documents stored in the Systems Manager document store</p> </li> </ul> <p>A configuration profile includes the following information:</p> <ul> <li> <p>The URI location of the configuration data.</p> </li> <li> <p>The Identity and Access Management (IAM) role that provides access to the configuration data.</p> </li> <li> <p>A validator for the configuration data. Available validators include either a JSON Schema or an Amazon Web Services Lambda function.</p> </li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile.html">Create a Configuration and a Configuration Profile</a> in the <i>AppConfig User Guide</i>.</p>',
      operationId: 'CreateConfigurationProfile',
    },
  })
  .get('/applications/:ApplicationId/environments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListEnvironmentsParams,
    query: ApplicationsModel.ListEnvironmentsQuery,
    headers: ApplicationsModel.ListEnvironmentsHeaders,
    response: {
      200: 'Environments',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists the environments for an application.',
      operationId: 'ListEnvironments',
    },
  })
  .post('/applications/:ApplicationId/environments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.CreateEnvironmentParams,
    headers: ApplicationsModel.CreateEnvironmentHeaders,
    body: ApplicationsModel.CreateEnvironmentBody,
    response: {
      201: 'Environment',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Creates an environment. For each application, you define one or more environments. An environment is a deployment group of AppConfig targets, such as applications in a <code>Beta</code> or <code>Production</code> environment. You can also define environments for application subcomponents such as the <code>Web</code>, <code>Mobile</code> and <code>Back-end</code> components for your application. You can configure Amazon CloudWatch alarms for each environment. The system monitors alarms during a configuration deployment. If an alarm is triggered, the system rolls back the configuration.',
      operationId: 'CreateEnvironment',
    },
  })
  .post(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions#Content-Type',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.CreateHostedConfigurationVersionParams,
      headers: ApplicationsModel.CreateHostedConfigurationVersionHeaders,
      body: ApplicationsModel.CreateHostedConfigurationVersionBody,
      response: {
        201: 'HostedConfigurationVersion',
        480: 'BadRequestException',
        481: 'ServiceQuotaExceededException',
        482: 'ResourceNotFoundException',
        483: 'ConflictException',
        484: 'PayloadTooLargeException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Creates a new configuration in the AppConfig hosted configuration store.',
        operationId: 'CreateHostedConfigurationVersion',
      },
    },
  )
  .get('/applications/:ApplicationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetApplicationParams,
    headers: ApplicationsModel.GetApplicationHeaders,
    response: {
      200: 'Application',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about an application.',
      operationId: 'GetApplication',
    },
  })
  .delete('/applications/:ApplicationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.DeleteApplicationParams,
    headers: ApplicationsModel.DeleteApplicationHeaders,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an application. Deleting an application does not delete a configuration from a host.',
      operationId: 'DeleteApplication',
    },
  })
  .patch('/applications/:ApplicationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.UpdateApplicationParams,
    headers: ApplicationsModel.UpdateApplicationHeaders,
    body: ApplicationsModel.UpdateApplicationBody,
    response: {
      200: 'Application',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: { tags: [], description: 'Updates an application.', operationId: 'UpdateApplication' },
  })
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.GetConfigurationProfileParams,
      headers: ApplicationsModel.GetConfigurationProfileHeaders,
      response: {
        200: 'ConfigurationProfile',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description: 'Retrieves information about a configuration profile.',
        operationId: 'GetConfigurationProfile',
      },
    },
  )
  .delete(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.DeleteConfigurationProfileParams,
      headers: ApplicationsModel.DeleteConfigurationProfileHeaders,
      response: {
        204: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a configuration profile. Deleting a configuration profile does not delete a configuration from a host.',
        operationId: 'DeleteConfigurationProfile',
      },
    },
  )
  .patch(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.UpdateConfigurationProfileParams,
      headers: ApplicationsModel.UpdateConfigurationProfileHeaders,
      body: ApplicationsModel.UpdateConfigurationProfileBody,
      response: {
        200: 'ConfigurationProfile',
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Updates a configuration profile.',
        operationId: 'UpdateConfigurationProfile',
      },
    },
  )
  .get('/applications/:ApplicationId/environments/:EnvironmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetEnvironmentParams,
    headers: ApplicationsModel.GetEnvironmentHeaders,
    response: {
      200: 'Environment',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about an environment. An environment is a deployment group of AppConfig applications, such as applications in a <code>Production</code> environment or in an <code>EU_Region</code> environment. Each configuration deployment targets an environment. You can enable one or more Amazon CloudWatch alarms for an environment. If an alarm is triggered during a deployment, AppConfig roles back the configuration.',
      operationId: 'GetEnvironment',
    },
  })
  .delete('/applications/:ApplicationId/environments/:EnvironmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.DeleteEnvironmentParams,
    headers: ApplicationsModel.DeleteEnvironmentHeaders,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an environment. Deleting an environment does not delete a configuration from a host.',
      operationId: 'DeleteEnvironment',
    },
  })
  .patch(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.UpdateEnvironmentParams,
      headers: ApplicationsModel.UpdateEnvironmentHeaders,
      body: ApplicationsModel.UpdateEnvironmentBody,
      response: {
        200: 'Environment',
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Updates an environment.',
        operationId: 'UpdateEnvironment',
      },
    },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.GetHostedConfigurationVersionParams,
      headers: ApplicationsModel.GetHostedConfigurationVersionHeaders,
      response: {
        200: 'HostedConfigurationVersion',
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Retrieves information about a specific configuration version.',
        operationId: 'GetHostedConfigurationVersion',
      },
    },
  )
  .delete(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.DeleteHostedConfigurationVersionParams,
      headers: ApplicationsModel.DeleteHostedConfigurationVersionHeaders,
      response: {
        204: t.Void(),
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a version of a configuration from the AppConfig hosted configuration store.',
        operationId: 'DeleteHostedConfigurationVersion',
      },
    },
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.GetDeploymentParams,
      headers: ApplicationsModel.GetDeploymentHeaders,
      response: {
        200: 'Deployment',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description: 'Retrieves information about a configuration deployment.',
        operationId: 'GetDeployment',
      },
    },
  )
  .delete(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.StopDeploymentParams,
      headers: ApplicationsModel.StopDeploymentHeaders,
      response: {
        202: 'Deployment',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Stops a deployment. This API action works only on deployments that have a status of <code>DEPLOYING</code>. This action moves the deployment to a status of <code>ROLLED_BACK</code>.',
        operationId: 'StopDeployment',
      },
    },
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.ListDeploymentsParams,
      query: ApplicationsModel.ListDeploymentsQuery,
      headers: ApplicationsModel.ListDeploymentsHeaders,
      response: {
        200: 'Deployments',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Lists the deployments for an environment in descending deployment number order.',
        operationId: 'ListDeployments',
      },
    },
  )
  .post(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.StartDeploymentParams,
      headers: ApplicationsModel.StartDeploymentHeaders,
      body: ApplicationsModel.StartDeploymentBody,
      response: {
        201: 'Deployment',
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'ConflictException',
        483: 'InternalServerException',
      },
      detail: { tags: [], description: 'Starts a deployment.', operationId: 'StartDeployment' },
    },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.ListHostedConfigurationVersionsParams,
      query: ApplicationsModel.ListHostedConfigurationVersionsQuery,
      headers: ApplicationsModel.ListHostedConfigurationVersionsHeaders,
      response: {
        200: 'HostedConfigurationVersions',
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Lists configurations stored in the AppConfig hosted configuration store by version.',
        operationId: 'ListHostedConfigurationVersions',
      },
    },
  )
  .post(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/validators#configuration_version',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.ValidateConfigurationParams,
      query: ApplicationsModel.ValidateConfigurationQuery,
      headers: ApplicationsModel.ValidateConfigurationHeaders,
      response: {
        204: t.Void(),
        480: 'BadRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Uses the validators in a configuration profile to validate a configuration.',
        operationId: 'ValidateConfiguration',
      },
    },
  )
