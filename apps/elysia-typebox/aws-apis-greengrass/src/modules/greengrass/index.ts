import { Elysia } from 'elysia'
import {
  AssociateRoleToGroupResponseSchema,
  AssociateServiceRoleToAccountResponseSchema,
  BadRequestExceptionSchema,
  BulkDeploymentSchema,
  BulkDeploymentMetricsSchema,
  BulkDeploymentResultSchema,
  BulkDeploymentResultsSchema,
  BulkDeploymentStatusSchema,
  BulkDeploymentsSchema,
  ConfigurationSyncStatusSchema,
  ConnectivityInfoSchema,
  ConnectorSchema,
  ConnectorDefinitionVersionSchema,
  CoreSchema,
  CoreDefinitionVersionSchema,
  CreateConnectorDefinitionResponseSchema,
  CreateConnectorDefinitionVersionResponseSchema,
  CreateCoreDefinitionResponseSchema,
  CreateCoreDefinitionVersionResponseSchema,
  CreateDeploymentResponseSchema,
  CreateDeviceDefinitionResponseSchema,
  CreateDeviceDefinitionVersionResponseSchema,
  CreateFunctionDefinitionResponseSchema,
  CreateFunctionDefinitionVersionResponseSchema,
  CreateGroupCertificateAuthorityResponseSchema,
  CreateGroupResponseSchema,
  CreateGroupVersionResponseSchema,
  CreateLoggerDefinitionResponseSchema,
  CreateLoggerDefinitionVersionResponseSchema,
  CreateResourceDefinitionResponseSchema,
  CreateResourceDefinitionVersionResponseSchema,
  CreateSoftwareUpdateJobResponseSchema,
  CreateSubscriptionDefinitionResponseSchema,
  CreateSubscriptionDefinitionVersionResponseSchema,
  DefinitionInformationSchema,
  DeleteConnectorDefinitionResponseSchema,
  DeleteCoreDefinitionResponseSchema,
  DeleteDeviceDefinitionResponseSchema,
  DeleteFunctionDefinitionResponseSchema,
  DeleteGroupResponseSchema,
  DeleteLoggerDefinitionResponseSchema,
  DeleteResourceDefinitionResponseSchema,
  DeleteSubscriptionDefinitionResponseSchema,
  DeploymentSchema,
  DeploymentTypeSchema,
  DeploymentsSchema,
  DeviceSchema,
  DeviceDefinitionVersionSchema,
  DisassociateRoleFromGroupResponseSchema,
  DisassociateServiceRoleFromAccountResponseSchema,
  EncodingTypeSchema,
  ErrorDetailSchema,
  ErrorDetailsSchema,
  FunctionSchema,
  FunctionConfigurationSchema,
  FunctionConfigurationEnvironmentSchema,
  FunctionDefaultConfigSchema,
  FunctionDefaultExecutionConfigSchema,
  FunctionDefinitionVersionSchema,
  FunctionExecutionConfigSchema,
  FunctionIsolationModeSchema,
  FunctionRunAsConfigSchema,
  GetAssociatedRoleResponseSchema,
  GetBulkDeploymentStatusResponseSchema,
  GetConnectivityInfoResponseSchema,
  GetConnectorDefinitionResponseSchema,
  GetConnectorDefinitionVersionResponseSchema,
  GetCoreDefinitionResponseSchema,
  GetCoreDefinitionVersionResponseSchema,
  GetDeploymentStatusResponseSchema,
  GetDeviceDefinitionResponseSchema,
  GetDeviceDefinitionVersionResponseSchema,
  GetFunctionDefinitionResponseSchema,
  GetFunctionDefinitionVersionResponseSchema,
  GetGroupCertificateAuthorityResponseSchema,
  GetGroupCertificateConfigurationResponseSchema,
  GetGroupResponseSchema,
  GetGroupVersionResponseSchema,
  GetLoggerDefinitionResponseSchema,
  GetLoggerDefinitionVersionResponseSchema,
  GetResourceDefinitionResponseSchema,
  GetResourceDefinitionVersionResponseSchema,
  GetServiceRoleForAccountResponseSchema,
  GetSubscriptionDefinitionResponseSchema,
  GetSubscriptionDefinitionVersionResponseSchema,
  GetThingRuntimeConfigurationResponseSchema,
  GroupCertificateAuthorityPropertiesSchema,
  GroupInformationSchema,
  GroupOwnerSettingSchema,
  GroupVersionSchema,
  InternalServerErrorExceptionSchema,
  ListBulkDeploymentDetailedReportsResponseSchema,
  ListBulkDeploymentsResponseSchema,
  ListConnectorDefinitionVersionsResponseSchema,
  ListConnectorDefinitionsResponseSchema,
  ListCoreDefinitionVersionsResponseSchema,
  ListCoreDefinitionsResponseSchema,
  ListDeploymentsResponseSchema,
  ListDeviceDefinitionVersionsResponseSchema,
  ListDeviceDefinitionsResponseSchema,
  ListFunctionDefinitionVersionsResponseSchema,
  ListFunctionDefinitionsResponseSchema,
  ListGroupCertificateAuthoritiesResponseSchema,
  ListGroupVersionsResponseSchema,
  ListGroupsResponseSchema,
  ListLoggerDefinitionVersionsResponseSchema,
  ListLoggerDefinitionsResponseSchema,
  ListResourceDefinitionVersionsResponseSchema,
  ListResourceDefinitionsResponseSchema,
  ListSubscriptionDefinitionVersionsResponseSchema,
  ListSubscriptionDefinitionsResponseSchema,
  LocalDeviceResourceDataSchema,
  LocalVolumeResourceDataSchema,
  LoggerSchema,
  LoggerComponentSchema,
  LoggerDefinitionVersionSchema,
  LoggerLevelSchema,
  LoggerTypeSchema,
  PermissionSchema,
  ResetDeploymentsResponseSchema,
  ResourceSchema,
  ResourceAccessPolicySchema,
  ResourceDataContainerSchema,
  ResourceDefinitionVersionSchema,
  ResourceDownloadOwnerSettingSchema,
  RuntimeConfigurationSchema,
  S3MachineLearningModelResourceDataSchema,
  SageMakerMachineLearningModelResourceDataSchema,
  SecretsManagerSecretResourceDataSchema,
  StartBulkDeploymentResponseSchema,
  StopBulkDeploymentResponseSchema,
  SubscriptionSchema,
  SubscriptionDefinitionVersionSchema,
  TagsSchema,
  TelemetrySchema,
  TelemetryConfigurationSchema,
  UpdateConnectivityInfoResponseSchema,
  UpdateConnectorDefinitionResponseSchema,
  UpdateCoreDefinitionResponseSchema,
  UpdateDeviceDefinitionResponseSchema,
  UpdateFunctionDefinitionResponseSchema,
  UpdateGroupCertificateConfigurationResponseSchema,
  UpdateGroupResponseSchema,
  UpdateLoggerDefinitionResponseSchema,
  UpdateResourceDefinitionResponseSchema,
  UpdateSubscriptionDefinitionResponseSchema,
  UpdateThingRuntimeConfigurationResponseSchema,
  VersionInformationSchema,
  BooleanSchema,
  IntegerSchema,
  ListOfConnectivityInfoSchema,
  ListOfConnectorSchema,
  ListOfCoreSchema,
  ListOfDefinitionInformationSchema,
  ListOfDeviceSchema,
  ListOfFunctionSchema,
  ListOfGroupCertificateAuthorityPropertiesSchema,
  ListOfGroupInformationSchema,
  ListOfLoggerSchema,
  ListOfResourceSchema,
  ListOfResourceAccessPolicySchema,
  ListOfSubscriptionSchema,
  ListOfVersionInformationSchema,
  ListOfStringSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { GreengrassModel } from './model'

export const greengrass = new Elysia()
  .model({
    AssociateRoleToGroupResponse: AssociateRoleToGroupResponseSchema,
    AssociateServiceRoleToAccountResponse: AssociateServiceRoleToAccountResponseSchema,
    BadRequestException: BadRequestExceptionSchema,
    BulkDeployment: BulkDeploymentSchema,
    BulkDeploymentMetrics: BulkDeploymentMetricsSchema,
    BulkDeploymentResult: BulkDeploymentResultSchema,
    BulkDeploymentResults: BulkDeploymentResultsSchema,
    BulkDeploymentStatus: BulkDeploymentStatusSchema,
    BulkDeployments: BulkDeploymentsSchema,
    ConfigurationSyncStatus: ConfigurationSyncStatusSchema,
    ConnectivityInfo: ConnectivityInfoSchema,
    Connector: ConnectorSchema,
    ConnectorDefinitionVersion: ConnectorDefinitionVersionSchema,
    Core: CoreSchema,
    CoreDefinitionVersion: CoreDefinitionVersionSchema,
    CreateConnectorDefinitionResponse: CreateConnectorDefinitionResponseSchema,
    CreateConnectorDefinitionVersionResponse: CreateConnectorDefinitionVersionResponseSchema,
    CreateCoreDefinitionResponse: CreateCoreDefinitionResponseSchema,
    CreateCoreDefinitionVersionResponse: CreateCoreDefinitionVersionResponseSchema,
    CreateDeploymentResponse: CreateDeploymentResponseSchema,
    CreateDeviceDefinitionResponse: CreateDeviceDefinitionResponseSchema,
    CreateDeviceDefinitionVersionResponse: CreateDeviceDefinitionVersionResponseSchema,
    CreateFunctionDefinitionResponse: CreateFunctionDefinitionResponseSchema,
    CreateFunctionDefinitionVersionResponse: CreateFunctionDefinitionVersionResponseSchema,
    CreateGroupCertificateAuthorityResponse: CreateGroupCertificateAuthorityResponseSchema,
    CreateGroupResponse: CreateGroupResponseSchema,
    CreateGroupVersionResponse: CreateGroupVersionResponseSchema,
    CreateLoggerDefinitionResponse: CreateLoggerDefinitionResponseSchema,
    CreateLoggerDefinitionVersionResponse: CreateLoggerDefinitionVersionResponseSchema,
    CreateResourceDefinitionResponse: CreateResourceDefinitionResponseSchema,
    CreateResourceDefinitionVersionResponse: CreateResourceDefinitionVersionResponseSchema,
    CreateSoftwareUpdateJobResponse: CreateSoftwareUpdateJobResponseSchema,
    CreateSubscriptionDefinitionResponse: CreateSubscriptionDefinitionResponseSchema,
    CreateSubscriptionDefinitionVersionResponse: CreateSubscriptionDefinitionVersionResponseSchema,
    DefinitionInformation: DefinitionInformationSchema,
    DeleteConnectorDefinitionResponse: DeleteConnectorDefinitionResponseSchema,
    DeleteCoreDefinitionResponse: DeleteCoreDefinitionResponseSchema,
    DeleteDeviceDefinitionResponse: DeleteDeviceDefinitionResponseSchema,
    DeleteFunctionDefinitionResponse: DeleteFunctionDefinitionResponseSchema,
    DeleteGroupResponse: DeleteGroupResponseSchema,
    DeleteLoggerDefinitionResponse: DeleteLoggerDefinitionResponseSchema,
    DeleteResourceDefinitionResponse: DeleteResourceDefinitionResponseSchema,
    DeleteSubscriptionDefinitionResponse: DeleteSubscriptionDefinitionResponseSchema,
    Deployment: DeploymentSchema,
    DeploymentType: DeploymentTypeSchema,
    Deployments: DeploymentsSchema,
    Device: DeviceSchema,
    DeviceDefinitionVersion: DeviceDefinitionVersionSchema,
    DisassociateRoleFromGroupResponse: DisassociateRoleFromGroupResponseSchema,
    DisassociateServiceRoleFromAccountResponse: DisassociateServiceRoleFromAccountResponseSchema,
    EncodingType: EncodingTypeSchema,
    ErrorDetail: ErrorDetailSchema,
    ErrorDetails: ErrorDetailsSchema,
    Function: FunctionSchema,
    FunctionConfiguration: FunctionConfigurationSchema,
    FunctionConfigurationEnvironment: FunctionConfigurationEnvironmentSchema,
    FunctionDefaultConfig: FunctionDefaultConfigSchema,
    FunctionDefaultExecutionConfig: FunctionDefaultExecutionConfigSchema,
    FunctionDefinitionVersion: FunctionDefinitionVersionSchema,
    FunctionExecutionConfig: FunctionExecutionConfigSchema,
    FunctionIsolationMode: FunctionIsolationModeSchema,
    FunctionRunAsConfig: FunctionRunAsConfigSchema,
    GetAssociatedRoleResponse: GetAssociatedRoleResponseSchema,
    GetBulkDeploymentStatusResponse: GetBulkDeploymentStatusResponseSchema,
    GetConnectivityInfoResponse: GetConnectivityInfoResponseSchema,
    GetConnectorDefinitionResponse: GetConnectorDefinitionResponseSchema,
    GetConnectorDefinitionVersionResponse: GetConnectorDefinitionVersionResponseSchema,
    GetCoreDefinitionResponse: GetCoreDefinitionResponseSchema,
    GetCoreDefinitionVersionResponse: GetCoreDefinitionVersionResponseSchema,
    GetDeploymentStatusResponse: GetDeploymentStatusResponseSchema,
    GetDeviceDefinitionResponse: GetDeviceDefinitionResponseSchema,
    GetDeviceDefinitionVersionResponse: GetDeviceDefinitionVersionResponseSchema,
    GetFunctionDefinitionResponse: GetFunctionDefinitionResponseSchema,
    GetFunctionDefinitionVersionResponse: GetFunctionDefinitionVersionResponseSchema,
    GetGroupCertificateAuthorityResponse: GetGroupCertificateAuthorityResponseSchema,
    GetGroupCertificateConfigurationResponse: GetGroupCertificateConfigurationResponseSchema,
    GetGroupResponse: GetGroupResponseSchema,
    GetGroupVersionResponse: GetGroupVersionResponseSchema,
    GetLoggerDefinitionResponse: GetLoggerDefinitionResponseSchema,
    GetLoggerDefinitionVersionResponse: GetLoggerDefinitionVersionResponseSchema,
    GetResourceDefinitionResponse: GetResourceDefinitionResponseSchema,
    GetResourceDefinitionVersionResponse: GetResourceDefinitionVersionResponseSchema,
    GetServiceRoleForAccountResponse: GetServiceRoleForAccountResponseSchema,
    GetSubscriptionDefinitionResponse: GetSubscriptionDefinitionResponseSchema,
    GetSubscriptionDefinitionVersionResponse: GetSubscriptionDefinitionVersionResponseSchema,
    GetThingRuntimeConfigurationResponse: GetThingRuntimeConfigurationResponseSchema,
    GroupCertificateAuthorityProperties: GroupCertificateAuthorityPropertiesSchema,
    GroupInformation: GroupInformationSchema,
    GroupOwnerSetting: GroupOwnerSettingSchema,
    GroupVersion: GroupVersionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListBulkDeploymentDetailedReportsResponse: ListBulkDeploymentDetailedReportsResponseSchema,
    ListBulkDeploymentsResponse: ListBulkDeploymentsResponseSchema,
    ListConnectorDefinitionVersionsResponse: ListConnectorDefinitionVersionsResponseSchema,
    ListConnectorDefinitionsResponse: ListConnectorDefinitionsResponseSchema,
    ListCoreDefinitionVersionsResponse: ListCoreDefinitionVersionsResponseSchema,
    ListCoreDefinitionsResponse: ListCoreDefinitionsResponseSchema,
    ListDeploymentsResponse: ListDeploymentsResponseSchema,
    ListDeviceDefinitionVersionsResponse: ListDeviceDefinitionVersionsResponseSchema,
    ListDeviceDefinitionsResponse: ListDeviceDefinitionsResponseSchema,
    ListFunctionDefinitionVersionsResponse: ListFunctionDefinitionVersionsResponseSchema,
    ListFunctionDefinitionsResponse: ListFunctionDefinitionsResponseSchema,
    ListGroupCertificateAuthoritiesResponse: ListGroupCertificateAuthoritiesResponseSchema,
    ListGroupVersionsResponse: ListGroupVersionsResponseSchema,
    ListGroupsResponse: ListGroupsResponseSchema,
    ListLoggerDefinitionVersionsResponse: ListLoggerDefinitionVersionsResponseSchema,
    ListLoggerDefinitionsResponse: ListLoggerDefinitionsResponseSchema,
    ListResourceDefinitionVersionsResponse: ListResourceDefinitionVersionsResponseSchema,
    ListResourceDefinitionsResponse: ListResourceDefinitionsResponseSchema,
    ListSubscriptionDefinitionVersionsResponse: ListSubscriptionDefinitionVersionsResponseSchema,
    ListSubscriptionDefinitionsResponse: ListSubscriptionDefinitionsResponseSchema,
    LocalDeviceResourceData: LocalDeviceResourceDataSchema,
    LocalVolumeResourceData: LocalVolumeResourceDataSchema,
    Logger: LoggerSchema,
    LoggerComponent: LoggerComponentSchema,
    LoggerDefinitionVersion: LoggerDefinitionVersionSchema,
    LoggerLevel: LoggerLevelSchema,
    LoggerType: LoggerTypeSchema,
    Permission: PermissionSchema,
    ResetDeploymentsResponse: ResetDeploymentsResponseSchema,
    Resource: ResourceSchema,
    ResourceAccessPolicy: ResourceAccessPolicySchema,
    ResourceDataContainer: ResourceDataContainerSchema,
    ResourceDefinitionVersion: ResourceDefinitionVersionSchema,
    ResourceDownloadOwnerSetting: ResourceDownloadOwnerSettingSchema,
    RuntimeConfiguration: RuntimeConfigurationSchema,
    S3MachineLearningModelResourceData: S3MachineLearningModelResourceDataSchema,
    SageMakerMachineLearningModelResourceData: SageMakerMachineLearningModelResourceDataSchema,
    SecretsManagerSecretResourceData: SecretsManagerSecretResourceDataSchema,
    StartBulkDeploymentResponse: StartBulkDeploymentResponseSchema,
    StopBulkDeploymentResponse: StopBulkDeploymentResponseSchema,
    Subscription: SubscriptionSchema,
    SubscriptionDefinitionVersion: SubscriptionDefinitionVersionSchema,
    Tags: TagsSchema,
    Telemetry: TelemetrySchema,
    TelemetryConfiguration: TelemetryConfigurationSchema,
    UpdateConnectivityInfoResponse: UpdateConnectivityInfoResponseSchema,
    UpdateConnectorDefinitionResponse: UpdateConnectorDefinitionResponseSchema,
    UpdateCoreDefinitionResponse: UpdateCoreDefinitionResponseSchema,
    UpdateDeviceDefinitionResponse: UpdateDeviceDefinitionResponseSchema,
    UpdateFunctionDefinitionResponse: UpdateFunctionDefinitionResponseSchema,
    UpdateGroupCertificateConfigurationResponse: UpdateGroupCertificateConfigurationResponseSchema,
    UpdateGroupResponse: UpdateGroupResponseSchema,
    UpdateLoggerDefinitionResponse: UpdateLoggerDefinitionResponseSchema,
    UpdateResourceDefinitionResponse: UpdateResourceDefinitionResponseSchema,
    UpdateSubscriptionDefinitionResponse: UpdateSubscriptionDefinitionResponseSchema,
    UpdateThingRuntimeConfigurationResponse: UpdateThingRuntimeConfigurationResponseSchema,
    VersionInformation: VersionInformationSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    ListOfConnectivityInfo: ListOfConnectivityInfoSchema,
    ListOfConnector: ListOfConnectorSchema,
    ListOfCore: ListOfCoreSchema,
    ListOfDefinitionInformation: ListOfDefinitionInformationSchema,
    ListOfDevice: ListOfDeviceSchema,
    ListOfFunction: ListOfFunctionSchema,
    ListOfGroupCertificateAuthorityProperties: ListOfGroupCertificateAuthorityPropertiesSchema,
    ListOfGroupInformation: ListOfGroupInformationSchema,
    ListOfLogger: ListOfLoggerSchema,
    ListOfResource: ListOfResourceSchema,
    ListOfResourceAccessPolicy: ListOfResourceAccessPolicySchema,
    ListOfSubscription: ListOfSubscriptionSchema,
    ListOfVersionInformation: ListOfVersionInformationSchema,
    ListOfString: ListOfStringSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/greengrass/groups/:GroupId/role', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetAssociatedRoleParams,
    headers: GreengrassModel.GetAssociatedRoleHeaders,
    response: {
      200: 'GetAssociatedRoleResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the role associated with a particular group.',
      operationId: 'GetAssociatedRole',
    },
  })
  .put('/greengrass/groups/:GroupId/role', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.AssociateRoleToGroupParams,
    headers: GreengrassModel.AssociateRoleToGroupHeaders,
    body: GreengrassModel.AssociateRoleToGroupBody,
    response: {
      200: 'AssociateRoleToGroupResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        "Associates a role with a group. Your Greengrass core will use the role to access AWS cloud services. The role's permissions should allow Greengrass core Lambda functions to perform actions against the cloud.",
      operationId: 'AssociateRoleToGroup',
    },
  })
  .delete('/greengrass/groups/:GroupId/role', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DisassociateRoleFromGroupParams,
    headers: GreengrassModel.DisassociateRoleFromGroupHeaders,
    response: {
      200: 'DisassociateRoleFromGroupResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Disassociates the role from a group.',
      operationId: 'DisassociateRoleFromGroup',
    },
  })
  .get('/greengrass/servicerole', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.GetServiceRoleForAccountHeaders,
    response: { 200: 'GetServiceRoleForAccountResponse', 480: 'InternalServerErrorException' },
    detail: {
      tags: [],
      description: 'Retrieves the service role that is attached to your account.',
      operationId: 'GetServiceRoleForAccount',
    },
  })
  .put('/greengrass/servicerole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.AssociateServiceRoleToAccountHeaders,
    body: GreengrassModel.AssociateServiceRoleToAccountBody,
    response: {
      200: 'AssociateServiceRoleToAccountResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        "Associates a role with your account. AWS IoT Greengrass will use the role to access your Lambda functions and AWS IoT resources. This is necessary for deployments to succeed. The role must have at least minimum permissions in the policy ''AWSGreengrassResourceAccessRolePolicy''.",
      operationId: 'AssociateServiceRoleToAccount',
    },
  })
  .delete('/greengrass/servicerole', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.DisassociateServiceRoleFromAccountHeaders,
    response: {
      200: 'DisassociateServiceRoleFromAccountResponse',
      480: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Disassociates the service role from your account. Without a service role, deployments will not work.',
      operationId: 'DisassociateServiceRoleFromAccount',
    },
  })
  .get('/greengrass/definition/connectors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListConnectorDefinitionsQuery,
    headers: GreengrassModel.ListConnectorDefinitionsHeaders,
    response: { 200: 'ListConnectorDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of connector definitions.',
      operationId: 'ListConnectorDefinitions',
    },
  })
  .post('/greengrass/definition/connectors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateConnectorDefinitionHeaders,
    body: GreengrassModel.CreateConnectorDefinitionBody,
    response: { 200: 'CreateConnectorDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a connector definition. You may provide the initial version of the connector definition now or use ''CreateConnectorDefinitionVersion'' at a later time.",
      operationId: 'CreateConnectorDefinition',
    },
  })
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListConnectorDefinitionVersionsParams,
      query: GreengrassModel.ListConnectorDefinitionVersionsQuery,
      headers: GreengrassModel.ListConnectorDefinitionVersionsHeaders,
      response: { 200: 'ListConnectorDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Lists the versions of a connector definition, which are containers for connectors. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
        operationId: 'ListConnectorDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateConnectorDefinitionVersionParams,
      headers: GreengrassModel.CreateConnectorDefinitionVersionHeaders,
      body: GreengrassModel.CreateConnectorDefinitionVersionBody,
      response: { 200: 'CreateConnectorDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Creates a version of a connector definition which has already been defined.',
        operationId: 'CreateConnectorDefinitionVersion',
      },
    },
  )
  .get('/greengrass/definition/cores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListCoreDefinitionsQuery,
    headers: GreengrassModel.ListCoreDefinitionsHeaders,
    response: { 200: 'ListCoreDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of core definitions.',
      operationId: 'ListCoreDefinitions',
    },
  })
  .post('/greengrass/definition/cores', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateCoreDefinitionHeaders,
    body: GreengrassModel.CreateCoreDefinitionBody,
    response: { 200: 'CreateCoreDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a core definition. You may provide the initial version of the core definition now or use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain exactly one Greengrass core.",
      operationId: 'CreateCoreDefinition',
    },
  })
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListCoreDefinitionVersionsParams,
      query: GreengrassModel.ListCoreDefinitionVersionsQuery,
      headers: GreengrassModel.ListCoreDefinitionVersionsHeaders,
      response: { 200: 'ListCoreDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Lists the versions of a core definition.',
        operationId: 'ListCoreDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateCoreDefinitionVersionParams,
      headers: GreengrassModel.CreateCoreDefinitionVersionHeaders,
      body: GreengrassModel.CreateCoreDefinitionVersionBody,
      response: { 200: 'CreateCoreDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Creates a version of a core definition that has already been defined. Greengrass groups must each contain exactly one Greengrass core.',
        operationId: 'CreateCoreDefinitionVersion',
      },
    },
  )
  .get('/greengrass/groups/:GroupId/deployments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.ListDeploymentsParams,
    query: GreengrassModel.ListDeploymentsQuery,
    headers: GreengrassModel.ListDeploymentsHeaders,
    response: { 200: 'ListDeploymentsResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Returns a history of deployments for the group.',
      operationId: 'ListDeployments',
    },
  })
  .post('/greengrass/groups/:GroupId/deployments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.CreateDeploymentParams,
    headers: GreengrassModel.CreateDeploymentHeaders,
    body: GreengrassModel.CreateDeploymentBody,
    response: { 200: 'CreateDeploymentResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a deployment. ''CreateDeployment'' requests are idempotent with respect to the ''X-Amzn-Client-Token'' token and the request parameters.",
      operationId: 'CreateDeployment',
    },
  })
  .get('/greengrass/definition/devices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListDeviceDefinitionsQuery,
    headers: GreengrassModel.ListDeviceDefinitionsHeaders,
    response: { 200: 'ListDeviceDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of device definitions.',
      operationId: 'ListDeviceDefinitions',
    },
  })
  .post('/greengrass/definition/devices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateDeviceDefinitionHeaders,
    body: GreengrassModel.CreateDeviceDefinitionBody,
    response: { 200: 'CreateDeviceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a device definition. You may provide the initial version of the device definition now or use ''CreateDeviceDefinitionVersion'' at a later time.",
      operationId: 'CreateDeviceDefinition',
    },
  })
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListDeviceDefinitionVersionsParams,
      query: GreengrassModel.ListDeviceDefinitionVersionsQuery,
      headers: GreengrassModel.ListDeviceDefinitionVersionsHeaders,
      response: { 200: 'ListDeviceDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Lists the versions of a device definition.',
        operationId: 'ListDeviceDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateDeviceDefinitionVersionParams,
      headers: GreengrassModel.CreateDeviceDefinitionVersionHeaders,
      body: GreengrassModel.CreateDeviceDefinitionVersionBody,
      response: { 200: 'CreateDeviceDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Creates a version of a device definition that has already been defined.',
        operationId: 'CreateDeviceDefinitionVersion',
      },
    },
  )
  .get('/greengrass/definition/functions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListFunctionDefinitionsQuery,
    headers: GreengrassModel.ListFunctionDefinitionsHeaders,
    response: { 200: 'ListFunctionDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of Lambda function definitions.',
      operationId: 'ListFunctionDefinitions',
    },
  })
  .post('/greengrass/definition/functions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateFunctionDefinitionHeaders,
    body: GreengrassModel.CreateFunctionDefinitionBody,
    response: { 200: 'CreateFunctionDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a Lambda function definition which contains a list of Lambda functions and their configurations to be used in a group. You can create an initial version of the definition by providing a list of Lambda functions and their configurations now, or use ''CreateFunctionDefinitionVersion'' later.",
      operationId: 'CreateFunctionDefinition',
    },
  })
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListFunctionDefinitionVersionsParams,
      query: GreengrassModel.ListFunctionDefinitionVersionsQuery,
      headers: GreengrassModel.ListFunctionDefinitionVersionsHeaders,
      response: { 200: 'ListFunctionDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Lists the versions of a Lambda function definition.',
        operationId: 'ListFunctionDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateFunctionDefinitionVersionParams,
      headers: GreengrassModel.CreateFunctionDefinitionVersionHeaders,
      body: GreengrassModel.CreateFunctionDefinitionVersionBody,
      response: { 200: 'CreateFunctionDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Creates a version of a Lambda function definition that has already been defined.',
        operationId: 'CreateFunctionDefinitionVersion',
      },
    },
  )
  .get('/greengrass/groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListGroupsQuery,
    headers: GreengrassModel.ListGroupsHeaders,
    response: { 200: 'ListGroupsResponse' },
    detail: { tags: [], description: 'Retrieves a list of groups.', operationId: 'ListGroups' },
  })
  .post('/greengrass/groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateGroupHeaders,
    body: GreengrassModel.CreateGroupBody,
    response: { 200: 'CreateGroupResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion'' at a later time. Tip: You can use the ''gg_group_setup'' package (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line application to create and deploy Greengrass groups.",
      operationId: 'CreateGroup',
    },
  })
  .get('/greengrass/groups/:GroupId/certificateauthorities', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.ListGroupCertificateAuthoritiesParams,
    headers: GreengrassModel.ListGroupCertificateAuthoritiesHeaders,
    response: {
      200: 'ListGroupCertificateAuthoritiesResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the current CAs for a group.',
      operationId: 'ListGroupCertificateAuthorities',
    },
  })
  .post('/greengrass/groups/:GroupId/certificateauthorities', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.CreateGroupCertificateAuthorityParams,
    headers: GreengrassModel.CreateGroupCertificateAuthorityHeaders,
    response: {
      200: 'CreateGroupCertificateAuthorityResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Creates a CA for the group. If a CA already exists, it will rotate the existing CA.',
      operationId: 'CreateGroupCertificateAuthority',
    },
  })
  .get('/greengrass/groups/:GroupId/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.ListGroupVersionsParams,
    query: GreengrassModel.ListGroupVersionsQuery,
    headers: GreengrassModel.ListGroupVersionsHeaders,
    response: { 200: 'ListGroupVersionsResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Lists the versions of a group.',
      operationId: 'ListGroupVersions',
    },
  })
  .post('/greengrass/groups/:GroupId/versions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.CreateGroupVersionParams,
    headers: GreengrassModel.CreateGroupVersionHeaders,
    body: GreengrassModel.CreateGroupVersionBody,
    response: { 200: 'CreateGroupVersionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Creates a version of a group which has already been defined.',
      operationId: 'CreateGroupVersion',
    },
  })
  .get('/greengrass/definition/loggers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListLoggerDefinitionsQuery,
    headers: GreengrassModel.ListLoggerDefinitionsHeaders,
    response: { 200: 'ListLoggerDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of logger definitions.',
      operationId: 'ListLoggerDefinitions',
    },
  })
  .post('/greengrass/definition/loggers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateLoggerDefinitionHeaders,
    body: GreengrassModel.CreateLoggerDefinitionBody,
    response: { 200: 'CreateLoggerDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a logger definition. You may provide the initial version of the logger definition now or use ''CreateLoggerDefinitionVersion'' at a later time.",
      operationId: 'CreateLoggerDefinition',
    },
  })
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListLoggerDefinitionVersionsParams,
      query: GreengrassModel.ListLoggerDefinitionVersionsQuery,
      headers: GreengrassModel.ListLoggerDefinitionVersionsHeaders,
      response: { 200: 'ListLoggerDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Lists the versions of a logger definition.',
        operationId: 'ListLoggerDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateLoggerDefinitionVersionParams,
      headers: GreengrassModel.CreateLoggerDefinitionVersionHeaders,
      body: GreengrassModel.CreateLoggerDefinitionVersionBody,
      response: { 200: 'CreateLoggerDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Creates a version of a logger definition that has already been defined.',
        operationId: 'CreateLoggerDefinitionVersion',
      },
    },
  )
  .get('/greengrass/definition/resources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListResourceDefinitionsQuery,
    headers: GreengrassModel.ListResourceDefinitionsHeaders,
    response: { 200: 'ListResourceDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of resource definitions.',
      operationId: 'ListResourceDefinitions',
    },
  })
  .post('/greengrass/definition/resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateResourceDefinitionHeaders,
    body: GreengrassModel.CreateResourceDefinitionBody,
    response: { 200: 'CreateResourceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a resource definition which contains a list of resources to be used in a group. You can create an initial version of the definition by providing a list of resources now, or use ''CreateResourceDefinitionVersion'' later.",
      operationId: 'CreateResourceDefinition',
    },
  })
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListResourceDefinitionVersionsParams,
      query: GreengrassModel.ListResourceDefinitionVersionsQuery,
      headers: GreengrassModel.ListResourceDefinitionVersionsHeaders,
      response: { 200: 'ListResourceDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Lists the versions of a resource definition.',
        operationId: 'ListResourceDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateResourceDefinitionVersionParams,
      headers: GreengrassModel.CreateResourceDefinitionVersionHeaders,
      body: GreengrassModel.CreateResourceDefinitionVersionBody,
      response: { 200: 'CreateResourceDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Creates a version of a resource definition that has already been defined.',
        operationId: 'CreateResourceDefinitionVersion',
      },
    },
  )
  .post('/greengrass/updates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateSoftwareUpdateJobHeaders,
    body: GreengrassModel.CreateSoftwareUpdateJobBody,
    response: {
      200: 'CreateSoftwareUpdateJobResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Creates a software update for a core or group of cores (specified as an IoT thing group.) Use this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT Jobs feature which provides additional commands to manage a Greengrass core software update job.',
      operationId: 'CreateSoftwareUpdateJob',
    },
  })
  .get('/greengrass/definition/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListSubscriptionDefinitionsQuery,
    headers: GreengrassModel.ListSubscriptionDefinitionsHeaders,
    response: { 200: 'ListSubscriptionDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves a list of subscription definitions.',
      operationId: 'ListSubscriptionDefinitions',
    },
  })
  .post('/greengrass/definition/subscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.CreateSubscriptionDefinitionHeaders,
    body: GreengrassModel.CreateSubscriptionDefinitionBody,
    response: { 200: 'CreateSubscriptionDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Creates a subscription definition. You may provide the initial version of the subscription definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time.",
      operationId: 'CreateSubscriptionDefinition',
    },
  })
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListSubscriptionDefinitionVersionsParams,
      query: GreengrassModel.ListSubscriptionDefinitionVersionsQuery,
      headers: GreengrassModel.ListSubscriptionDefinitionVersionsHeaders,
      response: { 200: 'ListSubscriptionDefinitionVersionsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Lists the versions of a subscription definition.',
        operationId: 'ListSubscriptionDefinitionVersions',
      },
    },
  )
  .post(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.CreateSubscriptionDefinitionVersionParams,
      headers: GreengrassModel.CreateSubscriptionDefinitionVersionHeaders,
      body: GreengrassModel.CreateSubscriptionDefinitionVersionBody,
      response: { 200: 'CreateSubscriptionDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Creates a version of a subscription definition which has already been defined.',
        operationId: 'CreateSubscriptionDefinitionVersion',
      },
    },
  )
  .get('/greengrass/definition/connectors/:ConnectorDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetConnectorDefinitionParams,
    headers: GreengrassModel.GetConnectorDefinitionHeaders,
    response: { 200: 'GetConnectorDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves information about a connector definition.',
      operationId: 'GetConnectorDefinition',
    },
  })
  .put(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.UpdateConnectorDefinitionParams,
      headers: GreengrassModel.UpdateConnectorDefinitionHeaders,
      body: GreengrassModel.UpdateConnectorDefinitionBody,
      response: { 200: 'UpdateConnectorDefinitionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Updates a connector definition.',
        operationId: 'UpdateConnectorDefinition',
      },
    },
  )
  .delete('/greengrass/definition/connectors/:ConnectorDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteConnectorDefinitionParams,
    headers: GreengrassModel.DeleteConnectorDefinitionHeaders,
    response: { 200: 'DeleteConnectorDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Deletes a connector definition.',
      operationId: 'DeleteConnectorDefinition',
    },
  })
  .get('/greengrass/definition/cores/:CoreDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetCoreDefinitionParams,
    headers: GreengrassModel.GetCoreDefinitionHeaders,
    response: { 200: 'GetCoreDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves information about a core definition version.',
      operationId: 'GetCoreDefinition',
    },
  })
  .put('/greengrass/definition/cores/:CoreDefinitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.UpdateCoreDefinitionParams,
    headers: GreengrassModel.UpdateCoreDefinitionHeaders,
    body: GreengrassModel.UpdateCoreDefinitionBody,
    response: { 200: 'UpdateCoreDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Updates a core definition.',
      operationId: 'UpdateCoreDefinition',
    },
  })
  .delete('/greengrass/definition/cores/:CoreDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteCoreDefinitionParams,
    headers: GreengrassModel.DeleteCoreDefinitionHeaders,
    response: { 200: 'DeleteCoreDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Deletes a core definition.',
      operationId: 'DeleteCoreDefinition',
    },
  })
  .get('/greengrass/definition/devices/:DeviceDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetDeviceDefinitionParams,
    headers: GreengrassModel.GetDeviceDefinitionHeaders,
    response: { 200: 'GetDeviceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves information about a device definition.',
      operationId: 'GetDeviceDefinition',
    },
  })
  .put('/greengrass/definition/devices/:DeviceDefinitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.UpdateDeviceDefinitionParams,
    headers: GreengrassModel.UpdateDeviceDefinitionHeaders,
    body: GreengrassModel.UpdateDeviceDefinitionBody,
    response: { 200: 'UpdateDeviceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Updates a device definition.',
      operationId: 'UpdateDeviceDefinition',
    },
  })
  .delete('/greengrass/definition/devices/:DeviceDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteDeviceDefinitionParams,
    headers: GreengrassModel.DeleteDeviceDefinitionHeaders,
    response: { 200: 'DeleteDeviceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Deletes a device definition.',
      operationId: 'DeleteDeviceDefinition',
    },
  })
  .get('/greengrass/definition/functions/:FunctionDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetFunctionDefinitionParams,
    headers: GreengrassModel.GetFunctionDefinitionHeaders,
    response: { 200: 'GetFunctionDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        'Retrieves information about a Lambda function definition, including its creation time and latest version.',
      operationId: 'GetFunctionDefinition',
    },
  })
  .put(
    '/greengrass/definition/functions/:FunctionDefinitionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.UpdateFunctionDefinitionParams,
      headers: GreengrassModel.UpdateFunctionDefinitionHeaders,
      body: GreengrassModel.UpdateFunctionDefinitionBody,
      response: { 200: 'UpdateFunctionDefinitionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Updates a Lambda function definition.',
        operationId: 'UpdateFunctionDefinition',
      },
    },
  )
  .delete('/greengrass/definition/functions/:FunctionDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteFunctionDefinitionParams,
    headers: GreengrassModel.DeleteFunctionDefinitionHeaders,
    response: { 200: 'DeleteFunctionDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Deletes a Lambda function definition.',
      operationId: 'DeleteFunctionDefinition',
    },
  })
  .get('/greengrass/groups/:GroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetGroupParams,
    headers: GreengrassModel.GetGroupHeaders,
    response: { 200: 'GetGroupResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves information about a group.',
      operationId: 'GetGroup',
    },
  })
  .put('/greengrass/groups/:GroupId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.UpdateGroupParams,
    headers: GreengrassModel.UpdateGroupHeaders,
    body: GreengrassModel.UpdateGroupBody,
    response: { 200: 'UpdateGroupResponse', 480: 'BadRequestException' },
    detail: { tags: [], description: 'Updates a group.', operationId: 'UpdateGroup' },
  })
  .delete('/greengrass/groups/:GroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteGroupParams,
    headers: GreengrassModel.DeleteGroupHeaders,
    response: { 200: 'DeleteGroupResponse', 480: 'BadRequestException' },
    detail: { tags: [], description: 'Deletes a group.', operationId: 'DeleteGroup' },
  })
  .get('/greengrass/definition/loggers/:LoggerDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetLoggerDefinitionParams,
    headers: GreengrassModel.GetLoggerDefinitionHeaders,
    response: { 200: 'GetLoggerDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves information about a logger definition.',
      operationId: 'GetLoggerDefinition',
    },
  })
  .put('/greengrass/definition/loggers/:LoggerDefinitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.UpdateLoggerDefinitionParams,
    headers: GreengrassModel.UpdateLoggerDefinitionHeaders,
    body: GreengrassModel.UpdateLoggerDefinitionBody,
    response: { 200: 'UpdateLoggerDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Updates a logger definition.',
      operationId: 'UpdateLoggerDefinition',
    },
  })
  .delete('/greengrass/definition/loggers/:LoggerDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteLoggerDefinitionParams,
    headers: GreengrassModel.DeleteLoggerDefinitionHeaders,
    response: { 200: 'DeleteLoggerDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Deletes a logger definition.',
      operationId: 'DeleteLoggerDefinition',
    },
  })
  .get('/greengrass/definition/resources/:ResourceDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetResourceDefinitionParams,
    headers: GreengrassModel.GetResourceDefinitionHeaders,
    response: { 200: 'GetResourceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        'Retrieves information about a resource definition, including its creation time and latest version.',
      operationId: 'GetResourceDefinition',
    },
  })
  .put(
    '/greengrass/definition/resources/:ResourceDefinitionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.UpdateResourceDefinitionParams,
      headers: GreengrassModel.UpdateResourceDefinitionHeaders,
      body: GreengrassModel.UpdateResourceDefinitionBody,
      response: { 200: 'UpdateResourceDefinitionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Updates a resource definition.',
        operationId: 'UpdateResourceDefinition',
      },
    },
  )
  .delete('/greengrass/definition/resources/:ResourceDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.DeleteResourceDefinitionParams,
    headers: GreengrassModel.DeleteResourceDefinitionHeaders,
    response: { 200: 'DeleteResourceDefinitionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Deletes a resource definition.',
      operationId: 'DeleteResourceDefinition',
    },
  })
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetSubscriptionDefinitionParams,
      headers: GreengrassModel.GetSubscriptionDefinitionHeaders,
      response: { 200: 'GetSubscriptionDefinitionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Retrieves information about a subscription definition.',
        operationId: 'GetSubscriptionDefinition',
      },
    },
  )
  .put(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.UpdateSubscriptionDefinitionParams,
      headers: GreengrassModel.UpdateSubscriptionDefinitionHeaders,
      body: GreengrassModel.UpdateSubscriptionDefinitionBody,
      response: { 200: 'UpdateSubscriptionDefinitionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Updates a subscription definition.',
        operationId: 'UpdateSubscriptionDefinition',
      },
    },
  )
  .delete(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.DeleteSubscriptionDefinitionParams,
      headers: GreengrassModel.DeleteSubscriptionDefinitionHeaders,
      response: { 200: 'DeleteSubscriptionDefinitionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Deletes a subscription definition.',
        operationId: 'DeleteSubscriptionDefinition',
      },
    },
  )
  .get('/greengrass/bulk/deployments/:BulkDeploymentId/status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetBulkDeploymentStatusParams,
    headers: GreengrassModel.GetBulkDeploymentStatusHeaders,
    response: { 200: 'GetBulkDeploymentStatusResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Returns the status of a bulk deployment.',
      operationId: 'GetBulkDeploymentStatus',
    },
  })
  .get('/greengrass/things/:ThingName/connectivityInfo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetConnectivityInfoParams,
    headers: GreengrassModel.GetConnectivityInfoHeaders,
    response: {
      200: 'GetConnectivityInfoResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the connectivity information for a core.',
      operationId: 'GetConnectivityInfo',
    },
  })
  .put('/greengrass/things/:ThingName/connectivityInfo', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.UpdateConnectivityInfoParams,
    headers: GreengrassModel.UpdateConnectivityInfoHeaders,
    body: GreengrassModel.UpdateConnectivityInfoBody,
    response: {
      200: 'UpdateConnectivityInfoResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Updates the connectivity information for the core. Any devices that belong to the group which has this core will receive this information in order to find the location of the core and connect to it.',
      operationId: 'UpdateConnectivityInfo',
    },
  })
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions/:ConnectorDefinitionVersionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetConnectorDefinitionVersionParams,
      query: GreengrassModel.GetConnectorDefinitionVersionQuery,
      headers: GreengrassModel.GetConnectorDefinitionVersionHeaders,
      response: { 200: 'GetConnectorDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Retrieves information about a connector definition version, including the connectors that the version contains. Connectors are prebuilt modules that interact with local infrastructure, device protocols, AWS, and other cloud services.',
        operationId: 'GetConnectorDefinitionVersion',
      },
    },
  )
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId/versions/:CoreDefinitionVersionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetCoreDefinitionVersionParams,
      headers: GreengrassModel.GetCoreDefinitionVersionHeaders,
      response: { 200: 'GetCoreDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Retrieves information about a core definition version.',
        operationId: 'GetCoreDefinitionVersion',
      },
    },
  )
  .get(
    '/greengrass/groups/:GroupId/deployments/:DeploymentId/status',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetDeploymentStatusParams,
      headers: GreengrassModel.GetDeploymentStatusHeaders,
      response: { 200: 'GetDeploymentStatusResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Returns the status of a deployment.',
        operationId: 'GetDeploymentStatus',
      },
    },
  )
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions/:DeviceDefinitionVersionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetDeviceDefinitionVersionParams,
      query: GreengrassModel.GetDeviceDefinitionVersionQuery,
      headers: GreengrassModel.GetDeviceDefinitionVersionHeaders,
      response: { 200: 'GetDeviceDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Retrieves information about a device definition version.',
        operationId: 'GetDeviceDefinitionVersion',
      },
    },
  )
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions/:FunctionDefinitionVersionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetFunctionDefinitionVersionParams,
      query: GreengrassModel.GetFunctionDefinitionVersionQuery,
      headers: GreengrassModel.GetFunctionDefinitionVersionHeaders,
      response: { 200: 'GetFunctionDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Retrieves information about a Lambda function definition version, including which Lambda functions are included in the version and their configurations.',
        operationId: 'GetFunctionDefinitionVersion',
      },
    },
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities/:CertificateAuthorityId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetGroupCertificateAuthorityParams,
      headers: GreengrassModel.GetGroupCertificateAuthorityHeaders,
      response: {
        200: 'GetGroupCertificateAuthorityResponse',
        480: 'BadRequestException',
        481: 'InternalServerErrorException',
      },
      detail: {
        tags: [],
        description: 'Retreives the CA associated with a group. Returns the public key of the CA.',
        operationId: 'GetGroupCertificateAuthority',
      },
    },
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetGroupCertificateConfigurationParams,
      headers: GreengrassModel.GetGroupCertificateConfigurationHeaders,
      response: {
        200: 'GetGroupCertificateConfigurationResponse',
        480: 'BadRequestException',
        481: 'InternalServerErrorException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the current configuration for the CA used by the group.',
        operationId: 'GetGroupCertificateConfiguration',
      },
    },
  )
  .put(
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.UpdateGroupCertificateConfigurationParams,
      headers: GreengrassModel.UpdateGroupCertificateConfigurationHeaders,
      body: GreengrassModel.UpdateGroupCertificateConfigurationBody,
      response: {
        200: 'UpdateGroupCertificateConfigurationResponse',
        480: 'BadRequestException',
        481: 'InternalServerErrorException',
      },
      detail: {
        tags: [],
        description: 'Updates the Certificate expiry time for a group.',
        operationId: 'UpdateGroupCertificateConfiguration',
      },
    },
  )
  .get('/greengrass/groups/:GroupId/versions/:GroupVersionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetGroupVersionParams,
    headers: GreengrassModel.GetGroupVersionHeaders,
    response: { 200: 'GetGroupVersionResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves information about a group version.',
      operationId: 'GetGroupVersion',
    },
  })
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions/:LoggerDefinitionVersionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetLoggerDefinitionVersionParams,
      query: GreengrassModel.GetLoggerDefinitionVersionQuery,
      headers: GreengrassModel.GetLoggerDefinitionVersionHeaders,
      response: { 200: 'GetLoggerDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Retrieves information about a logger definition version.',
        operationId: 'GetLoggerDefinitionVersion',
      },
    },
  )
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions/:ResourceDefinitionVersionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetResourceDefinitionVersionParams,
      headers: GreengrassModel.GetResourceDefinitionVersionHeaders,
      response: { 200: 'GetResourceDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Retrieves information about a resource definition version, including which resources are included in the version.',
        operationId: 'GetResourceDefinitionVersion',
      },
    },
  )
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions/:SubscriptionDefinitionVersionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.GetSubscriptionDefinitionVersionParams,
      query: GreengrassModel.GetSubscriptionDefinitionVersionQuery,
      headers: GreengrassModel.GetSubscriptionDefinitionVersionHeaders,
      response: { 200: 'GetSubscriptionDefinitionVersionResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description: 'Retrieves information about a subscription definition version.',
        operationId: 'GetSubscriptionDefinitionVersion',
      },
    },
  )
  .get('/greengrass/things/:ThingName/runtimeconfig', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.GetThingRuntimeConfigurationParams,
    headers: GreengrassModel.GetThingRuntimeConfigurationHeaders,
    response: {
      200: 'GetThingRuntimeConfigurationResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Get the runtime configuration of a thing.',
      operationId: 'GetThingRuntimeConfiguration',
    },
  })
  .put('/greengrass/things/:ThingName/runtimeconfig', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.UpdateThingRuntimeConfigurationParams,
    headers: GreengrassModel.UpdateThingRuntimeConfigurationHeaders,
    body: GreengrassModel.UpdateThingRuntimeConfigurationBody,
    response: {
      200: 'UpdateThingRuntimeConfigurationResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Updates the runtime configuration of a thing.',
      operationId: 'UpdateThingRuntimeConfiguration',
    },
  })
  .get(
    '/greengrass/bulk/deployments/:BulkDeploymentId/detailed-reports',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: GreengrassModel.ListBulkDeploymentDetailedReportsParams,
      query: GreengrassModel.ListBulkDeploymentDetailedReportsQuery,
      headers: GreengrassModel.ListBulkDeploymentDetailedReportsHeaders,
      response: { 200: 'ListBulkDeploymentDetailedReportsResponse', 480: 'BadRequestException' },
      detail: {
        tags: [],
        description:
          'Gets a paginated list of the deployments that have been started in a bulk deployment operation, and their current deployment status.',
        operationId: 'ListBulkDeploymentDetailedReports',
      },
    },
  )
  .get('/greengrass/bulk/deployments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GreengrassModel.ListBulkDeploymentsQuery,
    headers: GreengrassModel.ListBulkDeploymentsHeaders,
    response: { 200: 'ListBulkDeploymentsResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Returns a list of bulk deployments.',
      operationId: 'ListBulkDeployments',
    },
  })
  .post('/greengrass/bulk/deployments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GreengrassModel.StartBulkDeploymentHeaders,
    body: GreengrassModel.StartBulkDeploymentBody,
    response: { 200: 'StartBulkDeploymentResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Deploys multiple groups in one operation. This action starts the bulk deployment of a specified set of group versions. Each group version deployment will be triggered with an adaptive rate that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token and the request parameters.",
      operationId: 'StartBulkDeployment',
    },
  })
  .post('/greengrass/groups/:GroupId/deployments/$reset', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.ResetDeploymentsParams,
    headers: GreengrassModel.ResetDeploymentsHeaders,
    body: GreengrassModel.ResetDeploymentsBody,
    response: { 200: 'ResetDeploymentsResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: "Resets a group's deployments.",
      operationId: 'ResetDeployments',
    },
  })
  .put('/greengrass/bulk/deployments/:BulkDeploymentId/$stop', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GreengrassModel.StopBulkDeploymentParams,
    headers: GreengrassModel.StopBulkDeploymentHeaders,
    response: { 200: 'StopBulkDeploymentResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until the deployment is stopped. You cannot start a new bulk deployment while a previous deployment is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel pending deployments.",
      operationId: 'StopBulkDeployment',
    },
  })
