import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociateRoleToGroupResponseSchema,
  AssociateServiceRoleToAccountResponseSchema,
  ConnectivityInfoSchema,
  ConnectorSchema,
  CoreSchema,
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
  DeleteConnectorDefinitionResponseSchema,
  DeleteCoreDefinitionResponseSchema,
  DeleteDeviceDefinitionResponseSchema,
  DeleteFunctionDefinitionResponseSchema,
  DeleteGroupResponseSchema,
  DeleteLoggerDefinitionResponseSchema,
  DeleteResourceDefinitionResponseSchema,
  DeleteSubscriptionDefinitionResponseSchema,
  DeviceSchema,
  DisassociateRoleFromGroupResponseSchema,
  DisassociateServiceRoleFromAccountResponseSchema,
  FunctionDefaultConfigSchema,
  FunctionDefaultExecutionConfigSchema,
  FunctionSchema,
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
  ListOfConnectorSchema,
  ListOfCoreSchema,
  ListOfDeviceSchema,
  ListOfFunctionSchema,
  ListOfLoggerSchema,
  ListOfResourceSchema,
  ListOfSubscriptionSchema,
  ListResourceDefinitionVersionsResponseSchema,
  ListResourceDefinitionsResponseSchema,
  ListSubscriptionDefinitionVersionsResponseSchema,
  ListSubscriptionDefinitionsResponseSchema,
  LoggerSchema,
  ResetDeploymentsResponseSchema,
  ResourceSchema,
  StartBulkDeploymentResponseSchema,
  StopBulkDeploymentResponseSchema,
  StringSchema,
  SubscriptionSchema,
  TelemetrySchema,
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
} from '../components'

const t = initTRPC.create()

export const greengrassRouter = t.router({
  getGreengrassGroupsGroupIdRole: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(GetAssociatedRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdRole: t.procedure
    .input(
      type({
        GroupId: 'string',
        RoleArn: type('string').describe(
          'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
        ),
      }),
    )
    .output(AssociateRoleToGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupIdRole: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(DisassociateRoleFromGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassServicerole: t.procedure.output(GetServiceRoleForAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGreengrassServicerole: t.procedure
    .input(
      type({
        RoleArn: type('string').describe(
          'The ARN of the service role you wish to associate with your account.',
        ),
      }),
    )
    .output(AssociateServiceRoleToAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassServicerole: t.procedure
    .output(DisassociateServiceRoleFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectors: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListConnectorDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectors: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'Connectors?': type(ListOfConnectorSchema).and(
            type('unknown').describe(
              'A list of references to connectors in this version, with their corresponding configuration settings.',
            ),
          ),
        }).describe(
          'Information about the connector definition version, which is a container for connectors.',
        ),
        'Name?': type('string').describe('The name of the connector definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      type({ ConnectorDefinitionId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }),
    )
    .output(ListConnectorDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      type({
        ConnectorDefinitionId: 'string',
        'Connectors?': type(ConnectorSchema)
          .array()
          .describe(
            'A list of references to connectors in this version, with their corresponding configuration settings.',
          ),
      }),
    )
    .output(CreateConnectorDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCores: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCoreDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCores: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'Cores?': type(ListOfCoreSchema).and(
            type('unknown').describe('A list of cores in the core definition version.'),
          ),
        }).describe('Information about a core definition version.'),
        'Name?': type('string').describe('The name of the core definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(type({ CoreDefinitionId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCoreDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      type({
        CoreDefinitionId: 'string',
        'Cores?': type(CoreSchema)
          .array()
          .describe('A list of cores in the core definition version.'),
      }),
    )
    .output(CreateCoreDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeployments: t.procedure
    .input(type({ GroupId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      type({
        GroupId: 'string',
        'DeploymentId?': type('string').describe(
          'The ID of the deployment if you wish to redeploy a previous deployment.',
        ),
        DeploymentType: type(
          "'NewDeployment' | 'Redeployment' | 'ResetDeployment' | 'ForceResetDeployment'",
        ).describe(
          "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
        ),
        'GroupVersionId?': type('string').describe('The ID of the group version to be deployed.'),
      }),
    )
    .output(CreateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevices: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDeviceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevices: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'Devices?': type(ListOfDeviceSchema).and(
            type('unknown').describe('A list of devices in the definition version.'),
          ),
        }).describe('Information about a device definition version.'),
        'Name?': type('string').describe('The name of the device definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(type({ DeviceDefinitionId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDeviceDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      type({
        DeviceDefinitionId: 'string',
        'Devices?': type(DeviceSchema)
          .array()
          .describe('A list of devices in the definition version.'),
      }),
    )
    .output(CreateDeviceDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctions: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListFunctionDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctions: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'DefaultConfig?': type(FunctionDefaultConfigSchema).and(
            type('unknown').describe(
              'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
            ),
          ),
          'Functions?': type(ListOfFunctionSchema).and(
            type('unknown').describe(
              'A list of Lambda functions in this function definition version.',
            ),
          ),
        }).describe('Information about a function definition version.'),
        'Name?': type('string').describe('The name of the function definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      type({ FunctionDefinitionId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }),
    )
    .output(ListFunctionDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      type({
        FunctionDefinitionId: 'string',
        'DefaultConfig?': type({ 'Execution?': FunctionDefaultExecutionConfigSchema }).describe(
          'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
        ),
        'Functions?': type(FunctionSchema)
          .array()
          .describe('A list of Lambda functions in this function definition version.'),
      }),
    )
    .output(CreateFunctionDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroups: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroups: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'ConnectorDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the connector definition version for this group.'),
          ),
          'CoreDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the core definition version for this group.'),
          ),
          'DeviceDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the device definition version for this group.'),
          ),
          'FunctionDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the function definition version for this group.'),
          ),
          'LoggerDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the logger definition version for this group.'),
          ),
          'ResourceDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the resource definition version for this group.'),
          ),
          'SubscriptionDefinitionVersionArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the subscription definition version for this group.',
            ),
          ),
        }).describe('Information about a group version.'),
        Name: type('string').describe('The name of the group.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(ListGroupCertificateAuthoritiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(CreateGroupCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersions: t.procedure
    .input(type({ GroupId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListGroupVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      type({
        GroupId: 'string',
        'ConnectorDefinitionVersionArn?': type('string').describe(
          'The ARN of the connector definition version for this group.',
        ),
        'CoreDefinitionVersionArn?': type('string').describe(
          'The ARN of the core definition version for this group.',
        ),
        'DeviceDefinitionVersionArn?': type('string').describe(
          'The ARN of the device definition version for this group.',
        ),
        'FunctionDefinitionVersionArn?': type('string').describe(
          'The ARN of the function definition version for this group.',
        ),
        'LoggerDefinitionVersionArn?': type('string').describe(
          'The ARN of the logger definition version for this group.',
        ),
        'ResourceDefinitionVersionArn?': type('string').describe(
          'The ARN of the resource definition version for this group.',
        ),
        'SubscriptionDefinitionVersionArn?': type('string').describe(
          'The ARN of the subscription definition version for this group.',
        ),
      }),
    )
    .output(CreateGroupVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggers: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListLoggerDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggers: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
        }).describe('Information about a logger definition version.'),
        'Name?': type('string').describe('The name of the logger definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(type({ LoggerDefinitionId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListLoggerDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      type({
        LoggerDefinitionId: 'string',
        'Loggers?': type(LoggerSchema).array().describe('A list of loggers.'),
      }),
    )
    .output(CreateLoggerDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResources: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListResourceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResources: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'Resources?': type(ListOfResourceSchema).and(
            type('unknown').describe('A list of resources.'),
          ),
        }).describe('Information about a resource definition version.'),
        'Name?': type('string').describe('The name of the resource definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      type({ 'MaxResults?': 'string', 'NextToken?': 'string', ResourceDefinitionId: 'string' }),
    )
    .output(ListResourceDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      type({
        ResourceDefinitionId: 'string',
        'Resources?': type(ResourceSchema).array().describe('A list of resources.'),
      }),
    )
    .output(CreateResourceDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassUpdates: t.procedure
    .input(
      type({
        S3UrlSignerRole: type('string').describe(
          'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
        ),
        SoftwareToUpdate: type("'core' | 'ota_agent'").describe(
          'The piece of software on the Greengrass core that will be updated.',
        ),
        'UpdateAgentLogLevel?': type(
          "'NONE' | 'TRACE' | 'DEBUG' | 'VERBOSE' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
        ).describe(
          'The minimum level of log statements that should be logged by the OTA Agent during an update.',
        ),
        UpdateTargets: type(StringSchema)
          .array()
          .describe(
            'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
          ),
        UpdateTargetsArchitecture: type("'armv6l' | 'armv7l' | 'x86_64' | 'aarch64'").describe(
          'The architecture of the cores which are the targets of an update.',
        ),
        UpdateTargetsOperatingSystem: type(
          "'ubuntu' | 'raspbian' | 'amazon_linux' | 'openwrt'",
        ).describe('The operating system of the cores which are the targets of an update.'),
      }),
    )
    .output(CreateSoftwareUpdateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptions: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListSubscriptionDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptions: t.procedure
    .input(
      type({
        'InitialVersion?': type({
          'Subscriptions?': type(ListOfSubscriptionSchema).and(
            type('unknown').describe('A list of subscriptions.'),
          ),
        }).describe('Information about a subscription definition version.'),
        'Name?': type('string').describe('The name of the subscription definition.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(CreateSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      type({ 'MaxResults?': 'string', 'NextToken?': 'string', SubscriptionDefinitionId: 'string' }),
    )
    .output(ListSubscriptionDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      type({
        SubscriptionDefinitionId: 'string',
        'Subscriptions?': type(SubscriptionSchema).array().describe('A list of subscriptions.'),
      }),
    )
    .output(CreateSubscriptionDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(type({ ConnectorDefinitionId: 'string' }))
    .output(GetConnectorDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(
      type({
        ConnectorDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(type({ ConnectorDefinitionId: 'string' }))
    .output(DeleteConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(type({ CoreDefinitionId: 'string' }))
    .output(GetCoreDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(
      type({
        CoreDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(type({ CoreDefinitionId: 'string' }))
    .output(DeleteCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(type({ DeviceDefinitionId: 'string' }))
    .output(GetDeviceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(
      type({
        DeviceDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(type({ DeviceDefinitionId: 'string' }))
    .output(DeleteDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(type({ FunctionDefinitionId: 'string' }))
    .output(GetFunctionDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(
      type({
        FunctionDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(type({ FunctionDefinitionId: 'string' }))
    .output(DeleteFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupId: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(GetGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupId: t.procedure
    .input(
      type({ GroupId: 'string', 'Name?': type('string').describe('The name of the definition.') }),
    )
    .output(UpdateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupId: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(type({ LoggerDefinitionId: 'string' }))
    .output(GetLoggerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(
      type({
        LoggerDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(type({ LoggerDefinitionId: 'string' }))
    .output(DeleteLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(type({ ResourceDefinitionId: 'string' }))
    .output(GetResourceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(
      type({
        ResourceDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(type({ ResourceDefinitionId: 'string' }))
    .output(DeleteResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(type({ SubscriptionDefinitionId: 'string' }))
    .output(GetSubscriptionDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(
      type({
        SubscriptionDefinitionId: 'string',
        'Name?': type('string').describe('The name of the definition.'),
      }),
    )
    .output(UpdateSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(type({ SubscriptionDefinitionId: 'string' }))
    .output(DeleteSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdStatus: t.procedure
    .input(type({ BulkDeploymentId: 'string' }))
    .output(GetBulkDeploymentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(type({ ThingName: 'string' }))
    .output(GetConnectivityInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      type({
        ThingName: 'string',
        'ConnectivityInfo?': type(ConnectivityInfoSchema)
          .array()
          .describe('A list of connectivity info.'),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId:
    t.procedure
      .input(
        type({
          ConnectorDefinitionId: 'string',
          ConnectorDefinitionVersionId: 'string',
          'NextToken?': 'string',
        }),
      )
      .output(GetConnectorDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId: t.procedure
    .input(type({ CoreDefinitionId: 'string', CoreDefinitionVersionId: 'string' }))
    .output(GetCoreDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus: t.procedure
    .input(type({ DeploymentId: 'string', GroupId: 'string' }))
    .output(GetDeploymentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId: t.procedure
    .input(
      type({
        DeviceDefinitionId: 'string',
        DeviceDefinitionVersionId: 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetDeviceDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId:
    t.procedure
      .input(
        type({
          FunctionDefinitionId: 'string',
          FunctionDefinitionVersionId: 'string',
          'NextToken?': 'string',
        }),
      )
      .output(GetFunctionDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId: t.procedure
    .input(type({ CertificateAuthorityId: 'string', GroupId: 'string' }))
    .output(GetGroupCertificateAuthorityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(GetGroupCertificateConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(
      type({
        GroupId: 'string',
        'CertificateExpiryInMilliseconds?': type('string').describe(
          'The amount of time remaining before the certificate expires, in milliseconds.',
        ),
      }),
    )
    .output(UpdateGroupCertificateConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersionsGroupVersionId: t.procedure
    .input(type({ GroupId: 'string', GroupVersionId: 'string' }))
    .output(GetGroupVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId: t.procedure
    .input(
      type({
        LoggerDefinitionId: 'string',
        LoggerDefinitionVersionId: 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetLoggerDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId:
    t.procedure
      .input(type({ ResourceDefinitionId: 'string', ResourceDefinitionVersionId: 'string' }))
      .output(GetResourceDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId:
    t.procedure
      .input(
        type({
          'NextToken?': 'string',
          SubscriptionDefinitionId: 'string',
          SubscriptionDefinitionVersionId: 'string',
        }),
      )
      .output(GetSubscriptionDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(type({ ThingName: 'string' }))
    .output(GetThingRuntimeConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(
      type({
        ThingName: 'string',
        'TelemetryConfiguration?': type({
          'Telemetry?': type(TelemetrySchema).and(
            type('unknown').describe('Configure telemetry to be on or off.'),
          ),
        }).describe('Configuration settings for running telemetry.'),
      }),
    )
    .output(UpdateThingRuntimeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports: t.procedure
    .input(type({ BulkDeploymentId: 'string', 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListBulkDeploymentDetailedReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeployments: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListBulkDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassBulkDeployments: t.procedure
    .input(
      type({
        ExecutionRoleArn: type('string').describe(
          "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
        ),
        InputFileUri: type('string').describe(
          "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    )
    .output(StartBulkDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeploymentsReset: t.procedure
    .input(
      type({
        GroupId: 'string',
        'Force?': type('boolean').describe('If true, performs a best-effort only core reset.'),
      }),
    )
    .output(ResetDeploymentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassBulkDeploymentsBulkDeploymentIdStop: t.procedure
    .input(type({ BulkDeploymentId: 'string' }))
    .output(StopBulkDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
