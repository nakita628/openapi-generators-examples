import { t, type UnwrapSchema } from 'elysia'
import {
  AGCOPowerServicesModelsProductionDataSchema,
  APIModelsRolePermissionChangeSchema,
  APIModelsRoleUserChangeSchema,
  APIModelsUserRoleChangeSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  GlobalResourcesSharedModelsStringDefinitionSchema,
  GlobalResourcesSharedModelsStringTranslationSchema,
  GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  GlobalResourcesSharedModelsTranslationSetStringSchema,
  UpdateSystemModelsPackageSchema,
  UpdateSystemModelsPackageReportSchema,
  UpdateSystemModelsUpdateGroupSubscriptionSchema,
} from '../../components/schemas'

export const ApiModel = {
  AftermarketServices_PutECUParams: t.Object({ serialNumber: t.String() }),
  AftermarketServices_PutECUQuery: t.Object({ EDTInstanceId: t.String() }),
  AftermarketServices_GetEngineIQACodesParams: t.Object({ serialNumber: t.String() }),
  AftermarketServices_GetEngineIQACodesQuery: t.Object({ EDTInstanceId: t.String() }),
  AftermarketServices_GetEngineIQACodesResponse200: t.Array(t.String()),
  AftermarketServices_PutIQACodesParams: t.Object({ serialNumber: t.String() }),
  AftermarketServices_PutIQACodesQuery: t.Object({ EDTInstanceId: t.String() }),
  AftermarketServices_PutIQACodesBody: t.Array(t.String()),
  AftermarketServices_PutIQACodesResponse200: t.Boolean(),
  AftermarketServices_GetProductionDataParams: t.Object({ serialNumber: t.String() }),
  AftermarketServices_GetProductionDataQuery: t.Object({ EDTInstanceId: t.String() }),
  AftermarketServices_GetProductionDataResponse200: t.Array(
    AGCOPowerServicesModelsProductionDataSchema,
  ),
  AftermarketServices_GetConnectionStatusResponse200: t.Boolean(),
  AftermarketServices_GetUserStatusQuery: t.Object({
    voucherCode: t.String(),
    dealerCode: t.String(),
  }),
  AftermarketServices_UpdateUserStatusResponse200: t.Boolean(),
  Authentication_PutManageTokensParams: t.Object({
    UserID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCategories_GetQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    definitionID: t.Optional(t.String()),
  }),
  AuthorizationCategories_PostResponse200: t.String(),
  AuthorizationCategories_GetUsersQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userIDs: t.Optional(t.String()),
    categoryIDs: t.Optional(t.String()),
    includeCategories: t.Optional(t.Boolean()),
    includeUsers: t.Optional(t.Boolean()),
    userSearch: t.Optional(t.String()),
  }),
  AuthorizationCategories_PutParams: t.Object({ id: t.String() }),
  AuthorizationCategories_DeleteParams: t.Object({ id: t.String() }),
  AuthorizationCategories_AddUserParams: t.Object({
    id: t.String(),
    userID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCategories_RemoveUserParams: t.Object({
    id: t.String(),
    userID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCodeDefinitions_GetAuthorizationCodeDefinitionQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
    createdByUserID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedByUserID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    includeDeleted: t.Optional(t.Boolean()),
    categoryID: t.Optional(t.String()),
  }),
  AuthorizationCodeDefinitions_PostAuthorizationCodeDefinitionResponse200: t.String(),
  AuthorizationCodeDefinitions_AddCategoryToDefinitionParams: t.Object({
    ID: t.String(),
    categoryID: t.String(),
  }),
  AuthorizationCodeDefinitions_RemoveCategoryFromDefinitionParams: t.Object({
    ID: t.String(),
    categoryID: t.String(),
  }),
  getApiV2AuthorizationCodeDefinitionsByIDParams: t.Object({ ID: t.String() }),
  AuthorizationCodeDefinitions_PutAuthorizationCodeDefinitionParams: t.Object({ ID: t.String() }),
  AuthorizationCodeDefinitions_DeleteAuthorizationCodeDefinitionParams: t.Object({
    ID: t.String(),
  }),
  AuthorizationCodes_GetAuthorizationCodesQuery: t.Object({
    code: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    definitionID: t.Optional(t.String()),
    createdByUserID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedByUserID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    includeDeleted: t.Optional(t.Boolean()),
  }),
  AuthorizationCodes_PostAuthorizationCodeResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  AuthorizationCodes_GetAuthorizationCodeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCodes_PutAuthorizationCodeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCodes_DeleteAuthorizationCodeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCodes_GetContactInformationParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationCodes_ValidateAuthorizationCodeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AuthorizationContactInformation_GetQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorizationCode: t.Optional(t.String()),
    afterDate: t.Optional(t.Date()),
    beforeDate: t.Optional(t.Date()),
    dealerCode: t.Optional(t.String()),
  }),
  AuthorizationContactInformation_PostResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Brands_BrandsResponse200: t.Array(t.String()),
  Bundles_GetBundlesQuery: t.Object({
    UpdateGroupID: t.Optional(t.String()),
    Active: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    BundleNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Bundles_PostBundleResponse200: t.String(),
  Bundles_GetBundleParams: t.Object({ ID: t.String() }),
  Bundles_PutBundleParams: t.Object({ ID: t.String() }),
  Bundles_DeleteBundleParams: t.Object({ ID: t.String() }),
  Clients_GetQuery: t.Object({
    Tag: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UpdateSystem_GetCachedFilesParams: t.Object({ ClientID: t.String() }),
  UpdateSystem_GetCachedFilesQuery: t.Object({ Expired: t.Boolean() }),
  UpdateSystem_GetCachedFilesResponse200: t.Array(t.String()),
  PackageReports_DefaultParams: t.Object({ ClientID: t.String() }),
  PackageReports_DefaultResponse200: t.Array(UpdateSystemModelsPackageReportSchema),
  putApiV2ClientsByClientIDPackageReportsParams: t.Object({ ClientID: t.String() }),
  PackageReports_BatchParams: t.Object({ ClientID: t.String() }),
  PackageReports_BatchBody: t.Array(UpdateSystemModelsPackageReportSchema),
  getApiV2ClientsByClientIDParams: t.Object({ ClientID: t.String() }),
  Clients_PutParams: t.Object({ ClientID: t.String() }),
  Clients_GetAvailableSubscriptionsParams: t.Object({ ClientID: t.String() }),
  Clients_GetAvailableSubscriptionsQuery: t.Object({
    UpdateGroupID: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Clients_GetSubscriptionsParams: t.Object({ ClientID: t.String() }),
  Clients_GetSubscriptionsQuery: t.Object({
    UpdateGroupID: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  ContentDefinitions_PutContentDefinitionAttributesBody: t.Array(
    ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ),
  ContentDefinitions_PutContentDefinitionAttributeAsyncParams: t.Object({
    contentDefinitionAttributeID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  ContentDefinitions_DeleteContentDefinitionAttributeParams: t.Object({
    contentDefinitionAttributeID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  ContentDefinitions_GetContentDefinitionsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeAttributes: t.Optional(t.String()),
    name: t.Optional(t.String()),
    typeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    packageTypeID: t.Optional(t.String()),
  }),
  ContentDefinitions_PostContentDefinitionResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ContentDefinitions_GetContentDefinitionParams: t.Object({
    contentDefinitionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentDefinitions_GetContentDefinitionQuery: t.Object({
    includeAttributes: t.Optional(t.String()),
  }),
  ContentDefinitions_PutContentDefinitionParams: t.Object({
    contentDefinitionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentDefinitions_DeleteContentDefinitionParams: t.Object({
    contentDefinitionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentDefinitions_GetContentDefinitionAttributesParams: t.Object({
    contentDefinitionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentDefinitions_GetContentDefinitionAttributesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
  }),
  ContentDefinitions_PostContentDefinitionAttributeParams: t.Object({
    contentDefinitionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentDefinitions_PostContentDefinitionAttributeResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ContentDefinitions_PostContentDefinitionAttributesParams: t.Object({
    contentDefinitionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentDefinitions_PostContentDefinitionAttributesBody: t.Array(
    ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ),
  ContentRelease_GetContentReleaseVersionQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    deleted: t.Optional(t.Boolean()),
    releaseID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    contentDefinitionID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  ContentRelease_PostContentReleaseResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiV2ContentReleasesByContentReleaseIdParams: t.Object({
    ContentReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentRelease_PutContentDefinitionParams: t.Object({
    ContentReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentRelease_DeleteContentReleaseVersionnParams: t.Object({
    ContentReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_PutContentSubmissionAttributesBody: t.Array(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ),
  ContentSubmissions_PutContentSubmissionAttributeAsyncParams: t.Object({
    contentSubmissionAttributeID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  ContentSubmissions_DeleteContentSubmissionAttributeParams: t.Object({
    contentSubmissionAttributeID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  ContentSubmissionTypes_GetContentSubmissionTypesQuery: t.Object({
    enabled: t.Optional(t.Boolean()),
  }),
  ContentSubmissionTypes_GetContentSubmissionTypesResponse200: t.Array(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ),
  ContentSubmissionTypes_PostContentSubmissionTypeResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ContentSubmissionTypes_GetContentSubmissionTypeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissionTypes_PutContentSubmissionTypeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissionTypes_DeleteContentSubmissionTypeParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_GetContentSubmissionsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    contentDefinitionID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    includeAttributes: t.Optional(t.String()),
    releaseID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    typeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeDefinition: t.Optional(t.Boolean()),
  }),
  ContentSubmissions_PostContentSubmissionResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ContentSubmissions_GetContentSubmissionParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_GetContentSubmissionQuery: t.Object({
    includeAttributes: t.Optional(t.String()),
  }),
  ContentSubmissions_PutContentSubmissionParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_DeleteContentSubmissionParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_GetContentSubmissionAttributesParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_GetContentSubmissionAttributesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
  }),
  ContentSubmissions_PostContentSubmissionAttributeParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_PostContentSubmissionAttributeResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ContentSubmissions_PostContentSubmissionAttributesParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_PostContentSubmissionAttributesBody: t.Array(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ),
  ContentSubmissions_GetContentSubmissionStatusParams: t.Object({
    contentSubmissionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ContentSubmissions_GetContentSubmissionStatusQuery: t.Object({
    includeActivityRunDetails: t.Optional(t.Boolean()),
  }),
  DealerByCountry_GetCountriesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Dealers_GetDealersQuery: t.Object({
    Brand: t.Optional(t.String()),
    ShippingCountry: t.Optional(t.String()),
    DealerName: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Dealers_GetDealerbyDealerCodeParams: t.Object({ DealerCode: t.String() }),
  Files_GetFilesQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Files_PostFileResponse200: t.String(),
  Files_GetFileParams: t.Object({ ID: t.String() }),
  Files_PutFileParams: t.Object({ ID: t.String() }),
  Files_DeleteFileParams: t.Object({ ID: t.String() }),
  Files_GetFileContentsParams: t.Object({ ID: t.String() }),
  Files_PutFileContentsParams: t.Object({ ID: t.String() }),
  GlobalImageCategories_GetFilesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GlobalImageCategories_PostFileResponse200: t.String(),
  GlobalImageCategories_GetFileParams: t.Object({ ID: t.String() }),
  GlobalImages_GetGlobalImagesQuery: t.Object({
    search: t.Optional(t.String()),
    categoryId: t.Optional(t.String()),
    publisher: t.Optional(t.String()),
    includeDeleted: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GlobalImages_PostGlobalImageQuery: t.Object({ overridePublisherOrDate: t.Optional(t.Boolean()) }),
  GlobalImages_PostGlobalImageResponse200: t.String(),
  GlobalImages_GetGlobalImageParams: t.Object({ ID: t.String() }),
  GlobalImages_PutGlobalImageParams: t.Object({ ID: t.String() }),
  GlobalImages_PutGlobalImageQuery: t.Object({ overridePublisherOrDate: t.Optional(t.Boolean()) }),
  GlobalImages_DeleteFileParams: t.Object({ ID: t.String() }),
  GlobalImages_GetGlobalImageContentsParams: t.Object({ ID: t.String() }),
  GlobalImages_GetGlobalImageContentsQuery: t.Object({ isFullImage: t.Optional(t.Boolean()) }),
  GlobalImages_PutGlobalImageContentsParams: t.Object({ ID: t.String() }),
  GlobalImages_PutGlobalImageContentsQuery: t.Object({ isFullImage: t.Optional(t.Boolean()) }),
  Languages_GetLanguagesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeDeleted: t.Optional(t.Boolean()),
  }),
  Languages_CreateLanguageResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Languages_GetLanguageParams: t.Object({
    LocaleID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Languages_UpdateLanguageParams: t.Object({
    LocaleID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Languages_DeleteLanguageParams: t.Object({
    LocaleID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  LicenseActivations_PostRegisterEDTLiteResponse200: t.Boolean(),
  LicenseActivations_PutParams: t.Object({ ID: t.String() }),
  LicenseActivations_PutConfirmParams: t.Object({ ID: t.String() }),
  Licenses_GetQuery: t.Object({
    VoucherCode: t.Optional(t.String()),
    DealerCode: t.Optional(t.String()),
    Status: t.Optional(t.UnionEnum(['Active', 'Inactive', 'All'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV2LicensesByIDParams: t.Object({ ID: t.String() }),
  Logs_GetLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Logs_PostLogQuery: t.Object({ Message: t.String() }),
  Logs_PostLogResponse200: t.String(),
  Logs_GetLogParams: t.Object({ ID: t.String() }),
  PackageTypes_GetQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  PackageTypes_PostResponse200: t.String(),
  getApiV2PackageTypesByIDParams: t.Object({ ID: t.String() }),
  PackageTypes_PutParams: t.Object({ ID: t.String() }),
  PackageTypes_DeleteParams: t.Object({ ID: t.String() }),
  PackageTypes_AddPackageTypeUserParams: t.Object({
    ID: t.String(),
    userID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PackageTypes_RemovePackageTypeUserParams: t.Object({
    ID: t.String(),
    userID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PackageTypetoBundles_GetQuery: t.Object({
    BundleID: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  PackageTypetoBundles_DeleteQuery: t.Object({ BundleID: t.String(), PackageTypeID: t.String() }),
  Packages_GetPackagesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    PackageTypeID: t.Optional(t.String()),
    Version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Released: t.Optional(t.Boolean()),
  }),
  Packages_PostPackageResponse200: t.String(),
  Packages_GetPackageParams: t.Object({ ID: t.String() }),
  Packages_PutPackageParams: t.Object({ ID: t.String() }),
  Packages_DeletePackageParams: t.Object({ ID: t.String() }),
  Permissions_GetPermissionsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
  }),
  Permissions_PostPermissionResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Permissions_GetPermissionParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Permissions_PutPermissionParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Permissions_DeletePermissionParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PriorityPackages_GetPriorityPackagesQuery: t.Object({
    ClientID: t.Optional(t.String()),
    Status: t.Optional(t.UnionEnum(['Active', 'Completed', 'All'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  PriorityPackages_PostPriorityPackagesResponse200: t.String(),
  PriorityPackages_GetPriorityPackageParams: t.Object({ ID: t.String() }),
  PriorityPackages_DeletePriorityPackagesParams: t.Object({ ID: t.String() }),
  Release_GetReleasesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    visible: t.Optional(t.Boolean()),
    bundleID: t.Optional(t.String()),
  }),
  Release_PostReleaseResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Release_GetReleaseParams: t.Object({
    ReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Release_PostReleaseBundleParams: t.Object({
    ReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    BundleId: t.String(),
  }),
  Release_DeleteReleaseBundleParams: t.Object({
    ReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    BundleId: t.String(),
  }),
  Release_PutContentDefinitionParams: t.Object({
    ReleaseId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Reporting_BundleStatusSummaryQuery: t.Object({
    BundleID: t.String(),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Reporting_BundlesInUpdateGroupQuery: t.Object({
    ID: t.String(),
    IncludeInactive: t.Boolean(),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Reporting_ClientInfoQuery: t.Object({ ClientID: t.String() }),
  Reporting_CurrentPackagesInUpdateGroupQuery: t.Object({
    ID: t.String(),
    SubscriptionTypeFilter: t.Optional(
      t.UnionEnum(['RequiredOnly', 'Default', 'All'], { default: undefined }),
    ),
  }),
  Reporting_CurrentPackagesInUpdateGroupResponse200: t.Array(UpdateSystemModelsPackageSchema),
  Reporting_GetClientQuery: t.Object({ ID: t.String() }),
  Reporting_GetSubscriptionsQuery: t.Object({
    ClientID: t.Optional(t.String()),
    UpdateGroupID: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Reporting_PackageStatusSummaryQuery: t.Object({ PackageID: t.String() }),
  Reporting_RegisteredClientsQuery: t.Object({
    UpdateGroupID: t.Optional(t.String()),
    ClientID: t.Optional(t.String()),
    Tag: t.Optional(t.String()),
    ReportResult: t.Optional(t.String()),
    ReportResultIsValid: t.Optional(t.Boolean()),
    ReportValue: t.Optional(t.String()),
    LastCheckInBefore: t.Optional(t.Date()),
    LastCheckInAfter: t.Optional(t.Date()),
    OrderBy: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Reporting_UpdateGroupsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Reporting_UpdateMetricsQuery: t.Object({
    UpdateGroupID: t.String(),
    bundleNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Roles_GetRolesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
    permissionID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    permissionName: t.Optional(t.String()),
  }),
  Roles_PostRoleResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Roles_GetRoleParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Roles_PutRoleParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Roles_DeleteRoleParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Roles_GetRolePermissionsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Roles_GetRolePermissionsQuery: t.Object({
    name: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Roles_PutRolePermissionsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Roles_PutRolePermissionsBody: t.Array(APIModelsRolePermissionChangeSchema),
  UserPermissions_GetUsersParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserPermissions_GetUsersQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  putApiV2RolesByIdUsersParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV2RolesByIdUsersBody: t.Array(APIModelsRoleUserChangeSchema),
  StringDefinitions_GetDefinitionsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    modifiedAfterTimestamp: t.Optional(t.String()),
    includeTranslations: t.Optional(t.Boolean()),
    stringText: t.Optional(t.String()),
    descriptionText: t.Optional(t.String()),
    useFullText: t.Optional(t.Boolean()),
    includeDeletedLanguages: t.Optional(t.Boolean()),
    languageIds: t.Optional(t.String()),
    stringIds: t.Optional(t.String()),
    matchingTranslationsOnly: t.Optional(t.Boolean()),
  }),
  StringDefinitions_UpdateDefinitionsBody: t.Array(
    GlobalResourcesSharedModelsStringDefinitionSchema,
  ),
  StringDefinitions_PostDefinitionBody: t.Array(GlobalResourcesSharedModelsStringDefinitionSchema),
  StringDefinitions_GetDefinitionParams: t.Object({ ID: t.String() }),
  StringDefinitions_GetDefinitionQuery: t.Object({
    includeTranslations: t.Optional(t.Boolean()),
    includeDeletedLanguages: t.Optional(t.Boolean()),
    languageIds: t.Optional(t.String()),
  }),
  StringTranslations_GetTranslationsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    modifiedAfterTimestamp: t.Optional(t.String()),
  }),
  StringTranslations_UpdateTranslationsBody: t.Array(
    GlobalResourcesSharedModelsStringTranslationSchema,
  ),
  StringTranslations_GetTranslationParams: t.Object({
    stringId: t.String(),
    languageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  StringTranslations_UpdateTranslationParams: t.Object({
    stringId: t.String(),
    languageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationKeys_GetQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    keyNames: t.Optional(t.String()),
  }),
  TranslationKeys_CreateTranslationKeyResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  TranslationKeys_GetTranslationKeyParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationKeys_UpdateTranslationKeyParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationRequests_GetTranslationRequestsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  TranslationRequests_CreateTranslationRequestResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  TranslationRequests_GetTranslationRequestParams: t.Object({
    Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationRequests_UpdateTranslationRequestParams: t.Object({
    Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationRequests_UpdateTranslationRequestQuery: t.Object({
    doResendRequest: t.Optional(t.Boolean()),
  }),
  TranslationRequests_UpdateTranslationRequestStringsParams: t.Object({
    Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationRequests_UpdateTranslationRequestStringsBody: t.Array(t.String()),
  TranslationSets_UpdateTranslationSetAttributesBody: t.Array(
    GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  ),
  TranslationSets_UpdateTranslationSetAttributeParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_DeleteTranslationSetAttributeParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetTranslationSetsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    translationRequestID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'OutForProcessing',
          'Processing',
          'PendingApproval',
          'OutForTranslation',
          'Cancelled',
          'Completed',
        ],
        { default: undefined },
      ),
    ),
    stringId: t.Optional(t.String()),
    languageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    includeAttributes: t.Optional(t.String()),
  }),
  TranslationSets_GetTranslationSetParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetTranslationSetQuery: t.Object({ includeAttributes: t.Optional(t.String()) }),
  TranslationSets_UpdateTranslationSetParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetTranslationSetAttributesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetTranslationSetAttributesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
  }),
  TranslationSets_PostTranslationSetAttributeParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_PostTranslationSetAttributeResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  TranslationSets_PostTranslationSetAttributesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_PostTranslationSetAttributesBody: t.Array(
    GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  ),
  TranslationSets_GetSourceStringsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetSourceStringsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  TranslationSets_GetStatisticsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetTranslationSetStringsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_GetTranslationSetStringsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  TranslationSets_UpdateTranslationSetStringsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TranslationSets_UpdateTranslationSetStringsBody: t.Array(
    GlobalResourcesSharedModelsTranslationSetStringSchema,
  ),
  UpdateGroupClientRelationships_GetSubscriptionsQuery: t.Object({
    ClientID: t.Optional(t.String()),
    UpdateGroupID: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Active: t.Optional(t.Boolean()),
  }),
  UpdateGroupClientRelationships_PutSubscriptionByClientIDUpdateGroupIDQuery: t.Object({
    ClientID: t.String(),
    UpdateGroupID: t.String(),
    Active: t.Boolean(),
  }),
  UpdateGroupClientRelationships_PostSubscriptionResponse200: t.String(),
  UpdateGroupClientRelationships_GetSubscriptionParams: t.Object({ RelationshipID: t.String() }),
  UpdateGroupClientRelationships_PutSubscriptionParams: t.Object({ RelationshipID: t.String() }),
  UpdateGroupSubscriptions_GetUpdateGroupSubscriptionsQuery: t.Object({
    UpdateGroupID: t.Optional(t.String()),
    PackageTypeID: t.Optional(t.String()),
    ClientID: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UpdateGroupSubscriptions_PostUpdateGroupSubscriptionResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  UpdateGroupSubscriptions_PutUpdateGroupSubscriptionsBody: t.Array(
    UpdateSystemModelsUpdateGroupSubscriptionSchema,
  ),
  UpdateGroupSubscriptions_PostUpdateGroupSubscriptionsBody: t.Array(
    UpdateSystemModelsUpdateGroupSubscriptionSchema,
  ),
  UpdateGroupSubscriptions_GetUpdateGroupSubscriptionParams: t.Object({
    UpdateGroupSubscriptionID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  UpdateGroupSubscriptions_PutUpdateGroupSubscriptionParams: t.Object({
    UpdateGroupSubscriptionID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  UpdateGroupSubscriptions_DeleteUpdateGroupSubscriptionParams: t.Object({
    UpdateGroupSubscriptionID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  UpdateGroups_GetQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UpdateGroups_PostResponse200: t.String(),
  getApiV2UpdateGroupsByIDParams: t.Object({ ID: t.String() }),
  UpdateGroups_PutParams: t.Object({ ID: t.String() }),
  UpdateGroups_DeleteParams: t.Object({ ID: t.String() }),
  UpdateGroups_GetUpdateGroupBundlesParams: t.Object({ ID: t.String() }),
  UpdateGroups_GetUpdateGroupBundlesQuery: t.Object({
    IncludeInactive: t.Boolean(),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UpdateGroups_AddUpdateGroupUserParams: t.Object({
    ID: t.String(),
    userID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UpdateGroups_RemoveUpdateGroupUserParams: t.Object({
    ID: t.String(),
    userID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UpdateSystem_GetCheckinQuery: t.Object({
    ClientID: t.String(),
    Preview: t.Boolean(),
    RunAllInventories: t.Optional(t.Boolean()),
  }),
  UserContentDefinitions_GetUserContentDefinitionsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    contentDefinitionID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  UserContentDefinitions_PostUserContentDefinitionResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  UserContentDefinitions_GetUserContentDefinitionParams: t.Object({
    userContentDefinitionID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  UserContentDefinitions_DeleteUserContentDefinitionParams: t.Object({
    userContentDefinitionID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  Users_GetQuery: t.Object({
    username: t.Optional(t.String()),
    email: t.Optional(t.String()),
    name: t.Optional(t.String()),
    hasRole: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV2UsersCurrentPermissionsQuery: t.Object({
    Permission: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UserPermissions_GetCurrentUserRolesQuery: t.Object({
    Role: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV2UsersByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Users_PutParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Users_DeleteParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserPermissions_GetPermissionsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserPermissions_GetPermissionsQuery: t.Object({
    Permission: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UserPermissions_GetRolesParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserPermissions_GetRolesQuery: t.Object({
    Role: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  UserPermissions_PutParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserPermissions_PutBody: t.Array(APIModelsUserRoleChangeSchema),
  VoucherHistory_GetVoucherHistoryQuery: t.Object({
    VoucherCode: t.Optional(t.String()),
    ChangedBefore: t.Optional(t.Date()),
    ChangedAfter: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Vouchers_GetQuery: t.Object({
    Type: t.Optional(
      t.UnionEnum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'], { default: undefined }),
    ),
    DealerCode: t.Optional(t.String()),
    LicenseTo: t.Optional(t.String()),
    Purpose: t.Optional(t.String()),
    OrderNumber: t.Optional(t.String()),
    Email: t.Optional(t.String()),
    ModifiedBy: t.Optional(t.String()),
    CreatedAfter: t.Optional(t.Date()),
    CreatedBefore: t.Optional(t.Date()),
    PunchedAfter: t.Optional(t.Date()),
    PunchedBefore: t.Optional(t.Date()),
    Punched: t.Optional(t.Boolean()),
    ExpirationAfter: t.Optional(t.Date()),
    ExpirationBefore: t.Optional(t.Date()),
    Deleted: t.Optional(t.UnionEnum(['NotDeleted', 'Deleted', 'All'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Vouchers_PostResponse200: t.String(),
  getApiV2VouchersByVoucherCodeParams: t.Object({ VoucherCode: t.String() }),
  getApiV2VouchersByVoucherCodeQuery: t.Object({
    Deleted: t.Optional(t.UnionEnum(['NotDeleted', 'Deleted', 'All'], { default: undefined })),
  }),
  Vouchers_PutParams: t.Object({ VoucherCode: t.String() }),
  Vouchers_DeleteParams: t.Object({ VoucherCode: t.String() }),
  Vouchers_GetVoucherHistoryParams: t.Object({ VoucherCode: t.String() }),
  Vouchers_GetVoucherHistoryQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Activities_GetActivitiesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isIncludeDeleted: t.Optional(t.Boolean()),
  }),
  Activities_PostActivityResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Activities_GetActivityParams: t.Object({
    activityID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Activities_GetActivityQuery: t.Object({ isIncludeDeleted: t.Optional(t.Boolean()) }),
  Activities_PutActivityParams: t.Object({
    activityID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Activities_DeleteActivityParams: t.Object({
    activityID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ActivityRuns_GetActivityRunsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    status: t.Optional(
      t.UnionEnum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'], {
        default: undefined,
      }),
    ),
  }),
  ActivityRuns_GetActivityRunParams: t.Object({
    activityRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ActivityRuns_PutActivityRunParams: t.Object({
    activityRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ActivityRuns_GetActivityRunStatusParams: t.Object({
    activityRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ActivityRuns_PutActivityRunStatusParams: t.Object({
    activityRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Agents_GetAgentsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Agents_PostAgentResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Agents_GetAgentAsyncParams: t.Object({
    agentID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Agents_PutAgentParams: t.Object({
    agentID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Agents_DeleteAgentParams: t.Object({
    agentID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Agents_GetAgentActivityRunParams: t.Object({
    agentID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Agents_PutAgentActivityRunParams: t.Object({
    agentID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Agents_PutAgentStatusParams: t.Object({
    agentID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  JobRuns_GetJobRunsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeActivityRunDetails: t.Optional(t.Boolean()),
  }),
  JobRuns_PostJobRunResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  JobRuns_GetJobRunParams: t.Object({
    jobRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  JobRuns_GetJobRunQuery: t.Object({ includeActivityRunDetails: t.Optional(t.Boolean()) }),
  JobRuns_PutJobRunParams: t.Object({
    jobRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  JobRuns_DeleteJobRunParams: t.Object({
    jobRunID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Jobs_GetJobsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isIncludeDeleted: t.Optional(t.Boolean()),
  }),
  Jobs_PostJobResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Jobs_GetJobParams: t.Object({
    jobID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Jobs_GetJobQuery: t.Object({ isIncludeDeleted: t.Optional(t.Boolean()) }),
  Jobs_PutJobParams: t.Object({
    jobID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Jobs_DeleteJobParams: t.Object({
    jobID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Steps_GetStepsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeDeleted: t.Optional(t.Boolean()),
  }),
  Steps_PostStepResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  Steps_GetStepParams: t.Object({
    stepID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Steps_GetStepQuery: t.Object({ isIncludeDeleted: t.Optional(t.Boolean()) }),
  Steps_PutStepParams: t.Object({
    stepID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
