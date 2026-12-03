import { Elysia } from 'elysia'
import {
  CrmlogErrorCodeSchema,
  EnterpriseCrmEventbusProtoAddressSchema,
  EnterpriseCrmEventbusProtoAttributesSchema,
  EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
  EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema,
  EnterpriseCrmEventbusProtoBooleanParameterArraySchema,
  EnterpriseCrmEventbusProtoBuganizerNotificationSchema,
  EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema,
  EnterpriseCrmEventbusProtoCombinedConditionSchema,
  EnterpriseCrmEventbusProtoConditionSchema,
  EnterpriseCrmEventbusProtoConditionResultSchema,
  EnterpriseCrmEventbusProtoCoordinateSchema,
  EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema,
  EnterpriseCrmEventbusProtoDoubleArraySchema,
  EnterpriseCrmEventbusProtoDoubleParameterArraySchema,
  EnterpriseCrmEventbusProtoErrorDetailSchema,
  EnterpriseCrmEventbusProtoEventBusPropertiesSchema,
  EnterpriseCrmEventbusProtoEventExecutionDetailsSchema,
  EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema,
  EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema,
  EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
  EnterpriseCrmEventbusProtoEventParametersSchema,
  EnterpriseCrmEventbusProtoExecutionTraceInfoSchema,
  EnterpriseCrmEventbusProtoFailurePolicySchema,
  EnterpriseCrmEventbusProtoIntArraySchema,
  EnterpriseCrmEventbusProtoIntParameterArraySchema,
  EnterpriseCrmEventbusProtoLogSettingsSchema,
  EnterpriseCrmEventbusProtoNextTaskSchema,
  EnterpriseCrmEventbusProtoNextTeardownTaskSchema,
  EnterpriseCrmEventbusProtoNodeIdentifierSchema,
  EnterpriseCrmEventbusProtoNotificationSchema,
  EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema,
  EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema,
  EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema,
  EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema,
  EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema,
  EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema,
  EnterpriseCrmEventbusProtoParameterEntrySchema,
  EnterpriseCrmEventbusProtoParameterValueTypeSchema,
  EnterpriseCrmEventbusProtoPropertyEntrySchema,
  EnterpriseCrmEventbusProtoProtoParameterArraySchema,
  EnterpriseCrmEventbusProtoSerializedObjectParameterSchema,
  EnterpriseCrmEventbusProtoStringArraySchema,
  EnterpriseCrmEventbusProtoStringParameterArraySchema,
  EnterpriseCrmEventbusProtoSuccessPolicySchema,
  EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema,
  EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
  EnterpriseCrmEventbusProtoSuspensionConfigSchema,
  EnterpriseCrmEventbusProtoSuspensionExpirationSchema,
  EnterpriseCrmEventbusProtoTaskAlertConfigSchema,
  EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema,
  EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema,
  EnterpriseCrmEventbusProtoTaskMetadataSchema,
  EnterpriseCrmEventbusProtoTaskMetadataAdminSchema,
  EnterpriseCrmEventbusProtoTaskUiConfigSchema,
  EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema,
  EnterpriseCrmEventbusProtoTeardownSchema,
  EnterpriseCrmEventbusProtoTeardownTaskConfigSchema,
  EnterpriseCrmEventbusProtoTokenSchema,
  EnterpriseCrmEventbusProtoTriggerCriteriaSchema,
  EnterpriseCrmEventbusProtoValueTypeSchema,
  EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema,
  EnterpriseCrmEventbusStatsSchema,
  EnterpriseCrmEventbusStatsDimensionsSchema,
  EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema,
  EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema,
  EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema,
  EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema,
  EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema,
  EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
  EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema,
  EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema,
  EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema,
  EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema,
  EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
  EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema,
  EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema,
  EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
  EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema,
  EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema,
  EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema,
  EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema,
  EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema,
  EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
  EnterpriseCrmLoggingGwsFieldLimitsSchema,
  EnterpriseCrmLoggingGwsSanitizeOptionsSchema,
  GoogleCloudConnectorsV1AuthConfigSchema,
  GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema,
  GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema,
  GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema,
  GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema,
  GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema,
  GoogleCloudConnectorsV1AuthConfigUserPasswordSchema,
  GoogleCloudConnectorsV1ConfigVariableSchema,
  GoogleCloudConnectorsV1ConnectionSchema,
  GoogleCloudConnectorsV1ConnectionStatusSchema,
  GoogleCloudConnectorsV1DestinationSchema,
  GoogleCloudConnectorsV1DestinationConfigSchema,
  GoogleCloudConnectorsV1LockConfigSchema,
  GoogleCloudConnectorsV1LogConfigSchema,
  GoogleCloudConnectorsV1NodeConfigSchema,
  GoogleCloudConnectorsV1SecretSchema,
  GoogleCloudConnectorsV1SslConfigSchema,
  GoogleCloudIntegrationsV1alphaAccessTokenSchema,
  GoogleCloudIntegrationsV1alphaAttemptStatsSchema,
  GoogleCloudIntegrationsV1alphaAuthConfigSchema,
  GoogleCloudIntegrationsV1alphaAuthTokenSchema,
  GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema,
  GoogleCloudIntegrationsV1alphaCertificateSchema,
  GoogleCloudIntegrationsV1alphaClientCertificateSchema,
  GoogleCloudIntegrationsV1alphaClientConfigSchema,
  GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
  GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema,
  GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema,
  GoogleCloudIntegrationsV1alphaCoordinateSchema,
  GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema,
  GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
  GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema,
  GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
  GoogleCloudIntegrationsV1alphaCredentialSchema,
  GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema,
  GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema,
  GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
  GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema,
  GoogleCloudIntegrationsV1alphaEventParameterSchema,
  GoogleCloudIntegrationsV1alphaExecutionSchema,
  GoogleCloudIntegrationsV1alphaExecutionDetailsSchema,
  GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema,
  GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema,
  GoogleCloudIntegrationsV1alphaFailurePolicySchema,
  GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema,
  GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
  GoogleCloudIntegrationsV1alphaGetClientResponseSchema,
  GoogleCloudIntegrationsV1alphaIntParameterArraySchema,
  GoogleCloudIntegrationsV1alphaIntegrationSchema,
  GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema,
  GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema,
  GoogleCloudIntegrationsV1alphaIntegrationParameterSchema,
  GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
  GoogleCloudIntegrationsV1alphaJwtSchema,
  GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema,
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
  GoogleCloudIntegrationsV1alphaNextTaskSchema,
  GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema,
  GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema,
  GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema,
  GoogleCloudIntegrationsV1alphaOidcTokenSchema,
  GoogleCloudIntegrationsV1alphaParameterMapSchema,
  GoogleCloudIntegrationsV1alphaParameterMapEntrySchema,
  GoogleCloudIntegrationsV1alphaParameterMapFieldSchema,
  GoogleCloudIntegrationsV1alphaProjectPropertiesSchema,
  GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema,
  GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema,
  GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema,
  GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema,
  GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
  GoogleCloudIntegrationsV1alphaStringParameterArraySchema,
  GoogleCloudIntegrationsV1alphaSuccessPolicySchema,
  GoogleCloudIntegrationsV1alphaSuspensionSchema,
  GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema,
  GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema,
  GoogleCloudIntegrationsV1alphaSuspensionAuditSchema,
  GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema,
  GoogleCloudIntegrationsV1alphaTaskConfigSchema,
  GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema,
  GoogleCloudIntegrationsV1alphaTriggerConfigSchema,
  GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema,
  GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema,
  GoogleCloudIntegrationsV1alphaValueTypeSchema,
  GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema,
  GoogleProtobufEmptySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    CrmlogErrorCode: CrmlogErrorCodeSchema,
    EnterpriseCrmEventbusProtoAddress: EnterpriseCrmEventbusProtoAddressSchema,
    EnterpriseCrmEventbusProtoAttributes: EnterpriseCrmEventbusProtoAttributesSchema,
    EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList:
      EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
    EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue:
      EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema,
    EnterpriseCrmEventbusProtoBooleanParameterArray:
      EnterpriseCrmEventbusProtoBooleanParameterArraySchema,
    EnterpriseCrmEventbusProtoBuganizerNotification:
      EnterpriseCrmEventbusProtoBuganizerNotificationSchema,
    EnterpriseCrmEventbusProtoCloudSchedulerConfig:
      EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema,
    EnterpriseCrmEventbusProtoCombinedCondition: EnterpriseCrmEventbusProtoCombinedConditionSchema,
    EnterpriseCrmEventbusProtoCondition: EnterpriseCrmEventbusProtoConditionSchema,
    EnterpriseCrmEventbusProtoConditionResult: EnterpriseCrmEventbusProtoConditionResultSchema,
    EnterpriseCrmEventbusProtoCoordinate: EnterpriseCrmEventbusProtoCoordinateSchema,
    EnterpriseCrmEventbusProtoCustomSuspensionRequest:
      EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema,
    EnterpriseCrmEventbusProtoDoubleArray: EnterpriseCrmEventbusProtoDoubleArraySchema,
    EnterpriseCrmEventbusProtoDoubleParameterArray:
      EnterpriseCrmEventbusProtoDoubleParameterArraySchema,
    EnterpriseCrmEventbusProtoErrorDetail: EnterpriseCrmEventbusProtoErrorDetailSchema,
    EnterpriseCrmEventbusProtoEventBusProperties:
      EnterpriseCrmEventbusProtoEventBusPropertiesSchema,
    EnterpriseCrmEventbusProtoEventExecutionDetails:
      EnterpriseCrmEventbusProtoEventExecutionDetailsSchema,
    EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats:
      EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema,
    EnterpriseCrmEventbusProtoEventExecutionSnapshot:
      EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema,
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata:
      EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
    EnterpriseCrmEventbusProtoEventParameters: EnterpriseCrmEventbusProtoEventParametersSchema,
    EnterpriseCrmEventbusProtoExecutionTraceInfo:
      EnterpriseCrmEventbusProtoExecutionTraceInfoSchema,
    EnterpriseCrmEventbusProtoFailurePolicy: EnterpriseCrmEventbusProtoFailurePolicySchema,
    EnterpriseCrmEventbusProtoIntArray: EnterpriseCrmEventbusProtoIntArraySchema,
    EnterpriseCrmEventbusProtoIntParameterArray: EnterpriseCrmEventbusProtoIntParameterArraySchema,
    EnterpriseCrmEventbusProtoLogSettings: EnterpriseCrmEventbusProtoLogSettingsSchema,
    EnterpriseCrmEventbusProtoNextTask: EnterpriseCrmEventbusProtoNextTaskSchema,
    EnterpriseCrmEventbusProtoNextTeardownTask: EnterpriseCrmEventbusProtoNextTeardownTaskSchema,
    EnterpriseCrmEventbusProtoNodeIdentifier: EnterpriseCrmEventbusProtoNodeIdentifierSchema,
    EnterpriseCrmEventbusProtoNotification: EnterpriseCrmEventbusProtoNotificationSchema,
    EnterpriseCrmEventbusProtoParamSpecEntryConfig:
      EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema,
    EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition:
      EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema,
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRule:
      EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema,
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange:
      EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema,
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange:
      EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema,
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex:
      EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema,
    EnterpriseCrmEventbusProtoParameterEntry: EnterpriseCrmEventbusProtoParameterEntrySchema,
    EnterpriseCrmEventbusProtoParameterValueType:
      EnterpriseCrmEventbusProtoParameterValueTypeSchema,
    EnterpriseCrmEventbusProtoPropertyEntry: EnterpriseCrmEventbusProtoPropertyEntrySchema,
    EnterpriseCrmEventbusProtoProtoParameterArray:
      EnterpriseCrmEventbusProtoProtoParameterArraySchema,
    EnterpriseCrmEventbusProtoSerializedObjectParameter:
      EnterpriseCrmEventbusProtoSerializedObjectParameterSchema,
    EnterpriseCrmEventbusProtoStringArray: EnterpriseCrmEventbusProtoStringArraySchema,
    EnterpriseCrmEventbusProtoStringParameterArray:
      EnterpriseCrmEventbusProtoStringParameterArraySchema,
    EnterpriseCrmEventbusProtoSuccessPolicy: EnterpriseCrmEventbusProtoSuccessPolicySchema,
    EnterpriseCrmEventbusProtoSuspensionAuthPermissions:
      EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema,
    EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity:
      EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
    EnterpriseCrmEventbusProtoSuspensionConfig: EnterpriseCrmEventbusProtoSuspensionConfigSchema,
    EnterpriseCrmEventbusProtoSuspensionExpiration:
      EnterpriseCrmEventbusProtoSuspensionExpirationSchema,
    EnterpriseCrmEventbusProtoTaskAlertConfig: EnterpriseCrmEventbusProtoTaskAlertConfigSchema,
    EnterpriseCrmEventbusProtoTaskExecutionDetails:
      EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema,
    EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats:
      EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema,
    EnterpriseCrmEventbusProtoTaskMetadata: EnterpriseCrmEventbusProtoTaskMetadataSchema,
    EnterpriseCrmEventbusProtoTaskMetadataAdmin: EnterpriseCrmEventbusProtoTaskMetadataAdminSchema,
    EnterpriseCrmEventbusProtoTaskUiConfig: EnterpriseCrmEventbusProtoTaskUiConfigSchema,
    EnterpriseCrmEventbusProtoTaskUiModuleConfig:
      EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema,
    EnterpriseCrmEventbusProtoTeardown: EnterpriseCrmEventbusProtoTeardownSchema,
    EnterpriseCrmEventbusProtoTeardownTaskConfig:
      EnterpriseCrmEventbusProtoTeardownTaskConfigSchema,
    EnterpriseCrmEventbusProtoToken: EnterpriseCrmEventbusProtoTokenSchema,
    EnterpriseCrmEventbusProtoTriggerCriteria: EnterpriseCrmEventbusProtoTriggerCriteriaSchema,
    EnterpriseCrmEventbusProtoValueType: EnterpriseCrmEventbusProtoValueTypeSchema,
    EnterpriseCrmEventbusProtoWorkflowAlertConfig:
      EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema,
    EnterpriseCrmEventbusStats: EnterpriseCrmEventbusStatsSchema,
    EnterpriseCrmEventbusStatsDimensions: EnterpriseCrmEventbusStatsDimensionsSchema,
    EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray:
      EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema,
    EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray:
      EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema,
    EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails:
      EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema,
    EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo:
      EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema,
    EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot:
      EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema,
    EnterpriseCrmFrontendsEventbusProtoEventParameters:
      EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
    EnterpriseCrmFrontendsEventbusProtoIntParameterArray:
      EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema,
    EnterpriseCrmFrontendsEventbusProtoParamSpecEntry:
      EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema,
    EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage:
      EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema,
    EnterpriseCrmFrontendsEventbusProtoParameterEntry:
      EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema,
    EnterpriseCrmFrontendsEventbusProtoParameterValueType:
      EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
    EnterpriseCrmFrontendsEventbusProtoProtoParameterArray:
      EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema,
    EnterpriseCrmFrontendsEventbusProtoRollbackStrategy:
      EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema,
    EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter:
      EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
    EnterpriseCrmFrontendsEventbusProtoStringParameterArray:
      EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema,
    EnterpriseCrmFrontendsEventbusProtoTaskConfig:
      EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema,
    EnterpriseCrmFrontendsEventbusProtoTaskEntity:
      EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema,
    EnterpriseCrmFrontendsEventbusProtoTriggerConfig:
      EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema,
    EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry:
      EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema,
    EnterpriseCrmFrontendsEventbusProtoWorkflowParameters:
      EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
    EnterpriseCrmLoggingGwsFieldLimits: EnterpriseCrmLoggingGwsFieldLimitsSchema,
    EnterpriseCrmLoggingGwsSanitizeOptions: EnterpriseCrmLoggingGwsSanitizeOptionsSchema,
    GoogleCloudConnectorsV1AuthConfig: GoogleCloudConnectorsV1AuthConfigSchema,
    GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow:
      GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema,
    GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials:
      GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema,
    GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer:
      GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema,
    GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims:
      GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema,
    GoogleCloudConnectorsV1AuthConfigSshPublicKey:
      GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema,
    GoogleCloudConnectorsV1AuthConfigUserPassword:
      GoogleCloudConnectorsV1AuthConfigUserPasswordSchema,
    GoogleCloudConnectorsV1ConfigVariable: GoogleCloudConnectorsV1ConfigVariableSchema,
    GoogleCloudConnectorsV1Connection: GoogleCloudConnectorsV1ConnectionSchema,
    GoogleCloudConnectorsV1ConnectionStatus: GoogleCloudConnectorsV1ConnectionStatusSchema,
    GoogleCloudConnectorsV1Destination: GoogleCloudConnectorsV1DestinationSchema,
    GoogleCloudConnectorsV1DestinationConfig: GoogleCloudConnectorsV1DestinationConfigSchema,
    GoogleCloudConnectorsV1LockConfig: GoogleCloudConnectorsV1LockConfigSchema,
    GoogleCloudConnectorsV1LogConfig: GoogleCloudConnectorsV1LogConfigSchema,
    GoogleCloudConnectorsV1NodeConfig: GoogleCloudConnectorsV1NodeConfigSchema,
    GoogleCloudConnectorsV1Secret: GoogleCloudConnectorsV1SecretSchema,
    GoogleCloudConnectorsV1SslConfig: GoogleCloudConnectorsV1SslConfigSchema,
    GoogleCloudIntegrationsV1alphaAccessToken: GoogleCloudIntegrationsV1alphaAccessTokenSchema,
    GoogleCloudIntegrationsV1alphaAttemptStats: GoogleCloudIntegrationsV1alphaAttemptStatsSchema,
    GoogleCloudIntegrationsV1alphaAuthConfig: GoogleCloudIntegrationsV1alphaAuthConfigSchema,
    GoogleCloudIntegrationsV1alphaAuthToken: GoogleCloudIntegrationsV1alphaAuthTokenSchema,
    GoogleCloudIntegrationsV1alphaBooleanParameterArray:
      GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema,
    GoogleCloudIntegrationsV1alphaCertificate: GoogleCloudIntegrationsV1alphaCertificateSchema,
    GoogleCloudIntegrationsV1alphaClientCertificate:
      GoogleCloudIntegrationsV1alphaClientCertificateSchema,
    GoogleCloudIntegrationsV1alphaClientConfig: GoogleCloudIntegrationsV1alphaClientConfigSchema,
    GoogleCloudIntegrationsV1alphaCloudKmsConfig:
      GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
    GoogleCloudIntegrationsV1alphaCloudLoggingConfig:
      GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema,
    GoogleCloudIntegrationsV1alphaCloudSchedulerConfig:
      GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema,
    GoogleCloudIntegrationsV1alphaCoordinate: GoogleCloudIntegrationsV1alphaCoordinateSchema,
    GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest:
      GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema,
    GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse:
      GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
    GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest:
      GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema,
    GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse:
      GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
    GoogleCloudIntegrationsV1alphaCredential: GoogleCloudIntegrationsV1alphaCredentialSchema,
    GoogleCloudIntegrationsV1alphaDeprovisionClientRequest:
      GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema,
    GoogleCloudIntegrationsV1alphaDoubleParameterArray:
      GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema,
    GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse:
      GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
    GoogleCloudIntegrationsV1alphaErrorCatcherConfig:
      GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema,
    GoogleCloudIntegrationsV1alphaEventParameter:
      GoogleCloudIntegrationsV1alphaEventParameterSchema,
    GoogleCloudIntegrationsV1alphaExecution: GoogleCloudIntegrationsV1alphaExecutionSchema,
    GoogleCloudIntegrationsV1alphaExecutionDetails:
      GoogleCloudIntegrationsV1alphaExecutionDetailsSchema,
    GoogleCloudIntegrationsV1alphaExecutionSnapshot:
      GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema,
    GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata:
      GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema,
    GoogleCloudIntegrationsV1alphaFailurePolicy: GoogleCloudIntegrationsV1alphaFailurePolicySchema,
    GoogleCloudIntegrationsV1alphaGenerateTokenResponse:
      GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema,
    GoogleCloudIntegrationsV1alphaGetClientMetadataResponse:
      GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
    GoogleCloudIntegrationsV1alphaGetClientResponse:
      GoogleCloudIntegrationsV1alphaGetClientResponseSchema,
    GoogleCloudIntegrationsV1alphaIntParameterArray:
      GoogleCloudIntegrationsV1alphaIntParameterArraySchema,
    GoogleCloudIntegrationsV1alphaIntegration: GoogleCloudIntegrationsV1alphaIntegrationSchema,
    GoogleCloudIntegrationsV1alphaIntegrationAlertConfig:
      GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema,
    GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue:
      GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema,
    GoogleCloudIntegrationsV1alphaIntegrationParameter:
      GoogleCloudIntegrationsV1alphaIntegrationParameterSchema,
    GoogleCloudIntegrationsV1alphaIntegrationVersion:
      GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
    GoogleCloudIntegrationsV1alphaJwt: GoogleCloudIntegrationsV1alphaJwtSchema,
    GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest:
      GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema,
    GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse:
      GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema,
    GoogleCloudIntegrationsV1alphaListAuthConfigsResponse:
      GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema,
    GoogleCloudIntegrationsV1alphaListCertificatesResponse:
      GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema,
    GoogleCloudIntegrationsV1alphaListConnectionsResponse:
      GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema,
    GoogleCloudIntegrationsV1alphaListExecutionsResponse:
      GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema,
    GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse:
      GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema,
    GoogleCloudIntegrationsV1alphaListIntegrationsResponse:
      GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema,
    GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse:
      GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema,
    GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse:
      GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema,
    GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse:
      GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema,
    GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse:
      GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema,
    GoogleCloudIntegrationsV1alphaListSuspensionsResponse:
      GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema,
    GoogleCloudIntegrationsV1alphaNextTask: GoogleCloudIntegrationsV1alphaNextTaskSchema,
    GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode:
      GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema,
    GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials:
      GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema,
    GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials:
      GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema,
    GoogleCloudIntegrationsV1alphaOidcToken: GoogleCloudIntegrationsV1alphaOidcTokenSchema,
    GoogleCloudIntegrationsV1alphaParameterMap: GoogleCloudIntegrationsV1alphaParameterMapSchema,
    GoogleCloudIntegrationsV1alphaParameterMapEntry:
      GoogleCloudIntegrationsV1alphaParameterMapEntrySchema,
    GoogleCloudIntegrationsV1alphaParameterMapField:
      GoogleCloudIntegrationsV1alphaParameterMapFieldSchema,
    GoogleCloudIntegrationsV1alphaProjectProperties:
      GoogleCloudIntegrationsV1alphaProjectPropertiesSchema,
    GoogleCloudIntegrationsV1alphaProvisionClientRequest:
      GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema,
    GoogleCloudIntegrationsV1alphaRuntimeActionSchema:
      GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema,
    GoogleCloudIntegrationsV1alphaRuntimeEntitySchema:
      GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema,
    GoogleCloudIntegrationsV1alphaServiceAccountCredentials:
      GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema,
    GoogleCloudIntegrationsV1alphaSfdcChannel: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
    GoogleCloudIntegrationsV1alphaSfdcInstance: GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
    GoogleCloudIntegrationsV1alphaStringParameterArray:
      GoogleCloudIntegrationsV1alphaStringParameterArraySchema,
    GoogleCloudIntegrationsV1alphaSuccessPolicy: GoogleCloudIntegrationsV1alphaSuccessPolicySchema,
    GoogleCloudIntegrationsV1alphaSuspension: GoogleCloudIntegrationsV1alphaSuspensionSchema,
    GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig:
      GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema,
    GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration:
      GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema,
    GoogleCloudIntegrationsV1alphaSuspensionAudit:
      GoogleCloudIntegrationsV1alphaSuspensionAuditSchema,
    GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest:
      GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema,
    GoogleCloudIntegrationsV1alphaTaskConfig: GoogleCloudIntegrationsV1alphaTaskConfigSchema,
    GoogleCloudIntegrationsV1alphaTaskExecutionDetails:
      GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema,
    GoogleCloudIntegrationsV1alphaTriggerConfig: GoogleCloudIntegrationsV1alphaTriggerConfigSchema,
    GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest:
      GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema,
    GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse:
      GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
    GoogleCloudIntegrationsV1alphaUsernameAndPassword:
      GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema,
    GoogleCloudIntegrationsV1alphaValueType: GoogleCloudIntegrationsV1alphaValueTypeSchema,
    GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest:
      GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
  })
  .get('/v1/callback:generateToken', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.integrationsCallbackGenerateTokenQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaGenerateTokenResponse' },
    detail: {
      tags: ['callback'],
      description:
        "Receives the auth code and auth config id to combine that with the client id and secret to retrieve access tokens from the token endpoint. Returns either a success or error message when it's done.",
      operationId: 'integrations.callback.generateToken',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/connectorPlatformRegions:enumerate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.integrationsConnectorPlatformRegionsEnumerateQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse' },
    detail: {
      tags: ['connectorPlatformRegions'],
      description: 'Enumerates the regions for which Connector Platform is provisioned.',
      operationId: 'integrations.connectorPlatformRegions.enumerate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsGetParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsGetQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaSfdcChannel' },
    detail: {
      tags: ['projects'],
      description:
        "Gets an sfdc channel. If the channel doesn't exist, Code.NOT_FOUND exception will be thrown.",
      operationId: 'integrations.projects.locations.sfdcInstances.sfdcChannels.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsDeleteParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an sfdc channel.',
      operationId: 'integrations.projects.locations.sfdcInstances.sfdcChannels.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsPatchParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsPatchQuery,
    body: 'GoogleCloudIntegrationsV1alphaSfdcChannel',
    response: { 200: 'GoogleCloudIntegrationsV1alphaSfdcChannel' },
    detail: {
      tags: ['projects'],
      description:
        'Updates an sfdc channel. Updates the sfdc channel in spanner. Returns the sfdc channel.',
      operationId: 'integrations.projects.locations.sfdcInstances.sfdcChannels.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/appsScriptProjects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsAppsScriptProjectsCreateParams,
    query: V1Model.integrationsProjectsLocationsAppsScriptProjectsCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest',
    response: { 200: 'GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse' },
    detail: {
      tags: ['projects'],
      description: 'Creates an Apps Script project.',
      operationId: 'integrations.projects.locations.appsScriptProjects.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/appsScriptProjects:link', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsAppsScriptProjectsLinkParams,
    query: V1Model.integrationsProjectsLocationsAppsScriptProjectsLinkQuery,
    body: 'GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest',
    response: { 200: 'GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse' },
    detail: {
      tags: ['projects'],
      description: 'Links a existing Apps Script project.',
      operationId: 'integrations.projects.locations.appsScriptProjects.link',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/authConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsAuthConfigsListParams,
    query: V1Model.integrationsProjectsLocationsProductsAuthConfigsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListAuthConfigsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all auth configs that match the filter. Restrict to auth configs belong to the current client only.',
      operationId: 'integrations.projects.locations.products.authConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/authConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsAuthConfigsCreateParams,
    query: V1Model.integrationsProjectsLocationsProductsAuthConfigsCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaAuthConfig',
    response: { 200: 'GoogleCloudIntegrationsV1alphaAuthConfig' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an auth config record. Fetch corresponding credentials for specific auth types, e.g. access token for OAuth 2.0, JWT token for JWT. Encrypt the auth config with Cloud KMS and store the encrypted credentials in Spanner. Returns the encrypted auth config.',
      operationId: 'integrations.projects.locations.products.authConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/certificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsCertificatesListParams,
    query: V1Model.integrationsProjectsLocationsProductsCertificatesListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListCertificatesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List all the certificates that match the filter. Restrict to certificate of current client only.',
      operationId: 'integrations.projects.locations.products.certificates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/certificates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsCertificatesCreateParams,
    query: V1Model.integrationsProjectsLocationsProductsCertificatesCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaCertificate',
    response: { 200: 'GoogleCloudIntegrationsV1alphaCertificate' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new certificate. The certificate will be registered to the trawler service and will be encrypted using cloud KMS and stored in Spanner Returns the certificate.',
      operationId: 'integrations.projects.locations.products.certificates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/clientmetadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsGetClientmetadataParams,
    query: V1Model.integrationsProjectsGetClientmetadataQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaGetClientMetadataResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets the metadata info for the requested client',
      operationId: 'integrations.projects.getClientmetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsGetClientsParams,
    query: V1Model.integrationsProjectsLocationsGetClientsQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaGetClientResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets the client configuration for the given project and location resource name',
      operationId: 'integrations.projects.locations.getClients',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/clients:deprovision', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsClientsDeprovisionParams,
    query: V1Model.integrationsProjectsLocationsClientsDeprovisionQuery,
    body: 'GoogleCloudIntegrationsV1alphaDeprovisionClientRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Perform the deprovisioning steps to disable a user GCP project to use IP and purge all related data in a wipeout-compliant way.',
      operationId: 'integrations.projects.locations.clients.deprovision',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/clients:provision', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsClientsProvisionParams,
    query: V1Model.integrationsProjectsLocationsClientsProvisionQuery,
    body: 'GoogleCloudIntegrationsV1alphaProvisionClientRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Perform the provisioning steps to enable a user GCP project to use IP. If GCP project already registered on IP end via Apigee Integration, provisioning will fail.',
      operationId: 'integrations.projects.locations.clients.provision',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/clients:switch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsClientsSwitchParams,
    query: V1Model.integrationsProjectsLocationsClientsSwitchQuery,
    body: 'GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Update client from GMEK to CMEK',
      operationId: 'integrations.projects.locations.clients.switch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/cloudFunctions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsCloudFunctionsCreateParams,
    query: V1Model.integrationsProjectsLocationsProductsCloudFunctionsCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest',
    response: { 200: 'GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse' },
    detail: {
      tags: ['projects'],
      description: 'Creates an cloud function project.',
      operationId: 'integrations.projects.locations.products.cloudFunctions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsConnectionsListParams,
    query: V1Model.integrationsProjectsLocationsConnectionsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListConnectionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Connections in a given project and location.',
      operationId: 'integrations.projects.locations.connections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsIntegrationsExecutionsListParams,
    query: V1Model.integrationsProjectsLocationsProductsIntegrationsExecutionsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListExecutionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the results of all the integration executions. The response includes the same information as the [execution log](https://cloud.google.com/application-integration/docs/viewing-logs) in the Integration UI.',
      operationId: 'integrations.projects.locations.products.integrations.executions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/integrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsIntegrationsListParams,
    query: V1Model.integrationsProjectsLocationsProductsIntegrationsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListIntegrationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all integrations in the specified project.',
      operationId: 'integrations.projects.locations.products.integrations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/runtimeActionSchemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsConnectionsRuntimeActionSchemasListParams,
    query: V1Model.integrationsProjectsLocationsConnectionsRuntimeActionSchemasListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the JSON schemas for the inputs and outputs of actions, filtered by action name.',
      operationId: 'integrations.projects.locations.connections.runtimeActionSchemas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/runtimeEntitySchemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsConnectionsRuntimeEntitySchemasListParams,
    query: V1Model.integrationsProjectsLocationsConnectionsRuntimeEntitySchemasListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the JSON schemas for the properties of runtime entities, filtered by entity name.',
      operationId: 'integrations.projects.locations.connections.runtimeEntitySchemas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/sfdcChannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsListParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all sfdc channels that match the filter. Restrict to sfdc channels belonging to the current client only.',
      operationId: 'integrations.projects.locations.sfdcInstances.sfdcChannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/sfdcChannels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsCreateParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesSfdcChannelsCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaSfdcChannel',
    response: { 200: 'GoogleCloudIntegrationsV1alphaSfdcChannel' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an sfdc channel record. Store the sfdc channel in Spanner. Returns the sfdc channel.',
      operationId: 'integrations.projects.locations.sfdcInstances.sfdcChannels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/sfdcInstances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesListParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all sfdc instances that match the filter. Restrict to sfdc instances belonging to the current client only.',
      operationId: 'integrations.projects.locations.sfdcInstances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/sfdcInstances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsSfdcInstancesCreateParams,
    query: V1Model.integrationsProjectsLocationsSfdcInstancesCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaSfdcInstance',
    response: { 200: 'GoogleCloudIntegrationsV1alphaSfdcInstance' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an sfdc instance record. Store the sfdc instance in Spanner. Returns the sfdc instance.',
      operationId: 'integrations.projects.locations.sfdcInstances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/suspensions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.integrationsProjectsLocationsProductsIntegrationsExecutionsSuspensionsListParams,
    query: V1Model.integrationsProjectsLocationsProductsIntegrationsExecutionsSuspensionsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListSuspensionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        '* Lists suspensions associated with a specific execution. Only those with permissions to resolve the relevant suspensions will be able to view them.',
      operationId:
        'integrations.projects.locations.products.integrations.executions.suspensions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsIntegrationsVersionsListParams,
    query: V1Model.integrationsProjectsLocationsProductsIntegrationsVersionsListQuery,
    response: { 200: 'GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all integration versions in the specified project.',
      operationId: 'integrations.projects.locations.products.integrations.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsIntegrationsVersionsCreateParams,
    query: V1Model.integrationsProjectsLocationsProductsIntegrationsVersionsCreateQuery,
    body: 'GoogleCloudIntegrationsV1alphaIntegrationVersion',
    response: { 200: 'GoogleCloudIntegrationsV1alphaIntegrationVersion' },
    detail: {
      tags: ['projects'],
      description: 'Create a integration with a draft version in the specified project.',
      operationId: 'integrations.projects.locations.products.integrations.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/versions:upload', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.integrationsProjectsLocationsProductsIntegrationsVersionsUploadParams,
    query: V1Model.integrationsProjectsLocationsProductsIntegrationsVersionsUploadQuery,
    body: 'GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest',
    response: { 200: 'GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Uploads an integration. The content can be a previously downloaded integration. Performs the same function as CreateDraftIntegrationVersion, but accepts input in a string format, which holds the complete representation of the IntegrationVersion content.',
      operationId: 'integrations.projects.locations.products.integrations.versions.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
