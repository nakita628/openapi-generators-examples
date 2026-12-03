import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnterpriseCrmEventbusProtoEventParametersSchema,
  EnterpriseCrmEventbusProtoTeardownSchema,
  EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
  EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema,
  EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema,
  EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema,
  EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
  GoogleCloudIntegrationsV1alphaAuthConfigSchema,
  GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema,
  GoogleCloudIntegrationsV1alphaCertificateSchema,
  GoogleCloudIntegrationsV1alphaClientCertificateSchema,
  GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
  GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
  GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
  GoogleCloudIntegrationsV1alphaCredentialSchema,
  GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
  GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema,
  GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema,
  GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
  GoogleCloudIntegrationsV1alphaGetClientResponseSchema,
  GoogleCloudIntegrationsV1alphaIntegrationParameterSchema,
  GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
  GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema,
  GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema,
  GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema,
  GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema,
  GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema,
  GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema,
  GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema,
  GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema,
  GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema,
  GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema,
  GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema,
  GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema,
  GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema,
  GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
  GoogleCloudIntegrationsV1alphaSuspensionSchema,
  GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema,
  GoogleCloudIntegrationsV1alphaTaskConfigSchema,
  GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaTriggerConfigSchema,
  GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaValueTypeSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CallbackGenerateToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'code?': 'string',
        'gcpProjectId?': 'string',
        'product?': "'UNSPECIFIED_PRODUCT' | 'IP' | 'APIGEE' | 'SECURITY'",
        'redirectUri?': 'string',
        'state?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorPlatformRegionsEnumerate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationVersionTakeoverEditLock: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        integrationVersion: 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'clientCertificate.passphrase?': 'string',
        'clientCertificate.sslCertificate?': 'string',
        'channelTopic?': type('string').describe(
          'The Channel topic defined by salesforce once an channel is opened',
        ),
        'createTime?': type('string').describe('Output only. Time when the channel is created'),
        'deleteTime?': type('string').describe(
          'Output only. Time when the channel was deleted. Empty if not deleted.',
        ),
        'description?': type('string').describe('The description for this channel'),
        'displayName?': type('string').describe(
          'Client level unique name/alias to easily reference a channel.',
        ),
        'isActive?': type('boolean').describe(
          'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
        ),
        'lastReplayId?': type('string').describe('Last sfdc messsage replay id for channel'),
        'updateTime?': type('string').describe(
          'Output only. Time when the channel was last updated',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameDownload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fileFormat?': "'FILE_FORMAT_UNSPECIFIED' | 'JSON' | 'YAML'",
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExecute: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'doNotPropagateError?': type('boolean').describe(
          'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
        ),
        'executionId?': type('string').describe(
          'Optional. The id of the ON_HOLD execution to be resumed.',
        ),
        'inputParameters?': type({
          '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema,
        }).describe('Optional. Input parameters used by integration execution.'),
        'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
          .array()
          .describe(
            'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
          ),
        'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
          'Optional. Passed in as parameters to each integration execution. Redacted',
        ),
        'requestId?': type('string').describe(
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
        ),
        'triggerId?': type('string').describe(
          'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLift: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'suspensionResult?': type('string').describe(
          'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NamePublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameResolve: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'suspension?': GoogleCloudIntegrationsV1alphaSuspensionSchema.describe(
          'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSchedule: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'inputParameters?': type({
          '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema,
        }).describe('Optional. Input parameters used by integration execution.'),
        'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
          .array()
          .describe(
            'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
          ),
        'parameters?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
          'Passed in as parameters to each integration execution.',
        ),
        'requestId?': type('string').describe(
          'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
        ),
        'scheduleTime?': type('string').describe(
          'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
        ),
        'triggerId?': type('string').describe(
          'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameTest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'clientId?': type('string').describe(
          'Required. This is used to identify the client on whose behalf the event will be executed.',
        ),
        'deadlineSecondsTime?': type('string').describe('Optional. custom deadline of the rpc'),
        'inputParameters?': type({
          '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema,
        }).describe('Optional. Input parameters used during integration execution.'),
        'integrationVersion?': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.describe(
          'Required. integration config to execute the workflow',
        ),
        'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
          'Optional. Passed in as parameters to each integration execution.',
        ),
        'testMode?': type('boolean').describe(
          'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
        ),
        'triggerId?': type('string').describe(
          'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUnpublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppsScriptProjects: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'appsScriptProject?': type('string').describe(
          'The name of the Apps Script project to be created.',
        ),
        'authConfigId?': type('string').describe(
          'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppsScriptProjectsLink: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'scriptId?': type('string').describe('The id of the Apps Script project to be linked.'),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAuthConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAuthConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'clientCertificate.encryptedPrivateKey?': 'string',
        'clientCertificate.passphrase?': 'string',
        'clientCertificate.sslCertificate?': 'string',
        'certificateId?': type('string').describe('Certificate id for client certificate'),
        'createTime?': type('string').describe(
          'Output only. The timestamp when the auth config is created.',
        ),
        'creatorEmail?': type('string').describe(
          "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
        'credentialType?': type(
          "'CREDENTIAL_TYPE_UNSPECIFIED' | 'USERNAME_AND_PASSWORD' | 'API_KEY' | 'OAUTH2_AUTHORIZATION_CODE' | 'OAUTH2_IMPLICIT' | 'OAUTH2_CLIENT_CREDENTIALS' | 'OAUTH2_RESOURCE_OWNER_CREDENTIALS' | 'JWT' | 'AUTH_TOKEN' | 'SERVICE_ACCOUNT' | 'CLIENT_CERTIFICATE_ONLY' | 'OIDC_TOKEN'",
        ).describe('Credential type of the encrypted credential.'),
        'decryptedCredential?':
          GoogleCloudIntegrationsV1alphaCredentialSchema.describe('Raw auth credentials.'),
        'description?': type('string').describe('A description of the auth config.'),
        'displayName?': type('string').describe('The name of the auth config.'),
        'encryptedCredential?': type('string').describe(
          'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
        ),
        'expiryNotificationDuration?': type('string[]').describe(
          'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
        ),
        'lastModifierEmail?': type('string').describe(
          "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
        'name?': type('string').describe(
          'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
        ),
        'overrideValidTime?': type('string').describe(
          'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
        ),
        'reason?': type('string').describe('The reason / details of the current status.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'VALID' | 'INVALID' | 'SOFT_DELETED' | 'EXPIRED' | 'UNAUTHORIZED' | 'UNSUPPORTED'",
        ).describe('The status of the auth config.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the auth config is modified.',
        ),
        'validTime?': type('string').describe(
          "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
        ),
        'visibility?': type(
          "'AUTH_CONFIG_VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'CLIENT_VISIBLE'",
        ).describe('The visibility of the auth config.'),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaAuthConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'certificateStatus?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'EXPIRED'").describe(
          'Status of the certificate',
        ),
        'credentialId?': type('string').describe(
          'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
        ),
        'description?': type('string').describe('Description of the certificate'),
        'displayName?': type('string').describe('Name of the certificate'),
        'name?': type('string').describe('Output only. Auto generated primary key'),
        'rawCertificate?': GoogleCloudIntegrationsV1alphaClientCertificateSchema.describe(
          'Input only. Raw client certificate which would be registered with trawler',
        ),
        'requestorId?': type('string').describe(
          'Immutable. Requestor ID to be used to register certificate with trawler',
        ),
        'validEndTime?': type('string').describe(
          'Output only. The timestamp after which certificate will expire',
        ),
        'validStartTime?': type('string').describe(
          'Output only. The timestamp after which certificate will be valid',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentClientmetadata: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentClients: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGetClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsDeprovision: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsProvision: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.describe(
          'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
        ),
        'createSampleWorkflows?': type('boolean').describe(
          'Optional. Indicates if sample workflow should be created along with provisioning',
        ),
        'provisionGmek?': type('boolean').describe(
          'Optional. Indicates provision with GMEK or CMEK',
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsSwitch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.describe(
          'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCloudFunctions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'functionName?': type('string').describe('The function name of CF to be created'),
        'functionRegion?': type('string').describe('The function region of CF to be created'),
        'projectId?': type('string').describe(
          'Indicates the id of the GCP project that the function will be created in.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentExecutions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'filterParams.customFilter?': 'string',
        'filterParams.endTime?': 'string',
        'filterParams.eventStatuses?': 'string[]',
        'filterParams.executionId?': 'string',
        'filterParams.parameterKey?': 'string',
        'filterParams.parameterPairKey?': 'string',
        'filterParams.parameterPairValue?': 'string',
        'filterParams.parameterType?': 'string',
        'filterParams.parameterValue?': 'string',
        'filterParams.startTime?': 'string',
        'filterParams.taskStatuses?': 'string[]',
        'filterParams.workflowName?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
        'refreshAcl?': 'boolean',
        'truncateParams?': 'boolean',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIntegrations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuntimeActionSchemas: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuntimeEntitySchemas: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSfdcChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSfdcChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'channelTopic?': type('string').describe(
          'The Channel topic defined by salesforce once an channel is opened',
        ),
        'createTime?': type('string').describe('Output only. Time when the channel is created'),
        'deleteTime?': type('string').describe(
          'Output only. Time when the channel was deleted. Empty if not deleted.',
        ),
        'description?': type('string').describe('The description for this channel'),
        'displayName?': type('string').describe(
          'Client level unique name/alias to easily reference a channel.',
        ),
        'isActive?': type('boolean').describe(
          'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
        ),
        'lastReplayId?': type('string').describe('Last sfdc messsage replay id for channel'),
        'name?': type('string').describe(
          'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Time when the channel was last updated',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSfdcInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSfdcInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'authConfigId?': type('string[]').describe(
          'A list of AuthConfigs that can be tried to open the channel to SFDC',
        ),
        'createTime?': type('string').describe('Output only. Time when the instance is created'),
        'deleteTime?': type('string').describe(
          'Output only. Time when the instance was deleted. Empty if not deleted.',
        ),
        'description?': type('string').describe('A description of the sfdc instance.'),
        'displayName?': type('string').describe(
          'User selected unique name/alias to easily reference an instance.',
        ),
        'name?': type('string').describe(
          'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
        ),
        'serviceAuthority?': type('string').describe(
          'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
        ),
        'sfdcOrgId?': type('string').describe('The SFDC Org Id. This is defined in salesforce.'),
        'updateTime?': type('string').describe(
          'Output only. Time when the instance was last updated',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSuspensions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentVersions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'fieldMask?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentVersions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'newIntegration?': 'boolean',
        'createTime?': type('string').describe('Output only. Auto-generated.'),
        'databasePersistencePolicy?': type(
          "'DATABASE_PERSISTENCE_POLICY_UNSPECIFIED' | 'DATABASE_PERSISTENCE_DISABLED'",
        ).describe(
          'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
        ),
        'description?': type('string').describe('Optional. The integration description.'),
        'errorCatcherConfigs?': type(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema)
          .array()
          .describe("Optional. Error Catch Task configuration for the integration. It's optional."),
        'integrationParameters?': type(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema)
          .array()
          .describe(
            'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
          ),
        'integrationParametersInternal?':
          EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.describe(
            'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
          ),
        'lastModifierEmail?': type('string').describe(
          "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
        'lockHolder?': type('string').describe(
          "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
        'name?': type('string').describe('Output only. Auto-generated primary key.'),
        'origin?': type(
          "'UNSPECIFIED' | 'UI' | 'PIPER_V2' | 'PIPER_V3' | 'APPLICATION_IP_PROVISIONING'",
        ).describe('Optional. The origin that indicates where this integration is coming from.'),
        'parentTemplateId?': type('string').describe(
          'Optional. The id of the template which was used to create this integration_version.',
        ),
        'runAsServiceAccount?': type('string').describe(
          'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
        ),
        'snapshotNumber?': type('string').describe(
          'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
        ),
        'state?': type(
          "'INTEGRATION_STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'SNAPSHOT'",
        ).describe('Output only. User should not set it as an input.'),
        'status?': type("'UNKNOWN' | 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'SNAPSHOT'").describe(
          'Output only. Generated by eventbus. User should not set it as an input.',
        ),
        'taskConfigs?': type(GoogleCloudIntegrationsV1alphaTaskConfigSchema)
          .array()
          .describe(
            "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
          ),
        'taskConfigsInternal?': type(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema)
          .array()
          .describe(
            "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
          ),
        'teardown?': EnterpriseCrmEventbusProtoTeardownSchema.describe(
          'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
        ),
        'triggerConfigs?': type(GoogleCloudIntegrationsV1alphaTriggerConfigSchema)
          .array()
          .describe('Optional. Trigger configurations.'),
        'triggerConfigsInternal?': type(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema)
          .array()
          .describe('Optional. Trigger configurations.'),
        'updateTime?': type('string').describe('Output only. Auto-generated.'),
        'userLabel?': type('string').describe(
          'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentVersionsUpload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'content?': type('string').describe('The textproto of the integration_version.'),
        'fileFormat?': type("'FILE_FORMAT_UNSPECIFIED' | 'JSON' | 'YAML'").describe(
          'File format for upload request.',
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
