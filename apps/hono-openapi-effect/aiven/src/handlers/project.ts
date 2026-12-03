import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AIGatewayKeyCreateRequestBodySchema,
  AIGatewayKeyCreateResponseSchema,
  AIGatewayKeyGetResponseSchema,
  AIGatewayKeyListResponseSchema,
  AIGatewayKeyOwnerListResponseSchema,
  AIGatewayKeyUpdateRequestBodySchema,
  AIGatewayKeyUpdateResponseSchema,
  AIGatewayModelListResponseSchema,
  AIGatewayProjectBudgetGetResponseSchema,
  AIGatewayProjectBudgetSetResponseSchema,
  AIGatewayUsageGetResponseSchema,
  ListProjectCloudsResponseSchema,
  ListProjectVpcPeeringConnectionTypesResponseSchema,
  ProjectAlertsListResponseSchema,
  ProjectCreateRequestBodySchema,
  ProjectCreateResponseSchema,
  ProjectDeleteResponseSchema,
  ProjectGenerateSbomDownloadUrlResponseSchema,
  ProjectGetResponseSchema,
  ProjectGetEventLogsResponseSchema,
  ProjectInviteResponseSchema,
  ProjectInviteAcceptResponseSchema,
  ProjectInviteDeleteResponseSchema,
  ProjectListResponseSchema,
  ProjectPrivatelinkAvailabilityListResponseSchema,
  ProjectServicePlanListResponseSchema,
  ProjectServicePlanPriceGetResponseSchema,
  ProjectServicePlanSpecsGetResponseSchema,
  ProjectServiceTypesGetResponseSchema,
  ProjectServiceTypesListResponseSchema,
  ProjectTagsListResponseSchema,
  ProjectTagsReplaceRequestBodySchema,
  ProjectTagsReplaceResponseSchema,
  ProjectTagsUpdateRequestBodySchema,
  ProjectTagsUpdateResponseSchema,
  ProjectUpdateRequestBodySchema,
  ProjectUpdateResponseSchema,
  ProjectUserListResponseSchema,
  ProjectUserRemoveResponseSchema,
  ProjectUserUpdateResponseSchema,
  VpcCreateRequestBodySchema,
  VpcCreateResponseSchema,
  VpcDeleteResponseSchema,
  VpcGetResponseSchema,
  VpcListResponseSchema,
  VpcPeeringConnectionCreateRequestBodySchema,
  VpcPeeringConnectionCreateResponseSchema,
  VpcPeeringConnectionDeleteResponseSchema,
  VpcPeeringConnectionUpdateRequestBodySchema,
  VpcPeeringConnectionUpdateResponseSchema,
  VpcPeeringConnectionWithRegionDeleteResponseSchema,
  VpcPeeringConnectionWithResourceGroupDeleteResponseSchema,
  VpcPeeringConnectionsRefreshResponseSchema,
  ProjectCreditsClaimResponseSchema,
  ProjectCreditsListResponseSchema,
  ProjectInvoiceListResponseSchema,
  ProjectKmsGetCAResponseSchema,
  CMKAccessCheckTriggerResponseSchema,
  CMKAccessorsListResponseSchema,
  CMKCreateRequestBodySchema,
  CMKCreateResponseSchema,
  CMKDeleteResponseSchema,
  CMKGetResponseSchema,
  CMKListResponseSchema,
  CMKServiceAssociationsListResponseSchema,
  CMKUpdateRequestBodySchema,
  CMKUpdateResponseSchema,
  ServiceClickHouseCurrentQueriesResponseSchema,
  ServiceClickHouseDatabaseCreateRequestBodySchema,
  ServiceClickHouseDatabaseCreateResponseSchema,
  ServiceClickHouseDatabaseDeleteResponseSchema,
  ServiceClickHouseDatabaseListResponseSchema,
  ServiceClickHousePasswordResetRequestBodySchema,
  ServiceClickHousePasswordResetResponseSchema,
  ServiceClickHouseQueryRequestBodySchema,
  ServiceClickHouseQueryResponseSchema,
  ServiceClickHouseQueryStatsResponseSchema,
  ServiceClickHouseRoleDeleteResponseSchema,
  ServiceClickHouseRoleListResponseSchema,
  ServiceClickHouseTieredStorageSummaryResponseSchema,
  ServiceClickHouseUserCreateRequestBodySchema,
  ServiceClickHouseUserCreateResponseSchema,
  ServiceClickHouseUserDeleteResponseSchema,
  ServiceClickHouseUserListResponseSchema,
  ServiceFlinkCancelApplicationDeploymentResponseSchema,
  ServiceFlinkCancelJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationRequestBodySchema,
  ServiceFlinkCreateApplicationResponseSchema,
  ServiceFlinkCreateApplicationDeploymentRequestBodySchema,
  ServiceFlinkCreateApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationVersionRequestBodySchema,
  ServiceFlinkCreateApplicationVersionResponseSchema,
  ServiceFlinkCreateJarApplicationRequestBodySchema,
  ServiceFlinkCreateJarApplicationResponseSchema,
  ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema,
  ServiceFlinkCreateJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateJarApplicationVersionResponseSchema,
  ServiceFlinkDeleteApplicationResponseSchema,
  ServiceFlinkDeleteApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteApplicationVersionResponseSchema,
  ServiceFlinkDeleteJarApplicationResponseSchema,
  ServiceFlinkDeleteJarApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteJarApplicationVersionResponseSchema,
  ServiceFlinkGetApplicationResponseSchema,
  ServiceFlinkGetApplicationDeploymentResponseSchema,
  ServiceFlinkGetApplicationVersionResponseSchema,
  ServiceFlinkGetJarApplicationResponseSchema,
  ServiceFlinkGetJarApplicationDeploymentResponseSchema,
  ServiceFlinkGetJarApplicationVersionResponseSchema,
  ServiceFlinkJobDetailsResponseSchema,
  ServiceFlinkJobsListResponseSchema,
  ServiceFlinkListApplicationDeploymentsResponseSchema,
  ServiceFlinkListApplicationsResponseSchema,
  ServiceFlinkListJarApplicationDeploymentsResponseSchema,
  ServiceFlinkListJarApplicationsResponseSchema,
  ServiceFlinkOverviewResponseSchema,
  ServiceFlinkStopApplicationDeploymentResponseSchema,
  ServiceFlinkStopJarApplicationDeploymentResponseSchema,
  ServiceFlinkUpdateApplicationRequestBodySchema,
  ServiceFlinkUpdateApplicationResponseSchema,
  ServiceFlinkUpdateJarApplicationRequestBodySchema,
  ServiceFlinkUpdateJarApplicationResponseSchema,
  ServiceFlinkValidateApplicationVersionRequestBodySchema,
  ServiceFlinkValidateApplicationVersionResponseSchema,
  ServiceKafkaAclAddRequestBodySchema,
  ServiceKafkaAclAddResponseSchema,
  ServiceKafkaAclDeleteResponseSchema,
  ServiceKafkaAclListResponseSchema,
  ServiceKafkaConnectCreateConnectorRequestBodySchema,
  ServiceKafkaConnectCreateConnectorResponseSchema,
  ServiceKafkaConnectDeleteConnectorResponseSchema,
  ServiceKafkaConnectEditConnectorRequestBodySchema,
  ServiceKafkaConnectEditConnectorResponseSchema,
  ServiceKafkaConnectGetAvailableConnectorsResponseSchema,
  ServiceKafkaConnectGetConnectorConfigurationResponseSchema,
  ServiceKafkaConnectGetConnectorStatusResponseSchema,
  ServiceKafkaConnectListResponseSchema,
  ServiceKafkaConnectPauseConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorTaskResponseSchema,
  ServiceKafkaConnectResumeConnectorResponseSchema,
  ServiceKafkaConnectStopConnectorResponseSchema,
  ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema,
  ServiceKafkaConnectValidateCustomPluginClassesResponseSchema,
  ServiceKafkaNativeAclAddRequestBodySchema,
  ServiceKafkaNativeAclAddResponseSchema,
  ServiceKafkaNativeAclDeleteResponseSchema,
  ServiceKafkaNativeAclGetResponseSchema,
  ServiceKafkaNativeAclListResponseSchema,
  ServiceKafkaQuotaCreateRequestBodySchema,
  ServiceKafkaQuotaCreateResponseSchema,
  ServiceKafkaQuotaDeleteResponseSchema,
  ServiceKafkaQuotaDescribeResponseSchema,
  ServiceKafkaQuotaListResponseSchema,
  ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema,
  ServiceKafkaTieredStorageStorageUsageTotalResponseSchema,
  ServiceKafkaTieredStorageSummaryResponseSchema,
  ServiceKafkaTopicCreateRequestBodySchema,
  ServiceKafkaTopicCreateResponseSchema,
  ServiceKafkaTopicDeleteResponseSchema,
  ServiceKafkaTopicGetResponseSchema,
  ServiceKafkaTopicListResponseSchema,
  ServiceKafkaTopicMessageListRequestBodySchema,
  ServiceKafkaTopicMessageListResponseSchema,
  ServiceKafkaTopicMessageProduceRequestBodySchema,
  ServiceKafkaTopicMessageProduceResponseSchema,
  ServiceKafkaTopicUpdateRequestBodySchema,
  ServiceKafkaTopicUpdateResponseSchema,
  ServiceSchemaRegistryAclAddRequestBodySchema,
  ServiceSchemaRegistryAclAddResponseSchema,
  ServiceSchemaRegistryAclDeleteResponseSchema,
  ServiceSchemaRegistryAclListResponseSchema,
  ServiceSchemaRegistryCompatibilityRequestBodySchema,
  ServiceSchemaRegistryCompatibilityResponseSchema,
  ServiceSchemaRegistryGlobalConfigGetResponseSchema,
  ServiceSchemaRegistryGlobalConfigPutRequestBodySchema,
  ServiceSchemaRegistryGlobalConfigPutResponseSchema,
  ServiceSchemaRegistrySchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigPutRequestBodySchema,
  ServiceSchemaRegistrySubjectConfigPutResponseSchema,
  ServiceSchemaRegistrySubjectDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionPostRequestBodySchema,
  ServiceSchemaRegistrySubjectVersionPostResponseSchema,
  ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionsGetResponseSchema,
  ServiceSchemaRegistrySubjectsResponseSchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema,
  MySQLServiceQueryStatisticsRequestBodySchema,
  MySQLServiceQueryStatisticsResponseSchema,
  ServiceOpenSearchAclGetResponseSchema,
  ServiceOpenSearchAclSetRequestBodySchema,
  ServiceOpenSearchAclSetResponseSchema,
  ServiceOpenSearchAclUpdateRequestBodySchema,
  ServiceOpenSearchAclUpdateResponseSchema,
  ServiceOpenSearchIndexCloseResponseSchema,
  ServiceOpenSearchIndexCloseMultipleRequestBodySchema,
  ServiceOpenSearchIndexCloseMultipleResponseSchema,
  ServiceOpenSearchIndexDeleteResponseSchema,
  ServiceOpenSearchIndexListResponseSchema,
  ServiceOpenSearchIndexOpenResponseSchema,
  ServiceOpenSearchIndexOpenMultipleRequestBodySchema,
  ServiceOpenSearchIndexOpenMultipleResponseSchema,
  ServiceOpenSearchSecurityGetResponseSchema,
  ServiceOpenSearchSecurityResetRequestBodySchema,
  ServiceOpenSearchSecurityResetResponseSchema,
  ServiceOpenSearchSecuritySetRequestBodySchema,
  ServiceOpenSearchSecuritySetResponseSchema,
  ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema,
  ServiceOpensearchCustomRepoCreateSnapshotResponseSchema,
  ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema,
  ServiceOpensearchCustomRepoListSnapshotsResponseSchema,
  ServiceOpensearchCustomRepoNameVerifyResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema,
  ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema,
  ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema,
  ServiceOpensearchListCustomReposResponseSchema,
  ServiceOpensearchListRestorationsInProgressResponseSchema,
  ServiceOpensearchTieredStorageSummaryResponseSchema,
  PGServiceAvailableExtensionsResponseSchema,
  PGServiceQueryStatisticsRequestBodySchema,
  PGServiceQueryStatisticsResponseSchema,
  PGServiceQueryStatisticsDeprecatedResponseSchema,
  ServicePGBouncerCreateRequestBodySchema,
  ServicePGBouncerCreateResponseSchema,
  ServicePGBouncerDeleteResponseSchema,
  ServicePGBouncerUpdateRequestBodySchema,
  ServicePGBouncerUpdateResponseSchema,
  ServiceThanosStorageSummaryResponseSchema,
  ListProjectServiceTypesResponseSchema,
  ProjectGetServiceLogsRequestBodySchema,
  ProjectGetServiceLogsResponseSchema,
  ProjectServiceTagsListResponseSchema,
  ProjectServiceTagsReplaceRequestBodySchema,
  ProjectServiceTagsReplaceResponseSchema,
  ProjectServiceTagsUpdateRequestBodySchema,
  ProjectServiceTagsUpdateResponseSchema,
  ServiceAlertsListResponseSchema,
  ServiceBackupToAnotherRegionReportRequestBodySchema,
  ServiceBackupToAnotherRegionReportResponseSchema,
  ServiceBackupsGetResponseSchema,
  ServiceCancelQueryRequestBodySchema,
  ServiceCancelQueryResponseSchema,
  ServiceCreateRequestBodySchema,
  ServiceCreateResponseSchema,
  ServiceDataHubRotateInternalSecretsResponseSchema,
  ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema,
  ServiceDataHubRotateTokenServiceSecretsResponseSchema,
  ServiceDatabaseCreateRequestBodySchema,
  ServiceDatabaseCreateResponseSchema,
  ServiceDatabaseDeleteResponseSchema,
  ServiceDatabaseListResponseSchema,
  ServiceDeleteResponseSchema,
  ServiceEnableWritesResponseSchema,
  ServiceGetResponseSchema,
  ServiceGetMigrationStatusResponseSchema,
  ServiceListResponseSchema,
  ServiceMaintenanceStartResponseSchema,
  ServiceMetricsFetchRequestBodySchema,
  ServiceMetricsFetchResponseSchema,
  ServicePrivatelinkAWSConnectionListResponseSchema,
  ServicePrivatelinkAWSCreateRequestBodySchema,
  ServicePrivatelinkAWSCreateResponseSchema,
  ServicePrivatelinkAWSDeleteResponseSchema,
  ServicePrivatelinkAWSGetResponseSchema,
  ServicePrivatelinkAWSUpdateRequestBodySchema,
  ServicePrivatelinkAWSUpdateResponseSchema,
  ServicePrivatelinkAzureConnectionApprovalResponseSchema,
  ServicePrivatelinkAzureConnectionListResponseSchema,
  ServicePrivatelinkAzureConnectionUpdateRequestBodySchema,
  ServicePrivatelinkAzureConnectionUpdateResponseSchema,
  ServicePrivatelinkAzureCreateRequestBodySchema,
  ServicePrivatelinkAzureCreateResponseSchema,
  ServicePrivatelinkAzureDeleteResponseSchema,
  ServicePrivatelinkAzureGetResponseSchema,
  ServicePrivatelinkAzureRefreshResponseSchema,
  ServicePrivatelinkAzureUpdateRequestBodySchema,
  ServicePrivatelinkAzureUpdateResponseSchema,
  ServicePrivatelinkGoogleConnectionCreateRequestBodySchema,
  ServicePrivatelinkGoogleConnectionCreateResponseSchema,
  ServicePrivatelinkGoogleConnectionListResponseSchema,
  ServicePrivatelinkGoogleCreateResponseSchema,
  ServicePrivatelinkGoogleDeleteResponseSchema,
  ServicePrivatelinkGoogleGetResponseSchema,
  ServicePrivatelinkGoogleRefreshResponseSchema,
  ServiceQueryActivityRequestBodySchema,
  ServiceQueryActivityResponseSchema,
  ServiceQueryStatisticsResetResponseSchema,
  ServiceServiceTypeUpdateRequestBodySchema,
  ServiceServiceTypeUpdateResponseSchema,
  ServiceTaskCreateRequestBodySchema,
  ServiceTaskCreateResponseSchema,
  ServiceTaskGetResponseSchema,
  ServiceUpdateRequestBodySchema,
  ServiceUpdateResponseSchema,
  ServiceUserCreateRequestBodySchema,
  ServiceUserCreateResponseSchema,
  ServiceUserCredentialsModifyRequestBodySchema,
  ServiceUserCredentialsModifyResponseSchema,
  ServiceUserCredentialsResetResponseSchema,
  ServiceUserDeleteResponseSchema,
  ServiceUserGetResponseSchema,
  ServiceIntegrationCreateRequestBodySchema,
  ServiceIntegrationCreateResponseSchema,
  ServiceIntegrationDeleteResponseSchema,
  ServiceIntegrationEndpointCreateRequestBodySchema,
  ServiceIntegrationEndpointCreateResponseSchema,
  ServiceIntegrationEndpointDeleteResponseSchema,
  ServiceIntegrationEndpointGetResponseSchema,
  ServiceIntegrationEndpointListResponseSchema,
  ServiceIntegrationEndpointTypesResponseSchema,
  ServiceIntegrationEndpointUpdateRequestBodySchema,
  ServiceIntegrationEndpointUpdateResponseSchema,
  ServiceIntegrationGetResponseSchema,
  ServiceIntegrationListResponseSchema,
  ServiceIntegrationTypesResponseSchema,
  ServiceIntegrationUpdateRequestBodySchema,
  ServiceIntegrationUpdateResponseSchema,
  ProjectStaticIPAssociateRequestBodySchema,
  ProjectStaticIPAssociateResponseSchema,
  ProjectStaticIPAvailabilityListResponseSchema,
  ProjectStaticIPDissociateResponseSchema,
  ProjectStaticIPPatchRequestBodySchema,
  ProjectStaticIPPatchResponseSchema,
  StaticIPCreateRequestBodySchema,
  StaticIPCreateResponseSchema,
  StaticIPDeleteResponseSchema,
  StaticIPListResponseSchema,
  UpgradePipelineStepValidateRequestBodySchema,
} from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project/ai-gateway/keys',
    describeRoute({
      summary: 'List the AI Gateway keys of a project',
      tags: ['AIGateway'],
      operationId: 'AIGatewayKeyList',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Expired keys are not listed, unless <code>include_expired</code> is set. Revoked keys are not listed, unless <code>include_revoked</code> is set. Keys are listed newest first and one page at a time; follow <code>next</code> until it comes back null to read the whole list. With an owner-type filter, a page may be empty while <code>next</code> is set; keep following that cursor.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayKeyListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The cursor, limit, order_by, owner_user_id or owner_type is not valid',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('bad_request').annotate({
                              description: 'bad_request: Bad request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'AI Gateway is not enabled for this organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_revoked: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_expired: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          owner_user_id: Schema.optionalKey(Schema.String),
          owner_type: Schema.optionalKey(Schema.Literals(['human', 'application_user'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/ai-gateway/keys',
    describeRoute({
      summary: 'Create an AI Gateway key',
      tags: ['AIGateway'],
      operationId: 'AIGatewayKeyCreate',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The key value is returned only by this call and cannot be read back later.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayKeyCreateResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The name is blank, the expiry time is unreadable or in the past, a budget period is not valid, the project has reached its AI Gateway key limit, or the owner lacks an active account, active organization membership or effective access to this project',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'bad_request',
                              'ai_gateway_invalid_key_owner',
                            ]).annotate({
                              description:
                                'bad_request: Bad request. ai_gateway_invalid_key_owner: The user is not an active member of this organization',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'Administrator access is required to assign another owner, AI Gateway is not enabled for this organization, or the budget needs an organization admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'request_forbidden',
                              'feature_not_enabled',
                              'ai_gateway_key_budget_above_default',
                              'ai_gateway_key_budget_unlimited_needs_organization_admin',
                              'ai_gateway_key_budget_exception_needs_organization_admin',
                              'ai_gateway_key_budget_reset_needs_organization_admin',
                            ]).annotate({
                              description:
                                "request_forbidden: Not authorized to view the request. feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. ai_gateway_key_budget_above_default: Only an organization admin can set an AI Gateway key budget above the organization's default key budget. ai_gateway_key_budget_unlimited_needs_organization_admin: Only an organization admin can exempt an AI Gateway key from the organization's default key budget. ai_gateway_key_budget_exception_needs_organization_admin: Only an organization admin can change an AI Gateway key budget that an organization admin set. ai_gateway_key_budget_reset_needs_organization_admin: Only an organization admin can reset an AI Gateway key budget to the organization's default",
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            "The budget sets a limit only an organization admin may set before the organization's AI Gateway budgets are set up",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_budget_setup_required').annotate({
                              description:
                                "ai_gateway_budget_setup_required: The organization's AI Gateway budgets are not set up: an organization admin must set a monthly default key budget first",
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AIGatewayKeyCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    describeRoute({
      summary: 'Get the AI Gateway key of a project',
      tags: ['AIGateway'],
      operationId: 'AIGatewayKeyGet',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Get key by id.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayKeyGetResponseSchema)),
            },
          },
        },
        '403': {
          description: 'AI Gateway is not enabled for this organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Key not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_key_not_found').annotate({
                              description:
                                'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    describeRoute({
      summary: 'Revoke an AI Gateway key',
      tags: ['AIGateway'],
      operationId: 'AIGatewayKeyRevoke',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The key stops working immediately, but its ID stays resolvable so that recorded AI Gateway usage can still be attributed.</p>",
      responses: {
        '204': { description: 'Revoke an AI Gateway key', content: {} },
        '403': {
          description: 'AI Gateway is not enabled for this organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Key not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_key_not_found').annotate({
                              description:
                                'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'The key has expired or has already been revoked',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_key_not_active').annotate({
                              description:
                                'ai_gateway_key_not_active: The AI Gateway key has expired or has been revoked',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    describeRoute({
      summary: 'Update an AI Gateway key',
      tags: ['AIGateway'],
      operationId: 'AIGatewayKeyUpdate',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only the name, description, owner and budget can be changed, and only while the key is usable. A key's expiry time cannot be extended; mint a new key instead. Only project or organization administrators may supply an owner field. Owners require an active account, active organization membership and effective access to this project. Usage attribution can retain the former owner until a cached key verdict expires; the delay depends on the frontend cache configuration. A successful assignment confirms eligibility, while refusals hide its reason.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayKeyUpdateResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The name is blank, a budget period is not valid, or the owner lacks an active account, active organization membership or effective access to this project',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'bad_request',
                              'ai_gateway_invalid_key_owner',
                            ]).annotate({
                              description:
                                'bad_request: Bad request. ai_gateway_invalid_key_owner: The user is not an active member of this organization',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'Administrator access is required to supply an owner field, AI Gateway is not enabled for this organization, or the budget needs an organization admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'request_forbidden',
                              'feature_not_enabled',
                              'ai_gateway_key_budget_above_default',
                              'ai_gateway_key_budget_unlimited_needs_organization_admin',
                              'ai_gateway_key_budget_exception_needs_organization_admin',
                              'ai_gateway_key_budget_reset_needs_organization_admin',
                            ]).annotate({
                              description:
                                "request_forbidden: Not authorized to view the request. feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. ai_gateway_key_budget_above_default: Only an organization admin can set an AI Gateway key budget above the organization's default key budget. ai_gateway_key_budget_unlimited_needs_organization_admin: Only an organization admin can exempt an AI Gateway key from the organization's default key budget. ai_gateway_key_budget_exception_needs_organization_admin: Only an organization admin can change an AI Gateway key budget that an organization admin set. ai_gateway_key_budget_reset_needs_organization_admin: Only an organization admin can reset an AI Gateway key budget to the organization's default",
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Key not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_key_not_found').annotate({
                              description:
                                'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            "The key has expired or has been revoked, or the budget sets a limit only an organization admin may set before the organization's AI Gateway budgets are set up",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'ai_gateway_key_not_active',
                              'ai_gateway_budget_setup_required',
                            ]).annotate({
                              description:
                                "ai_gateway_key_not_active: The AI Gateway key has expired or has been revoked. ai_gateway_budget_setup_required: The organization's AI Gateway budgets are not set up: an organization admin must set a monthly default key budget first",
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AIGatewayKeyUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    describeRoute({
      summary: 'List eligible AI Gateway key owners',
      tags: ['AIGateway'],
      operationId: 'AIGatewayKeyOwnerList',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Active organization members with effective project access. Only project and organization administrators may select an owner other than themselves.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayKeyOwnerListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid pagination',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('bad_request').annotate({
                              description: 'bad_request: Bad request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Administrator access is required or AI Gateway is disabled',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals(['request_forbidden', 'feature_not_enabled']).annotate({
                              description:
                                'request_forbidden: Not authorized to view the request. feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/models',
    describeRoute({
      summary: 'List the models the AI Gateway serves',
      tags: ['AIGateway'],
      operationId: 'AIGatewayModelList',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The catalogue of the AI Gateway management API, relayed as it lists it. Prices are in US dollars per million tokens. A featured model is meant to be shown ahead of the rest.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayModelListResponseSchema)),
            },
          },
        },
        '403': {
          description: 'AI Gateway is not enabled for this organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'The model catalogue is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/budget',
    describeRoute({
      summary: 'Get the AI Gateway budget of a project',
      tags: ['AIGateway'],
      operationId: 'AIGatewayProjectBudgetGet',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The project's daily and monthly caps, and what it has spent in the current UTC day and month.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayProjectBudgetGetResponseSchema)),
            },
          },
        },
        '403': {
          description: 'AI Gateway is not enabled for this organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/ai-gateway/budget',
    describeRoute({
      summary: 'Set the AI Gateway budget of a project',
      tags: ['AIGateway'],
      operationId: 'AIGatewayProjectBudgetSet',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only an organization admin sets a project's caps, and only once the organization's budgets are set up. A period left out stays as it is. Each period is <code>inherit</code> (uses the default project budget), <code>unlimited</code> (exempts the project from the default), or <code>limit</code> (an exception that a lower default does not reduce, where 0 refuses every request). Both periods inheriting drop the project's own budget.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayProjectBudgetSetResponseSchema)),
            },
          },
        },
        '400': {
          description: 'A period is not valid',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('bad_request').annotate({
                              description: 'bad_request: Bad request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'AI Gateway is not enabled for this organization, or the user is not an organization admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'feature_not_enabled',
                              'ai_gateway_project_budget_needs_organization_admin',
                            ]).annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. ai_gateway_project_budget_needs_organization_admin: Only an organization admin can set an AI Gateway project budget',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            "The organization's AI Gateway budgets are not set up, or the project still has an AI Gateway budget in the organization it belonged to before",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'ai_gateway_budget_setup_required',
                              'ai_gateway_project_in_other_organization',
                            ]).annotate({
                              description:
                                "ai_gateway_budget_setup_required: The organization's AI Gateway budgets are not set up: an organization admin must set a monthly default key budget first. ai_gateway_project_in_other_organization: The project still has an AI Gateway budget in the organization it belonged to before",
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'AI Gateway is unavailable',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/usage',
    describeRoute({
      summary:
        'Get how many tokens a project has spent on the AI Gateway, per key, minute, hour or day, and model',
      tags: ['AIGateway'],
      operationId: 'AIGatewayUsageGet',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>A row with no <code>key_id</code> is the whole project's usage for that time bucket and model, and is reported only when no <code>key_id</code> is asked for. A bucket nothing was spent on is left out rather than reported as zeroes. Both ends of the range must fall on a UTC minute. A bucket that the range cuts holds only the usage inside the range. A range on whole UTC hours at hour or day granularity is read from the hourly totals, which keep the whole history but take up to about 15 minutes to show recent usage. Any other range is read from the requests themselves, which are up to date but kept for 3 months only. The cost is an estimate at the rates the catalogue lists now, not what was charged at the time: the input outside the prompt cache, the tokens read from and written to it, and the output, each at a rate of its own. A model the catalogue no longer lists keeps its usage and is reported with no cost at all. Token totals keep the counts the provider reported. <code>usage_unknown_request_count</code> counts requests missing provider counts, and <code>usage_unknown</code> lists the affected fields with their request counts. Their estimated cost can be incomplete. <code>usage_unchecked_request_count</code> counts records stored before completeness tracking or with unreadable completeness data. Older history is not checked retrospectively.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AIGatewayUsageGetResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The granularity is not minute, hour or day, or the time range is unreadable, off the minute, reversed, longer than the maximum, older than the requests are kept for, or matches more usage than one response holds',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals(['invalid_granularity', 'invalid_time_range']).annotate(
                              {
                                description:
                                  'invalid_granularity: The requested granularity is not one the endpoint supports. invalid_time_range: The requested time range is malformed, reversed or longer than the endpoint allows',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'AI Gateway is not enabled for this organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Key not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_key_not_found').annotate({
                              description:
                                'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'The key cannot be looked up',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('ai_gateway_unavailable').annotate({
                              description:
                                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.optionalKey(Schema.String),
          starting_time: Schema.optionalKey(Schema.String),
          ending_time: Schema.optionalKey(Schema.String),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('day')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/clouds',
    describeRoute({
      summary: 'List cloud platforms for a project',
      tags: ['Cloud_platforms'],
      operationId: 'ListProjectClouds',
      description: '<p>Returns a list of cloud platforms available for a project.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListProjectCloudsResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by_proximity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpc-peering-connection-types',
    describeRoute({
      summary: 'List VPC peering connection types for a project',
      tags: ['Project'],
      operationId: 'ListProjectVpcPeeringConnectionTypes',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListProjectVpcPeeringConnectionTypesResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/alerts',
    describeRoute({
      summary: 'List active alerts for a project',
      tags: ['Project'],
      operationId: 'ProjectAlertsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectAlertsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project',
    describeRoute({
      summary: 'List projects',
      tags: ['Project'],
      operationId: 'ProjectList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project',
    describeRoute({
      summary: 'Create a project',
      tags: ['Project'],
      operationId: 'ProjectCreate',
      description:
        '<p>Setting billing details (billing emails, address, company, VAT ID, currency, extra text, payment card) requires the organization billing permission (organization:billing:write or role:organization:admin). The response omits billing data for callers without it.</p><p>The API endpoint /v1/project is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCreateResponseSchema)),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_already_exists').annotate({
                              description: 'project_already_exists: Project already exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ProjectCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project',
    describeRoute({
      summary: 'Get project details',
      tags: ['Project'],
      operationId: 'ProjectGet',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project',
    describeRoute({
      summary: 'Update project',
      tags: ['Project'],
      operationId: 'ProjectUpdate',
      description:
        '<p>Changing billing details (billing emails, address, company, VAT ID, currency, extra text, payment card) requires the organization billing permission (organization:billing:write or role:organization:admin). The response omits billing data for callers without it.</p><p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project',
    describeRoute({
      summary: 'Delete project',
      tags: ['Project'],
      operationId: 'ProjectDelete',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    describeRoute({
      summary: 'Download SBOM report',
      tags: ['Project'],
      operationId: 'ProjectDownloadSBOMReport',
      responses: {
        '200': {
          description: 'Returns a SBOM report',
          content: {
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          file_format: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    describeRoute({
      summary: 'Generate SBOM for project',
      tags: ['Project'],
      operationId: 'ProjectGenerateSbomDownloadUrl',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProjectGenerateSbomDownloadUrlResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, file_format: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/events',
    describeRoute({
      summary: 'Get project event log entries',
      tags: ['Project'],
      operationId: 'ProjectGetEventLogs',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectGetEventLogsResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite',
    describeRoute({
      summary: 'Send project membership invitation',
      tags: ['Project'],
      operationId: 'ProjectInvite',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/invite is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-07-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectInviteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite/:invite_verification_code',
    describeRoute({
      summary: 'Confirm project invite',
      tags: ['Project'],
      operationId: 'ProjectInviteAccept',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/invite/{invite_verification_code} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/weblink/{invite_verification_code} instead. It will be removed on 2026-07-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectInviteAcceptResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, invite_verification_code: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/invite/:invited_email',
    describeRoute({
      summary: 'Delete an invitation to a project',
      tags: ['Project'],
      operationId: 'ProjectInviteDelete',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/invite/{invited_email} is deprecated and will be removed on 2026-04-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectInviteDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, invited_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/privatelink-availability',
    describeRoute({
      summary: 'List Privatelink cloud availability and prices for a project',
      tags: ['Project'],
      operationId: 'ProjectPrivatelinkAvailabilityList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProjectPrivatelinkAvailabilityListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    describeRoute({
      summary: 'List service plans',
      tags: ['Project'],
      operationId: 'ProjectServicePlanList',
      description: '<p>Returns a list of the plans available for a service type.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServicePlanListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_type: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    describeRoute({
      summary: 'Get plan pricing',
      tags: ['Project'],
      operationId: 'ProjectServicePlanPriceGet',
      description: '<p>Returns pricing information for a service plan.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServicePlanPriceGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_type: Schema.String,
          service_plan: Schema.String,
          cloud: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    describeRoute({
      summary: 'Get service plan details',
      tags: ['Project'],
      operationId: 'ProjectServicePlanSpecsGet',
      description:
        '<p>Returns information about a plan for a service type such as the disk storage and backup configuration.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServicePlanSpecsGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_type: Schema.String,
          service_plan: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type',
    describeRoute({
      summary: 'Get service type details',
      tags: ['Project'],
      operationId: 'ProjectServiceTypesGet',
      description: '<p>Returns the configuration options for a service type.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServiceTypesGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_type: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types',
    describeRoute({
      summary: 'List service types',
      tags: ['Project'],
      operationId: 'ProjectServiceTypesList',
      description:
        '<p>Returns a list of all available service types and their configuration options.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServiceTypesListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/tags',
    describeRoute({
      summary: 'List all tags attached to this project',
      tags: ['Project'],
      operationId: 'ProjectTagsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectTagsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/tags',
    describeRoute({
      summary: 'Replace all project tags with a new set of tags, deleting old ones',
      tags: ['Project'],
      operationId: 'ProjectTagsReplace',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectTagsReplaceResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectTagsReplaceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/tags',
    describeRoute({
      summary:
        "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
      tags: ['Project'],
      operationId: 'ProjectTagsUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectTagsUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectTagsUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/users',
    describeRoute({
      summary:
        'List users with access to the project. May contain same user multiple times if they belong to multiple teams associated to the project',
      tags: ['Project'],
      operationId: 'ProjectUserList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/users is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectUserListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/user/:user_email',
    describeRoute({
      summary: 'Update a project user',
      tags: ['Project'],
      operationId: 'ProjectUserUpdate',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/user/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectUserUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, user_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/user/:user_email',
    describeRoute({
      summary: 'Remove user from the project',
      tags: ['Project'],
      operationId: 'ProjectUserRemove',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/user/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectUserRemoveResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, user_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs',
    describeRoute({
      summary: 'List VPCs for a project',
      tags: ['Project'],
      operationId: 'VpcList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs',
    describeRoute({
      summary: 'Create a VPC in a cloud for the project',
      tags: ['Project'],
      operationId: 'VpcCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VpcCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    describeRoute({
      summary: 'Get VPC information',
      tags: ['Project'],
      operationId: 'VpcGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    describeRoute({
      summary: 'Delete a project VPC',
      tags: ['Project'],
      operationId: 'VpcDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    describeRoute({
      summary: 'Create a peering connection for a project VPC',
      tags: ['Project'],
      operationId: 'VpcPeeringConnectionCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcPeeringConnectionCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VpcPeeringConnectionCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    describeRoute({
      summary: 'Delete a peering connection for a project VPC',
      tags: ['Project'],
      operationId: 'VpcPeeringConnectionDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcPeeringConnectionDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
          peer_cloud_account: Schema.String,
          peer_vpc: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    describeRoute({
      summary: 'Update user-defined peer network CIDRs for a project VPC',
      tags: ['Project'],
      operationId: 'VpcPeeringConnectionUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VpcPeeringConnectionUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VpcPeeringConnectionUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    describeRoute({
      summary: 'Delete a peering connection for a project VPC',
      tags: ['Project'],
      operationId: 'VpcPeeringConnectionWithRegionDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(VpcPeeringConnectionWithRegionDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
          peer_cloud_account: Schema.String,
          peer_vpc: Schema.String,
          peer_region: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    describeRoute({
      summary: 'Delete a peering connection for a project VPC',
      tags: ['Project'],
      operationId: 'VpcPeeringConnectionWithResourceGroupDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  VpcPeeringConnectionWithResourceGroupDeleteResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
          peer_cloud_account: Schema.String,
          peer_resource_group: Schema.String,
          peer_vpc: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    describeRoute({
      summary: 'Check if the state of peering connections in the cloud has changed',
      tags: ['Project'],
      operationId: 'VpcPeeringConnectionsRefresh',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Triggers an asynchronous refresh of the peering connection states for a project VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the project VPC using <code>GET /project/{project}/vpcs/{project_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(VpcPeeringConnectionsRefreshResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/credits',
    describeRoute({
      summary: 'List credits available to the project',
      tags: ['Project_Billing'],
      operationId: 'ProjectCreditsList',
      description:
        '<p>List all credits available to the project. Credits are assigned at the billing group.</p><p>The API endpoint /v1/project/{project}/credits is deprecated. Use https://api.aiven.io/v1/billing-group/{billing_group_id}/credits instead. It will be removed on 2026-08-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCreditsListResponseSchema)),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('retired_api_endpoint').annotate({
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read', 'billing:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/credits',
    describeRoute({
      summary: 'Claim a credit code',
      tags: ['Project_Billing'],
      operationId: 'ProjectCreditsClaim',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/credits is deprecated. Use https://api.aiven.io/v1/billing-group/{billing_group_id}/credits instead. It will be removed on 2026-03-11.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCreditsClaimResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write', 'billing:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    describeRoute({
      summary: 'Download PDF invoice',
      tags: ['Project_Billing'],
      operationId: 'ProjectInvoiceGet',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-16.</p>',
      responses: {
        '200': {
          description: 'Returns a PDF report',
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('retired_api_endpoint').annotate({
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          invoice_number: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice',
    describeRoute({
      summary: 'List project invoices',
      tags: ['Project_Billing'],
      operationId: 'ProjectInvoiceList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-07-16.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectInvoiceListResponseSchema)),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('retired_api_endpoint').annotate({
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read', 'billing:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/kms/ca',
    describeRoute({
      summary: 'Retrieve project CA certificate',
      tags: ['Project_Key_Management'],
      operationId: 'ProjectKmsGetCA',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectKmsGetCAResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    describeRoute({
      summary: 'Trigger an access check on CMK',
      tags: ['Secrets'],
      operationId: 'CMKAccessCheckTrigger',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKAccessCheckTriggerResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid CMK ID format',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_cmk_id').annotate({
                              description: 'invalid_cmk_id: Invalid CMK ID format',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    describeRoute({
      summary: 'List CMK accessors',
      tags: ['Secrets'],
      operationId: 'CMKAccessorsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKAccessorsListResponseSchema)),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks',
    describeRoute({
      summary: 'List CMKs',
      tags: ['Secrets'],
      operationId: 'CMKList',
      description:
        '<p>Response example: { &quot;cmks&quot;: [ { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } ] }</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKListResponseSchema)),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks',
    describeRoute({
      summary: 'Create new CMK',
      tags: ['Secrets'],
      operationId: 'CMKCreate',
      description:
        '<p>Request example: { &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot; } Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;default_cmk&quot;: False, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKCreateResponseSchema)),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CMKCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    describeRoute({
      summary: 'Get CMK details',
      tags: ['Secrets'],
      operationId: 'CMKGet',
      description:
        '<p>Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKGetResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid CMK ID format',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_cmk_id').annotate({
                              description: 'invalid_cmk_id: Invalid CMK ID format',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    describeRoute({
      summary: 'Update CMK',
      tags: ['Secrets'],
      operationId: 'CMKUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKUpdateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid CMK ID format',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_cmk_id').annotate({
                              description: 'invalid_cmk_id: Invalid CMK ID format',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CMKUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    describeRoute({
      summary: 'Delete CMK',
      tags: ['Secrets'],
      operationId: 'CMKDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKDeleteResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid CMK ID format',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_cmk_id').annotate({
                              description: 'invalid_cmk_id: Invalid CMK ID format',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    describeRoute({
      summary: 'List services associated with a CMK',
      tags: ['Secrets'],
      operationId: 'CMKServiceAssociationsList',
      description:
        '<p>Returns a list of services associated with a given CMK and their association status. Response example: { &quot;service_associations&quot;: [ {&quot;service_name&quot;: &quot;my-pg-service&quot;, &quot;status&quot;: &quot;active&quot;}, {&quot;service_name&quot;: &quot;my-kafka&quot;, &quot;status&quot;: &quot;activating&quot;} ] }</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CMKServiceAssociationsListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid CMK ID format',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_cmk_id').annotate({
                              description: 'invalid_cmk_id: Invalid CMK ID format',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This feature is not enabled in your context, please contact support to enable it.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('feature_not_enabled').annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    describeRoute({
      summary: 'Trigger a rebuild and deploy of the application from its configured branch',
      tags: ['Service:_Application'],
      operationId: 'ServiceApplicationRedeploy',
      responses: {
        '204': {
          description: 'Trigger a rebuild and deploy of the application from its configured branch',
          content: {},
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_service').annotate({
                              description: 'invalid_service: Operation not permitted for service',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Powered-off service, caller may not power services on',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('user_role_not_allowed_to_perform_operation').annotate({
                              description:
                                'user_role_not_allowed_to_perform_operation: User is not allowed to perform the operation with their current role.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('invalid_service_type').annotate({
                              description:
                                'invalid_service_type: Invalid service type for this operation',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    describeRoute({
      summary: 'List active queries',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseCurrentQueries',
      description: '<p>Returns a list of active queries on a cluster.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseCurrentQueriesResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    describeRoute({
      summary: 'Execute an SQL query',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseQuery',
      description: '<p>Executes an SQL query.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceClickHouseQueryResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceClickHouseQueryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    describeRoute({
      summary: 'List all databases',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseDatabaseList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseDatabaseListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    describeRoute({
      summary: 'Create a database',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseDatabaseCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseDatabaseCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceClickHouseDatabaseCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    describeRoute({
      summary: 'Delete a database',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseDatabaseDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseDatabaseDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    describeRoute({
      summary: "Reset a user's password",
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHousePasswordReset',
      description: '<p>Resets the password for a ClickHouse user.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHousePasswordResetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_uuid: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceClickHousePasswordResetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    describeRoute({
      summary: 'Return statistics on recent queries',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseQueryStats',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseQueryStatsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          order_by: Schema.Literals([
            'calls:asc',
            'calls:desc',
            'min_time:asc',
            'min_time:desc',
            'max_time:asc',
            'max_time:desc',
            'mean_time:asc',
            'mean_time:desc',
            'p95_time:asc',
            'p95_time:desc',
            'stddev_time:asc',
            'stddev_time:desc',
            'total_time:asc',
            'total_time:desc',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('total_time:desc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    describeRoute({
      summary: 'Delete a role',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseRoleDelete',
      description: '<p>Deletes a role from ClickHouse.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseRoleDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          role_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    describeRoute({
      summary: 'List all roles',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseRoleList',
      description: '<p>Lists all roles in ClickHouse.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceClickHouseRoleListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    describeRoute({
      summary: 'Get the ClickHouse tiered storage summary',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseTieredStorageSummary',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseTieredStorageSummaryResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    describeRoute({
      summary: 'List all users',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseUserList',
      description: '<p>Lists all users in ClickHouse.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceClickHouseUserListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    describeRoute({
      summary: 'Create a ClickHouse user',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseUserCreate',
      description: '<p>Creates a new user in ClickHouse.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseUserCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceClickHouseUserCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    describeRoute({
      summary: 'Delete a user',
      tags: ['Service:_ClickHouse'],
      operationId: 'ServiceClickHouseUserDelete',
      description: '<p>Deletes a user from ClickHouse.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceClickHouseUserDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    describeRoute({
      summary: 'Cancel an ApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCancelApplicationDeployment',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCancelApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    describeRoute({
      summary: 'Cancel a JarApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCancelJarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCancelJarApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    describeRoute({
      summary: 'Get all Flink Applications',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkListApplications',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkListApplicationsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    describeRoute({
      summary: 'Create a Flink Application',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCreateApplication',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    describeRoute({
      summary: 'Get all ApplicationDeployments',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkListApplicationDeployments',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkListApplicationDeploymentsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    describeRoute({
      summary: 'Create an ApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCreateApplicationDeployment',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationDeploymentRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    describeRoute({
      summary: 'Create a Flink ApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCreateApplicationVersion',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationVersionRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    describeRoute({
      summary: 'Get all Flink JarApplications',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkListJarApplications',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkListJarApplicationsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    describeRoute({
      summary: 'Create a Flink JarApplication',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCreateJarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    describeRoute({
      summary: 'Get all JarApplicationDeployments',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkListJarApplicationDeployments',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkListJarApplicationDeploymentsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    describeRoute({
      summary: 'Create an JarApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCreateJarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    describeRoute({
      summary: 'Create a Flink JarApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkCreateJarApplicationVersion',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    describeRoute({
      summary: 'Get a Flink Application',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkGetApplication',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFlinkGetApplicationResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    describeRoute({
      summary: 'Update a Flink Application',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkUpdateApplication',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkUpdateApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceFlinkUpdateApplicationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    describeRoute({
      summary: 'Delete a Flink Application',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkDeleteApplication',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkDeleteApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    describeRoute({
      summary: 'Get an ApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkGetApplicationDeployment',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkGetApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    describeRoute({
      summary: 'Delete an ApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkDeleteApplicationDeployment',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkDeleteApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    describeRoute({
      summary: 'Get a Flink ApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkGetApplicationVersion',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkGetApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    describeRoute({
      summary: 'Delete a Flink ApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkDeleteApplicationVersion',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkDeleteApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    describeRoute({
      summary: 'Get a Flink JarApplication',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkGetJarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkGetJarApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    describeRoute({
      summary: 'Update a Flink JarApplication',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkUpdateJarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkUpdateJarApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceFlinkUpdateJarApplicationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    describeRoute({
      summary: 'Delete a Flink JarApplication',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkDeleteJarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkDeleteJarApplicationResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    describeRoute({
      summary: 'Get a JarApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkGetJarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkGetJarApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    describeRoute({
      summary: 'Delete a JarApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkDeleteJarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    describeRoute({
      summary: 'Get a Flink JarApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkGetJarApplicationVersion',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkGetJarApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    describeRoute({
      summary: 'Delete a Flink JarApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkDeleteJarApplicationVersion',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkDeleteJarApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    describeRoute({
      summary: 'Get a Flink job info',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkJobDetails',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFlinkJobDetailsResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          job_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    describeRoute({
      summary: 'Get all Flink jobs',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkJobsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFlinkJobsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    describeRoute({
      summary: 'Get a cluster overview',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkOverview',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFlinkOverviewResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    describeRoute({
      summary: 'Stop an ApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkStopApplicationDeployment',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkStopApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    describeRoute({
      summary: 'Stop an JarApplicationDeployment',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkStopJarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkStopJarApplicationDeploymentResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    describeRoute({
      summary: 'Validate a Flink ApplicationVersion',
      tags: ['Service:_Flink'],
      operationId: 'ServiceFlinkValidateApplicationVersion',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceFlinkValidateApplicationVersionResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkValidateApplicationVersionRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/acl',
    describeRoute({
      summary: 'List Aiven ACL entries for Kafka service',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaAclList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaAclListResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_not_found').annotate({
                              description: 'service_not_found: Service not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/acl',
    describeRoute({
      summary: 'Add Aiven Kafka ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaAclAdd',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaAclAddResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_acl_too_many').annotate({
                              description:
                                'service_acl_too_many: Maximum number of service ACLs reached',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaAclAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    describeRoute({
      summary: 'Delete a Kafka ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaAclDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaAclDeleteResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_acl_not_found').annotate({
                              description: 'service_acl_not_found: No such service ACL exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    describeRoute({
      summary: 'Lists Kafka connectors',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectList',
      description:
        "<p>Returns successfully resolved connectors in 'connectors' array. If any connectors fail plugin resolution, they are returned in 'failed_connectors' array with an 'error' field explaining the issue.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaConnectListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    describeRoute({
      summary: 'Create a Kafka Connect connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectCreateConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectCreateConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaConnectCreateConnectorRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    describeRoute({
      summary: 'Edit Kafka Connect connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectEditConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectEditConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaConnectEditConnectorRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    describeRoute({
      summary: 'Delete Kafka Connect connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectDeleteConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectDeleteConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    describeRoute({
      summary: 'Get available Kafka Connect connectors',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectGetAvailableConnectors',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectGetAvailableConnectorsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    describeRoute({
      summary: 'Get Kafka Connect connector configuration schema',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectGetConnectorConfiguration',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceKafkaConnectGetConnectorConfigurationResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    describeRoute({
      summary: 'Get a Kafka Connect Connector status',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectGetConnectorStatus',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectGetConnectorStatusResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    describeRoute({
      summary: 'Pause a Kafka Connect Connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectPauseConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectPauseConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    describeRoute({
      summary: 'Restart a Kafka Connect Connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectRestartConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectRestartConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    describeRoute({
      summary: 'Restart a Kafka Connect Connector task',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectRestartConnectorTask',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectRestartConnectorTaskResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
          task_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    describeRoute({
      summary: 'Resume a Kafka Connect Connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectResumeConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectResumeConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    describeRoute({
      summary: 'Stop a Kafka Connect Connector',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectStopConnector',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaConnectStopConnectorResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    describeRoute({
      summary:
        'Check that a custom plugin file can be installed on a service without connector class conflicts',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaConnectValidateCustomPluginClasses',
      description:
        '<p>Validates the <code>custom_plugins</code> configuration the service would have if the plugin file were installed on it: the file replaces any other version of the same plugin already configured and is added to the other configured plugins. Nothing is changed on the service. Fails if a connector class of the plugin file is already provided by a managed connector or by another plugin configured on the service.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceKafkaConnectValidateCustomPluginClassesResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('bad_request').annotate({
                              description: 'bad_request: Bad request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('permission_denied').annotate({
                              description: 'permission_denied: Permission denied',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('custom_plugin_file_not_found').annotate({
                              description:
                                'custom_plugin_file_not_found: Custom plugin file not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    describeRoute({
      summary: 'List Kafka-native ACL entries',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaNativeAclList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaNativeAclListResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_not_found').annotate({
                              description: 'service_not_found: Service not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_maintenance_required').annotate({
                              description:
                                'service_maintenance_required: The service does not support the functionality. A maintenance update is required.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    describeRoute({
      summary: 'Add a Kafka-native ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaNativeAclAdd',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaNativeAclAddResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_acl_too_many').annotate({
                              description:
                                'service_acl_too_many: Maximum number of service ACLs reached',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_acl_not_supported').annotate({
                              description: 'kafka_acl_not_supported: Unsupported Kafka-native ACL',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaNativeAclAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    describeRoute({
      summary: 'Get single Kafka-native ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaNativeAclGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaNativeAclGetResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_acl_not_found').annotate({
                              description: 'service_acl_not_found: No such service ACL exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    describeRoute({
      summary: 'Delete a Kafka-native ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaNativeAclDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaNativeAclDeleteResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_acl_not_found').annotate({
                              description: 'service_acl_not_found: No such service ACL exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota',
    describeRoute({
      summary: 'List Kafka quotas',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaQuotaList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaQuotaListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/quota',
    describeRoute({
      summary: 'Create Kafka quota',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaQuotaCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaQuotaCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaQuotaCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    describeRoute({
      summary: 'Delete Kafka quota',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaQuotaDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaQuotaDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    describeRoute({
      summary: 'Describe Specific Kafka quotas',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaQuotaDescribe',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaQuotaDescribeResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    describeRoute({
      summary: 'Get the Kafka tiered storage object storage usage by topic',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTieredStorageStorageUsageByTopic',
      description:
        '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    describeRoute({
      summary: 'Get the Kafka tiered storage total object storage usage',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTieredStorageStorageUsageTotal',
      description:
        '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    describeRoute({
      summary: 'Get the Kafka tiered storage summary',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTieredStorageSummary',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaTieredStorageSummaryResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic',
    describeRoute({
      summary: 'Get Kafka topic list',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaTopicListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/topic',
    describeRoute({
      summary: 'Create a Kafka topic',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaTopicCreateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_invalid_config').annotate({
                              description:
                                'kafka_topic_invalid_config: Topic configuration either invalid or conflicting with kafka setup',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_already_exists').annotate({
                              description:
                                'kafka_topic_already_exists: Topic already exists and cannot be created',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'The server cannot process the request due to a high load',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_service_unavailable').annotate({
                              description:
                                'kafka_service_unavailable: Kafka service is currently unavailable',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    describeRoute({
      summary: 'Get Kafka topic info',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaTopicGetResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_not_found').annotate({
                              description: 'kafka_topic_not_found: No such topic exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_not_synchronized').annotate({
                              description:
                                'kafka_topic_not_synchronized: Topic state is not synchronized',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    describeRoute({
      summary: 'Update a Kafka topic',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaTopicUpdateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_invalid_config').annotate({
                              description:
                                'kafka_topic_invalid_config: Topic configuration either invalid or conflicting with kafka setup',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_not_found').annotate({
                              description: 'kafka_topic_not_found: No such topic exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_partition_reassignment_in_progress').annotate({
                              description:
                                'kafka_partition_reassignment_in_progress: Unable to update partitions during partition reassignment',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'The server cannot process the request due to a high load',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_service_unavailable').annotate({
                              description:
                                'kafka_service_unavailable: Kafka service is currently unavailable',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    describeRoute({
      summary: 'Delete a Kafka topic',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceKafkaTopicDeleteResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_not_found').annotate({
                              description: 'kafka_topic_not_found: No such topic exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_topic_reserved').annotate({
                              description:
                                'kafka_topic_reserved: Topic is reserved for internal use',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description: 'The server cannot process the request due to a high load',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('kafka_service_unavailable').annotate({
                              description:
                                'kafka_service_unavailable: Kafka service is currently unavailable',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    describeRoute({
      summary: 'List kafka topic messages',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicMessageList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaTopicMessageListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicMessageListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    describeRoute({
      summary: 'Produce message into a kafka topic',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceKafkaTopicMessageProduce',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaTopicMessageProduceResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicMessageProduceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    describeRoute({
      summary: 'List Schema Registry ACL entries',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistryAclList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistryAclListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    describeRoute({
      summary: 'Add a Schema Registry ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistryAclAdd',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistryAclAddResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_acl_too_many').annotate({
                              description:
                                'service_acl_too_many: Maximum number of service ACLs reached',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceSchemaRegistryAclAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    describeRoute({
      summary: 'Delete a Schema Registry ACL entry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistryAclDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistryAclDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          schema_registry_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    describeRoute({
      summary: 'Check compatibility of schema in Schema Registry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistryCompatibility',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistryCompatibilityResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistryCompatibilityRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    describeRoute({
      summary: 'Get global configuration for Schema Registry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistryGlobalConfigGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistryGlobalConfigGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    describeRoute({
      summary: 'Edit global configuration for Schema Registry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistryGlobalConfigPut',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistryGlobalConfigPutResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistryGlobalConfigPutRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    describeRoute({
      summary: 'Get schema in Schema Registry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySchemaGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySchemaGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          schema_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    describeRoute({
      summary: 'Get configuration for Schema Registry subject',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectConfigGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectConfigGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    describeRoute({
      summary: 'Edit configuration for Schema Registry subject',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectConfigPut',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectConfigPutResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectConfigPutRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    describeRoute({
      summary: 'Delete Schema Registry subject',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    describeRoute({
      summary: 'Get Schema Registry Subject version',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectVersionGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    describeRoute({
      summary: 'Delete Schema Registry subject version',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectVersionDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    describeRoute({
      summary: 'Get Schema Registry subject versions',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectVersionsGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionsGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    describeRoute({
      summary: 'Register a new Schema in Schema Registry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectVersionPost',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionPostResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionPostRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    describeRoute({
      summary: 'Get raw schema of a specific version in Schema Registry',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjectVersionSchemaGet',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}/schema is deprecated and will be removed.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    describeRoute({
      summary: 'Lists Schema Registry subjects',
      tags: ['Service:_Kafka'],
      operationId: 'ServiceSchemaRegistrySubjects',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    describeRoute({
      summary: 'Get replication flows',
      tags: ['Service:_Kafka_MirrorMaker'],
      operationId: 'ServiceKafkaMirrorMakerGetReplicationFlows',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    describeRoute({
      summary: 'Create a replication flow',
      tags: ['Service:_Kafka_MirrorMaker'],
      operationId: 'ServiceKafkaMirrorMakerCreateReplicationFlow',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    describeRoute({
      summary: 'Get a replication flow',
      tags: ['Service:_Kafka_MirrorMaker'],
      operationId: 'ServiceKafkaMirrorMakerGetReplicationFlow',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          source_cluster: Schema.String,
          target_cluster: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    describeRoute({
      summary: 'Update a replication flow',
      tags: ['Service:_Kafka_MirrorMaker'],
      operationId: 'ServiceKafkaMirrorMakerPatchReplicationFlow',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          source_cluster: Schema.String,
          target_cluster: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    describeRoute({
      summary: 'Delete a replication flow',
      tags: ['Service:_Kafka_MirrorMaker'],
      operationId: 'ServiceKafkaMirrorMakerDeleteReplicationFlow',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema,
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          source_cluster: Schema.String,
          target_cluster: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    describeRoute({
      summary: 'Fetch MySQL service query statistics',
      tags: ['Service:_MySQL'],
      operationId: 'MySQLServiceQueryStatistics',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MySQLServiceQueryStatisticsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MySQLServiceQueryStatisticsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    describeRoute({
      summary: 'Show OpenSearch ACL configuration',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchAclGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOpenSearchAclGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    describeRoute({
      summary: 'Update OpenSearch ACL configuration',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchAclUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOpenSearchAclUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceOpenSearchAclUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    describeRoute({
      summary: 'Set OpenSearch ACL configuration',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchAclSet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOpenSearchAclSetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceOpenSearchAclSetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    describeRoute({
      summary: 'Open OpenSearch indices',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchIndexClose',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchIndexCloseResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('index_close_failed').annotate({
                              description: 'index_close_failed: Index close failed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    describeRoute({
      summary: 'Close multiple OpenSearch indexes',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchIndexCloseMultiple',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchIndexCloseMultipleResponseSchema),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpenSearchIndexCloseMultipleRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    describeRoute({
      summary: 'Delete an OpenSearch index',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchIndexDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchIndexDeleteResponseSchema),
              ),
            },
          },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_delete_system_index').annotate({
                              description:
                                'opensearch_delete_system_index: Index can not be deleted through Aiven API',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('index_not_found').annotate({
                              description: 'index_not_found: Index not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/index',
    describeRoute({
      summary: 'List OpenSearch indexes',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchIndexList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOpenSearchIndexListResponseSchema)),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    describeRoute({
      summary: 'Open OpenSearch indices',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchIndexOpen',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOpenSearchIndexOpenResponseSchema)),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    describeRoute({
      summary: 'Open multiple OpenSearch indexes',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchIndexOpenMultiple',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchIndexOpenMultipleResponseSchema),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpenSearchIndexOpenMultipleRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    describeRoute({
      summary: 'Show OpenSearch security configuration status',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchSecurityGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchSecurityGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    describeRoute({
      summary: 'Change Opensearch Security Admin password',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchSecurityReset',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchSecurityResetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceOpenSearchSecurityResetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    describeRoute({
      summary: 'Enable Opensearch Security Admin by setting the password',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpenSearchSecuritySet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpenSearchSecuritySetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceOpenSearchSecuritySetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    describeRoute({
      summary: 'Show snapshot details',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoShowSnapshot',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoShowSnapshotResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    describeRoute({
      summary: 'Create a snapshot to custom repository',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoCreateSnapshot',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoCreateSnapshotResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('snapshot_creation_failed').annotate({
                              description: 'snapshot_creation_failed: Snapshot creation failed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    describeRoute({
      summary: 'Delete a snapshot from custom repository',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoDeleteSnapshot',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('snapshot_deletion_failed').annotate({
                              description: 'snapshot_deletion_failed: Unable to delete snapshot',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    describeRoute({
      summary: 'List all snapshots in custom repository',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoListSnapshots',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoListSnapshotsResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    describeRoute({
      summary: 'Verify custom repo name is allowed',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoNameVerify',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoNameVerifyResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('snapshot_deletion_failed').annotate({
                              description: 'snapshot_deletion_failed: Unable to delete snapshot',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    describeRoute({
      summary: 'Restore a snapshot from custom repository',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoRestoreSnapshot',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('snapshot_restoration_failed').annotate({
                              description:
                                'snapshot_restoration_failed: Snapshot restoration failed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server got itself in trouble',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_internal_server_error').annotate({
                              description:
                                'opensearch_internal_server_error: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    describeRoute({
      summary: 'Dry run endpoint to check for conflicted indices before restoring a snapshot',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoRestoreSnapshotCheck',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('snapshot_restoration_failed').annotate({
                              description:
                                'snapshot_restoration_failed: Snapshot restoration failed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server got itself in trouble',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_internal_server_error').annotate({
                              description:
                                'opensearch_internal_server_error: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    describeRoute({
      summary: 'Show full status of a snapshot in custom repository',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoShowSnapshotStatus',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    describeRoute({
      summary: 'List currently running snapshots for a custom repository',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchCustomRepoSnapshotsInProgress',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    describeRoute({
      summary: 'List custom repositories defined for OpenSearch service',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchListCustomRepos',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchListCustomReposResponseSchema),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    describeRoute({
      summary: 'List restorations in progress for this service',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchListRestorationsInProgress',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceOpensearchListRestorationsInProgressResponseSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('repository_not_found').annotate({
                              description: 'repository_not_found: Repository not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('not_powered').annotate({
                              description: 'not_powered: Service is not powered',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time ("rate limiting")',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_too_many_requests').annotate({
                              description:
                                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Invalid responses from another server/proxy',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('opensearch_service_unavailable').annotate({
                              description:
                                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    describeRoute({
      summary: 'Get OpenSearch tiered storage summary',
      tags: ['Service:_OpenSearch'],
      operationId: 'ServiceOpensearchTieredStorageSummary',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceOpensearchTieredStorageSummaryResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'project_does_not_exist',
                              'service_does_not_exist',
                            ]).annotate({
                              description:
                                'project_does_not_exist: Project does not exist. service_does_not_exist: Service does not exist',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    describeRoute({
      summary:
        'List PostgreSQL extensions that can be loaded with CREATE EXTENSION in this service',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGServiceAvailableExtensions',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PGServiceAvailableExtensionsResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    describeRoute({
      summary: 'Fetch PostgreSQL service query statistics',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGServiceQueryStatistics',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PGServiceQueryStatisticsResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PGServiceQueryStatisticsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    describeRoute({
      summary:
        'Fetch PostgreSQL service query statistics (DEPRECATED: Use /project/$project/service/$service/pg/query/stats instead)',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGServiceQueryStatisticsDeprecated',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/service/{service_name}/query/stats is deprecated and will be removed on 2026-03-11.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PGServiceQueryStatisticsDeprecatedResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    describeRoute({
      summary: 'Create a new connection pool for service',
      tags: ['Service:_PostgreSQL'],
      operationId: 'ServicePGBouncerCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServicePGBouncerCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePGBouncerCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    describeRoute({
      summary: 'Update a connection pool',
      tags: ['Service:_PostgreSQL'],
      operationId: 'ServicePGBouncerUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServicePGBouncerUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pool_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePGBouncerUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    describeRoute({
      summary: 'Delete a connection pool',
      tags: ['Service:_PostgreSQL'],
      operationId: 'ServicePGBouncerDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServicePGBouncerDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pool_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    describeRoute({
      summary: 'Get Thanos object storage summary',
      tags: ['Service:_Thanos'],
      operationId: 'ServiceThanosStorageSummary',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceThanosStorageSummaryResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'project_does_not_exist',
                              'service_does_not_exist',
                            ]).annotate({
                              description:
                                'project_does_not_exist: Project does not exist. service_does_not_exist: Service does not exist',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service_types',
    describeRoute({
      summary: 'List service types for a project',
      tags: ['Service'],
      operationId: 'ListProjectServiceTypes',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListProjectServiceTypesResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/logs',
    describeRoute({
      summary: 'Get service log entries',
      tags: ['Service'],
      operationId: 'ProjectGetServiceLogs',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectGetServiceLogsResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectGetServiceLogsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/tags',
    describeRoute({
      summary: 'List all tags attached to the service',
      tags: ['Service'],
      operationId: 'ProjectServiceTagsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServiceTagsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/tags',
    describeRoute({
      summary: 'Replace all project tags with a new set of tags, deleting old ones',
      tags: ['Service'],
      operationId: 'ProjectServiceTagsReplace',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServiceTagsReplaceResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectServiceTagsReplaceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    describeRoute({
      summary:
        "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
      tags: ['Service'],
      operationId: 'ProjectServiceTagsUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectServiceTagsUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectServiceTagsUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    describeRoute({
      summary: 'List active alerts for service',
      tags: ['Service'],
      operationId: 'ServiceAlertsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceAlertsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    describeRoute({
      summary: "Get service's backup to another region information",
      tags: ['Service'],
      operationId: 'ServiceBackupToAnotherRegionReport',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceBackupToAnotherRegionReportResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServiceBackupToAnotherRegionReportRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/backups',
    describeRoute({
      summary: 'Get service backup information',
      tags: ['Service'],
      operationId: 'ServiceBackupsGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceBackupsGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    describeRoute({
      summary: 'Cancel specified query from service',
      tags: ['Service'],
      operationId: 'ServiceCancelQuery',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceCancelQueryResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceCancelQueryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service',
    describeRoute({
      summary: 'List services',
      tags: ['Service'],
      operationId: 'ServiceList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service',
    describeRoute({
      summary: 'Create a service',
      tags: ['Service'],
      operationId: 'ServiceCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ServiceCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    describeRoute({
      summary: 'Rotate DataHub internal authentication secrets',
      tags: ['Service'],
      operationId: 'ServiceDataHubRotateInternalSecrets',
      description:
        '<p>Generates fresh values for DATAHUB_SECRET (Play session signing key) and DATAHUB_SYSTEM_CLIENT_SECRET (system OAuth client secret), updates every DataHub app child accordingly, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every active browser session is invalidated -- all currently logged-in users will be signed out and must re-login after the coordinated restart. Inter-service calls may briefly return 401 errors while the rotation is in flight. DATAHUB_SYSTEM_CLIENT_ID is the fixed identifier &quot;__datahub_system&quot; and is intentionally left untouched.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceDataHubRotateInternalSecretsResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_not_found').annotate({
                              description: 'service_not_found: Service not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_type_not_allowed').annotate({
                              description: 'service_type_not_allowed: Service type not allowed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    describeRoute({
      summary: 'Rotate the DataHub secret-service encryption key',
      tags: ['Service'],
      operationId: 'ServiceDataHubRotateSecretServiceEncryptionKey',
      description:
        '<p>Generates a fresh SECRET_SERVICE_ENCRYPTION_KEY (the key GMS uses to encrypt ingestion source credentials and other sensitive values at rest), re-encrypts every stored secret from the old key to the new one, and then restarts GMS on the new key. Because the stored secrets are migrated in place, ingestion resumes on its own after the restart. USER-VISIBLE SIDE EFFECT: none for API tokens or browser sessions. Ingestion pauses only for the duration of the GMS restart and then continues.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_not_found').annotate({
                              description: 'service_not_found: Service not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_type_not_allowed').annotate({
                              description: 'service_type_not_allowed: Service type not allowed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    describeRoute({
      summary: 'Rotate DataHub token-service secrets',
      tags: ['Service'],
      operationId: 'ServiceDataHubRotateTokenServiceSecrets',
      description:
        '<p>Generates fresh values for DATAHUB_TOKEN_SERVICE_SIGNING_KEY (the key GMS uses to sign API access tokens) and DATAHUB_TOKEN_SERVICE_SALT (the salt behind the token revocation-check hash), updates every DataHub app child that carries them, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every previously issued API access token (personal access tokens, service tokens) is permanently invalidated. The tokens are stateless JWTs, so the old key and salt cannot be recovered and matching tokens cannot be reissued. Users and automations must create new API tokens through the UI or GraphQL API. Browser sessions (cookie-based) are unaffected.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceDataHubRotateTokenServiceSecretsResponseSchema),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_not_found').annotate({
                              description: 'service_not_found: Service not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_type_not_allowed').annotate({
                              description: 'service_type_not_allowed: Service type not allowed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/db',
    describeRoute({
      summary: 'List service databases',
      tags: ['Service'],
      operationId: 'ServiceDatabaseList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceDatabaseListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/db',
    describeRoute({
      summary: 'Create a new logical database for service',
      tags: ['Service'],
      operationId: 'ServiceDatabaseCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceDatabaseCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceDatabaseCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    describeRoute({
      summary: 'Delete a logical database',
      tags: ['Service'],
      operationId: 'ServiceDatabaseDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceDatabaseDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          dbname: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name',
    describeRoute({
      summary: 'Get service information',
      tags: ['Service'],
      operationId: 'ServiceGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name',
    describeRoute({
      summary: 'Update service configuration',
      tags: ['Service'],
      operationId: 'ServiceUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_unclean_poweroff: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name',
    describeRoute({
      summary: 'Terminate a service',
      tags: ['Service'],
      operationId: 'ServiceDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    describeRoute({
      summary:
        'Temporarily enable writes for a service in read-only mode. Will only work if disk usage is lower than 99.0%',
      tags: ['Service'],
      operationId: 'ServiceEnableWrites',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceEnableWritesResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/migration',
    describeRoute({
      summary: 'Get migration status',
      tags: ['Service'],
      operationId: 'ServiceGetMigrationStatus',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceGetMigrationStatusResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    describeRoute({
      summary: 'Start maintenance updates',
      tags: ['Service'],
      operationId: 'ServiceMaintenanceStart',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceMaintenanceStartResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    describeRoute({
      summary: 'Fetch service metrics',
      tags: ['Service'],
      operationId: 'ServiceMetricsFetch',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceMetricsFetchResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceMetricsFetchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    describeRoute({
      summary: 'List VPC Endpoint connections for an AWS Privatelink Endpoint Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAWSConnectionList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAWSConnectionListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    describeRoute({
      summary: 'Get AWS Privatelink Endpoint Service information',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAWSGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServicePrivatelinkAWSGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    describeRoute({
      summary: 'Update an AWS Privatelink Endpoint Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAWSUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAWSUpdateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAWSUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    describeRoute({
      summary: 'Create an AWS Privatelink Endpoint Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAWSCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAWSCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAWSCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    describeRoute({
      summary: 'Delete an AWS Privatelink Endpoint Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAWSDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAWSDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    describeRoute({
      summary: 'Approve an Azure private endpoint connection pending user approval',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureConnectionApproval',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionApprovalResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    describeRoute({
      summary: 'List private endpoint connections for an Azure Privatelink Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureConnectionList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    describeRoute({
      summary: 'Update a private endpoint connection for an Azure Privatelink Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureConnectionUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionUpdateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    describeRoute({
      summary: 'Get Azure Privatelink Service information',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServicePrivatelinkAzureGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    describeRoute({
      summary: 'Update an Azure Privatelink Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureUpdateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAzureUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    describeRoute({
      summary: 'Create an Azure Privatelink Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAzureCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    describeRoute({
      summary: 'Delete an Azure Privatelink Service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    describeRoute({
      summary: 'Refresh the list of Azure private endpoint connections',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkAzureRefresh',
      description:
        '<p>Updates the connection list with the private endpoints currently connected to the Private Link service. Call this after creating a private endpoint, then list the connections to get its connection ID. The update runs in the background, so a new connection may take a moment to appear in the list.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkAzureRefreshResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    describeRoute({
      summary: 'Approve a new Google Private Service Connect connection',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkGoogleConnectionCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkGoogleConnectionCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ServicePrivatelinkGoogleConnectionCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    describeRoute({
      summary: 'List Google Private Service Connect connections for a service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkGoogleConnectionList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkGoogleConnectionListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    describeRoute({
      summary: 'Return status of Google Private Service Connect endpoint',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkGoogleGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkGoogleGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    describeRoute({
      summary: 'Create a Google Private Service Connect endpoint for a service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkGoogleCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkGoogleCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    describeRoute({
      summary: 'Delete a Google Private Service Connect endpoint for a service',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkGoogleDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkGoogleDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    describeRoute({
      summary: 'Initiate fetch from cloud & update to aiven DB of connections to this privatelink',
      tags: ['Service'],
      operationId: 'ServicePrivatelinkGoogleRefresh',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServicePrivatelinkGoogleRefreshResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    describeRoute({
      summary: 'Fetch current queries for the service',
      tags: ['Service'],
      operationId: 'ServiceQueryActivity',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceQueryActivityResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceQueryActivityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    describeRoute({
      summary: "Reset service's query statistics",
      tags: ['Service'],
      operationId: 'ServiceQueryStatisticsReset',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceQueryStatisticsResetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    describeRoute({
      summary: 'Update the service type of a service',
      tags: ['Service'],
      operationId: 'ServiceServiceTypeUpdate',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/project/{project}/service/{service_name}/service_type is deprecated and will be removed on 2026-11-05.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceServiceTypeUpdateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_type_not_allowed').annotate({
                              description: 'service_type_not_allowed: Service type not allowed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_not_found').annotate({
                              description: 'service_not_found: Service not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Request conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('service_maintenance_required').annotate({
                              description:
                                'service_maintenance_required: The service does not support the functionality. A maintenance update is required.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('retired_api_endpoint').annotate({
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceServiceTypeUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/task',
    describeRoute({
      summary: 'Create a new task for service',
      tags: ['Service'],
      operationId: 'ServiceTaskCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceTaskCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceTaskCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    describeRoute({
      summary: 'Get task result',
      tags: ['Service'],
      operationId: 'ServiceTaskGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceTaskGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          task_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/user',
    describeRoute({
      summary: 'Create a new (sub) user for service',
      tags: ['Service'],
      operationId: 'ServiceUserCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUserCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceUserCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    describeRoute({
      summary: 'Get details for a single user',
      tags: ['Service'],
      operationId: 'ServiceUserGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUserGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username',
    describeRoute({
      summary: 'Modify service user credentials',
      tags: ['Service'],
      operationId: 'ServiceUserCredentialsModify',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceUserCredentialsModifyResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceUserCredentialsModifyRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    describeRoute({
      summary: 'Delete a service user',
      tags: ['Service'],
      operationId: 'ServiceUserDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUserDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    describeRoute({
      summary: 'Reset service user credentials',
      tags: ['Service'],
      operationId: 'ServiceUserCredentialsReset',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceUserCredentialsResetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration',
    describeRoute({
      summary: 'Create a new service integration',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceIntegrationCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ServiceIntegrationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration/:integration_id',
    describeRoute({
      summary: 'Get service integration',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceIntegrationGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration/:integration_id',
    describeRoute({
      summary: 'Update a service integration',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceIntegrationUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceIntegrationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration/:integration_id',
    describeRoute({
      summary: 'Delete a service integration',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceIntegrationDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint',
    describeRoute({
      summary: 'List available integration endpoints for project',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationEndpointList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceIntegrationEndpointListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration_endpoint',
    describeRoute({
      summary: 'Create a new service integration endpoint',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationEndpointCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceIntegrationEndpointCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ServiceIntegrationEndpointCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    describeRoute({
      summary: 'Get service integration endpoint',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationEndpointGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceIntegrationEndpointGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    describeRoute({
      summary: 'Update service integration endpoint',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationEndpointUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceIntegrationEndpointUpdateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceIntegrationEndpointUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    describeRoute({
      summary: 'Delete a service integration endpoint',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationEndpointDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceIntegrationEndpointDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint_types',
    describeRoute({
      summary: 'List available service integration endpoint types',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationEndpointTypes',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceIntegrationEndpointTypesResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/integration',
    describeRoute({
      summary: 'List available integrations for a service',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceIntegrationListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_types',
    describeRoute({
      summary: 'List available service integration types',
      tags: ['Service_Integrations'],
      operationId: 'ServiceIntegrationTypes',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceIntegrationTypesResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    describeRoute({
      summary: 'Associate a static IP address with a service',
      tags: ['StaticIP'],
      operationId: 'ProjectStaticIPAssociate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStaticIPAssociateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:read', 'projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectStaticIPAssociateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    describeRoute({
      summary: 'Dissociate a static IP address from a service',
      tags: ['StaticIP'],
      operationId: 'ProjectStaticIPDissociate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStaticIPDissociateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:read', 'projects:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ip-availability',
    describeRoute({
      summary: 'List static IP address cloud availability and prices for a project',
      tags: ['StaticIP'],
      operationId: 'ProjectStaticIPAvailabilityList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProjectStaticIPAvailabilityListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    describeRoute({
      summary: 'Delete a static IP address',
      tags: ['StaticIP'],
      operationId: 'StaticIPDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StaticIPDeleteResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    describeRoute({
      summary: 'Update a static IP address configuration',
      tags: ['StaticIP'],
      operationId: 'ProjectStaticIPPatch',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStaticIPPatchResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectStaticIPPatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ips',
    describeRoute({
      summary: 'List static IP addresses',
      tags: ['StaticIP'],
      operationId: 'StaticIPList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StaticIPListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips',
    describeRoute({
      summary: 'Create static IP address',
      tags: ['StaticIP'],
      operationId: 'StaticIPCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StaticIPCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['static_ips:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(StaticIPCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    describeRoute({
      summary: 'Validate upgrade step',
      tags: ['Upgrade_pipeline'],
      operationId: 'UpgradePipelineStepValidate',
      description:
        '<p>Validate maintenance level currently running on the given service, unblocking it for any service(s) that are targets of a upgrade pipeline step with this service as the source service. This allows the destination services of the pipeline steps to have all maintenances applied to the source service automatically applied to them.</p>',
      responses: {
        '204': { description: 'Validate upgrade step', content: {} },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('project_not_found').annotate({
                              description: 'project_not_found: Project not found',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Validation not possible due to state of the service',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal(
                              'upgrade_step_validation_not_possible_due_to_service_state',
                            ).annotate({
                              description:
                                'upgrade_step_validation_not_possible_due_to_service_state: Upgrade step validation not possible due to service state',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpgradePipelineStepValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
