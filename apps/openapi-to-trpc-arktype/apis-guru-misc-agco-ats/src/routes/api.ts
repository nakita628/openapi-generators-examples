import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AGCOPowerServicesModelsECUSchema,
  AGCOPowerServicesModelsProductionDataSchema,
  AGCOPowerServicesModelsUserStatusSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
  APIModelsAuthenticatedUserSchema,
  APIModelsCredentialsSchema,
  APIModelsLogSchema,
  APIModelsNotificationSchema,
  APIModelsPasswordResetRequestSchema,
  APIModelsPasswordResetSchema,
  APIModelsPermissionSchema,
  APIModelsRolePermissionChangeSchema,
  APIModelsRoleSchema,
  APIModelsRoleUserChangeSchema,
  APIModelsUserRoleChangeSchema,
  APIModelsUserSchema,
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
  APIPagedResponseUpdateSystemModelsClientSchema,
  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
  APIPagedResponseUpdateSystemModelsPackageSchema,
  APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
  APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
  APIPagedResponseUpdateSystemModelsPackageTypeSchema,
  APIPagedResponseUpdateSystemModelsPriorityPackageSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeSchema,
  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  AuthorizationCodesSharedModelsCategorySchema,
  AuthorizationCodesSharedModelsCodeValidationModelSchema,
  AuthorizationCodesSharedModelsDataFieldSchema,
  AuthorizationCodesSharedModelsParameterSchema,
  AuthorizationCodesSharedModelsValidationFieldSchema,
  BuildSystemSharedDTOActivityRunSchema,
  BuildSystemSharedDTOActivityRunStatusSchema,
  BuildSystemSharedDTOActivitySchema,
  BuildSystemSharedDTOActivityStepSchema,
  BuildSystemSharedDTOAgentSchema,
  BuildSystemSharedDTOAgentStatusSchema,
  BuildSystemSharedDTOJobActivitySchema,
  BuildSystemSharedDTOJobRunSchema,
  BuildSystemSharedDTOJobSchema,
  BuildSystemSharedDTOParameterSchema,
  BuildSystemSharedDTOParameterValueSchema,
  BuildSystemSharedDTOStepConfigurationSchema,
  BuildSystemSharedDTOStepSchema,
  BuildSystemSharedInterfacesIJobRunSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ContentSubmissionSharedBusinessEntitiesReleaseSchema,
  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  DealerDBModelsDealerSchema,
  DealerDBModelsEDTLiteRegistrationSchema,
  DealerDBModelsLicenseActivationCreateSchema,
  DealerDBModelsLicenseActivationSchema,
  DealerDBModelsLicenseSchema,
  DealerDBModelsVoucherSchema,
  GlobalResourcesSharedModelsFileDownloadSchema,
  GlobalResourcesSharedModelsGlobalImageCategorySchema,
  GlobalResourcesSharedModelsGlobalImageSchema,
  GlobalResourcesSharedModelsLanguageSchema,
  GlobalResourcesSharedModelsStringDefinitionSchema,
  GlobalResourcesSharedModelsStringTranslationSchema,
  GlobalResourcesSharedModelsTranslationRequestSchema,
  GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  GlobalResourcesSharedModelsTranslationSetSchema,
  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
  GlobalResourcesSharedModelsTranslationSetStringSchema,
  OASSupportSharedModelsTranslationKeySchema,
  SystemObjectSchema,
  UpdateSystemModelsBundleSchema,
  UpdateSystemModelsCategorySchema,
  UpdateSystemModelsCheckinResultSchema,
  UpdateSystemModelsClientInfoSchema,
  UpdateSystemModelsClientSchema,
  UpdateSystemModelsPackageReportSchema,
  UpdateSystemModelsPackageSchema,
  UpdateSystemModelsPackageStatusSummarySchema,
  UpdateSystemModelsPackageTypeIDtoBundleSchema,
  UpdateSystemModelsPackageTypeSchema,
  UpdateSystemModelsPriorityPackageSchema,
  UpdateSystemModelsUpdateGroupClientRelationshipSchema,
  UpdateSystemModelsUpdateGroupSchema,
  UpdateSystemModelsUpdateGroupSubscriptionSchema,
  UpdateSystemModelsUpdateMetricsDataSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2AftermarketServicesCertificates: t.procedure.output(SystemObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2AftermarketServicesECUsSerialNumber: t.procedure
    .input(
      type({
        serialNumber: 'string',
        EDTInstanceId: 'string',
        'ActivationCode?': type('string').describe(
          'The code used to activate the ECU. May not be modified. Returned only on activation.',
        ),
        'DamagedDescription?': type('string')
          .and(/^[a-zA-Z0-9]{0,4096}$/)
          .describe('A description why the ECU cannot be deactivated.'),
        EngineSerialNumber: type('string')
          .and(
            /(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/,
          )
          .describe('The serial number of the ECU’s engine'),
        'ReplacesECUSerialNumber?': type('string')
          .and(/^0?\d{23}$/)
          .describe(
            'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
          ),
        SerialNumber: type('string')
          .and(/^0?\d{23}$/)
          .describe('The serial number of the ECU'),
        State: type("'Active' | 'Inactive' | 'Damaged'").describe('The state of the ECU'),
      }),
    )
    .output(AGCOPowerServicesModelsECUSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(type({ serialNumber: 'string', EDTInstanceId: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(type({ serialNumber: 'string', EDTInstanceId: 'string', body: 'string[]' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberProductionData: t.procedure
    .input(type({ serialNumber: 'string', EDTInstanceId: 'string' }))
    .output(type(AGCOPowerServicesModelsProductionDataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesHello: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AftermarketServicesUserStatuses: t.procedure
    .input(type({ voucherCode: 'string', dealerCode: 'string' }))
    .output(AGCOPowerServicesModelsUserStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesUserStatuses: t.procedure
    .input(AGCOPowerServicesModelsUserStatusSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthenticatedUsersUserIDTokens: t.procedure
    .input(
      type({
        UserID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'BearerAction?': type("'None' | 'Reset' | 'Disable'").describe(
          'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
        ),
        'MACAction?': type("'None' | 'Reset' | 'Disable'").describe(
          'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Authentication: t.procedure
    .input(APIModelsCredentialsSchema)
    .output(APIModelsAuthenticatedUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthenticationIsAlive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2AuthenticationRequestPasswordReset: t.procedure
    .input(APIModelsPasswordResetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthenticationResetPasword: t.procedure
    .input(APIModelsPasswordResetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'definitionID?': 'string',
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategories: t.procedure
    .input(AuthorizationCodesSharedModelsCategorySchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategoriesUsers: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userIDs?': 'string',
        'categoryIDs?': 'string',
        'includeCategories?': 'boolean',
        'includeUsers?': 'boolean',
        'userSearch?': 'string',
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCategoriesId: t.procedure
    .input(
      type({
        id: 'string',
        'Description?': type('string').describe('A description of the Category.'),
        'ID?': type('string').describe('The ID of the Category.'),
        'Name?': type('string').describe('The Name of the Category.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(
      type({
        id: 'string',
        userID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(
      type({
        id: 'string',
        userID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'createdByUserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deletedByUserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDeleted?': 'boolean',
        'categoryID?': 'string',
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitions: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(type({ ID: 'string', categoryID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(type({ ID: 'string', categoryID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(
      type({
        id: 'string',
        'AuthorizationID?': type('string').describe('The value used for securing codes generated.'),
        'CreatedByUserID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the user that created this definition. Read only.'),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this definition was created. Read only.'),
        'DataFields?': type(AuthorizationCodesSharedModelsDataFieldSchema)
          .array()
          .describe(
            'The defined fields to include in authorization codes generated from this definition. May not be updated.',
          ),
        'DeletedByUserID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the user that deleted this definition. Read only.'),
        'DeletedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this definition was deleted. Read only.'),
        'Description?': type('string').describe(
          'A description of this definition. May not be updated.',
        ),
        'DurationAccuracy?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
        ),
        'DurationAmount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
        ),
        'DurationUnits?': type("'Weeks' | 'Days' | 'Hours' | 'Minutes'").describe(
          "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
        ),
        'HashLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
        ),
        'ID?': type('string').describe('The ID of the authorization code definition. Read only.'),
        'IsDeleted?': type('boolean').describe(
          'Indicates whether this definition is enabled. True if generating codes is disabled.',
        ),
        Name: type('string').describe(
          'The name of the authorization code definition. May not be updated.',
        ),
        'RandomLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
        ),
        'ValidationFields?': type(AuthorizationCodesSharedModelsValidationFieldSchema)
          .array()
          .describe(
            'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodes: t.procedure
    .input(
      type({
        'code?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'definitionID?': 'string',
        'createdByUserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deletedByUserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDeleted?': 'boolean',
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodes: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Code?': type('string').describe('The code to enter to unlock a feature. Read only.'),
        'CreatedByUserID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the user that created this authorization code. Read only.'),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this code was created. Read only.'),
        'DataParameters?': type(AuthorizationCodesSharedModelsParameterSchema)
          .array()
          .describe(
            'The parameters and values contained as data in this authorization code. May not be updated.',
          ),
        'DefinitionID?': type('string').describe(
          'The id of the definition for this authorization code. May not be updated.',
        ),
        'DeletedByUserID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the user that deleted this authorization code. Read only.'),
        'DeletedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this authorization code was deleted. Read only.'),
        'EffectiveDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A date at which this code should begin being valid. Optional. Set on create only.',
        ),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The identifier for the authorization code. Read only.',
        ),
        'IsDeleted?': type('boolean').describe('Indicates whether this code is deleted.'),
        'ValidationParameters?': type(AuthorizationCodesSharedModelsParameterSchema)
          .array()
          .describe(
            'The parameters and values used to validate this authorization code. May not be updated.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdContactInformation: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdValidate: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AuthorizationCodesSharedModelsCodeValidationModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationContactInformation: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'authorizationCode?': 'string',
        'afterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dealerCode?': 'string',
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationContactInformation: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Bundles: t.procedure
    .input(
      type({
        'UpdateGroupID?': 'string',
        'Active?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'BundleNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Bundles: t.procedure
    .input(UpdateSystemModelsBundleSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BundlesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BundlesID: t.procedure
    .input(
      type({
        ID: 'string',
        'Active?': type('boolean').describe(
          'Default Value: false. During the creation of the Bundle, this field must be false.',
        ),
        'BundleID?': type('string').describe('Read-Only.'),
        BundleNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The bundle number',
        ),
        Description: type('string').describe('The Bundle description.'),
        UpdateGroupID: type('string').describe('The update group this bundle belongs to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BundlesID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Clients: t.procedure
    .input(
      type({
        'Tag?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDCachedFiles: t.procedure
    .input(type({ ClientID: 'string', Expired: 'boolean' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDPackageReports: t.procedure
    .input(type({ ClientID: 'string' }))
    .output(type(UpdateSystemModelsPackageReportSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReports: t.procedure
    .input(
      type({
        ClientID: 'string',
        'Categories?': type(UpdateSystemModelsCategorySchema)
          .array()
          .describe("The package report's categories."),
        'PackageDescription?': type('string').describe('Read Only. The package description'),
        'PackageID?': type('string').describe('The PackageID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReportsBatch: t.procedure
    .input(type({ ClientID: 'string', body: type(UpdateSystemModelsPackageReportSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsID: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsID: t.procedure
    .input(
      type({
        ID: 'string',
        'ClientID?': type('string').describe('Read Only. The id of the client'),
        'LastCheckin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("Read Only. The time of the client's last checkin with the server."),
        'Tag?': type('string').describe(
          'A description of the client that can be used for easy reference',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDAvailableUpdateGroupSubscriptions: t.procedure
    .input(
      type({
        ID: 'string',
        'UpdateGroupID?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDUpdateGroupSubscriptions: t.procedure
    .input(
      type({
        ID: 'string',
        'UpdateGroupID?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesBatch: t.procedure
    .input(type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      type({
        contentDefinitionAttributeID:
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ContentDefinitionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the content definition to which this attribute belongs.'),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of this attribute.',
        ),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      type({
        contentDefinitionAttributeID:
          'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeAttributes?': 'string',
        'name?': 'string',
        'typeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'packageTypeID?': 'string',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      type({
        contentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeAttributes?': 'string',
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      type({
        contentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Attributes?': type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
          .array()
          .describe('Attributes of this ContentDefinition'),
        'ContentDefinitionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of this content definition.'),
        Description: type('string').describe(
          'The description used on the package type in the AGCO Update System',
        ),
        'Name?': type('string').describe(
          'The name of this content. Name must be valid for Attribute on PackageType.',
        ),
        'PackageTypeID?': type('string').describe(
          'Read Only. The ID of the package type used for this content.',
        ),
        'TypeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The type of content.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      type({ contentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      type({
        contentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      type({
        contentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ContentDefinitionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the content definition to which this attribute belongs.'),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of this attribute.',
        ),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributesBatch: t.procedure
    .input(
      type({
        contentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleases: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deleted?': 'boolean',
        'releaseID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'contentDefinitionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentReleases: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      type({ ContentReleaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      type({
        ContentReleaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ContentDefinitionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('ContentDefinitionID'),
        'ContentReleaseID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('ContentReleaseID'),
        'Deleted?': type('boolean').describe('deleted flag'),
        'PublisherUserID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('PublisherUser ID'),
        'ReleaseID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'rele4ase Id',
        ),
        'TestReportUrl?': type('string').describe(
          'The URL at which test reports for this content can be found',
        ),
        'UpdatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Updated Date'),
        'Version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'version',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      type({ ContentReleaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesBatch: t.procedure
    .input(type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      type({
        contentSubmissionAttributeID:
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ContentSubmissionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the content submission to which this attribute belongs.'),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of this attribute.',
        ),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      type({
        contentSubmissionAttributeID:
          'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypes: t.procedure
    .input(type({ 'enabled?': 'boolean' }))
    .output(type(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionTypes: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionTypesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'AttributeTemplate?': type('string').describe(
          'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        ),
        'BuildDefinitionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
        ),
        'CategoryTemplate?': type('string').describe(
          'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        ),
        Description: type('string').describe('A description for the Content Submission Type'),
        'Enabled?': type('boolean').describe(
          'Indicates whether this submission type is available to be used',
        ),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of the Content Submission Type',
        ),
        'InventoryPackageID?': type('string').describe(
          'The ID of the Inventory Package from which to read the version of the package installed.',
        ),
        'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
        ),
        Name: type('string').describe('The Name of the Content Submission Type'),
        'ReleaseNotesDescription?': type('string').describe(
          'A description of how release notes for this Content Submission Type are used',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionTypesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'contentDefinitionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeAttributes?': 'string',
        'releaseID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'typeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDefinition?': 'boolean',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      type({
        contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeAttributes?': 'string',
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      type({
        contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Attributes?': type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
          .array()
          .describe('Attributes of this ContentSubmission'),
        'BuildID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
        ),
        'ContentDefinitionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the Content Definition.'),
        'ContentSubmissionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of this Content Submission.'),
        'Definition?': ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
        'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'ReadOnly. The ID of the JobRun which will build the content package.',
        ),
        'PackageID?': type('string').describe(
          'The ID of package generated by this content submission.',
        ),
        'ReleaseNotes?': type('string').describe('Release Notes for this ContentSubmission'),
        'Repository?': type('string').describe(
          'The SVN repository used as the source of this content submission',
        ),
        'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The SVN revision used as the source of this content submission.',
        ),
        'SubmissionDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time the content submission was made.'),
        'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Read Only. The ID of the user who submitted the content',
        ),
        'Version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      type({ contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      type({
        contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      type({
        contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ContentSubmissionID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the content submission to which this attribute belongs.'),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of this attribute.',
        ),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributesBatch: t.procedure
    .input(
      type({
        contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDStatus: t.procedure
    .input(
      type({
        contentSubmissionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeActivityRunDetails?': 'boolean',
      }),
    )
    .output(BuildSystemSharedInterfacesIJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealerByCountry: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseDealerDBModelsDealersPerCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dealers: t.procedure
    .input(
      type({
        'Brand?': 'string',
        'ShippingCountry?': 'string',
        'DealerName?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseDealerDBModelsDealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealersDealerCode: t.procedure
    .input(type({ DealerCode: 'string' }))
    .output(DealerDBModelsDealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Files: t.procedure
    .input(
      type({
        'includeDeleted?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Files: t.procedure
    .input(GlobalResourcesSharedModelsFileDownloadSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FilesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(GlobalResourcesSharedModelsFileDownloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesID: t.procedure
    .input(
      type({
        ID: 'string',
        CRC: type('string').describe(
          'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
        ),
        ContentType: type('string').describe('The type of file; sent as the content-type header.'),
        Description: type('string').describe('The description of the file.'),
        'Id?': type('string').describe('The Id of the file.'),
        IsPublic: type('boolean').describe(
          'Indicates whether this file is available to the public for download.',
        ),
        Name: type('string').describe('The name of the file when downloaded.'),
        Path: type('string').describe('The Path of the file.'),
        'Size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        State: type("'Created' | 'Available' | 'Removed'").describe(
          "Indicates the state of this file. Must be 'Created' when created.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FilesID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2FilesIDFileContents: t.procedure
    .input(type({ ID: 'string' }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesIDFileContents: t.procedure
    .input(type({ ID: 'string' }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImageCategories: t.procedure
    .input(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategoriesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImages: t.procedure
    .input(
      type({
        'search?': 'string',
        'categoryId?': 'string',
        'publisher?': 'string',
        'includeDeleted?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImages: t.procedure
    .input(
      type({
        'overridePublisherOrDate?': 'boolean',
        CRC: type('string').describe('The Hash of the file (SHA256, HEX-encoded).'),
        'Categories?': type(GlobalResourcesSharedModelsGlobalImageCategorySchema)
          .array()
          .describe('The category of the file.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date of the file.'),
        Description: type('string').describe('The description of the file.'),
        Height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The height of the file.',
        ),
        'Id?': type('string').describe('The Id of the GlobalImage Metadata.'),
        Name: type('string').describe('The name of the file when downloaded.'),
        'Publisher?': type('string').describe('The Publisher of the file.'),
        'Size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        State: type("'Created' | 'Available' | 'Removed'").describe(
          "Indicates the state of this file. Must be 'Created' when created. Read Only.",
        ),
        ThumbnailCRC: type('string').describe(
          'The Hash of the thumbnail file (SHA256, HEX-encoded).',
        ),
        'ThumbnailSize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        Width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The width of the file.',
        ),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImagesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(GlobalResourcesSharedModelsGlobalImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesID: t.procedure
    .input(
      type({
        ID: 'string',
        'overridePublisherOrDate?': 'boolean',
        CRC: type('string').describe('The Hash of the file (SHA256, HEX-encoded).'),
        'Categories?': type(GlobalResourcesSharedModelsGlobalImageCategorySchema)
          .array()
          .describe('The category of the file.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date of the file.'),
        Description: type('string').describe('The description of the file.'),
        Height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The height of the file.',
        ),
        'Id?': type('string').describe('The Id of the GlobalImage Metadata.'),
        Name: type('string').describe('The name of the file when downloaded.'),
        'Publisher?': type('string').describe('The Publisher of the file.'),
        'Size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        State: type("'Created' | 'Available' | 'Removed'").describe(
          "Indicates the state of this file. Must be 'Created' when created. Read Only.",
        ),
        ThumbnailCRC: type('string').describe(
          'The Hash of the thumbnail file (SHA256, HEX-encoded).',
        ),
        'ThumbnailSize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        Width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The width of the file.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GlobalImagesID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GlobalImagesIDImageContents: t.procedure
    .input(type({ ID: 'string', 'isFullImage?': 'boolean' }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesIDImageContents: t.procedure
    .input(type({ ID: 'string', 'isFullImage?': 'boolean' }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDeleted?': 'boolean',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Languages: t.procedure
    .input(GlobalResourcesSharedModelsLanguageSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LanguagesLocaleID: t.procedure
    .input(type({ LocaleID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(GlobalResourcesSharedModelsLanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LanguagesLocaleID: t.procedure
    .input(
      type({
        LocaleID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        Description: type('string').describe(
          'The description of the language (e.g. “English – United States”).',
        ),
        'IsDeleted?': type('boolean').describe(
          'Indicates whether the API supports the language. Must be false when created. Read Only.',
        ),
        LocaleId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The Locale Id of the language.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2LanguagesLocaleID: t.procedure
    .input(type({ LocaleID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2LicenseActivations: t.procedure
    .input(DealerDBModelsLicenseActivationCreateSchema)
    .output(DealerDBModelsLicenseActivationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2LicenseActivationsRegisterEDTLite: t.procedure
    .input(DealerDBModelsEDTLiteRegistrationSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsID: t.procedure
    .input(
      type({
        ID: 'string',
        LicenseVersion: type('string').describe('The license version to update'),
        'SystemInfo?': type('string').describe('Information about  the system being activated'),
      }),
    )
    .output(DealerDBModelsLicenseActivationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsIDConfirm: t.procedure
    .input(
      type({
        ID: 'string',
        LicenseVersion: type('string').describe('The license version to confirm'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Licenses: t.procedure
    .input(
      type({
        'VoucherCode?': 'string',
        'DealerCode?': 'string',
        'Status?': "'Active' | 'Inactive' | 'All'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseDealerDBModelsLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LicensesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(DealerDBModelsLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Logs: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Logs: t.procedure
    .input(type({ Message: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LogsID: t.procedure
    .input(type({ ID: 'string' }))
    .output(APIModelsLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Notifications: t.procedure.input(APIModelsNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PackageTypes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypes: t.procedure
    .input(UpdateSystemModelsPackageTypeSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsPackageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypesID: t.procedure
    .input(
      type({
        ID: 'string',
        'Attribute?': type('string').describe(
          'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
        ),
        'Category?': type('string').describe(
          'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
        ),
        Description: type('string').describe('The description of the package type'),
        'Icon?': type('string').describe(
          'Optional.  The icon to use for the PackageType, in base 64',
        ),
        'InventoryFrequency?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
        ),
        'InventoryPackage?': type('string').describe(
          'The inventory package used to determine what version of this package type is installed.',
        ),
        'LocalizedDescription?': type('string').describe(
          'Optional. The StringID used to localize the description of the PackageType',
        ),
        'LocalizedName?': type('string').describe(
          'Optional. The StringID used to localize the name of the PackageType',
        ),
        'MaxDeltaPackages?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of "chained" delta packages to use when updating the client',
        ),
        'PackageTypeID?': type('string').describe('Read Only. The package type id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PackageTypesIdUsersUserID: t.procedure
    .input(
      type({
        id: 'string',
        userID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesIdUsersUserID: t.procedure
    .input(
      type({
        id: 'string',
        userID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypetoBundles: t.procedure
    .input(
      type({
        'BundleID?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypetoBundles: t.procedure
    .input(UpdateSystemModelsPackageTypeIDtoBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypetoBundles: t.procedure
    .input(UpdateSystemModelsPackageTypeIDtoBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypetoBundles: t.procedure
    .input(type({ BundleID: 'string', PackageTypeID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Packages: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PackageTypeID?': 'string',
        'Version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Released?': 'boolean',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Packages: t.procedure
    .input(UpdateSystemModelsPackageSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackagesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackagesID: t.procedure
    .input(
      type({
        ID: 'string',
        'Autorun?': type('boolean').describe(
          'Value is true if package should run automatically. Default value is false.',
        ),
        CRC: type('string').describe('The CRC used to validate the download.'),
        Description: type('string').describe('The package description'),
        'LocalizedName?': type('string').describe(
          'Optional. The StringID used to localize the name of the Package',
        ),
        'Notes?': type('string').describe('Notes about the package'),
        'PackageID?': type('string').describe('Read Only. The package ID'),
        PackageTypeID: type('string').describe(
          'The id of the package type this package belongs to.',
        ),
        'PreviousVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
        ),
        ReleaseDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date the package was released'),
        'Released?': type('boolean').describe(
          'True if the package is released.  Default value is False.',
        ),
        'RemoveOnSuccess?': type('boolean').describe(
          'True to remove the package after successful execution.  Default value is False.',
        ),
        'Size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
          ),
        'Switches?': type('string').describe(
          'The command line arguments for the package.  Default value is an empty string.',
        ),
        Url: type('string').describe('The Url to download the package from.'),
        Version: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('The version.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackagesID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Permissions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
      }),
    )
    .output(APIPagedResponseAPIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Permissions: t.procedure
    .input(APIModelsPermissionSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PermissionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(APIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PermissionsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'DataDescription?': type('string').describe(
          'Description of data to be provided with Role Authorization',
        ),
        DataRequired: type("'Yes' | 'No' | 'Optional'").describe(
          'Indicates if data is required or optional',
        ),
        'Description?': 'string',
        'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The identifier of the permission.',
        ),
        Name: type('string').describe('The name of the permission.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PermissionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackages: t.procedure
    .input(
      type({
        'ClientID?': 'string',
        'Status?': "'Active' | 'Completed' | 'All'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPriorityPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PriorityPackages: t.procedure
    .input(UpdateSystemModelsPriorityPackageSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackagesID: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsPriorityPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PriorityPackagesID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Releases: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'visible?': 'boolean',
        'bundleID?': 'string',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Releases: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReleasesReleaseId: t.procedure
    .input(type({ ReleaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(
      type({
        ReleaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        BundleId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(
      type({
        ReleaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        BundleId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ReleasesReleaseId: t.procedure
    .input(
      type({
        releaseId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'BuildDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Build Date'),
        'BundleIDs?': type('string[]').describe('IDs of AUC Bundles associated with this Release.'),
        'ReleaseDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Release Date'),
        'ReleaseID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Release ID',
        ),
        'ReleaseNumber?': type('string').describe('Release Number'),
        'Visible?': type('boolean').describe('Visible'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundleStatusSummary: t.procedure
    .input(
      type({
        BundleID: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundlesInUpdateGroup: t.procedure
    .input(
      type({
        ID: 'string',
        IncludeInactive: 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingClientInfo: t.procedure
    .input(type({ ClientID: 'string' }))
    .output(UpdateSystemModelsClientInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingCurrentPackagesInUpdateGroup: t.procedure
    .input(type({ ID: 'string', 'SubscriptionTypeFilter?': "'RequiredOnly' | 'Default' | 'All'" }))
    .output(type(UpdateSystemModelsPackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetClient: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetSubscriptions: t.procedure
    .input(
      type({
        'ClientID?': 'string',
        'UpdateGroupID?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingPackageStatusSummary: t.procedure
    .input(type({ PackageID: 'string' }))
    .output(UpdateSystemModelsPackageStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingRegisteredClients: t.procedure
    .input(
      type({
        'UpdateGroupID?': 'string',
        'ClientID?': 'string',
        'Tag?': 'string',
        'ReportResult?': 'string',
        'ReportResultIsValid?': 'boolean',
        'ReportValue?': 'string',
        'LastCheckInBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'LastCheckInAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'OrderBy?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateGroups: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateMetrics: t.procedure
    .input(
      type({
        UpdateGroupID: 'string',
        'bundleNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(UpdateSystemModelsUpdateMetricsDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Roles: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'permissionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'permissionName?': 'string',
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(APIModelsRoleSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(APIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        Description: type('string').describe('Role description'),
        'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The role's identifier.",
        ),
        Name: type('string')
          .and(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
          .describe(
            'The name of the role. Must be alpha-numeric strings separated by a period (.).',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdPermissions: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdPermissions: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(APIModelsRolePermissionChangeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdUsers: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdUsers: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(APIModelsRoleUserChangeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'modifiedAfterTimestamp?': 'string',
        'includeTranslations?': 'boolean',
        'stringText?': 'string',
        'descriptionText?': 'string',
        'useFullText?': 'boolean',
        'includeDeletedLanguages?': 'boolean',
        'languageIds?': 'string',
        'stringIds?': 'string',
        'matchingTranslationsOnly?': 'boolean',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringDefinitionsBatch: t.procedure
    .input(type(GlobalResourcesSharedModelsStringDefinitionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StringDefinitionsBatch: t.procedure
    .input(type(GlobalResourcesSharedModelsStringDefinitionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitionsID: t.procedure
    .input(
      type({
        ID: 'string',
        'includeTranslations?': 'boolean',
        'includeDeletedLanguages?': 'boolean',
        'languageIds?': 'string',
      }),
    )
    .output(GlobalResourcesSharedModelsStringDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslations: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'modifiedAfterTimestamp?': 'string',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsBatch: t.procedure
    .input(type(GlobalResourcesSharedModelsStringTranslationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      type({
        stringId: 'string',
        languageId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GlobalResourcesSharedModelsStringTranslationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      type({
        stringId: 'string',
        languageId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'AuthorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The id of the user to last edit thie translation',
        ),
        'LanguageId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The id of the language of the translation'),
        'State?': type(
          "'Original' | 'Requested' | 'Processing' | 'Processed' | 'Validated' | 'Invalidated' | 'RequestPending' | 'CreatePending'",
        ).describe('The state of the translation'),
        'StringId?': type('string').describe('The id of the string that is translated'),
        StringValue: type('string').describe('The translated string'),
        'Timestamp?': type('string').describe(
          'A value indicating the last modification of this translation. Read Only.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeys: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'keyNames?': 'string',
      }),
    )
    .output(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationKeys: t.procedure
    .input(OASSupportSharedModelsTranslationKeySchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeysID: t.procedure
    .input(type({ ID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(OASSupportSharedModelsTranslationKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationKeysID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        KeyName: type('string').describe(
          'The key name of the item. One example is tkODX_HWIKM14R01',
        ),
        StringID: type('string').describe('Foreign key to StringDefinitionID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequests: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationRequests: t.procedure
    .input(GlobalResourcesSharedModelsTranslationRequestSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequestsId: t.procedure
    .input(type({ Id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(GlobalResourcesSharedModelsTranslationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsId: t.procedure
    .input(
      type({
        Id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'doResendRequest?': 'boolean',
        'ApprovalUserId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the user from which approval for the request is required'),
        CCEmailAddresses: type('string[]').describe(
          'Additional email addresses to CC on emails pertaining to the request',
        ),
        ChargeToAccount: type('string').describe('The account to charge for the request'),
        Deadline: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
        ),
        LocaleIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('Locale IDs to which these strings are requested to be translated'),
        Notes: type('string').describe('Additional notes or comments about the request'),
        'QuestionsUserId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the user to which to address questions regarding the request'),
        State: type("'NotSubmitted' | 'Submitted' | 'Cancelled' | 'Completed'").describe(
          'The state of the request',
        ),
        'SubmittedBy?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the User that submitted the request'),
        'TranslatorEmail?': type('string').describe('The email address for the translator'),
        'TranslatorName?': type('string').describe('The name of the translator'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsIdStrings: t.procedure
    .input(
      type({
        Id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesBatch: t.procedure
    .input(type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'TranslationSetID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the translation set to which this attribute belongs.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TranslationSetAttributesID: t.procedure
    .input(type({ ID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSets: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'translationRequestID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'state?':
          "'OutForProcessing' | 'Processing' | 'PendingApproval' | 'OutForTranslation' | 'Cancelled' | 'Completed'",
        'stringId?': 'string',
        'languageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeAttributes?': 'string',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeAttributes?': 'string',
      }),
    )
    .output(GlobalResourcesSharedModelsTranslationSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Attributes?': type(GlobalResourcesSharedModelsTranslationSetAttributeSchema)
          .array()
          .describe('Attributes of the Translation Set'),
        FileIDs: type('string[]').describe(
          'IDs for files related to this translation set. For example, the original and processed files',
        ),
        'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The id of the TranslationSet.',
        ),
        'InDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The date the translation set was returned.'),
        'Notes?': type('string').describe('Notes on the TranslationSet'),
        'OutDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The date the translation set was sent out.'),
        State: type(
          "'OutForProcessing' | 'Processing' | 'PendingApproval' | 'OutForTranslation' | 'Cancelled' | 'Completed'",
        ).describe('An enum indicating the state of the translation set'),
        'TranslationRequestID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Read Only. The Id of the TranslationRequest which generated this translation set.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'TranslationSetID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the translation set to which this attribute belongs.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributesBatch: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDSourceStrings: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStatistics: t.procedure
    .input(type({ ID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(GlobalResourcesSharedModelsTranslationSetStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStrings: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsIDStrings: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(GlobalResourcesSharedModelsTranslationSetStringSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationships: t.procedure
    .input(
      type({
        'ClientID?': 'string',
        'UpdateGroupID?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Active?': 'boolean',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationships: t.procedure
    .input(type({ ClientID: 'string', UpdateGroupID: 'string', Active: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupClientRelationships: t.procedure
    .input(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
    .input(type({ RelationshipID: 'string' }))
    .output(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
    .input(
      type({
        RelationshipID: 'string',
        'Active?': type('boolean').describe(
          'The subscription status.  The status is active by default.',
        ),
        ClientID: type('string').describe(
          'Read Only after creation. The client id of the subscriber.',
        ),
        'LastCheckin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ReadOnly. The timestamp of the last checkin.'),
        UpdateGroupID: type('string').describe(
          'Read Only after creation. The update group to subscribe to.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptions: t.procedure
    .input(
      type({
        'UpdateGroupID?': 'string',
        'PackageTypeID?': 'string',
        'ClientID?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptions: t.procedure
    .input(UpdateSystemModelsUpdateGroupSubscriptionSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      type({
        UpdateGroupSubscriptionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(UpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      type({
        UpdateGroupSubscriptionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ClientID: type('string').describe('The ClientID.'),
        Include: type('boolean').describe(
          'True to receive content of type indicated by PackageTypeID.',
        ),
        PackageTypeID: type('string').describe('The PackageType to set subscription status for'),
        UpdateGroupID: type('string').describe(
          'The Update Group this subscription is relevant for.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      type({
        UpdateGroupSubscriptionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroups: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroups: t.procedure
    .input(UpdateSystemModelsUpdateGroupSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupsID: t.procedure
    .input(type({ ID: 'string' }))
    .output(UpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupsID: t.procedure
    .input(
      type({
        ID: 'string',
        Description: type('string').describe('The description of the update group'),
        'InventoryFrequency?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
        ),
        'InventoryPackage?': type('string').describe(
          'The Package ID of the package used for inventory',
        ),
        'LocalizedDescription?': type('string').describe(
          'Optional. The StringID used to localize the description of the update group',
        ),
        'LocalizedName?': type('string').describe(
          'Optional. The StringID used to localize the name of the update group',
        ),
        Priority: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe(
          'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
        ),
        'ReportField?': type('string').describe(
          'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
        ),
        UpdateType: type('string').describe('The update type name'),
        'ValidatingField?': type('string').describe(
          'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
        ),
        'ValueToValidate?': type('string').describe(
          'The value to validate the ValidationField against.',
        ),
        'Version?': type('string').describe(
          'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsID: t.procedure.input(type({ ID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UpdateGroupsIDBundles: t.procedure
    .input(
      type({
        ID: 'string',
        IncludeInactive: 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(
      type({
        id: 'string',
        userID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(
      type({
        id: 'string',
        userID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateSystem: t.procedure
    .input(type({ ClientID: 'string', Preview: 'boolean', 'RunAllInventories?': 'boolean' }))
    .output(UpdateSystemModelsCheckinResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'contentDefinitionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserContentDefinitions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(
      type({
        userContentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(
      type({
        userContentDefinitionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      type({
        'username?': 'string',
        'email?': 'string',
        'name?': 'string',
        'hasRole?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(APIModelsUserSchema)
    .output(APIModelsUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrent: t.procedure.output(APIModelsUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2UsersCurrent: t.procedure.input(APIModelsUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersCurrentPermissions: t.procedure
    .input(
      type({
        'Permission?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrentRoles: t.procedure
    .input(
      type({
        'Role?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(APIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ChangePassword?': type('string').describe(
          "Never Returned.  When changing a user's password, this field must contain the new password.",
        ),
        'Email?': type('string').describe("The user's email address"),
        'Name?': type('string').describe("The user's name"),
        'Password?': type('string').describe(
          "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
        ),
        'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The user ID',
        ),
        'Username?': type('string').describe('The username used for authentication'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdPermissions: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Permission?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdRoles: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Role?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersIdRoles: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(APIModelsUserRoleChangeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VoucherHistory: t.procedure
    .input(
      type({
        'VoucherCode?': 'string',
        'ChangedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ChangedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Vouchers: t.procedure
    .input(
      type({
        'Type?': "'Commercial' | 'Internal' | 'Temporary' | 'RightToRepair'",
        'DealerCode?': 'string',
        'LicenseTo?': 'string',
        'Purpose?': 'string',
        'OrderNumber?': 'string',
        'Email?': 'string',
        'ModifiedBy?': 'string',
        'CreatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'CreatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'PunchedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'PunchedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Punched?': 'boolean',
        'ExpirationAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ExpirationBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Deleted?': "'NotDeleted' | 'Deleted' | 'All'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Vouchers: t.procedure
    .input(DealerDBModelsVoucherSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCode: t.procedure
    .input(type({ VoucherCode: 'string', 'Deleted?': "'NotDeleted' | 'Deleted' | 'All'" }))
    .output(DealerDBModelsVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2VouchersVoucherCode: t.procedure
    .input(
      type({
        VoucherCode: 'string',
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read-Only. The date the voucher was created.'),
        'DealerCode?': type('string').describe(
          'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
        ),
        'Deleted?': type('boolean').describe('Read-Only. True if voucher has been deleted.'),
        'Email?': type('string').describe('Required for internal vouchers.'),
        'ExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
        ),
        'LicenseTo?': type('string').describe('Required for Internal Vouchers'),
        'ModifiedBy?': type('string').describe(
          'Read-Only. The user that made the last modification to the voucher.',
        ),
        'OrderNumber?': type('string').describe(
          'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
        ),
        'Punched?': type('boolean').describe(
          'True if voucher has aleady been used.  False if the voucher has not been used.',
        ),
        'PunchedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read-Only. The date the voucher was punched.'),
        'Purpose?': type('string').describe(
          'Required for Internal Vouchers. Not supported for other Vouchers.',
        ),
        'Type?': type("'Commercial' | 'Internal' | 'Temporary' | 'RightToRepair'").describe(
          'The type of voucher. Commercial is the default if not specified.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VouchersVoucherCode: t.procedure
    .input(type({ VoucherCode: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCodeVoucherHistory: t.procedure
    .input(
      type({
        VoucherCode: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isIncludeDeleted?': 'boolean',
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Activities: t.procedure
    .input(BuildSystemSharedDTOActivitySchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityID: t.procedure
    .input(
      type({
        activityID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isIncludeDeleted?': 'boolean',
      }),
    )
    .output(BuildSystemSharedDTOActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivitiesActivityID: t.procedure
    .input(
      type({
        activityID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ActivityID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The ID of the activity'),
        'Deleted?': type('boolean').describe(''),
        'Name?': type('string').describe('The name of the activity'),
        'Parameters?': type(BuildSystemSharedDTOParameterSchema)
          .array()
          .describe('The parameters for this activity'),
        'Steps?': type(BuildSystemSharedDTOActivityStepSchema)
          .array()
          .describe('The steps which are performed for this activity'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ActivitiesActivityID: t.procedure
    .input(type({ activityID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRuns: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': "'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'",
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunID: t.procedure
    .input(type({ activityRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunID: t.procedure
    .input(
      type({
        activityRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ActivityRunID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The identifier for the ActivityRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity completed'),
        'JobActivityID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Read Only. The ID of the Job Activity that defines this activity run'),
        'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Read Only. The ID of the JobRun under which this ActivityRun is executing',
        ),
        'Parameters?': type(BuildSystemSharedDTOParameterValueSchema)
          .array()
          .describe(
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          ),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity started'),
        Status: BuildSystemSharedDTOActivityRunStatusSchema,
        'Steps?': type(BuildSystemSharedDTOActivityStepSchema)
          .array()
          .describe(
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(type({ activityRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BuildSystemSharedDTOActivityRunStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(
      type({
        activityRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'CurrentStep?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The activity step currently executing, indicated by numeric order'),
        'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
          'The status of the ActivityRun',
        ),
        'StepProgress?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The percent progress from the currently executing step.  This value shall be null if progress is not available',
        ),
        'StepStatus?': type('string').describe('The status text from the currently executing step'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Agents: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Agents: t.procedure
    .input(BuildSystemSharedDTOAgentSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsCurrent: t.procedure.output(BuildSystemSharedDTOAgentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AgentsCurrentActivityRun: t.procedure
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsAgentID: t.procedure
    .input(type({ agentID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BuildSystemSharedDTOAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentID: t.procedure
    .input(
      type({
        agentID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'AgentID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The id of the Agent',
        ),
        KeepAliveInterval: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe("The 'Heartbeat Interval' used by the Build Agent."),
        MachineName: type('string').describe(
          'The machine name of the computer the agent is running on',
        ),
        Status: BuildSystemSharedDTOAgentStatusSchema,
        'StepConfigurations?': type(BuildSystemSharedDTOStepConfigurationSchema)
          .array()
          .describe("The agent's step configurations"),
        UserID: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The UserID of the Agent',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgentsAgentID: t.procedure
    .input(type({ agentID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsAgentIDActivityRun: t.procedure
    .input(type({ agentID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDActivityRun: t.procedure
    .input(
      type({
        agentID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ActivityRunID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The identifier for the ActivityRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity completed'),
        'JobActivityID?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Read Only. The ID of the Job Activity that defines this activity run'),
        'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Read Only. The ID of the JobRun under which this ActivityRun is executing',
        ),
        'Parameters?': type(BuildSystemSharedDTOParameterValueSchema)
          .array()
          .describe(
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          ),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity started'),
        Status: BuildSystemSharedDTOActivityRunStatusSchema,
        'Steps?': type(BuildSystemSharedDTOActivityStepSchema)
          .array()
          .describe(
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDStatus: t.procedure
    .input(
      type({
        agentID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'LastStatusUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ReadOnly. The UTC date and time of the last status update'),
        Online: type('boolean').describe('Indicates if the agent is online'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRuns: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeActivityRunDetails?': 'boolean',
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2JobRuns: t.procedure
    .input(BuildSystemSharedDTOJobRunSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRunsJobRunID: t.procedure
    .input(
      type({
        jobRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeActivityRunDetails?': 'boolean',
      }),
    )
    .output(BuildSystemSharedDTOJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobRunsJobRunID: t.procedure
    .input(
      type({
        jobRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ActivityRuns?': type(BuildSystemSharedDTOActivityRunSchema)
          .array()
          .describe('The activity runs belonging to this JobRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC date and time when the job completed'),
        'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of the job that defines the run',
        ),
        'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of this JobRun',
        ),
        'Parameters?': type(BuildSystemSharedDTOParameterValueSchema)
          .array()
          .describe('The parameters used for this run of the job'),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC date and time when the job started'),
        'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
          'The status of this JobRun',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobRunsJobRunID: t.procedure
    .input(type({ jobRunID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Jobs: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isIncludeDeleted?': 'boolean',
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Jobs: t.procedure
    .input(BuildSystemSharedDTOJobSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobsJobID: t.procedure
    .input(
      type({
        jobID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isIncludeDeleted?': 'boolean',
      }),
    )
    .output(BuildSystemSharedDTOJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobsJobID: t.procedure
    .input(
      type({
        jobID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Activities?': type(BuildSystemSharedDTOJobActivitySchema)
          .array()
          .describe('The activities which are performed for the job'),
        'Deleted?': type('boolean').describe('Indicates if the job has been deleted.'),
        'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of the job',
        ),
        'Name?': type('string').describe('The name of the job'),
        'Parameters?': type(BuildSystemSharedDTOParameterSchema)
          .array()
          .describe('The parameters for the job'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobsJobID: t.procedure
    .input(type({ jobID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Steps: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDeleted?': 'boolean',
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Steps: t.procedure
    .input(BuildSystemSharedDTOStepSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StepsStepID: t.procedure
    .input(
      type({
        stepID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isIncludeDeleted?': 'boolean',
      }),
    )
    .output(BuildSystemSharedDTOStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StepsStepID: t.procedure
    .input(
      type({
        stepID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ConfigRequired: type('boolean').describe(
          'Indicates if the step requires configuration values to be provided by the build agent',
        ),
        'Deleted?': type('boolean').describe('Read Only.  Indicates if the record is deleted.'),
        'Description?': type('string').describe(
          'A description of the step to be presented to a user',
        ),
        ImplementationID: type('string').describe(
          'The implementation ID used to lookup the step implementation when it is executed',
        ),
        Name: type('string').describe('The name of the step'),
        'Parameters?': type(BuildSystemSharedDTOParameterSchema)
          .array()
          .describe('The parameters for this step'),
        'StepID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ID of the step',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
