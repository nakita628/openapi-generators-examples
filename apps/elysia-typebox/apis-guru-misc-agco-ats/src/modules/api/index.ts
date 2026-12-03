import { Elysia, t } from 'elysia'
import {
  AGCOPowerServicesModelsECUSchema,
  AGCOPowerServicesModelsProductionDataSchema,
  AGCOPowerServicesModelsUserStatusSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
  APIModelsApiErrorSchema,
  APIModelsAuthenticatedUserSchema,
  APIModelsCredentialsSchema,
  APIModelsLogSchema,
  APIModelsNotificationSchema,
  APIModelsPasswordResetSchema,
  APIModelsPasswordResetRequestSchema,
  APIModelsPermissionSchema,
  APIModelsRoleSchema,
  APIModelsRolePermissionChangeSchema,
  APIModelsRoleUserChangeSchema,
  APIModelsTokenOptionsSchema,
  APIModelsUserSchema,
  APIModelsUserEffectivePermissionSchema,
  APIModelsUserRoleChangeSchema,
  APIPagedResponseMetadataSchema,
  APIPagedResponseAPIModelsLogSchema,
  APIPagedResponseAPIModelsPermissionSchema,
  APIPagedResponseAPIModelsRoleSchema,
  APIPagedResponseAPIModelsUserEffectivePermissionSchema,
  APIPagedResponseAPIModelsUserSchema,
  APIPagedResponseBuildSystemSharedDTOActivityRunSchema,
  APIPagedResponseBuildSystemSharedDTOActivitySchema,
  APIPagedResponseBuildSystemSharedDTOAgentSchema,
  APIPagedResponseBuildSystemSharedDTOJobRunSchema,
  APIPagedResponseBuildSystemSharedDTOJobSchema,
  APIPagedResponseBuildSystemSharedDTOStepSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  APIPagedResponseDealerDBModelsDealerSchema,
  APIPagedResponseDealerDBModelsDealersPerCountrySchema,
  APIPagedResponseDealerDBModelsLicenseSchema,
  APIPagedResponseDealerDBModelsVoucherHistorySchema,
  APIPagedResponseDealerDBModelsVoucherSchema,
  APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
  APIPagedResponseUpdateSystemModelsBundleSchema,
  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
  APIPagedResponseUpdateSystemModelsClientSchema,
  APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
  APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
  APIPagedResponseUpdateSystemModelsPackageTypeSchema,
  APIPagedResponseUpdateSystemModelsPackageSchema,
  APIPagedResponseUpdateSystemModelsPriorityPackageSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeUserSchema,
  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  AuthorizationCodesSharedModelsCategorySchema,
  AuthorizationCodesSharedModelsCategoryUserReportSchema,
  AuthorizationCodesSharedModelsCodeValidationModelSchema,
  AuthorizationCodesSharedModelsDataFieldSchema,
  AuthorizationCodesSharedModelsParameterSchema,
  AuthorizationCodesSharedModelsValidationFieldSchema,
  BuildSystemSharedDTOActivitySchema,
  BuildSystemSharedDTOActivityRunSchema,
  BuildSystemSharedDTOActivityRunStatusSchema,
  BuildSystemSharedDTOActivityStepSchema,
  BuildSystemSharedDTOAgentSchema,
  BuildSystemSharedDTOAgentStatusSchema,
  BuildSystemSharedDTOJobSchema,
  BuildSystemSharedDTOJobActivitySchema,
  BuildSystemSharedDTOJobRunSchema,
  BuildSystemSharedDTOParameterSchema,
  BuildSystemSharedDTOParameterMappingSchema,
  BuildSystemSharedDTOParameterValueSchema,
  BuildSystemSharedDTOStepSchema,
  BuildSystemSharedDTOStepConfigurationSchema,
  BuildSystemSharedInterfacesIActivityRunSchema,
  BuildSystemSharedInterfacesIActivityRunStatusSchema,
  BuildSystemSharedInterfacesIActivityStepSchema,
  BuildSystemSharedInterfacesIJobRunSchema,
  BuildSystemSharedInterfacesIParameterMappingSchema,
  BuildSystemSharedInterfacesIParameterValueSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ContentSubmissionSharedBusinessEntitiesReleaseSchema,
  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  DealerDBModelsDealerSchema,
  DealerDBModelsDealersPerCountrySchema,
  DealerDBModelsEDTLiteRegistrationSchema,
  DealerDBModelsLicenseSchema,
  DealerDBModelsLicenseActivationSchema,
  DealerDBModelsLicenseActivationConfirmSchema,
  DealerDBModelsLicenseActivationCreateSchema,
  DealerDBModelsLicenseActivationUpdateSchema,
  DealerDBModelsVoucherSchema,
  DealerDBModelsVoucherHistorySchema,
  GlobalResourcesSharedModelsFileDownloadSchema,
  GlobalResourcesSharedModelsGlobalImageSchema,
  GlobalResourcesSharedModelsGlobalImageCategorySchema,
  GlobalResourcesSharedModelsLanguageSchema,
  GlobalResourcesSharedModelsStringDefinitionSchema,
  GlobalResourcesSharedModelsStringTranslationSchema,
  GlobalResourcesSharedModelsTranslationRequestSchema,
  GlobalResourcesSharedModelsTranslationSetSchema,
  GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  GlobalResourcesSharedModelsTranslationSetSourceStringSchema,
  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
  GlobalResourcesSharedModelsTranslationSetStringSchema,
  OASSupportSharedModelsTranslationKeySchema,
  SystemObjectSchema,
  UpdateSystemModelsAttributeValueSchema,
  UpdateSystemModelsAvailableSubscriptionSchema,
  UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
  UpdateSystemModelsBundleSchema,
  UpdateSystemModelsCategorySchema,
  UpdateSystemModelsCheckinResultSchema,
  UpdateSystemModelsClientSchema,
  UpdateSystemModelsClientInfoSchema,
  UpdateSystemModelsClientStatusSchema,
  UpdateSystemModelsPackageSchema,
  UpdateSystemModelsPackageReportSchema,
  UpdateSystemModelsPackageStatusSchema,
  UpdateSystemModelsPackageStatusSummarySchema,
  UpdateSystemModelsPackageTypeSchema,
  UpdateSystemModelsPackageTypeIDtoBundleSchema,
  UpdateSystemModelsPagedClientStatusMetadataSchema,
  UpdateSystemModelsPriorityPackageSchema,
  UpdateSystemModelsUpdateGroupSchema,
  UpdateSystemModelsUpdateGroupClientRelationshipSchema,
  UpdateSystemModelsUpdateGroupSubscriptionSchema,
  UpdateSystemModelsUpdateMetricsDataSchema,
  UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema,
  UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema,
  UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AGCOPowerServicesModelsECU: AGCOPowerServicesModelsECUSchema,
    AGCOPowerServicesModelsProductionData: AGCOPowerServicesModelsProductionDataSchema,
    AGCOPowerServicesModelsUserStatus: AGCOPowerServicesModelsUserStatusSchema,
    APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition:
      APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
    APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode:
      APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
    APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation:
      APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
    APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport:
      APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
    APIIPagedResponseAuthorizationCodesSharedModelsCategory:
      APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
    APIIPagedResponseGlobalResourcesSharedModelsFileDownload:
      APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
    APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory:
      APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
    APIIPagedResponseGlobalResourcesSharedModelsGlobalImage:
      APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
    APIIPagedResponseGlobalResourcesSharedModelsLanguage:
      APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
    APIIPagedResponseGlobalResourcesSharedModelsStringDefinition:
      APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
    APIIPagedResponseGlobalResourcesSharedModelsStringTranslation:
      APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
    APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest:
      APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute:
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString:
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString:
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSet:
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
    APIIPagedResponseOASSupportSharedModelsTranslationKey:
      APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
    APIModelsApiError: APIModelsApiErrorSchema,
    APIModelsAuthenticatedUser: APIModelsAuthenticatedUserSchema,
    APIModelsCredentials: APIModelsCredentialsSchema,
    APIModelsLog: APIModelsLogSchema,
    APIModelsNotification: APIModelsNotificationSchema,
    APIModelsPasswordReset: APIModelsPasswordResetSchema,
    APIModelsPasswordResetRequest: APIModelsPasswordResetRequestSchema,
    APIModelsPermission: APIModelsPermissionSchema,
    APIModelsRole: APIModelsRoleSchema,
    APIModelsRolePermissionChange: APIModelsRolePermissionChangeSchema,
    APIModelsRoleUserChange: APIModelsRoleUserChangeSchema,
    APIModelsTokenOptions: APIModelsTokenOptionsSchema,
    APIModelsUser: APIModelsUserSchema,
    APIModelsUserEffectivePermission: APIModelsUserEffectivePermissionSchema,
    APIModelsUserRoleChange: APIModelsUserRoleChangeSchema,
    APIPagedResponseMetadata: APIPagedResponseMetadataSchema,
    APIPagedResponseAPIModelsLog: APIPagedResponseAPIModelsLogSchema,
    APIPagedResponseAPIModelsPermission: APIPagedResponseAPIModelsPermissionSchema,
    APIPagedResponseAPIModelsRole: APIPagedResponseAPIModelsRoleSchema,
    APIPagedResponseAPIModelsUserEffectivePermission:
      APIPagedResponseAPIModelsUserEffectivePermissionSchema,
    APIPagedResponseAPIModelsUser: APIPagedResponseAPIModelsUserSchema,
    APIPagedResponseBuildSystemSharedDTOActivityRun:
      APIPagedResponseBuildSystemSharedDTOActivityRunSchema,
    APIPagedResponseBuildSystemSharedDTOActivity:
      APIPagedResponseBuildSystemSharedDTOActivitySchema,
    APIPagedResponseBuildSystemSharedDTOAgent: APIPagedResponseBuildSystemSharedDTOAgentSchema,
    APIPagedResponseBuildSystemSharedDTOJobRun: APIPagedResponseBuildSystemSharedDTOJobRunSchema,
    APIPagedResponseBuildSystemSharedDTOJob: APIPagedResponseBuildSystemSharedDTOJobSchema,
    APIPagedResponseBuildSystemSharedDTOStep: APIPagedResponseBuildSystemSharedDTOStepSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
    APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition:
      APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
    APIPagedResponseDealerDBModelsDealer: APIPagedResponseDealerDBModelsDealerSchema,
    APIPagedResponseDealerDBModelsDealersPerCountry:
      APIPagedResponseDealerDBModelsDealersPerCountrySchema,
    APIPagedResponseDealerDBModelsLicense: APIPagedResponseDealerDBModelsLicenseSchema,
    APIPagedResponseDealerDBModelsVoucherHistory:
      APIPagedResponseDealerDBModelsVoucherHistorySchema,
    APIPagedResponseDealerDBModelsVoucher: APIPagedResponseDealerDBModelsVoucherSchema,
    APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription:
      APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
    APIPagedResponseUpdateSystemModelsBundle: APIPagedResponseUpdateSystemModelsBundleSchema,
    APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata:
      APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
    APIPagedResponseUpdateSystemModelsClient: APIPagedResponseUpdateSystemModelsClientSchema,
    APIPagedResponseUpdateSystemModelsPackageStatusSummary:
      APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
    APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle:
      APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
    APIPagedResponseUpdateSystemModelsPackageType:
      APIPagedResponseUpdateSystemModelsPackageTypeSchema,
    APIPagedResponseUpdateSystemModelsPackage: APIPagedResponseUpdateSystemModelsPackageSchema,
    APIPagedResponseUpdateSystemModelsPriorityPackage:
      APIPagedResponseUpdateSystemModelsPriorityPackageSchema,
    APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship:
      APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
    APIPagedResponseUpdateSystemModelsUpdateGroupSubscription:
      APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
    APIPagedResponseUpdateSystemModelsUpdateGroup:
      APIPagedResponseUpdateSystemModelsUpdateGroupSchema,
    AuthorizationCodesSharedModelsAuthorizationCode:
      AuthorizationCodesSharedModelsAuthorizationCodeSchema,
    AuthorizationCodesSharedModelsAuthorizationCodeDefinition:
      AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
    AuthorizationCodesSharedModelsAuthorizationCodeUser:
      AuthorizationCodesSharedModelsAuthorizationCodeUserSchema,
    AuthorizationCodesSharedModelsAuthorizationContactInformation:
      AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
    AuthorizationCodesSharedModelsCategory: AuthorizationCodesSharedModelsCategorySchema,
    AuthorizationCodesSharedModelsCategoryUserReport:
      AuthorizationCodesSharedModelsCategoryUserReportSchema,
    AuthorizationCodesSharedModelsCodeValidationModel:
      AuthorizationCodesSharedModelsCodeValidationModelSchema,
    AuthorizationCodesSharedModelsDataField: AuthorizationCodesSharedModelsDataFieldSchema,
    AuthorizationCodesSharedModelsParameter: AuthorizationCodesSharedModelsParameterSchema,
    AuthorizationCodesSharedModelsValidationField:
      AuthorizationCodesSharedModelsValidationFieldSchema,
    BuildSystemSharedDTOActivity: BuildSystemSharedDTOActivitySchema,
    BuildSystemSharedDTOActivityRun: BuildSystemSharedDTOActivityRunSchema,
    BuildSystemSharedDTOActivityRunStatus: BuildSystemSharedDTOActivityRunStatusSchema,
    BuildSystemSharedDTOActivityStep: BuildSystemSharedDTOActivityStepSchema,
    BuildSystemSharedDTOAgent: BuildSystemSharedDTOAgentSchema,
    BuildSystemSharedDTOAgentStatus: BuildSystemSharedDTOAgentStatusSchema,
    BuildSystemSharedDTOJob: BuildSystemSharedDTOJobSchema,
    BuildSystemSharedDTOJobActivity: BuildSystemSharedDTOJobActivitySchema,
    BuildSystemSharedDTOJobRun: BuildSystemSharedDTOJobRunSchema,
    BuildSystemSharedDTOParameter: BuildSystemSharedDTOParameterSchema,
    BuildSystemSharedDTOParameterMapping: BuildSystemSharedDTOParameterMappingSchema,
    BuildSystemSharedDTOParameterValue: BuildSystemSharedDTOParameterValueSchema,
    BuildSystemSharedDTOStep: BuildSystemSharedDTOStepSchema,
    BuildSystemSharedDTOStepConfiguration: BuildSystemSharedDTOStepConfigurationSchema,
    BuildSystemSharedInterfacesIActivityRun: BuildSystemSharedInterfacesIActivityRunSchema,
    BuildSystemSharedInterfacesIActivityRunStatus:
      BuildSystemSharedInterfacesIActivityRunStatusSchema,
    BuildSystemSharedInterfacesIActivityStep: BuildSystemSharedInterfacesIActivityStepSchema,
    BuildSystemSharedInterfacesIJobRun: BuildSystemSharedInterfacesIJobRunSchema,
    BuildSystemSharedInterfacesIParameterMapping:
      BuildSystemSharedInterfacesIParameterMappingSchema,
    BuildSystemSharedInterfacesIParameterValue: BuildSystemSharedInterfacesIParameterValueSchema,
    ContentSubmissionSharedBusinessEntitiesContentDefinition:
      ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
    ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute:
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    ContentSubmissionSharedBusinessEntitiesContentReleaseVersion:
      ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
    ContentSubmissionSharedBusinessEntitiesContentSubmission:
      ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
    ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute:
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    ContentSubmissionSharedBusinessEntitiesContentSubmissionType:
      ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
    ContentSubmissionSharedBusinessEntitiesRelease:
      ContentSubmissionSharedBusinessEntitiesReleaseSchema,
    ContentSubmissionSharedBusinessEntitiesUserContentDefinition:
      ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
    DealerDBModelsDealer: DealerDBModelsDealerSchema,
    DealerDBModelsDealersPerCountry: DealerDBModelsDealersPerCountrySchema,
    DealerDBModelsEDTLiteRegistration: DealerDBModelsEDTLiteRegistrationSchema,
    DealerDBModelsLicense: DealerDBModelsLicenseSchema,
    DealerDBModelsLicenseActivation: DealerDBModelsLicenseActivationSchema,
    DealerDBModelsLicenseActivationConfirm: DealerDBModelsLicenseActivationConfirmSchema,
    DealerDBModelsLicenseActivationCreate: DealerDBModelsLicenseActivationCreateSchema,
    DealerDBModelsLicenseActivationUpdate: DealerDBModelsLicenseActivationUpdateSchema,
    DealerDBModelsVoucher: DealerDBModelsVoucherSchema,
    DealerDBModelsVoucherHistory: DealerDBModelsVoucherHistorySchema,
    GlobalResourcesSharedModelsFileDownload: GlobalResourcesSharedModelsFileDownloadSchema,
    GlobalResourcesSharedModelsGlobalImage: GlobalResourcesSharedModelsGlobalImageSchema,
    GlobalResourcesSharedModelsGlobalImageCategory:
      GlobalResourcesSharedModelsGlobalImageCategorySchema,
    GlobalResourcesSharedModelsLanguage: GlobalResourcesSharedModelsLanguageSchema,
    GlobalResourcesSharedModelsStringDefinition: GlobalResourcesSharedModelsStringDefinitionSchema,
    GlobalResourcesSharedModelsStringTranslation:
      GlobalResourcesSharedModelsStringTranslationSchema,
    GlobalResourcesSharedModelsTranslationRequest:
      GlobalResourcesSharedModelsTranslationRequestSchema,
    GlobalResourcesSharedModelsTranslationSet: GlobalResourcesSharedModelsTranslationSetSchema,
    GlobalResourcesSharedModelsTranslationSetAttribute:
      GlobalResourcesSharedModelsTranslationSetAttributeSchema,
    GlobalResourcesSharedModelsTranslationSetSourceString:
      GlobalResourcesSharedModelsTranslationSetSourceStringSchema,
    GlobalResourcesSharedModelsTranslationSetStatistics:
      GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
    GlobalResourcesSharedModelsTranslationSetString:
      GlobalResourcesSharedModelsTranslationSetStringSchema,
    OASSupportSharedModelsTranslationKey: OASSupportSharedModelsTranslationKeySchema,
    SystemObject: SystemObjectSchema,
    UpdateSystemModelsAttributeValue: UpdateSystemModelsAttributeValueSchema,
    UpdateSystemModelsAvailableSubscription: UpdateSystemModelsAvailableSubscriptionSchema,
    UpdateSystemModelsAvailableUpdateGroupSubscription:
      UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
    UpdateSystemModelsBundle: UpdateSystemModelsBundleSchema,
    UpdateSystemModelsCategory: UpdateSystemModelsCategorySchema,
    UpdateSystemModelsCheckinResult: UpdateSystemModelsCheckinResultSchema,
    UpdateSystemModelsClient: UpdateSystemModelsClientSchema,
    UpdateSystemModelsClientInfo: UpdateSystemModelsClientInfoSchema,
    UpdateSystemModelsClientStatus: UpdateSystemModelsClientStatusSchema,
    UpdateSystemModelsPackage: UpdateSystemModelsPackageSchema,
    UpdateSystemModelsPackageReport: UpdateSystemModelsPackageReportSchema,
    UpdateSystemModelsPackageStatus: UpdateSystemModelsPackageStatusSchema,
    UpdateSystemModelsPackageStatusSummary: UpdateSystemModelsPackageStatusSummarySchema,
    UpdateSystemModelsPackageType: UpdateSystemModelsPackageTypeSchema,
    UpdateSystemModelsPackageTypeIDtoBundle: UpdateSystemModelsPackageTypeIDtoBundleSchema,
    UpdateSystemModelsPagedClientStatusMetadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
    UpdateSystemModelsPriorityPackage: UpdateSystemModelsPriorityPackageSchema,
    UpdateSystemModelsUpdateGroup: UpdateSystemModelsUpdateGroupSchema,
    UpdateSystemModelsUpdateGroupClientRelationship:
      UpdateSystemModelsUpdateGroupClientRelationshipSchema,
    UpdateSystemModelsUpdateGroupSubscription: UpdateSystemModelsUpdateGroupSubscriptionSchema,
    UpdateSystemModelsUpdateMetricsData: UpdateSystemModelsUpdateMetricsDataSchema,
    UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord:
      UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema,
    UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord:
      UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema,
    UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord:
      UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema,
  })
  .get('/api/v2/AftermarketServices/Certificates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemObject', default: 'APIModelsApiError' },
    detail: {
      tags: ['AftermarketServices'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetCerts',
    },
  })
  .put('/api/v2/AftermarketServices/ECUs/:serialNumber', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AftermarketServices_PutECUParams,
    query: ApiModel.AftermarketServices_PutECUQuery,
    body: 'AGCOPowerServicesModelsECU',
    response: { 200: 'AGCOPowerServicesModelsECU', default: 'APIModelsApiError' },
    detail: {
      tags: ['AftermarketServices'],
      summary: 'Activate or Deactivate an ECU, or Report an ECU as Damaged.',
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_PutECU',
    },
  })
  .get('/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AftermarketServices_GetEngineIQACodesParams,
    query: ApiModel.AftermarketServices_GetEngineIQACodesQuery,
    response: {
      200: ApiModel.AftermarketServices_GetEngineIQACodesResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AftermarketServices'],
      summary: 'Get injector codes given engine.',
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetEngineIQACodes',
    },
  })
  .put(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AftermarketServices_PutIQACodesParams,
      query: ApiModel.AftermarketServices_PutIQACodesQuery,
      body: ApiModel.AftermarketServices_PutIQACodesBody,
      response: {
        200: ApiModel.AftermarketServices_PutIQACodesResponse200,
        default: 'APIModelsApiError',
      },
      detail: {
        tags: ['AftermarketServices'],
        summary: 'Report the IQA codes used by an engine',
        description: 'No Documentation Found.',
        operationId: 'AftermarketServices_PutIQACodes',
      },
    },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/ProductionData',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AftermarketServices_GetProductionDataParams,
      query: ApiModel.AftermarketServices_GetProductionDataQuery,
      response: {
        200: ApiModel.AftermarketServices_GetProductionDataResponse200,
        default: 'APIModelsApiError',
      },
      detail: {
        tags: ['AftermarketServices'],
        summary: 'Get production calibration data for given engine.',
        description: 'No Documentation Found.',
        operationId: 'AftermarketServices_GetProductionData',
      },
    },
  )
  .get('/api/v2/AftermarketServices/Hello', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.AftermarketServices_GetConnectionStatusResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AftermarketServices'],
      summary: 'Check whether there is connectivity to AGCO Power Web Services',
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetConnectionStatus',
    },
  })
  .get('/api/v2/AftermarketServices/UserStatuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AftermarketServices_GetUserStatusQuery,
    response: { 200: 'AGCOPowerServicesModelsUserStatus', default: 'APIModelsApiError' },
    detail: {
      tags: ['AftermarketServices'],
      summary: 'Retrieve the status of an EDT Kit Registration with AGCO Power Web Services',
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetUserStatus',
    },
  })
  .put('/api/v2/AftermarketServices/UserStatuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AGCOPowerServicesModelsUserStatus',
    response: {
      200: ApiModel.AftermarketServices_UpdateUserStatusResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AftermarketServices'],
      summary: 'Update the status of an EDT Kit Registration with AGCO Power Web Services',
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_UpdateUserStatus',
    },
  })
  .put('/api/v2/AuthenticatedUsers/:UserID/Tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Authentication_PutManageTokensParams,
    body: 'APIModelsTokenOptions',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Manage API tokens.',
      description: 'No Documentation Found.',
      operationId: 'Authentication_PutManageTokens',
    },
  })
  .post('/api/v2/Authentication', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsCredentials',
    response: { 200: 'APIModelsAuthenticatedUser' },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate a user.',
      description: 'No Documentation Found.',
      operationId: 'Authentication_Default',
    },
  })
  .get('/api/v2/Authentication/IsAlive', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Acknowledges the connection to the API',
      description: 'No Documentation Found.',
      operationId: 'Authentication_IsAlive',
    },
  })
  .post('/api/v2/Authentication/RequestPasswordReset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsPasswordResetRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Request a password reset.',
      description: 'No Documentation Found.',
      operationId: 'Authentication_RequestPasswordReset',
    },
  })
  .post('/api/v2/Authentication/ResetPasword', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsPasswordReset',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Reset a password',
      description: 'No Documentation Found.',
      operationId: 'Authentication_ResetPasword',
    },
  })
  .get('/api/v2/AuthorizationCategories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AuthorizationCategories_GetQuery,
    response: {
      200: 'APIIPagedResponseAuthorizationCodesSharedModelsCategory',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Get authorization categories.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Get',
    },
  })
  .post('/api/v2/AuthorizationCategories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorizationCodesSharedModelsCategory',
    response: {
      200: ApiModel.AuthorizationCategories_PostResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Add an authorization category.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Post',
    },
  })
  .get('/api/v2/AuthorizationCategories/Users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AuthorizationCategories_GetUsersQuery,
    response: {
      200: 'APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Returns a report of access that users have to Authorization Categories.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_GetUsers',
    },
  })
  .put('/api/v2/AuthorizationCategories/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCategories_PutParams,
    body: 'AuthorizationCodesSharedModelsCategory',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Update an authorization category.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Put',
    },
  })
  .delete('/api/v2/AuthorizationCategories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCategories_DeleteParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Remove an authorization category.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Delete',
    },
  })
  .post('/api/v2/AuthorizationCategories/:id/Users/:userID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCategories_AddUserParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Add a category that a user can see.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_AddUser',
    },
  })
  .delete('/api/v2/AuthorizationCategories/:id/Users/:userID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCategories_RemoveUserParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCategories'],
      summary: 'Deletes a category a user could see.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_RemoveUser',
    },
  })
  .get('/api/v2/AuthorizationCodeDefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AuthorizationCodeDefinitions_GetAuthorizationCodeDefinitionQuery,
    response: {
      200: 'APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Get authorization code definitions.',
      description:
        'Additional searches: validationFields[Name]=true and dataFields[Name]=true. These can be used to search for authorization code definitions that have the specified data or validation fields.',
      operationId: 'AuthorizationCodeDefinitions_GetAuthorizationCodeDefinition',
    },
  })
  .post('/api/v2/AuthorizationCodeDefinitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorizationCodesSharedModelsAuthorizationCodeDefinition',
    response: {
      200: ApiModel.AuthorizationCodeDefinitions_PostAuthorizationCodeDefinitionResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Add an authorization code definition.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_PostAuthorizationCodeDefinition',
    },
  })
  .post('/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodeDefinitions_AddCategoryToDefinitionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Add a category to an authorizationCodeDefintion.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_AddCategoryToDefinition',
    },
  })
  .delete('/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodeDefinitions_RemoveCategoryFromDefinitionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Deletes the category from the authorization code definition.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_RemoveCategoryFromDefinition',
    },
  })
  .get('/api/v2/AuthorizationCodeDefinitions/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2AuthorizationCodeDefinitionsByIDParams,
    response: {
      200: 'AuthorizationCodesSharedModelsAuthorizationCodeDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Get an authorization code definition by its ID',
      description: 'No Documentation Found.',
      operationId: 'getApiV2AuthorizationCodeDefinitionsByID',
    },
  })
  .put('/api/v2/AuthorizationCodeDefinitions/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodeDefinitions_PutAuthorizationCodeDefinitionParams,
    body: 'AuthorizationCodesSharedModelsAuthorizationCodeDefinition',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Update an authorization code definition',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_PutAuthorizationCodeDefinition',
    },
  })
  .delete('/api/v2/AuthorizationCodeDefinitions/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodeDefinitions_DeleteAuthorizationCodeDefinitionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCodeDefinitions'],
      summary: 'Disable an authorization code definition',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_DeleteAuthorizationCodeDefinition',
    },
  })
  .get('/api/v2/AuthorizationCodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AuthorizationCodes_GetAuthorizationCodesQuery,
    response: {
      200: 'APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'Get authorization codes.',
      description:
        'Additional searches: validationParameters[Name]=Value and dataParameters[Name]=Value. These can be used to search for authorization codes that have been generated using specified values for data or validation parameters.',
      operationId: 'AuthorizationCodes_GetAuthorizationCodes',
    },
  })
  .post('/api/v2/AuthorizationCodes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorizationCodesSharedModelsAuthorizationCode',
    response: {
      200: ApiModel.AuthorizationCodes_PostAuthorizationCodeResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'Generates an authorization code using the provided definition and parameters.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_PostAuthorizationCode',
    },
  })
  .get('/api/v2/AuthorizationCodes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodes_GetAuthorizationCodeParams,
    response: {
      200: 'AuthorizationCodesSharedModelsAuthorizationCode',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'Get an authorization code by its ID.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_GetAuthorizationCode',
    },
  })
  .put('/api/v2/AuthorizationCodes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodes_PutAuthorizationCodeParams,
    body: 'AuthorizationCodesSharedModelsAuthorizationCode',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'Update an authorization code.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_PutAuthorizationCode',
    },
  })
  .delete('/api/v2/AuthorizationCodes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodes_DeleteAuthorizationCodeParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'Hide an authorization code.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_DeleteAuthorizationCode',
    },
  })
  .get('/api/v2/AuthorizationCodes/:id/ContactInformation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodes_GetContactInformationParams,
    response: {
      200: 'AuthorizationCodesSharedModelsAuthorizationContactInformation',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'Get contact information for an authorization code.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_GetContactInformation',
    },
  })
  .get('/api/v2/AuthorizationCodes/:id/Validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AuthorizationCodes_ValidateAuthorizationCodeParams,
    response: {
      200: 'AuthorizationCodesSharedModelsCodeValidationModel',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationCodes'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_ValidateAuthorizationCode',
    },
  })
  .get('/api/v2/AuthorizationContactInformation', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AuthorizationContactInformation_GetQuery,
    response: {
      200: 'APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationContactInformation'],
      summary: 'Get contact information for authorization codes.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationContactInformation_Get',
    },
  })
  .post('/api/v2/AuthorizationContactInformation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorizationCodesSharedModelsAuthorizationContactInformation',
    response: {
      200: ApiModel.AuthorizationContactInformation_PostResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['AuthorizationContactInformation'],
      summary: 'Add contact information for authorization code.',
      description: 'No Documentation Found.',
      operationId: 'AuthorizationContactInformation_Post',
    },
  })
  .get('/api/v2/Brands', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.Brands_BrandsResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Brands'],
      summary: 'Gets a list of Brands.',
      description: 'No Documentation Found.',
      operationId: 'Brands_Brands',
    },
  })
  .get('/api/v2/Bundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Bundles_GetBundlesQuery,
    response: { 200: 'APIPagedResponseUpdateSystemModelsBundle', default: 'APIModelsApiError' },
    detail: {
      tags: ['Bundles'],
      summary: 'Get the list of bundles.',
      description: 'No Documentation Found.',
      operationId: 'Bundles_GetBundles',
    },
  })
  .post('/api/v2/Bundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsBundle',
    response: { 200: ApiModel.Bundles_PostBundleResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Bundles'],
      summary: 'Add a Bundle to the Update System.',
      description: 'No Documentation Found.',
      operationId: 'Bundles_PostBundle',
    },
  })
  .get('/api/v2/Bundles/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Bundles_GetBundleParams,
    response: { 200: 'UpdateSystemModelsBundle', default: 'APIModelsApiError' },
    detail: {
      tags: ['Bundles'],
      summary: 'Get a specific Bundle by ID.',
      description: 'No Documentation Found.',
      operationId: 'Bundles_GetBundle',
    },
  })
  .put('/api/v2/Bundles/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Bundles_PutBundleParams,
    body: 'UpdateSystemModelsBundle',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Bundles'],
      summary: 'Modify a Bundle in the Update System.',
      description: 'No Documentation Found.',
      operationId: 'Bundles_PutBundle',
    },
  })
  .delete('/api/v2/Bundles/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Bundles_DeleteBundleParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Bundles'],
      summary: 'Delete a Bundle.',
      description: 'No Documentation Found.',
      operationId: 'Bundles_DeleteBundle',
    },
  })
  .get('/api/v2/Clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Clients_GetQuery,
    response: { 200: 'APIPagedResponseUpdateSystemModelsClient', default: 'APIModelsApiError' },
    detail: {
      tags: ['Clients'],
      summary: 'Get a List of Clients in the Update System.',
      description: 'No Documentation Found.',
      operationId: 'Clients_Get',
    },
  })
  .get('/api/v2/Clients/:ClientID/CachedFiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSystem_GetCachedFilesParams,
    query: ApiModel.UpdateSystem_GetCachedFilesQuery,
    response: {
      200: ApiModel.UpdateSystem_GetCachedFilesResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateSystem'],
      summary: 'Get a list of Cached Files installed on the client Machine.',
      description: 'No Documentation Found.',
      operationId: 'UpdateSystem_GetCachedFiles',
    },
  })
  .get('/api/v2/Clients/:ClientID/PackageReports', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PackageReports_DefaultParams,
    response: { 200: ApiModel.PackageReports_DefaultResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['PackageReports'],
      summary: 'Get the package reports for a client.',
      description: 'No Documentation Found.',
      operationId: 'PackageReports_Default',
    },
  })
  .put('/api/v2/Clients/:ClientID/PackageReports', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV2ClientsByClientIDPackageReportsParams,
    body: 'UpdateSystemModelsPackageReport',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageReports'],
      summary: 'Submit a package report',
      description: 'No Documentation Found.',
      operationId: 'putApiV2ClientsByClientIDPackageReports',
    },
  })
  .put('/api/v2/Clients/:ClientID/PackageReports/Batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PackageReports_BatchParams,
    body: ApiModel.PackageReports_BatchBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageReports'],
      summary: 'Submit a batch of package reports',
      description: 'No Documentation Found.',
      operationId: 'PackageReports_Batch',
    },
  })
  .get('/api/v2/Clients/:ClientID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2ClientsByClientIDParams,
    response: { 200: 'UpdateSystemModelsClient', default: 'APIModelsApiError' },
    detail: {
      tags: ['Clients'],
      summary: 'Get a Client in the Update System.',
      description: 'No Documentation Found.',
      operationId: 'getApiV2ClientsByClientID',
    },
  })
  .put('/api/v2/Clients/:ClientID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Clients_PutParams,
    body: 'UpdateSystemModelsClient',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Update a Client.',
      description: 'No Documentation Found.',
      operationId: 'Clients_Put',
    },
  })
  .get('/api/v2/Clients/:ClientID/AvailableUpdateGroupSubscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Clients_GetAvailableSubscriptionsParams,
    query: ApiModel.Clients_GetAvailableSubscriptionsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Clients'],
      summary: "Get a Client's Available Update Group Subscriptions",
      description: 'No Documentation Found.',
      operationId: 'Clients_GetAvailableSubscriptions',
    },
  })
  .get('/api/v2/Clients/:ClientID/UpdateGroupSubscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Clients_GetSubscriptionsParams,
    query: ApiModel.Clients_GetSubscriptionsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsUpdateGroupSubscription',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Clients'],
      summary: "Get a Client's Current Update Group Subscriptions",
      description: 'No Documentation Found.',
      operationId: 'Clients_GetSubscriptions',
    },
  })
  .put('/api/v2/ContentDefinitionAttributes/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ContentDefinitions_PutContentDefinitionAttributesBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_PutContentDefinitionAttributes',
    },
  })
  .put(
    '/api/v2/ContentDefinitionAttributes/:contentDefinitionAttributeID',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ContentDefinitions_PutContentDefinitionAttributeAsyncParams,
      body: 'ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute',
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['ContentDefinitions'],
        summary: 'Update an Attribute for a ContentDefinition',
        description: 'No Documentation Found.',
        operationId: 'ContentDefinitions_PutContentDefinitionAttributeAsync',
      },
    },
  )
  .delete('/api/v2/ContentDefinitionAttributes/:contentDefinitionAttributeID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentDefinitions_DeleteContentDefinitionAttributeParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Remove an Attribute from a ContentDefinition',
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_DeleteContentDefinitionAttribute',
    },
  })
  .get('/api/v2/ContentDefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ContentDefinitions_GetContentDefinitionsQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Get ContentDefinitions',
      description:
        'Gets a collection of ContentDefinitions. When successful, the response is a PagedResponse of ContentDefinitions.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_GetContentDefinitions',
    },
  })
  .post('/api/v2/ContentDefinitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentSubmissionSharedBusinessEntitiesContentDefinition',
    response: {
      200: ApiModel.ContentDefinitions_PostContentDefinitionResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Create a ContentDefinition',
      description:
        'Creates a ContentDefinition.  The body of the POST is the ContentDefinition to create.\r\n            The ContentDefinitionID will be assigned on creation of the Job.  When successful, the response\r\n            is the JobID.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_PostContentDefinition',
    },
  })
  .get('/api/v2/ContentDefinitions/:contentDefinitionID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentDefinitions_GetContentDefinitionParams,
    query: ApiModel.ContentDefinitions_GetContentDefinitionQuery,
    response: {
      200: 'ContentSubmissionSharedBusinessEntitiesContentDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Get a ContentDefinition by ID',
      description:
        'Gets a ContentDefinition by ID. When successful, the response is the requested ContentDefinition.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_GetContentDefinition',
    },
  })
  .put('/api/v2/ContentDefinitions/:contentDefinitionID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentDefinitions_PutContentDefinitionParams,
    body: 'ContentSubmissionSharedBusinessEntitiesContentDefinition',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Update a ContentDefinition',
      description:
        'Updates a ContentDefinition.  The body of the PUT is the updated ContentDefinition.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_PutContentDefinition',
    },
  })
  .delete('/api/v2/ContentDefinitions/:contentDefinitionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentDefinitions_DeleteContentDefinitionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Delete a ContentDefinition',
      description:
        'Deletes an ContentDefinition. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'ContentDefinitions_DeleteContentDefinition',
    },
  })
  .get('/api/v2/ContentDefinitions/:contentDefinitionID/Attributes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentDefinitions_GetContentDefinitionAttributesParams,
    query: ApiModel.ContentDefinitions_GetContentDefinitionAttributesQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Get Attributes for a ContentDefinition',
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_GetContentDefinitionAttributes',
    },
  })
  .post('/api/v2/ContentDefinitions/:contentDefinitionID/Attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentDefinitions_PostContentDefinitionAttributeParams,
    body: 'ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute',
    response: {
      200: ApiModel.ContentDefinitions_PostContentDefinitionAttributeResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentDefinitions'],
      summary: 'Add an Attribute to a ContentDefinition',
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_PostContentDefinitionAttribute',
    },
  })
  .post(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes/Batch',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ContentDefinitions_PostContentDefinitionAttributesParams,
      body: ApiModel.ContentDefinitions_PostContentDefinitionAttributesBody,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['ContentDefinitions'],
        summary: 'No Documentation Found.',
        description: 'No Documentation Found.',
        operationId: 'ContentDefinitions_PostContentDefinitionAttributes',
      },
    },
  )
  .get('/api/v2/ContentReleases', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ContentRelease_GetContentReleaseVersionQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentRelease'],
      summary: 'Get ContentReleaseVersion',
      description:
        'Gets a collection of ContentReleaseVersion. When successful, the response is a PagedResponse of ContentReleaseVersion.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentRelease_GetContentReleaseVersion',
    },
  })
  .post('/api/v2/ContentReleases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentSubmissionSharedBusinessEntitiesContentReleaseVersion',
    response: {
      200: ApiModel.ContentRelease_PostContentReleaseResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentRelease'],
      summary: 'Create a ContentReleaseVersion',
      description:
        'Creates a ContentReleaseVersion.  The body of the POST is the ContentReleaseVersion to create.\r\n            The ContentReleaseId will be assigned on creation of the Job.  When successful, the response\r\n            is the contentReleaseId.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentRelease_PostContentRelease',
    },
  })
  .get('/api/v2/ContentReleases/:ContentReleaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2ContentReleasesByContentReleaseIdParams,
    response: {
      200: 'ContentSubmissionSharedBusinessEntitiesContentReleaseVersion',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentRelease'],
      summary: 'Get a Content Release Version by ID',
      description:
        'Gets a ContentReleaseVersion by ID. When successful, the response is the requested ContentReleaseVersion.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'getApiV2ContentReleasesByContentReleaseId',
    },
  })
  .put('/api/v2/ContentReleases/:ContentReleaseId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentRelease_PutContentDefinitionParams,
    body: 'ContentSubmissionSharedBusinessEntitiesContentReleaseVersion',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentRelease'],
      summary: 'Update a ContentReleaseVersion',
      description:
        'Updates a ContentReleaseVersion.  The body of the PUT is the updated ContentReleaseVersion.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentRelease_PutContentDefinition',
    },
  })
  .delete('/api/v2/ContentReleases/:ContentReleaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentRelease_DeleteContentReleaseVersionnParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentRelease'],
      summary: 'Delete a ContentReleaseVersion',
      description:
        'Deletes an ContentReleaseVersion. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'ContentRelease_DeleteContentReleaseVersionn',
    },
  })
  .put('/api/v2/ContentSubmissionAttributes/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ContentSubmissions_PutContentSubmissionAttributesBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_PutContentSubmissionAttributes',
    },
  })
  .put(
    '/api/v2/ContentSubmissionAttributes/:contentSubmissionAttributeID',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ContentSubmissions_PutContentSubmissionAttributeAsyncParams,
      body: 'ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute',
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['ContentSubmissions'],
        summary: 'Update an Attribute for a ContentSubmission',
        description: 'No Documentation Found.',
        operationId: 'ContentSubmissions_PutContentSubmissionAttributeAsync',
      },
    },
  )
  .delete('/api/v2/ContentSubmissionAttributes/:contentSubmissionAttributeID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_DeleteContentSubmissionAttributeParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Remove an Attribute from a ContentSubmission',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_DeleteContentSubmissionAttribute',
    },
  })
  .get('/api/v2/ContentSubmissionTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ContentSubmissionTypes_GetContentSubmissionTypesQuery,
    response: {
      200: ApiModel.ContentSubmissionTypes_GetContentSubmissionTypesResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissionTypes'],
      summary: 'Returns available Content Submission Types.',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_GetContentSubmissionTypes',
    },
  })
  .post('/api/v2/ContentSubmissionTypes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentSubmissionSharedBusinessEntitiesContentSubmissionType',
    response: {
      200: ApiModel.ContentSubmissionTypes_PostContentSubmissionTypeResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissionTypes'],
      summary: 'Add a Content Submission Type',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_PostContentSubmissionType',
    },
  })
  .get('/api/v2/ContentSubmissionTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissionTypes_GetContentSubmissionTypeParams,
    response: {
      200: 'ContentSubmissionSharedBusinessEntitiesContentSubmissionType',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissionTypes'],
      summary: 'Retrieves a Content Submission Type by its ID.',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_GetContentSubmissionType',
    },
  })
  .put('/api/v2/ContentSubmissionTypes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissionTypes_PutContentSubmissionTypeParams,
    body: 'ContentSubmissionSharedBusinessEntitiesContentSubmissionType',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentSubmissionTypes'],
      summary: 'Update a Content Submission Type',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_PutContentSubmissionType',
    },
  })
  .delete('/api/v2/ContentSubmissionTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissionTypes_DeleteContentSubmissionTypeParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentSubmissionTypes'],
      summary: 'Remove a Content Submission Type',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_DeleteContentSubmissionType',
    },
  })
  .get('/api/v2/ContentSubmissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ContentSubmissions_GetContentSubmissionsQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Get ContentSubmissions',
      description:
        'Gets a collection of ContentSubmissions. When successful, the response is a PagedResponse of ContentSubmissions. Additional searches: attributes[Name]=Value. This can be used to search for submissions that have the specified values for attributes. Beginning and ending wildcard (*) supported for value.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_GetContentSubmissions',
    },
  })
  .post('/api/v2/ContentSubmissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentSubmissionSharedBusinessEntitiesContentSubmission',
    response: {
      200: ApiModel.ContentSubmissions_PostContentSubmissionResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Create a ContentSubmission',
      description:
        'Creates a ContentSubmission.  The body of the POST is the ContentSubmission to create.\r\n            The ContentSubmissionID will be assigned on creation of the Job.  When successful, the response\r\n            is the ContentSubmissionID.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_PostContentSubmission',
    },
  })
  .get('/api/v2/ContentSubmissions/:contentSubmissionID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_GetContentSubmissionParams,
    query: ApiModel.ContentSubmissions_GetContentSubmissionQuery,
    response: {
      200: 'ContentSubmissionSharedBusinessEntitiesContentSubmission',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Get a ContentSubmission by ID',
      description:
        'Gets a ContentSubmission by ID. When successful, the response is the requested ContentSubmission.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_GetContentSubmission',
    },
  })
  .put('/api/v2/ContentSubmissions/:contentSubmissionID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_PutContentSubmissionParams,
    body: 'ContentSubmissionSharedBusinessEntitiesContentSubmission',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Update a ContentSubmission',
      description:
        'Updates a ContentSubmission.  The body of the PUT is the updated ContentSubmission.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_PutContentSubmission',
    },
  })
  .delete('/api/v2/ContentSubmissions/:contentSubmissionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_DeleteContentSubmissionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Delete a ContentSubmission',
      description:
        'Deletes an ContentSubmission. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'ContentSubmissions_DeleteContentSubmission',
    },
  })
  .get('/api/v2/ContentSubmissions/:contentSubmissionID/Attributes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_GetContentSubmissionAttributesParams,
    query: ApiModel.ContentSubmissions_GetContentSubmissionAttributesQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Get Attributes for a ContentSubmission',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_GetContentSubmissionAttributes',
    },
  })
  .post('/api/v2/ContentSubmissions/:contentSubmissionID/Attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_PostContentSubmissionAttributeParams,
    body: 'ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute',
    response: {
      200: ApiModel.ContentSubmissions_PostContentSubmissionAttributeResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Add an Attribute to a ContentSubmission',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_PostContentSubmissionAttribute',
    },
  })
  .post(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes/Batch',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ContentSubmissions_PostContentSubmissionAttributesParams,
      body: ApiModel.ContentSubmissions_PostContentSubmissionAttributesBody,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['ContentSubmissions'],
        summary: 'No Documentation Found.',
        description: 'No Documentation Found.',
        operationId: 'ContentSubmissions_PostContentSubmissionAttributes',
      },
    },
  )
  .get('/api/v2/ContentSubmissions/:contentSubmissionID/Status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ContentSubmissions_GetContentSubmissionStatusParams,
    query: ApiModel.ContentSubmissions_GetContentSubmissionStatusQuery,
    response: { 200: 'BuildSystemSharedInterfacesIJobRun', default: 'APIModelsApiError' },
    detail: {
      tags: ['ContentSubmissions'],
      summary: 'Get the status of a ContentSubmission',
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_GetContentSubmissionStatus',
    },
  })
  .get('/api/v2/DealerByCountry', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DealerByCountry_GetCountriesQuery,
    response: {
      200: 'APIPagedResponseDealerDBModelsDealersPerCountry',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['DealerByCountry'],
      summary: 'Get a total count of dealers per country',
      description: 'No Documentation Found.',
      operationId: 'DealerByCountry_GetCountries',
    },
  })
  .get('/api/v2/Dealers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Dealers_GetDealersQuery,
    response: { 200: 'APIPagedResponseDealerDBModelsDealer', default: 'APIModelsApiError' },
    detail: {
      tags: ['Dealers'],
      summary: 'Get a list of dealers.',
      description: 'No Documentation Found.',
      operationId: 'Dealers_GetDealers',
    },
  })
  .get('/api/v2/Dealers/:DealerCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Dealers_GetDealerbyDealerCodeParams,
    response: { 200: 'DealerDBModelsDealer', default: 'APIModelsApiError' },
    detail: {
      tags: ['Dealers'],
      summary: 'Lookup a dealer using a dealer code.',
      description: 'No Documentation Found.',
      operationId: 'Dealers_GetDealerbyDealerCode',
    },
  })
  .get('/api/v2/Files', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Files_GetFilesQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsFileDownload',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Get a paged response of file metadata.',
      description: 'No Documentation Found.',
      operationId: 'Files_GetFiles',
    },
  })
  .post('/api/v2/Files', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalResourcesSharedModelsFileDownload',
    response: { 200: ApiModel.Files_PostFileResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Files'],
      summary:
        "Create the metadata for a file before uploading. The State of the File should be 'Created'.",
      description: 'No Documentation Found.',
      operationId: 'Files_PostFile',
    },
  })
  .get('/api/v2/Files/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Files_GetFileParams,
    response: { 200: 'GlobalResourcesSharedModelsFileDownload', default: 'APIModelsApiError' },
    detail: {
      tags: ['Files'],
      summary: "Gets a file's metadata.",
      description: 'No Documentation Found.',
      operationId: 'Files_GetFile',
    },
  })
  .put('/api/v2/Files/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Files_PutFileParams,
    body: 'GlobalResourcesSharedModelsFileDownload',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Update the metadata for a file. Size may not be modified by the client.',
      description:
        "Update the metadata for a file. Size may not be modified by the client. \r\n                Set status to 'Available' to publish a file. The file must be uploaded.\r\n                Set status to 'Created' to reset a file's contents and re-upload. \r\n                A file may only be 'Removed' by the DELETE method.",
      operationId: 'Files_PutFile',
    },
  })
  .delete('/api/v2/Files/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Files_DeleteFileParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Files'],
      summary:
        "Mark a file as 'Removed'. Disables download of the file and hides metadata from GET all method",
      description: 'No Documentation Found.',
      operationId: 'Files_DeleteFile',
    },
  })
  .get('/api/v2/Files/:ID/FileContents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Files_GetFileContentsParams,
    response: { 200: 'SystemObject', default: 'APIModelsApiError' },
    detail: {
      tags: ['Files'],
      summary:
        "Download the contents of a file. The current State of the File should be 'Available'.",
      description: 'No Documentation Found.',
      operationId: 'Files_GetFileContents',
    },
  })
  .put('/api/v2/Files/:ID/FileContents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Files_PutFileContentsParams,
    response: { 200: 'SystemObject', default: 'APIModelsApiError' },
    detail: {
      tags: ['Files'],
      summary: "Upload the contents of a file. The current State of the File should be 'Created'.",
      description: 'No Documentation Found.',
      operationId: 'Files_PutFileContents',
    },
  })
  .get('/api/v2/GlobalImageCategories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GlobalImageCategories_GetFilesQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['GlobalImageCategories'],
      summary: 'Get a paged response of file metadata.',
      description: 'No Documentation Found.',
      operationId: 'GlobalImageCategories_GetFiles',
    },
  })
  .post('/api/v2/GlobalImageCategories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalResourcesSharedModelsGlobalImageCategory',
    response: {
      200: ApiModel.GlobalImageCategories_PostFileResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['GlobalImageCategories'],
      summary: "Create the metadata for a file before uploading. The State should be 'Created'.",
      description: 'No Documentation Found.',
      operationId: 'GlobalImageCategories_PostFile',
    },
  })
  .get('/api/v2/GlobalImageCategories/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GlobalImageCategories_GetFileParams,
    response: {
      200: 'GlobalResourcesSharedModelsGlobalImageCategory',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['GlobalImageCategories'],
      summary: "Gets a file's metadata.",
      description: 'No Documentation Found.',
      operationId: 'GlobalImageCategories_GetFile',
    },
  })
  .get('/api/v2/GlobalImages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GlobalImages_GetGlobalImagesQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsGlobalImage',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['GlobalImages'],
      summary: 'Get a paged response of GlobalImage.',
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_GetGlobalImages',
    },
  })
  .post('/api/v2/GlobalImages', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GlobalImages_PostGlobalImageQuery,
    body: 'GlobalResourcesSharedModelsGlobalImage',
    response: {
      200: ApiModel.GlobalImages_PostGlobalImageResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['GlobalImages'],
      summary:
        "Create the metadata for a GlobalImage before uploading. The State should be 'Created'.",
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_PostGlobalImage',
    },
  })
  .get('/api/v2/GlobalImages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GlobalImages_GetGlobalImageParams,
    response: { 200: 'GlobalResourcesSharedModelsGlobalImage', default: 'APIModelsApiError' },
    detail: {
      tags: ['GlobalImages'],
      summary: "Gets a GlobalImage's metadata.",
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_GetGlobalImage',
    },
  })
  .put('/api/v2/GlobalImages/:ID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GlobalImages_PutGlobalImageParams,
    query: ApiModel.GlobalImages_PutGlobalImageQuery,
    body: 'GlobalResourcesSharedModelsGlobalImage',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['GlobalImages'],
      summary: 'Update the metadata for an image.',
      description:
        "Update the metadata for an image. Size may not be modified by the client. \r\n                Set status to 'Available' to publish an image. Both the image and thumbnail must be uploaded.\r\n                Set status to 'Created' to reset an image's contents and re-upload. \r\n                A file may only be 'Removed' by the DELETE method.",
      operationId: 'GlobalImages_PutGlobalImage',
    },
  })
  .delete('/api/v2/GlobalImages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GlobalImages_DeleteFileParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['GlobalImages'],
      summary:
        "Mark a file as 'Removed'. Disables download of the image and hides metadata from GET all method",
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_DeleteFile',
    },
  })
  .get('/api/v2/GlobalImages/:ID/ImageContents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GlobalImages_GetGlobalImageContentsParams,
    query: ApiModel.GlobalImages_GetGlobalImageContentsQuery,
    response: { 200: 'SystemObject', default: 'APIModelsApiError' },
    detail: {
      tags: ['GlobalImages'],
      summary:
        "Download the contents of a GlobalImage. The current State of the GlobalImage should be 'Available'.",
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_GetGlobalImageContents',
    },
  })
  .put('/api/v2/GlobalImages/:ID/ImageContents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GlobalImages_PutGlobalImageContentsParams,
    query: ApiModel.GlobalImages_PutGlobalImageContentsQuery,
    response: { 200: 'SystemObject', default: 'APIModelsApiError' },
    detail: {
      tags: ['GlobalImages'],
      summary:
        "Upload the contents of a GlobalImage. The current State of the File for the GlobalImage should be 'Created'.",
      description:
        "Both the image and thumbnail must be uploaded.\r\n                Set isFullImage = 'True' for Full Image, isFullImage = 'False' for Thumbnail",
      operationId: 'GlobalImages_PutGlobalImageContents',
    },
  })
  .get('/api/v2/Languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Languages_GetLanguagesQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsLanguage',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Languages'],
      summary:
        'Get a list of the languages for which translations are supported. Returns a PagedResponse of Language objects.',
      description: 'No Documentation Found.',
      operationId: 'Languages_GetLanguages',
    },
  })
  .post('/api/v2/Languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalResourcesSharedModelsLanguage',
    response: { 200: ApiModel.Languages_CreateLanguageResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Languages'],
      summary:
        'Add a Language to support for translations. Accepts a Language object. Returns the Id of the created object.',
      description: 'No Documentation Found.',
      operationId: 'Languages_CreateLanguage',
    },
  })
  .get('/api/v2/Languages/:LocaleID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Languages_GetLanguageParams,
    response: { 200: 'GlobalResourcesSharedModelsLanguage', default: 'APIModelsApiError' },
    detail: {
      tags: ['Languages'],
      summary: 'Get a language by its id. Returns a Language object',
      description: 'No Documentation Found.',
      operationId: 'Languages_GetLanguage',
    },
  })
  .put('/api/v2/Languages/:LocaleID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Languages_UpdateLanguageParams,
    body: 'GlobalResourcesSharedModelsLanguage',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Languages'],
      summary: 'Update a language’s description. Accepts a Language object.',
      description: 'No Documentation Found.',
      operationId: 'Languages_UpdateLanguage',
    },
  })
  .delete('/api/v2/Languages/:LocaleID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Languages_DeleteLanguageParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Languages'],
      summary:
        'Remove a Language from those supported for translations. Marks language as deleted.',
      description: 'No Documentation Found.',
      operationId: 'Languages_DeleteLanguage',
    },
  })
  .post('/api/v2/LicenseActivations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DealerDBModelsLicenseActivationCreate',
    response: { 200: 'DealerDBModelsLicenseActivation', default: 'APIModelsApiError' },
    detail: {
      tags: ['LicenseActivations'],
      summary: 'Create a license activation.',
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_Post',
    },
  })
  .post('/api/v2/LicenseActivations/RegisterEDTLite', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DealerDBModelsEDTLiteRegistration',
    response: {
      200: ApiModel.LicenseActivations_PostRegisterEDTLiteResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['LicenseActivations'],
      summary: 'Register an EDT Lite with the Server',
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_PostRegisterEDTLite',
    },
  })
  .put('/api/v2/LicenseActivations/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.LicenseActivations_PutParams,
    body: 'DealerDBModelsLicenseActivationUpdate',
    response: { 200: 'DealerDBModelsLicenseActivation', default: 'APIModelsApiError' },
    detail: {
      tags: ['LicenseActivations'],
      summary: 'Update a license activiation.',
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_Put',
    },
  })
  .put('/api/v2/LicenseActivations/:ID/Confirm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.LicenseActivations_PutConfirmParams,
    body: 'DealerDBModelsLicenseActivationConfirm',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['LicenseActivations'],
      summary: 'Confirm that the client has applied the updated license.',
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_PutConfirm',
    },
  })
  .get('/api/v2/Licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Licenses_GetQuery,
    response: { 200: 'APIPagedResponseDealerDBModelsLicense', default: 'APIModelsApiError' },
    detail: {
      tags: ['Licenses'],
      summary: 'Gets a list of licenses with the specified criteria.',
      description: 'No Documentation Found.',
      operationId: 'Licenses_Get',
    },
  })
  .get('/api/v2/Licenses/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2LicensesByIDParams,
    response: { 200: 'DealerDBModelsLicense', default: 'APIModelsApiError' },
    detail: {
      tags: ['Licenses'],
      summary: 'Get a license.',
      description: 'No Documentation Found.',
      operationId: 'getApiV2LicensesByID',
    },
  })
  .get('/api/v2/Logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Logs_GetLogsQuery,
    response: { 200: 'APIPagedResponseAPIModelsLog', default: 'APIModelsApiError' },
    detail: {
      tags: ['Logs'],
      summary: 'Get the API System logs, most recent first.',
      description: 'No Documentation Found.',
      operationId: 'Logs_GetLogs',
    },
  })
  .post('/api/v2/Logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Logs_PostLogQuery,
    response: { 200: ApiModel.Logs_PostLogResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Logs'],
      summary: 'Add a Log entry',
      description: 'No Documentation Found.',
      operationId: 'Logs_PostLog',
    },
  })
  .get('/api/v2/Logs/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Logs_GetLogParams,
    response: { 200: 'APIModelsLog', default: 'APIModelsApiError' },
    detail: {
      tags: ['Logs'],
      summary: 'Get a log by ID',
      description: 'No Documentation Found.',
      operationId: 'Logs_GetLog',
    },
  })
  .post('/api/v2/Notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsNotification',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Sends an email message.',
      description: 'No Documentation Found.',
      operationId: 'Notifications_PostMail',
    },
  })
  .get('/api/v2/PackageTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PackageTypes_GetQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsPackageType',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Get all of the Package Types.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Get',
    },
  })
  .post('/api/v2/PackageTypes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsPackageType',
    response: { 200: ApiModel.PackageTypes_PostResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Add a Package Type.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Post',
    },
  })
  .get('/api/v2/PackageTypes/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2PackageTypesByIDParams,
    response: { 200: 'UpdateSystemModelsPackageType', default: 'APIModelsApiError' },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Get a specific Package Type.',
      description: 'No Documentation Found.',
      operationId: 'getApiV2PackageTypesByID',
    },
  })
  .put('/api/v2/PackageTypes/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PackageTypes_PutParams,
    body: 'UpdateSystemModelsPackageType',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Modify a Package Type.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Put',
    },
  })
  .delete('/api/v2/PackageTypes/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PackageTypes_DeleteParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Delete a Package Type.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Delete',
    },
  })
  .post('/api/v2/PackageTypes/:ID/Users/:userID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PackageTypes_AddPackageTypeUserParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Add a package type that a user can see.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_AddPackageTypeUser',
    },
  })
  .delete('/api/v2/PackageTypes/:ID/Users/:userID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PackageTypes_RemovePackageTypeUserParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypes'],
      summary: 'Deletes a package type a user could see.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_RemovePackageTypeUser',
    },
  })
  .get('/api/v2/PackageTypetoBundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PackageTypetoBundles_GetQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['PackageTypetoBundles'],
      summary: 'Get all of the Package Type to Bundle Relationships.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Get',
    },
  })
  .put('/api/v2/PackageTypetoBundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsPackageTypeIDtoBundle',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypetoBundles'],
      summary: 'Update a Package Type ID to Bundle Relationship.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Put',
    },
  })
  .post('/api/v2/PackageTypetoBundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsPackageTypeIDtoBundle',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypetoBundles'],
      summary: 'Add a new Package Type ID to Bundle Relationship.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Post',
    },
  })
  .delete('/api/v2/PackageTypetoBundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PackageTypetoBundles_DeleteQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PackageTypetoBundles'],
      summary: 'Delete a Package Type to Bundle Relationship.',
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Delete',
    },
  })
  .get('/api/v2/Packages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Packages_GetPackagesQuery,
    response: { 200: 'APIPagedResponseUpdateSystemModelsPackage', default: 'APIModelsApiError' },
    detail: {
      tags: ['Packages'],
      summary: 'List Packages.',
      description: 'No Documentation Found.',
      operationId: 'Packages_GetPackages',
    },
  })
  .post('/api/v2/Packages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsPackage',
    response: { 200: ApiModel.Packages_PostPackageResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Packages'],
      summary: 'Add a Package to the Update System.',
      description: 'No Documentation Found.',
      operationId: 'Packages_PostPackage',
    },
  })
  .get('/api/v2/Packages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Packages_GetPackageParams,
    response: { 200: 'UpdateSystemModelsPackage', default: 'APIModelsApiError' },
    detail: {
      tags: ['Packages'],
      summary: 'Find a Package.',
      description: 'No Documentation Found.',
      operationId: 'Packages_GetPackage',
    },
  })
  .put('/api/v2/Packages/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Packages_PutPackageParams,
    body: 'UpdateSystemModelsPackage',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Packages'],
      summary: 'Modify a Packge to the Update System.',
      description: 'No Documentation Found.',
      operationId: 'Packages_PutPackage',
    },
  })
  .delete('/api/v2/Packages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Packages_DeletePackageParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Packages'],
      summary: 'Delete a Package.',
      description: 'No Documentation Found.',
      operationId: 'Packages_DeletePackage',
    },
  })
  .get('/api/v2/Permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Permissions_GetPermissionsQuery,
    response: { 200: 'APIPagedResponseAPIModelsPermission' },
    detail: {
      tags: ['Permissions'],
      summary: 'List Permissions',
      description: 'No Documentation Found.',
      operationId: 'Permissions_GetPermissions',
    },
  })
  .post('/api/v2/Permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsPermission',
    response: { 200: ApiModel.Permissions_PostPermissionResponse200 },
    detail: {
      tags: ['Permissions'],
      summary: 'Adds a Permission',
      description: 'No Documentation Found.',
      operationId: 'Permissions_PostPermission',
    },
  })
  .get('/api/v2/Permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Permissions_GetPermissionParams,
    response: { 200: 'APIModelsPermission' },
    detail: {
      tags: ['Permissions'],
      summary: 'Gets a Permission',
      description: 'No Documentation Found.',
      operationId: 'Permissions_GetPermission',
    },
  })
  .put('/api/v2/Permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Permissions_PutPermissionParams,
    body: 'APIModelsPermission',
    response: { 204: t.Void() },
    detail: {
      tags: ['Permissions'],
      summary: 'Updates a Permission',
      description: 'No Documentation Found.',
      operationId: 'Permissions_PutPermission',
    },
  })
  .delete('/api/v2/Permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Permissions_DeletePermissionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Permissions'],
      summary: 'Deletes a Permission',
      description: 'No Documentation Found.',
      operationId: 'Permissions_DeletePermission',
    },
  })
  .get('/api/v2/PriorityPackages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PriorityPackages_GetPriorityPackagesQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsPriorityPackage',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['PriorityPackages'],
      summary: 'Get a list of Priority Packages by Client.',
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_GetPriorityPackages',
    },
  })
  .post('/api/v2/PriorityPackages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsPriorityPackage',
    response: {
      200: ApiModel.PriorityPackages_PostPriorityPackagesResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['PriorityPackages'],
      summary: 'Add a Priority Package for a Client.',
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_PostPriorityPackages',
    },
  })
  .get('/api/v2/PriorityPackages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PriorityPackages_GetPriorityPackageParams,
    response: { 200: 'UpdateSystemModelsPriorityPackage', default: 'APIModelsApiError' },
    detail: {
      tags: ['PriorityPackages'],
      summary: 'Get a Priority Packages for a Client.',
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_GetPriorityPackage',
    },
  })
  .delete('/api/v2/PriorityPackages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PriorityPackages_DeletePriorityPackagesParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PriorityPackages'],
      summary: 'Delete a Priority Package for a Client.',
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_DeletePriorityPackages',
    },
  })
  .get('/api/v2/Releases', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Release_GetReleasesQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Release'],
      summary: 'Get Release',
      description:
        'Gets a collection of Release. When successful, the response is a PagedResponse of Release.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_GetReleases',
    },
  })
  .post('/api/v2/Releases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentSubmissionSharedBusinessEntitiesRelease',
    response: { 200: ApiModel.Release_PostReleaseResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Release'],
      summary: 'Create a Release',
      description:
        'Creates a Release.  The body of the POST is the Release to create.\r\n            The ReleaseId will be assigned on creation of the Job.  When successful, the response\r\n            is the Release Id.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_PostRelease',
    },
  })
  .get('/api/v2/Releases/:ReleaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Release_GetReleaseParams,
    response: {
      200: 'ContentSubmissionSharedBusinessEntitiesRelease',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Release'],
      summary: 'Get a  Release by ID',
      description:
        'Gets a Release by ID. When successful, the response is the requested Release.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_GetRelease',
    },
  })
  .post('/api/v2/Releases/:ReleaseId/Bundle/:BundleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Release_PostReleaseBundleParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Release'],
      summary: 'Associates the release with a bundle.',
      description: 'No Documentation Found.',
      operationId: 'Release_PostReleaseBundle',
    },
  })
  .delete('/api/v2/Releases/:ReleaseId/Bundle/:BundleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Release_DeleteReleaseBundleParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Release'],
      summary: 'Deletes the association between a release and a bundle.',
      description: 'No Documentation Found.',
      operationId: 'Release_DeleteReleaseBundle',
    },
  })
  .put('/api/v2/Releases/:ReleaseId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Release_PutContentDefinitionParams,
    body: 'ContentSubmissionSharedBusinessEntitiesRelease',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Release'],
      summary: 'Update a Release',
      description:
        'Updates a Release.  The body of the PUT is the updated Release.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_PutContentDefinition',
    },
  })
  .get('/api/v2/Reporting/BundleStatusSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_BundleStatusSummaryQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsPackageStatusSummary',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a summary of all Packages in a Bundle',
      description: 'No Documentation Found.',
      operationId: 'Reporting_BundleStatusSummary',
    },
  })
  .get('/api/v2/Reporting/BundlesInUpdateGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_BundlesInUpdateGroupQuery,
    response: { 200: 'APIPagedResponseUpdateSystemModelsBundle', default: 'APIModelsApiError' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a list of bundles for UpdateGroup.',
      description: 'No Documentation Found.',
      operationId: 'Reporting_BundlesInUpdateGroup',
    },
  })
  .get('/api/v2/Reporting/ClientInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_ClientInfoQuery,
    response: { 200: 'UpdateSystemModelsClientInfo', default: 'APIModelsApiError' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get Client Information',
      description: 'No Documentation Found.',
      operationId: 'Reporting_ClientInfo',
    },
  })
  .get('/api/v2/Reporting/CurrentPackagesInUpdateGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_CurrentPackagesInUpdateGroupQuery,
    response: {
      200: ApiModel.Reporting_CurrentPackagesInUpdateGroupResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Reporting'],
      summary: 'Get the current packages for an update group.',
      description: 'No Documentation Found.',
      operationId: 'Reporting_CurrentPackagesInUpdateGroup',
    },
  })
  .get('/api/v2/Reporting/GetClient', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_GetClientQuery,
    response: { 200: 'UpdateSystemModelsClient', default: 'APIModelsApiError' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a Client in the Update System.',
      description: 'No Documentation Found.',
      operationId: 'Reporting_GetClient',
    },
  })
  .get('/api/v2/Reporting/GetSubscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_GetSubscriptionsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a list of current Client Subscriptions.',
      description: 'No Documentation Found.',
      operationId: 'Reporting_GetSubscriptions',
    },
  })
  .get('/api/v2/Reporting/PackageStatusSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_PackageStatusSummaryQuery,
    response: { 200: 'UpdateSystemModelsPackageStatusSummary', default: 'APIModelsApiError' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a summary report for a Specific Package',
      description: 'No Documentation Found.',
      operationId: 'Reporting_PackageStatusSummary',
    },
  })
  .get('/api/v2/Reporting/RegisteredClients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_RegisteredClientsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a list of subscribed clients',
      description: 'No Documentation Found.',
      operationId: 'Reporting_RegisteredClients',
    },
  })
  .get('/api/v2/Reporting/UpdateGroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_UpdateGroupsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsUpdateGroup',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['Reporting'],
      summary:
        'Get a list of Update Groups.  Update Groups are used by the client to register for a specific type of update.',
      description: 'No Documentation Found.',
      operationId: 'Reporting_UpdateGroups',
    },
  })
  .get('/api/v2/Reporting/UpdateMetrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Reporting_UpdateMetricsQuery,
    response: { 200: 'UpdateSystemModelsUpdateMetricsData', default: 'APIModelsApiError' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get data for pie charts in UpdateMetrics.',
      description: 'No Documentation Found.',
      operationId: 'Reporting_UpdateMetrics',
    },
  })
  .get('/api/v2/Roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Roles_GetRolesQuery,
    response: { 200: 'APIPagedResponseAPIModelsRole' },
    detail: {
      tags: ['Roles'],
      summary: 'List Roles',
      description: 'No Documentation Found.',
      operationId: 'Roles_GetRoles',
    },
  })
  .post('/api/v2/Roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsRole',
    response: { 200: ApiModel.Roles_PostRoleResponse200 },
    detail: {
      tags: ['Roles'],
      summary: 'Adds a User Role',
      description: 'No Documentation Found.',
      operationId: 'Roles_PostRole',
    },
  })
  .get('/api/v2/Roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Roles_GetRoleParams,
    response: { 200: 'APIModelsRole' },
    detail: {
      tags: ['Roles'],
      summary: 'Gets a User Role',
      description: 'No Documentation Found.',
      operationId: 'Roles_GetRole',
    },
  })
  .put('/api/v2/Roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Roles_PutRoleParams,
    body: 'APIModelsRole',
    response: { 204: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Updates a User Role',
      description: 'No Documentation Found.',
      operationId: 'Roles_PutRole',
    },
  })
  .delete('/api/v2/Roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Roles_DeleteRoleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Deletes a User Role',
      description: 'No Documentation Found.',
      operationId: 'Roles_DeleteRole',
    },
  })
  .get('/api/v2/Roles/:id/Permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Roles_GetRolePermissionsParams,
    query: ApiModel.Roles_GetRolePermissionsQuery,
    response: { 200: 'APIPagedResponseAPIModelsPermission' },
    detail: {
      tags: ['Roles'],
      summary: 'Get the Permissions for a Role',
      description: 'No Documentation Found.',
      operationId: 'Roles_GetRolePermissions',
    },
  })
  .put('/api/v2/Roles/:id/Permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Roles_PutRolePermissionsParams,
    body: ApiModel.Roles_PutRolePermissionsBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Manage the Permissions for a Role',
      description: 'No Documentation Found.',
      operationId: 'Roles_PutRolePermissions',
    },
  })
  .get('/api/v2/Roles/:id/Users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserPermissions_GetUsersParams,
    query: ApiModel.UserPermissions_GetUsersQuery,
    response: { 200: 'APIPagedResponseAPIModelsUser', default: 'APIModelsApiError' },
    detail: {
      tags: ['UserPermissions'],
      summary: "Get all user's in a role",
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetUsers',
    },
  })
  .put('/api/v2/Roles/:id/Users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV2RolesByIdUsersParams,
    body: ApiModel.putApiV2RolesByIdUsersBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UserPermissions'],
      summary: "Update a Role's users",
      description: 'No Documentation Found.',
      operationId: 'putApiV2RolesByIdUsers',
    },
  })
  .get('/api/v2/StringDefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.StringDefinitions_GetDefinitionsQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsStringDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['StringDefinitions'],
      summary: 'Get a paged response of Global String Definitions.',
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_GetDefinitions',
    },
  })
  .put('/api/v2/StringDefinitions/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.StringDefinitions_UpdateDefinitionsBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['StringDefinitions'],
      summary:
        'Update StringDefinition objects. Accepts an array of StringDefinition objects. This endpoint will add StringDefinitionChange objects to the database. The DescriptionForTranslator may not be modified after a String is submitted for translation.',
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_UpdateDefinitions',
    },
  })
  .post('/api/v2/StringDefinitions/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.StringDefinitions_PostDefinitionBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['StringDefinitions'],
      summary:
        'Create StringDefinition object. The originating translation must be provided. Accepts an array of StringDefinition objects. Returns nothing.',
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_PostDefinition',
    },
  })
  .get('/api/v2/StringDefinitions/:ID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StringDefinitions_GetDefinitionParams,
    query: ApiModel.StringDefinitions_GetDefinitionQuery,
    response: { 200: 'GlobalResourcesSharedModelsStringDefinition', default: 'APIModelsApiError' },
    detail: {
      tags: ['StringDefinitions'],
      summary: 'Get a paged response of Global String Definitions.',
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_GetDefinition',
    },
  })
  .get('/api/v2/StringTranslations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.StringTranslations_GetTranslationsQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsStringTranslation',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['StringTranslations'],
      summary: 'Get a paged response of Global String Translations.',
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_GetTranslations',
    },
  })
  .put('/api/v2/StringTranslations/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.StringTranslations_UpdateTranslationsBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['StringTranslations'],
      summary: 'Update corrections to string translations',
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_UpdateTranslations',
    },
  })
  .get('/api/v2/StringTranslations/:stringId/:languageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StringTranslations_GetTranslationParams,
    response: { 200: 'GlobalResourcesSharedModelsStringTranslation', default: 'APIModelsApiError' },
    detail: {
      tags: ['StringTranslations'],
      summary: 'Get a single translation based upon stringId and languageId',
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_GetTranslation',
    },
  })
  .put('/api/v2/StringTranslations/:stringId/:languageId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StringTranslations_UpdateTranslationParams,
    body: 'GlobalResourcesSharedModelsStringTranslation',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['StringTranslations'],
      summary: 'Update a string value or a state for a string translation.',
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_UpdateTranslation',
    },
  })
  .get('/api/v2/TranslationKeys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TranslationKeys_GetQuery,
    response: {
      200: 'APIIPagedResponseOASSupportSharedModelsTranslationKey',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationKeys'],
      summary: 'Get a paged response of TranslationKeys.',
      operationId: 'TranslationKeys_Get',
    },
  })
  .post('/api/v2/TranslationKeys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OASSupportSharedModelsTranslationKey',
    response: {
      200: ApiModel.TranslationKeys_CreateTranslationKeyResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationKeys'],
      summary: 'Create a translationKey object.',
      description: 'No Documentation Found.',
      operationId: 'TranslationKeys_CreateTranslationKey',
    },
  })
  .get('/api/v2/TranslationKeys/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationKeys_GetTranslationKeyParams,
    response: { 200: 'OASSupportSharedModelsTranslationKey', default: 'APIModelsApiError' },
    detail: {
      tags: ['TranslationKeys'],
      summary: 'Get TranslationKey by ID',
      description: 'No Documentation Found.',
      operationId: 'TranslationKeys_GetTranslationKey',
    },
  })
  .put('/api/v2/TranslationKeys/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationKeys_UpdateTranslationKeyParams,
    body: 'OASSupportSharedModelsTranslationKey',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationKeys'],
      summary: 'Update the StringID of the translationKey object.',
      description: 'No Documentation Found.',
      operationId: 'TranslationKeys_UpdateTranslationKey',
    },
  })
  .get('/api/v2/TranslationRequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TranslationRequests_GetTranslationRequestsQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationRequests'],
      summary:
        'Get all TranslationRequest objects. Returns a PagedResponse of TranslationRequest objects with their language ids and string ids.',
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_GetTranslationRequests',
    },
  })
  .post('/api/v2/TranslationRequests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalResourcesSharedModelsTranslationRequest',
    response: {
      200: ApiModel.TranslationRequests_CreateTranslationRequestResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationRequests'],
      summary:
        'Create a translation request. Accepts a TranslationRequest object. Returns the Id of the created object. The state of the TranslationRequest must be ‘NotSubmitted’.',
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_CreateTranslationRequest',
    },
  })
  .get('/api/v2/TranslationRequests/:Id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationRequests_GetTranslationRequestParams,
    response: {
      200: 'GlobalResourcesSharedModelsTranslationRequest',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationRequests'],
      summary:
        'Get a TranslationRequest object by id. Returns TranslationRequest object with its language ids and string ids.',
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_GetTranslationRequest',
    },
  })
  .put('/api/v2/TranslationRequests/:Id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationRequests_UpdateTranslationRequestParams,
    query: ApiModel.TranslationRequests_UpdateTranslationRequestQuery,
    body: 'GlobalResourcesSharedModelsTranslationRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationRequests'],
      summary: 'Update a TranslationRequest object by id. Accepts a TranslationRequest object.',
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_UpdateTranslationRequest',
    },
  })
  .put('/api/v2/TranslationRequests/:Id/Strings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationRequests_UpdateTranslationRequestStringsParams,
    body: ApiModel.TranslationRequests_UpdateTranslationRequestStringsBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationRequests'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_UpdateTranslationRequestStrings',
    },
  })
  .put('/api/v2/TranslationSetAttributes/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.TranslationSets_UpdateTranslationSetAttributesBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationSets'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSetAttributes',
    },
  })
  .put('/api/v2/TranslationSetAttributes/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_UpdateTranslationSetAttributeParams,
    body: 'GlobalResourcesSharedModelsTranslationSetAttribute',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationSets'],
      summary: 'Update a TranslationSetAttribute object',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSetAttribute',
    },
  })
  .delete('/api/v2/TranslationSetAttributes/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_DeleteTranslationSetAttributeParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationSets'],
      summary: 'Delete a set of TranslationSetAttribute object',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_DeleteTranslationSetAttribute',
    },
  })
  .get('/api/v2/TranslationSets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TranslationSets_GetTranslationSetsQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsTranslationSet',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationSets'],
      summary:
        'Get a PagedResponse of TranslationSet objects. Related TranslationSetStrings are NOT returned',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSets',
    },
  })
  .get('/api/v2/TranslationSets/:ID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_GetTranslationSetParams,
    query: ApiModel.TranslationSets_GetTranslationSetQuery,
    response: { 200: 'GlobalResourcesSharedModelsTranslationSet', default: 'APIModelsApiError' },
    detail: {
      tags: ['TranslationSets'],
      summary:
        'Get a TranslationSet object by its id. Related TranslationSetStrings are NOT returned.',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSet',
    },
  })
  .put('/api/v2/TranslationSets/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_UpdateTranslationSetParams,
    body: 'GlobalResourcesSharedModelsTranslationSet',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationSets'],
      summary:
        'Update a Translation Set. Accepts a TranslationSet object. Only the state property may be updated.',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSet',
    },
  })
  .get('/api/v2/TranslationSets/:ID/Attributes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_GetTranslationSetAttributesParams,
    query: ApiModel.TranslationSets_GetTranslationSetAttributesQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationSets'],
      summary: 'Get a PagedResponse of TranslationSetAttribute objects',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSetAttributes',
    },
  })
  .post('/api/v2/TranslationSets/:ID/Attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_PostTranslationSetAttributeParams,
    body: 'GlobalResourcesSharedModelsTranslationSetAttribute',
    response: {
      200: ApiModel.TranslationSets_PostTranslationSetAttributeResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationSets'],
      summary: 'Create a TranslationSetAttribute object',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_PostTranslationSetAttribute',
    },
  })
  .post('/api/v2/TranslationSets/:ID/Attributes/Batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_PostTranslationSetAttributesParams,
    body: ApiModel.TranslationSets_PostTranslationSetAttributesBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationSets'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_PostTranslationSetAttributes',
    },
  })
  .get('/api/v2/TranslationSets/:ID/SourceStrings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_GetSourceStringsParams,
    query: ApiModel.TranslationSets_GetSourceStringsQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationSets'],
      summary: 'Gets the information needed to translate a string in a translation set',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetSourceStrings',
    },
  })
  .get('/api/v2/TranslationSets/:ID/Statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_GetStatisticsParams,
    response: {
      200: 'GlobalResourcesSharedModelsTranslationSetStatistics',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationSets'],
      summary:
        'Gets the statistics for translation sets such as the language ids and count of string definitions.',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetStatistics',
    },
  })
  .get('/api/v2/TranslationSets/:ID/Strings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_GetTranslationSetStringsParams,
    query: ApiModel.TranslationSets_GetTranslationSetStringsQuery,
    response: {
      200: 'APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['TranslationSets'],
      summary: 'Get a PagedResponse of TranslationSetString objects',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSetStrings',
    },
  })
  .put('/api/v2/TranslationSets/:ID/Strings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TranslationSets_UpdateTranslationSetStringsParams,
    body: ApiModel.TranslationSets_UpdateTranslationSetStringsBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TranslationSets'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSetStrings',
    },
  })
  .get('/api/v2/UpdateGroupClientRelationships', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateGroupClientRelationships_GetSubscriptionsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateGroupClientRelationships'],
      summary: 'Get a list of current Client Subscriptions.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_GetSubscriptions',
    },
  })
  .put('/api/v2/UpdateGroupClientRelationships', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateGroupClientRelationships_PutSubscriptionByClientIDUpdateGroupIDQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroupClientRelationships'],
      summary: 'DEPRECATED. Set client subscription status for an update group.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_PutSubscriptionByClientIDUpdateGroupID',
    },
  })
  .post('/api/v2/UpdateGroupClientRelationships', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsUpdateGroupClientRelationship',
    response: {
      200: ApiModel.UpdateGroupClientRelationships_PostSubscriptionResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateGroupClientRelationships'],
      summary: 'Add a subscription',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_PostSubscription',
    },
  })
  .get('/api/v2/UpdateGroupClientRelationships/:RelationshipID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupClientRelationships_GetSubscriptionParams,
    response: {
      200: 'UpdateSystemModelsUpdateGroupClientRelationship',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateGroupClientRelationships'],
      summary: 'Get a subscription by RelationshipID',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_GetSubscription',
    },
  })
  .put('/api/v2/UpdateGroupClientRelationships/:RelationshipID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupClientRelationships_PutSubscriptionParams,
    body: 'UpdateSystemModelsUpdateGroupClientRelationship',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroupClientRelationships'],
      summary: 'Updates a Subscription',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_PutSubscription',
    },
  })
  .get('/api/v2/UpdateGroupSubscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateGroupSubscriptions_GetUpdateGroupSubscriptionsQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsUpdateGroupSubscription',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'Get Update Group Subscriptions',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_GetUpdateGroupSubscriptions',
    },
  })
  .post('/api/v2/UpdateGroupSubscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsUpdateGroupSubscription',
    response: {
      200: ApiModel.UpdateGroupSubscriptions_PostUpdateGroupSubscriptionResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'Add an Update Group Subscription',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PostUpdateGroupSubscription',
    },
  })
  .put('/api/v2/UpdateGroupSubscriptions/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.UpdateGroupSubscriptions_PutUpdateGroupSubscriptionsBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PutUpdateGroupSubscriptions',
    },
  })
  .post('/api/v2/UpdateGroupSubscriptions/Batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.UpdateGroupSubscriptions_PostUpdateGroupSubscriptionsBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'No Documentation Found.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PostUpdateGroupSubscriptions',
    },
  })
  .get('/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupSubscriptions_GetUpdateGroupSubscriptionParams,
    response: { 200: 'UpdateSystemModelsUpdateGroupSubscription', default: 'APIModelsApiError' },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'Get an Update Group Subscription',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_GetUpdateGroupSubscription',
    },
  })
  .put('/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupSubscriptions_PutUpdateGroupSubscriptionParams,
    body: 'UpdateSystemModelsUpdateGroupSubscription',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'Update an Update Group Subscription',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PutUpdateGroupSubscription',
    },
  })
  .delete('/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupSubscriptions_DeleteUpdateGroupSubscriptionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroupSubscriptions'],
      summary: 'Delete an Update Group Subscription',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_DeleteUpdateGroupSubscription',
    },
  })
  .get('/api/v2/UpdateGroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateGroups_GetQuery,
    response: {
      200: 'APIPagedResponseUpdateSystemModelsUpdateGroup',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UpdateGroups'],
      summary:
        'Get a list of Update Groups.  Update Groups are used by the client to register for a specific type of update.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Get',
    },
  })
  .post('/api/v2/UpdateGroups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSystemModelsUpdateGroup',
    response: { 200: ApiModel.UpdateGroups_PostResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['UpdateGroups'],
      summary:
        'Add a new Update Group.  The report field is a string that has a dot based request for a specific piece of submitted data.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Post',
    },
  })
  .get('/api/v2/UpdateGroups/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2UpdateGroupsByIDParams,
    response: { 200: 'UpdateSystemModelsUpdateGroup', default: 'APIModelsApiError' },
    detail: {
      tags: ['UpdateGroups'],
      summary: 'Get a specific Update Group by ID.',
      description: 'No Documentation Found.',
      operationId: 'getApiV2UpdateGroupsByID',
    },
  })
  .put('/api/v2/UpdateGroups/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroups_PutParams,
    body: 'UpdateSystemModelsUpdateGroup',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroups'],
      summary: 'Modify an Update Group.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Put',
    },
  })
  .delete('/api/v2/UpdateGroups/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroups_DeleteParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroups'],
      summary: 'Delete an Update Group.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Delete',
    },
  })
  .get('/api/v2/UpdateGroups/:ID/Bundles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroups_GetUpdateGroupBundlesParams,
    query: ApiModel.UpdateGroups_GetUpdateGroupBundlesQuery,
    response: { 200: 'APIPagedResponseUpdateSystemModelsBundle', default: 'APIModelsApiError' },
    detail: {
      tags: ['UpdateGroups'],
      summary: 'Get a list of bundles for UpdateGroup.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_GetUpdateGroupBundles',
    },
  })
  .post('/api/v2/UpdateGroups/:ID/Users/:userID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroups_AddUpdateGroupUserParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroups'],
      summary: 'Add an updateGroup that a user can see.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_AddUpdateGroupUser',
    },
  })
  .delete('/api/v2/UpdateGroups/:ID/Users/:userID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroups_RemoveUpdateGroupUserParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UpdateGroups'],
      summary: 'Deletes an update group a user could see.',
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_RemoveUpdateGroupUser',
    },
  })
  .get('/api/v2/UpdateSystem', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateSystem_GetCheckinQuery,
    response: { 200: 'UpdateSystemModelsCheckinResult', default: 'APIModelsApiError' },
    detail: {
      tags: ['UpdateSystem'],
      summary: 'Checks the Client ID into the Update System.',
      description: 'No Documentation Found.',
      operationId: 'UpdateSystem_GetCheckin',
    },
  })
  .get('/api/v2/UserContentDefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserContentDefinitions_GetUserContentDefinitionsQuery,
    response: {
      200: 'APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UserContentDefinitions'],
      summary: 'Get UserContentDefinitions',
      description:
        'Gets a collection of UserContentDefinitions. When successful, the response is a PagedResponse of UserContentDefinitions.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'UserContentDefinitions_GetUserContentDefinitions',
    },
  })
  .post('/api/v2/UserContentDefinitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentSubmissionSharedBusinessEntitiesUserContentDefinition',
    response: {
      200: ApiModel.UserContentDefinitions_PostUserContentDefinitionResponse200,
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UserContentDefinitions'],
      summary: 'Create a UserContentDefinition',
      description:
        'Creates a UserContentDefinition.  The body of the POST is the UserContentDefinition to create.\r\n            The UserContentDefinitionID will be assigned on creation of the Job.  When successful, the response\r\n            is the UserContentDefinitionID.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'UserContentDefinitions_PostUserContentDefinition',
    },
  })
  .get('/api/v2/UserContentDefinitions/:userContentDefinitionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserContentDefinitions_GetUserContentDefinitionParams,
    response: {
      200: 'ContentSubmissionSharedBusinessEntitiesUserContentDefinition',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UserContentDefinitions'],
      summary: 'Get a UserContentDefinition by ID',
      description:
        'Gets a UserContentDefinition by ID. When successful, the response is the requested UserContentDefinition.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'UserContentDefinitions_GetUserContentDefinition',
    },
  })
  .delete('/api/v2/UserContentDefinitions/:userContentDefinitionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserContentDefinitions_DeleteUserContentDefinitionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UserContentDefinitions'],
      summary: 'Delete a UserContentDefinition',
      description:
        'Deletes an UserContentDefinition. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'UserContentDefinitions_DeleteUserContentDefinition',
    },
  })
  .get('/api/v2/Users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Users_GetQuery,
    response: { 200: 'APIPagedResponseAPIModelsUser' },
    detail: {
      tags: ['Users'],
      summary: 'Get users',
      description: 'No Documentation Found.',
      operationId: 'Users_Get',
    },
  })
  .post('/api/v2/Users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsUser',
    response: { 200: 'APIModelsUser' },
    detail: {
      tags: ['Users'],
      summary: 'Create a user',
      description: 'No Documentation Found.',
      operationId: 'Users_Post',
    },
  })
  .get('/api/v2/Users/Current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIModelsUser' },
    detail: {
      tags: ['Users'],
      summary: 'Gets the current user',
      description: 'No Documentation Found.',
      operationId: 'Users_GetCurrentUser',
    },
  })
  .put('/api/v2/Users/Current', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIModelsUser',
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description: 'No Documentation Found.',
      operationId: 'Users_PutCurrentUser',
    },
  })
  .get('/api/v2/Users/Current/Permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV2UsersCurrentPermissionsQuery,
    response: {
      200: 'APIPagedResponseAPIModelsUserEffectivePermission',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UserPermissions'],
      summary: "Get a user's permissions",
      description: 'No Documentation Found.',
      operationId: 'getApiV2UsersCurrentPermissions',
    },
  })
  .get('/api/v2/Users/Current/Roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserPermissions_GetCurrentUserRolesQuery,
    response: { 200: 'APIPagedResponseAPIModelsRole', default: 'APIModelsApiError' },
    detail: {
      tags: ['UserPermissions'],
      summary: "Gets the current user's roles",
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetCurrentUserRoles',
    },
  })
  .get('/api/v2/Users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2UsersByIdParams,
    response: { 200: 'APIModelsUser' },
    detail: {
      tags: ['Users'],
      summary: 'Get a specific user',
      description: 'No Documentation Found.',
      operationId: 'getApiV2UsersById',
    },
  })
  .put('/api/v2/Users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Users_PutParams,
    body: 'APIModelsUser',
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description: 'No Documentation Found.',
      operationId: 'Users_Put',
    },
  })
  .delete('/api/v2/Users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Users_DeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description: 'No Documentation Found.',
      operationId: 'Users_Delete',
    },
  })
  .get('/api/v2/Users/:id/Permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserPermissions_GetPermissionsParams,
    query: ApiModel.UserPermissions_GetPermissionsQuery,
    response: {
      200: 'APIPagedResponseAPIModelsUserEffectivePermission',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['UserPermissions'],
      summary: "Get a user's permissions",
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetPermissions',
    },
  })
  .get('/api/v2/Users/:id/Roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserPermissions_GetRolesParams,
    query: ApiModel.UserPermissions_GetRolesQuery,
    response: { 200: 'APIPagedResponseAPIModelsRole', default: 'APIModelsApiError' },
    detail: {
      tags: ['UserPermissions'],
      summary: "Get a user's roles",
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetRoles',
    },
  })
  .put('/api/v2/Users/:id/Roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserPermissions_PutParams,
    body: ApiModel.UserPermissions_PutBody,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['UserPermissions'],
      summary: "Update a user's roles",
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_Put',
    },
  })
  .get('/api/v2/VoucherHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.VoucherHistory_GetVoucherHistoryQuery,
    response: { 200: 'APIPagedResponseDealerDBModelsVoucherHistory' },
    detail: {
      tags: ['VoucherHistory'],
      summary: 'Gets voucher history data',
      description: 'No Documentation Found.',
      operationId: 'VoucherHistory_GetVoucherHistory',
    },
  })
  .get('/api/v2/Vouchers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Vouchers_GetQuery,
    response: { 200: 'APIPagedResponseDealerDBModelsVoucher' },
    detail: {
      tags: ['Vouchers'],
      summary: 'Gets a list of vouchers',
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Get',
    },
  })
  .post('/api/v2/Vouchers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DealerDBModelsVoucher',
    response: { 200: ApiModel.Vouchers_PostResponse200 },
    detail: {
      tags: ['Vouchers'],
      summary: 'Create a voucher',
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Post',
    },
  })
  .get('/api/v2/Vouchers/:VoucherCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2VouchersByVoucherCodeParams,
    query: ApiModel.getApiV2VouchersByVoucherCodeQuery,
    response: { 200: 'DealerDBModelsVoucher' },
    detail: {
      tags: ['Vouchers'],
      summary: 'Get a voucher',
      description: 'No Documentation Found.',
      operationId: 'getApiV2VouchersByVoucherCode',
    },
  })
  .put('/api/v2/Vouchers/:VoucherCode', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Vouchers_PutParams,
    body: 'DealerDBModelsVoucher',
    response: { 204: t.Void() },
    detail: {
      tags: ['Vouchers'],
      summary: 'Update a voucher',
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Put',
    },
  })
  .delete('/api/v2/Vouchers/:VoucherCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Vouchers_DeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vouchers'],
      summary: 'Delete a voucher',
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Delete',
    },
  })
  .get('/api/v2/Vouchers/:VoucherCode/VoucherHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Vouchers_GetVoucherHistoryParams,
    query: ApiModel.Vouchers_GetVoucherHistoryQuery,
    response: { 200: 'APIPagedResponseDealerDBModelsVoucherHistory' },
    detail: {
      tags: ['Vouchers'],
      summary: "Get a voucher's history.",
      description: 'No Documentation Found.',
      operationId: 'Vouchers_GetVoucherHistory',
    },
  })
  .get('/api/v2/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Activities_GetActivitiesQuery,
    response: { 200: 'APIPagedResponseBuildSystemSharedDTOActivity', default: 'APIModelsApiError' },
    detail: {
      tags: ['Activities'],
      summary: 'Get Activities',
      description:
        'Gets a collection of Activities. When successful, the response is a PagedResponse of Activities.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Activities_GetActivities',
    },
  })
  .post('/api/v2/activities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuildSystemSharedDTOActivity',
    response: { 200: ApiModel.Activities_PostActivityResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Activities'],
      summary: 'Create an Activity',
      description:
        'Creates an Activity.  The body of the POST is the Activity to create.  The ActivityID will be assigned\r\n            on creation of the Activity.  When successful, the response is the ActivityID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
      operationId: 'Activities_PostActivity',
    },
  })
  .get('/api/v2/activities/:activityID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Activities_GetActivityParams,
    query: ApiModel.Activities_GetActivityQuery,
    response: { 200: 'BuildSystemSharedDTOActivity', default: 'APIModelsApiError' },
    detail: {
      tags: ['Activities'],
      summary: 'Get an Activity by ID',
      description:
        'Gets an Activity by ID. When successful, the response is the requested Activity.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'Activities_GetActivity',
    },
  })
  .put('/api/v2/activities/:activityID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Activities_PutActivityParams,
    body: 'BuildSystemSharedDTOActivity',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Update an Activity',
      description:
        'Updates an Activity.  The body of the PUT is the updated Activity.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Activities_PutActivity',
    },
  })
  .delete('/api/v2/activities/:activityID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Activities_DeleteActivityParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Mark the delete flag for the Activity',
      description:
        'Deletes an Activity. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'Activities_DeleteActivity',
    },
  })
  .get('/api/v2/activityRuns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ActivityRuns_GetActivityRunsQuery,
    response: {
      200: 'APIPagedResponseBuildSystemSharedDTOActivityRun',
      default: 'APIModelsApiError',
    },
    detail: {
      tags: ['ActivityRuns'],
      summary: 'Get ActivityRuns',
      description:
        'Gets a collection of ActivityRuns. When successful, the response is a PagedResponse of ActivityRuns.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_GetActivityRuns',
    },
  })
  .get('/api/v2/activityRuns/:activityRunID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ActivityRuns_GetActivityRunParams,
    response: { 200: 'BuildSystemSharedDTOActivityRun', default: 'APIModelsApiError' },
    detail: {
      tags: ['ActivityRuns'],
      summary: 'Get an ActivityRun by ID',
      description:
        'Gets an ActivityRun by ID. When successful, the response is the requested ActivityRun.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_GetActivityRun',
    },
  })
  .put('/api/v2/activityRuns/:activityRunID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ActivityRuns_PutActivityRunParams,
    body: 'BuildSystemSharedDTOActivityRun',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ActivityRuns'],
      summary: 'Update an ActivityRun',
      description:
        'Updates the ActivityRunStatus of an ActivityRun.  The body of the PUT is the updated ActivityRunStatus.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_PutActivityRun',
    },
  })
  .get('/api/v2/activityRuns/:activityRunID/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ActivityRuns_GetActivityRunStatusParams,
    response: { 200: 'BuildSystemSharedDTOActivityRunStatus', default: 'APIModelsApiError' },
    detail: {
      tags: ['ActivityRuns'],
      summary: 'Get the ActivityRunStatus of an ActivityRun',
      description:
        'Gets the ActivityRunStatus of an ActivityRun.  When successful, the response is the requested ActivityRunStatus.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_GetActivityRunStatus',
    },
  })
  .put('/api/v2/activityRuns/:activityRunID/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ActivityRuns_PutActivityRunStatusParams,
    body: 'BuildSystemSharedDTOActivityRunStatus',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ActivityRuns'],
      summary: 'Update the ActivityRunStatus of an ActivityRun',
      description:
        'Updates the ActivityRunStatus of an ActivityRun.  The body of the PUT is the updated ActivityRunStatus.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_PutActivityRunStatus',
    },
  })
  .get('/api/v2/agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Agents_GetAgentsQuery,
    response: { 200: 'APIPagedResponseBuildSystemSharedDTOAgent', default: 'APIModelsApiError' },
    detail: {
      tags: ['Agents'],
      summary: 'Get Agents',
      description:
        'Gets a collection of Agents. When successful, the response is a PagedResponse of Agents.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_GetAgents',
    },
  })
  .post('/api/v2/agents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuildSystemSharedDTOAgent',
    response: { 200: ApiModel.Agents_PostAgentResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Agents'],
      summary: 'Create an Agent',
      description:
        'Creates an Agent.  The body of the POST is the Agent to create.  The AgentID will be assigned\r\n            on creation of the Agent.  When successful, the response is the AgentID.  If unsuccessful, an\r\n            appropriate ApiError is returned.',
      operationId: 'Agents_PostAgent',
    },
  })
  .get('/api/v2/agents/Current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BuildSystemSharedDTOAgent', default: 'APIModelsApiError' },
    detail: {
      tags: ['Agents'],
      summary: 'Get Agent associated with the current user',
      description:
        'Gets the Agent associated with the current user. When successful, the response is the requested Agent.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'Agents_GetCurrentAgentAsync',
    },
  })
  .get('/api/v2/agents/Current/ActivityRun', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BuildSystemSharedDTOActivityRun', default: 'APIModelsApiError' },
    detail: {
      tags: ['Agents'],
      summary: 'Get the ActivityRun of Agent associated with the current user',
      description:
        'Gets the activity run assigned to an agent.  When successful, the response is the ActivityRun\r\n            assigned to the Agent.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_GetCurrentAgentActivityRun',
    },
  })
  .get('/api/v2/agents/:agentID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Agents_GetAgentAsyncParams,
    response: { 200: 'BuildSystemSharedDTOAgent', default: 'APIModelsApiError' },
    detail: {
      tags: ['Agents'],
      summary: 'Get Agent',
      description:
        'Gets an Agent by ID. When successful, the response is the requested Agent.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'Agents_GetAgentAsync',
    },
  })
  .put('/api/v2/agents/:agentID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Agents_PutAgentParams,
    body: 'BuildSystemSharedDTOAgent',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Agents'],
      summary: 'Update an Agent',
      description:
        'Updates an Agent.  The body of the PUT is the updated Agent.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_PutAgent',
    },
  })
  .delete('/api/v2/agents/:agentID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Agents_DeleteAgentParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Agents'],
      summary: 'Delete an Agent',
      description:
        'Deletes an Agent. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'Agents_DeleteAgent',
    },
  })
  .get('/api/v2/agents/:agentID/ActivityRun', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Agents_GetAgentActivityRunParams,
    response: { 200: 'BuildSystemSharedDTOActivityRun', default: 'APIModelsApiError' },
    detail: {
      tags: ['Agents'],
      summary: "Get an Agent's ActivityRun",
      description:
        'Gets the activity run assigned to an agent.  When successful, the response is the ActivityRun\r\n            assigned to the Agent.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_GetAgentActivityRun',
    },
  })
  .put('/api/v2/agents/:agentID/ActivityRun', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Agents_PutAgentActivityRunParams,
    body: 'BuildSystemSharedDTOActivityRun',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Agents'],
      summary: 'Update the ActivityRun assigned to the Agent.',
      description: 'No Documentation Found.',
      operationId: 'Agents_PutAgentActivityRun',
    },
  })
  .put('/api/v2/agents/:agentID/Status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Agents_PutAgentStatusParams,
    body: 'BuildSystemSharedDTOAgentStatus',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Agents'],
      summary: 'Update an Agent',
      description:
        'Updates the status of an Agent.The body of the PUT is the updated Agent status.  When successful,\r\n            the response is empty.If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_PutAgentStatus',
    },
  })
  .get('/api/v2/jobRuns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.JobRuns_GetJobRunsQuery,
    response: { 200: 'APIPagedResponseBuildSystemSharedDTOJobRun', default: 'APIModelsApiError' },
    detail: {
      tags: ['JobRuns'],
      summary: 'Get JobRuns',
      description:
        'Gets a collection of JobRuns. When successful, the response is a PagedResponse of JobRuns.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'JobRuns_GetJobRuns',
    },
  })
  .post('/api/v2/jobRuns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuildSystemSharedDTOJobRun',
    response: { 200: ApiModel.JobRuns_PostJobRunResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['JobRuns'],
      summary: 'Create a JobRun',
      description:
        'Creates a JobRun.  The body of the POST is the JobRun to create.  The JobRunID will be assigned on\r\n            creation of the JobRun.  When successful, the response is the JobRunID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
      operationId: 'JobRuns_PostJobRun',
    },
  })
  .get('/api/v2/jobRuns/:jobRunID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.JobRuns_GetJobRunParams,
    query: ApiModel.JobRuns_GetJobRunQuery,
    response: { 200: 'BuildSystemSharedDTOJobRun', default: 'APIModelsApiError' },
    detail: {
      tags: ['JobRuns'],
      summary: 'Get a JobRun by ID',
      description:
        'Gets a JobRun by ID. When successful, the response is the requested JobRun.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'JobRuns_GetJobRun',
    },
  })
  .put('/api/v2/jobRuns/:jobRunID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.JobRuns_PutJobRunParams,
    body: 'BuildSystemSharedDTOJobRun',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['JobRuns'],
      summary: 'Update a JobRun',
      description:
        '/// \r\n            Updates a JobRun.  The body of the PUT is the updated JobRun.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'JobRuns_PutJobRun',
    },
  })
  .delete('/api/v2/jobRuns/:jobRunID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.JobRuns_DeleteJobRunParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['JobRuns'],
      summary: 'Delete a JobRun',
      description:
        'Deletes a JobRun. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'JobRuns_DeleteJobRun',
    },
  })
  .get('/api/v2/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Jobs_GetJobsQuery,
    response: { 200: 'APIPagedResponseBuildSystemSharedDTOJob', default: 'APIModelsApiError' },
    detail: {
      tags: ['Jobs'],
      summary: 'Get Jobs',
      description:
        'Gets a collection of Jobs. When successful, the response is a PagedResponse of Jobs.\r\n            If unsuccessful, an appropriate ApiError is returned. \r\n            ///',
      operationId: 'Jobs_GetJobs',
    },
  })
  .post('/api/v2/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuildSystemSharedDTOJob',
    response: { 200: ApiModel.Jobs_PostJobResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Jobs'],
      summary: 'Create a Job',
      description:
        'Creates a Job.  The body of the POST is the Job to create.  The JobID will be assigned on\r\n            creation of the Job.  When successful, the response is the JobID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
      operationId: 'Jobs_PostJob',
    },
  })
  .get('/api/v2/jobs/:jobID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Jobs_GetJobParams,
    query: ApiModel.Jobs_GetJobQuery,
    response: { 200: 'BuildSystemSharedDTOJob', default: 'APIModelsApiError' },
    detail: {
      tags: ['Jobs'],
      summary: 'Get a Job by ID',
      description:
        'Gets a Job by ID. When successful, the response is the requested Job.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Jobs_GetJob',
    },
  })
  .put('/api/v2/jobs/:jobID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Jobs_PutJobParams,
    body: 'BuildSystemSharedDTOJob',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Update a Job',
      description:
        'Updates a Job.  The body of the PUT is the updated Job.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Jobs_PutJob',
    },
  })
  .delete('/api/v2/jobs/:jobID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Jobs_DeleteJobParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Mark the delete flag for the Job',
      description:
        'Deletes a Job. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'Jobs_DeleteJob',
    },
  })
  .get('/api/v2/steps', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Steps_GetStepsQuery,
    response: { 200: 'APIPagedResponseBuildSystemSharedDTOStep', default: 'APIModelsApiError' },
    detail: {
      tags: ['Steps'],
      summary: 'Get Steps',
      description:
        'Gets a collection of Steps. When successful, the response is a PagedResponse of Steps.\r\n            If unsuccessful, an appropriate ApiError is returned.  Steps.Read permission is required.',
      operationId: 'Steps_GetSteps',
    },
  })
  .post('/api/v2/steps', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuildSystemSharedDTOStep',
    response: { 200: ApiModel.Steps_PostStepResponse200, default: 'APIModelsApiError' },
    detail: {
      tags: ['Steps'],
      summary: 'Create a Step',
      description: 'No Documentation Found.',
      operationId: 'Steps_PostStep',
    },
  })
  .get('/api/v2/steps/:stepID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Steps_GetStepParams,
    query: ApiModel.Steps_GetStepQuery,
    response: { 200: 'BuildSystemSharedDTOStep', default: 'APIModelsApiError' },
    detail: {
      tags: ['Steps'],
      summary: 'Get a Step by ID',
      description:
        'Gets a Step by ID. When successful, the response is the requested Step.\r\n            If unsuccessful, an appropriate ApiError is returned.  Steps.Read permission is required.',
      operationId: 'Steps_GetStep',
    },
  })
  .put('/api/v2/steps/:stepID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Steps_PutStepParams,
    body: 'BuildSystemSharedDTOStep',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Steps'],
      summary: 'Update a Step',
      description: 'No Documentation Found.',
      operationId: 'Steps_PutStep',
    },
  })
