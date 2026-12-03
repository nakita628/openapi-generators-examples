import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  getApiV2AftermarketServicesCertificates: t.procedure
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesECUsSerialNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serialNumber: Schema.String,
          EDTInstanceId: Schema.String,
          ActivationCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The code used to activate the ECU. May not be modified. Returned only on activation.',
            }),
          ),
          DamagedDescription: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{0,4096}$/)).annotate({
              description: 'A description why the ECU cannot be deactivated.',
            }),
          ),
          EngineSerialNumber: Schema.String.check(
            Schema.isPattern(
              /(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/,
            ),
          ).annotate({ description: 'The serial number of the ECU’s engine' }),
          ReplacesECUSerialNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0?\d{23}$/)).annotate({
              description:
                'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
            }),
          ),
          SerialNumber: Schema.String.check(Schema.isPattern(/^0?\d{23}$/)).annotate({
            description: 'The serial number of the ECU',
          }),
          State: Schema.Literals(['Active', 'Inactive', 'Damaged']).annotate({
            description: 'The state of the ECU',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serialNumber: Schema.String, EDTInstanceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serialNumber: Schema.String,
          EDTInstanceId: Schema.String,
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberProductionData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serialNumber: Schema.String, EDTInstanceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AGCOPowerServicesModelsProductionDataSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesHello: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voucherCode: Schema.String, dealerCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesUserStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthenticatedUsersUserIDTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserID: Schema.Number.check(Schema.isInt32()),
          BearerAction: Schema.optionalKey(
            Schema.Literals(['None', 'Reset', 'Disable']).annotate({
              description:
                'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
            }),
          ),
          MACAction: Schema.optionalKey(
            Schema.Literals(['None', 'Reset', 'Disable']).annotate({
              description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Authentication: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsCredentialsSchema))
    .output(Schema.toStandardSchemaV1(APIModelsAuthenticatedUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthenticationIsAlive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2AuthenticationRequestPasswordReset: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsPasswordResetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthenticationResetPasword: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsPasswordResetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          definitionID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategories: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategoriesUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userIDs: Schema.optionalKey(Schema.String),
          categoryIDs: Schema.optionalKey(Schema.String),
          includeCategories: Schema.optionalKey(Schema.Boolean),
          includeUsers: Schema.optionalKey(Schema.Boolean),
          userSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the Category.' }),
          ),
          ID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the Category.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the Category.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, userID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, userID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
          createdByUserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deletedByUserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          categoryID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String, categoryID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String, categoryID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          AuthorizationID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value used for securing codes generated.' }),
          ),
          CreatedByUserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the user that created this definition. Read only.',
            }),
          ),
          CreatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp of when this definition was created. Read only.',
            }),
          ),
          DataFields: Schema.optionalKey(
            Schema.Array(AuthorizationCodesSharedModelsDataFieldSchema).annotate({
              description:
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
            }),
          ),
          DeletedByUserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the user that deleted this definition. Read only.',
            }),
          ),
          DeletedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp of when this definition was deleted. Read only.',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of this definition. May not be updated.',
            }),
          ),
          DurationAccuracy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
            }),
          ),
          DurationAmount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
            }),
          ),
          DurationUnits: Schema.optionalKey(
            Schema.Literals(['Weeks', 'Days', 'Hours', 'Minutes']).annotate({
              description:
                "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
            }),
          ),
          HashLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the authorization code definition. Read only.',
            }),
          ),
          IsDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether this definition is enabled. True if generating codes is disabled.',
            }),
          ),
          Name: Schema.String.annotate({
            description: 'The name of the authorization code definition. May not be updated.',
          }),
          RandomLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
            }),
          ),
          ValidationFields: Schema.optionalKey(
            Schema.Array(AuthorizationCodesSharedModelsValidationFieldSchema).annotate({
              description:
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          definitionID: Schema.optionalKey(Schema.String),
          createdByUserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deletedByUserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodes: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          Code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code to enter to unlock a feature. Read only.',
            }),
          ),
          CreatedByUserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the user that created this authorization code. Read only.',
            }),
          ),
          CreatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'A timestamp of when this code was created. Read only.' }),
          ),
          DataParameters: Schema.optionalKey(
            Schema.Array(AuthorizationCodesSharedModelsParameterSchema).annotate({
              description:
                'The parameters and values contained as data in this authorization code. May not be updated.',
            }),
          ),
          DefinitionID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the definition for this authorization code. May not be updated.',
            }),
          ),
          DeletedByUserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the user that deleted this authorization code. Read only.',
            }),
          ),
          DeletedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp of when this authorization code was deleted. Read only.',
            }),
          ),
          EffectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'A date at which this code should begin being valid. Optional. Set on create only.',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The identifier for the authorization code. Read only.',
            }),
          ),
          IsDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether this code is deleted.' }),
          ),
          ValidationParameters: Schema.optionalKey(
            Schema.Array(AuthorizationCodesSharedModelsParameterSchema).annotate({
              description:
                'The parameters and values used to validate this authorization code. May not be updated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdContactInformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(
      Schema.toStandardSchemaV1(
        AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationContactInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          authorizationCode: Schema.optionalKey(Schema.String),
          afterDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          beforeDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          dealerCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationContactInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Bundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
          Active: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          BundleNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Bundles: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BundlesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BundlesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          Active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Default Value: false. During the creation of the Bundle, this field must be false.',
            }),
          ),
          BundleID: Schema.optionalKey(Schema.String.annotate({ description: 'Read-Only.' })),
          BundleNumber: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The bundle number',
          }),
          Description: Schema.String.annotate({ description: 'The Bundle description.' }),
          UpdateGroupID: Schema.String.annotate({
            description: 'The update group this bundle belongs to.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BundlesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Clients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tag: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDCachedFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ClientID: Schema.String, Expired: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDPackageReports: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String,
          Categories: Schema.optionalKey(
            Schema.Array(UpdateSystemModelsCategorySchema).annotate({
              description: "The package report's categories.",
            }),
          ),
          PackageDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The package description' }),
          ),
          PackageID: Schema.optionalKey(Schema.String.annotate({ description: 'The PackageID.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReportsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String,
          body: Schema.Array(UpdateSystemModelsPackageReportSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          ClientID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The id of the client' }),
          ),
          LastCheckin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: "Read Only. The time of the client's last checkin with the server.",
            }),
          ),
          Tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the client that can be used for easy reference',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDAvailableUpdateGroupSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          UpdateGroupID: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDUpdateGroupSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          UpdateGroupID: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionAttributeID: Schema.Number.check(Schema.isInt32()),
          ContentDefinitionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the content definition to which this attribute belongs.',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this attribute.',
            }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentDefinitionAttributeID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeAttributes: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          typeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          packageTypeID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.Number.check(Schema.isInt32()),
          includeAttributes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.Number.check(Schema.isInt32()),
          Attributes: Schema.optionalKey(
            Schema.Array(
              ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
            ).annotate({ description: 'Attributes of this ContentDefinition' }),
          ),
          ContentDefinitionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this content definition.',
            }),
          ),
          Description: Schema.String.annotate({
            description: 'The description used on the package type in the AGCO Update System',
          }),
          Name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of this content. Name must be valid for Attribute on PackageType.',
            }),
          ),
          PackageTypeID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read Only. The ID of the package type used for this content.',
            }),
          ),
          TypeID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The type of content.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentDefinitionID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.Number.check(Schema.isInt32()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.Number.check(Schema.isInt32()),
          ContentDefinitionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the content definition to which this attribute belongs.',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this attribute.',
            }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(
            ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deleted: Schema.optionalKey(Schema.Boolean),
          releaseID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          contentDefinitionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContentReleaseId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentReleaseId: Schema.Number.check(Schema.isInt32()),
          ContentDefinitionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'ContentDefinitionID' }),
          ),
          ContentReleaseID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'ContentReleaseID' }),
          ),
          Deleted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'deleted flag' })),
          PublisherUserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'PublisherUser ID' }),
          ),
          ReleaseID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'rele4ase Id' }),
          ),
          TestReportUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL at which test reports for this content can be found',
            }),
          ),
          UpdatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Updated Date' }),
          ),
          Version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'version' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContentReleaseId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionAttributeID: Schema.Number.check(Schema.isInt32()),
          ContentSubmissionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the content submission to which this attribute belongs.',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this attribute.',
            }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentSubmissionAttributeID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          AttributeTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            }),
          ),
          BuildDefinitionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
            }),
          ),
          CategoryTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            }),
          ),
          Description: Schema.String.annotate({
            description: 'A description for the Content Submission Type',
          }),
          Enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this submission type is available to be used',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the Content Submission Type',
            }),
          ),
          InventoryPackageID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Inventory Package from which to read the version of the package installed.',
            }),
          ),
          JobID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
            }),
          ),
          Name: Schema.String.annotate({ description: 'The Name of the Content Submission Type' }),
          ReleaseNotesDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A description of how release notes for this Content Submission Type are used',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          contentDefinitionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeAttributes: Schema.optionalKey(Schema.String),
          releaseID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          typeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeDefinition: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.Number.check(Schema.isInt32()),
          includeAttributes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.Number.check(Schema.isInt32()),
          Attributes: Schema.optionalKey(
            Schema.Array(
              ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
            ).annotate({ description: 'Attributes of this ContentSubmission' }),
          ),
          BuildID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
            }),
          ),
          ContentDefinitionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the Content Definition.',
            }),
          ),
          ContentSubmissionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this Content Submission.',
            }),
          ),
          Definition: Schema.optionalKey(
            ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
          ),
          JobRunID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'ReadOnly. The ID of the JobRun which will build the content package.',
            }),
          ),
          PackageID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of package generated by this content submission.',
            }),
          ),
          ReleaseNotes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Release Notes for this ContentSubmission' }),
          ),
          Repository: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The SVN repository used as the source of this content submission',
            }),
          ),
          Revision: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The SVN revision used as the source of this content submission.',
            }),
          ),
          SubmissionDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Read Only. The UTC date and time the content submission was made.',
            }),
          ),
          UserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Read Only. The ID of the user who submitted the content',
            }),
          ),
          Version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentSubmissionID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.Number.check(Schema.isInt32()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.Number.check(Schema.isInt32()),
          ContentSubmissionID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the content submission to which this attribute belongs.',
            }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this attribute.',
            }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(
            ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.Number.check(Schema.isInt32()),
          includeActivityRunDetails: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealerByCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealersPerCountrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dealers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Brand: Schema.optionalKey(Schema.String),
          ShippingCountry: Schema.optionalKey(Schema.String),
          DealerName: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealersDealerCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DealerCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(DealerDBModelsDealerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Files: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Files: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FilesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          CRC: Schema.String.annotate({
            description:
              'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
          }),
          ContentType: Schema.String.annotate({
            description: 'The type of file; sent as the content-type header.',
          }),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the file.' })),
          IsPublic: Schema.Boolean.annotate({
            description: 'Indicates whether this file is available to the public for download.',
          }),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Path: Schema.String.annotate({ description: 'The Path of the file.' }),
          Size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              }),
          ),
          State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
            description: "Indicates the state of this file. Must be 'Created' when created.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FilesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FilesIDFileContents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesIDFileContents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImageCategories: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategoriesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overridePublisherOrDate: Schema.optionalKey(Schema.Boolean),
          CRC: Schema.String.annotate({
            description: 'The Hash of the file (SHA256, HEX-encoded).',
          }),
          Categories: Schema.optionalKey(
            Schema.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema).annotate({
              description: 'The category of the file.',
            }),
          ),
          Date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date of the file.' }),
          ),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Height: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The height of the file.',
          }),
          Id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Id of the GlobalImage Metadata.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Publisher: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Publisher of the file.' }),
          ),
          Size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              }),
          ),
          State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
            description:
              "Indicates the state of this file. Must be 'Created' when created. Read Only.",
          }),
          ThumbnailCRC: Schema.String.annotate({
            description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).',
          }),
          ThumbnailSize: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              }),
          ),
          Width: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The width of the file.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImagesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          overridePublisherOrDate: Schema.optionalKey(Schema.Boolean),
          CRC: Schema.String.annotate({
            description: 'The Hash of the file (SHA256, HEX-encoded).',
          }),
          Categories: Schema.optionalKey(
            Schema.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema).annotate({
              description: 'The category of the file.',
            }),
          ),
          Date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date of the file.' }),
          ),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Height: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The height of the file.',
          }),
          Id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Id of the GlobalImage Metadata.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Publisher: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Publisher of the file.' }),
          ),
          Size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              }),
          ),
          State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
            description:
              "Indicates the state of this file. Must be 'Created' when created. Read Only.",
          }),
          ThumbnailCRC: Schema.String.annotate({
            description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).',
          }),
          ThumbnailSize: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              }),
          ),
          Width: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The width of the file.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GlobalImagesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImagesIDImageContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ID: Schema.String, isFullImage: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesIDImageContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ID: Schema.String, isFullImage: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Languages: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LanguagesLocaleID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ LocaleID: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LanguagesLocaleID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LocaleID: Schema.Number.check(Schema.isInt32()),
          Description: Schema.String.annotate({
            description: 'The description of the language (e.g. “English – United States”).',
          }),
          IsDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the API supports the language. Must be false when created. Read Only.',
            }),
          ),
          LocaleId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The Locale Id of the language.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2LanguagesLocaleID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ LocaleID: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2LicenseActivations: t.procedure
    .input(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema))
    .output(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2LicenseActivationsRegisterEDTLite: t.procedure
    .input(Schema.toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          LicenseVersion: Schema.String.annotate({ description: 'The license version to update' }),
          SystemInfo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Information about  the system being activated',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsIDConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          LicenseVersion: Schema.String.annotate({ description: 'The license version to confirm' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Licenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VoucherCode: Schema.optionalKey(Schema.String),
          DealerCode: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(Schema.Literals(['Active', 'Inactive', 'All'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsLicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LicensesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(DealerDBModelsLicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Logs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Logs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Message: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LogsID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIModelsLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Notifications: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          Attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
            }),
          ),
          Category: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
            }),
          ),
          Description: Schema.String.annotate({
            description: 'The description of the package type',
          }),
          Icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional.  The icon to use for the PackageType, in base 64',
            }),
          ),
          InventoryFrequency: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
            }),
          ),
          InventoryPackage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The inventory package used to determine what version of this package type is installed.',
            }),
          ),
          LocalizedDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The StringID used to localize the description of the PackageType',
            }),
          ),
          LocalizedName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The StringID used to localize the name of the PackageType',
            }),
          ),
          MaxDeltaPackages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of "chained" delta packages to use when updating the client',
            }),
          ),
          PackageTypeID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The package type id.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypesIdUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, userID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesIdUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, userID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypetoBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BundleID: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypetoBundles: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypetoBundles: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypetoBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BundleID: Schema.String, PackageTypeID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Packages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PackageTypeID: Schema.optionalKey(Schema.String),
          Version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Released: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Packages: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackagesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackagesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          Autorun: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Value is true if package should run automatically. Default value is false.',
            }),
          ),
          CRC: Schema.String.annotate({ description: 'The CRC used to validate the download.' }),
          Description: Schema.String.annotate({ description: 'The package description' }),
          LocalizedName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The StringID used to localize the name of the Package',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Notes about the package' }),
          ),
          PackageID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The package ID' }),
          ),
          PackageTypeID: Schema.String.annotate({
            description: 'The id of the package type this package belongs to.',
          }),
          PreviousVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
            }),
          ),
          ReleaseDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date the package was released' }),
          Released: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the package is released.  Default value is False.',
            }),
          ),
          RemoveOnSuccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True to remove the package after successful execution.  Default value is False.',
            }),
          ),
          Size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
              }),
          ),
          Switches: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The command line arguments for the package.  Default value is an empty string.',
            }),
          ),
          Url: Schema.String.annotate({ description: 'The Url to download the package from.' }),
          Version: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: 'The version.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackagesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Permissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Permissions: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsPermissionSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PermissionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(APIModelsPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PermissionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          DataDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of data to be provided with Role Authorization',
            }),
          ),
          DataRequired: Schema.Literals(['Yes', 'No', 'Optional']).annotate({
            description: 'Indicates if data is required or optional',
          }),
          Description: Schema.optionalKey(Schema.String),
          Id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The identifier of the permission.',
            }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the permission.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PermissionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(Schema.Literals(['Active', 'Completed', 'All'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPriorityPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PriorityPackages: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackagesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PriorityPackagesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Releases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          visible: Schema.optionalKey(Schema.Boolean),
          bundleID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Releases: t.procedure
    .input(Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReleasesReleaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ReleaseId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReleaseId: Schema.Number.check(Schema.isInt32()),
          BundleId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReleaseId: Schema.Number.check(Schema.isInt32()),
          BundleId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ReleasesReleaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          releaseId: Schema.Number.check(Schema.isInt32()),
          BuildDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Build Date' }),
          ),
          BundleIDs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of AUC Bundles associated with this Release.',
            }),
          ),
          ReleaseDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Release Date' }),
          ),
          ReleaseID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'Release ID' }),
          ),
          ReleaseNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Release Number' }),
          ),
          Visible: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Visible' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundleStatusSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BundleID: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundlesInUpdateGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          IncludeInactive: Schema.Boolean,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingClientInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsClientInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingCurrentPackagesInUpdateGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          SubscriptionTypeFilter: Schema.optionalKey(
            Schema.Literals(['RequiredOnly', 'Default', 'All']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetClient: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.optionalKey(Schema.String),
          UpdateGroupID: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingPackageStatusSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PackageID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingRegisteredClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
          ClientID: Schema.optionalKey(Schema.String),
          Tag: Schema.optionalKey(Schema.String),
          ReportResult: Schema.optionalKey(Schema.String),
          ReportResultIsValid: Schema.optionalKey(Schema.Boolean),
          ReportValue: Schema.optionalKey(Schema.String),
          LastCheckInBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          LastCheckInAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          OrderBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.String,
          bundleNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Roles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
          permissionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          permissionName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsRoleSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(APIModelsRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          Description: Schema.String.annotate({ description: 'Role description' }),
          Id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: "The role's identifier.",
            }),
          ),
          Name: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/),
          ).annotate({
            description:
              'The name of the role. Must be alpha-numeric strings separated by a period (.).',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          name: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(APIModelsRolePermissionChangeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(APIModelsRoleUserChangeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          modifiedAfterTimestamp: Schema.optionalKey(Schema.String),
          includeTranslations: Schema.optionalKey(Schema.Boolean),
          stringText: Schema.optionalKey(Schema.String),
          descriptionText: Schema.optionalKey(Schema.String),
          useFullText: Schema.optionalKey(Schema.Boolean),
          includeDeletedLanguages: Schema.optionalKey(Schema.Boolean),
          languageIds: Schema.optionalKey(Schema.String),
          stringIds: Schema.optionalKey(Schema.String),
          matchingTranslationsOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringDefinitionsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StringDefinitionsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitionsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          includeTranslations: Schema.optionalKey(Schema.Boolean),
          includeDeletedLanguages: Schema.optionalKey(Schema.Boolean),
          languageIds: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          modifiedAfterTimestamp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringTranslationSchema)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stringId: Schema.String,
          languageId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stringId: Schema.String,
          languageId: Schema.Number.check(Schema.isInt32()),
          AuthorId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The id of the user to last edit thie translation',
            }),
          ),
          LanguageId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The id of the language of the translation',
            }),
          ),
          State: Schema.optionalKey(
            Schema.Literals([
              'Original',
              'Requested',
              'Processing',
              'Processed',
              'Validated',
              'Invalidated',
              'RequestPending',
              'CreatePending',
            ]).annotate({ description: 'The state of the translation' }),
          ),
          StringId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the string that is translated' }),
          ),
          StringValue: Schema.String.annotate({ description: 'The translated string' }),
          Timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A value indicating the last modification of this translation. Read Only.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          keyNames: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationKeys: t.procedure
    .input(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeysID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationKeysID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          KeyName: Schema.String.annotate({
            description: 'The key name of the item. One example is tkODX_HWIKM14R01',
          }),
          StringID: Schema.String.annotate({ description: 'Foreign key to StringDefinitionID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationRequests: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.Number.check(Schema.isInt32()),
          doResendRequest: Schema.optionalKey(Schema.Boolean),
          ApprovalUserId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the user from which approval for the request is required',
            }),
          ),
          CCEmailAddresses: Schema.Array(Schema.String).annotate({
            description: 'Additional email addresses to CC on emails pertaining to the request',
          }),
          ChargeToAccount: Schema.String.annotate({
            description: 'The account to charge for the request',
          }),
          Deadline: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
          }),
          LocaleIds: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
            description: 'Locale IDs to which these strings are requested to be translated',
          }),
          Notes: Schema.String.annotate({
            description: 'Additional notes or comments about the request',
          }),
          QuestionsUserId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the user to which to address questions regarding the request',
            }),
          ),
          State: Schema.Literals(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']).annotate({
            description: 'The state of the request',
          }),
          SubmittedBy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the User that submitted the request',
            }),
          ),
          TranslatorEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address for the translator' }),
          ),
          TranslatorName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the translator' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsIdStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          TranslationSetID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the translation set to which this attribute belongs.',
            }),
          ),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TranslationSetAttributesID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          translationRequestID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          state: Schema.optionalKey(
            Schema.Literals([
              'OutForProcessing',
              'Processing',
              'PendingApproval',
              'OutForTranslation',
              'Cancelled',
              'Completed',
            ]),
          ),
          stringId: Schema.optionalKey(Schema.String),
          languageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeAttributes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          includeAttributes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          Attributes: Schema.optionalKey(
            Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema).annotate({
              description: 'Attributes of the Translation Set',
            }),
          ),
          FileIDs: Schema.Array(Schema.String).annotate({
            description:
              'IDs for files related to this translation set. For example, the original and processed files',
          }),
          Id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The id of the TranslationSet.',
            }),
          ),
          InDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Read Only. The date the translation set was returned.' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Notes on the TranslationSet' }),
          ),
          OutDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Read Only. The date the translation set was sent out.' }),
          ),
          State: Schema.Literals([
            'OutForProcessing',
            'Processing',
            'PendingApproval',
            'OutForTranslation',
            'Cancelled',
            'Completed',
          ]).annotate({ description: 'An enum indicating the state of the translation set' }),
          TranslationRequestID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Read Only. The Id of the TranslationRequest which generated this translation set.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          TranslationSetID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the translation set to which this attribute belongs.',
            }),
          ),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDSourceStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetStatisticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsIDStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(GlobalResourcesSharedModelsTranslationSetStringSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.optionalKey(Schema.String),
          UpdateGroupID: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String,
          UpdateGroupID: Schema.String,
          Active: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupClientRelationships: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ RelationshipID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RelationshipID: Schema.String,
          Active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The subscription status.  The status is active by default.',
            }),
          ),
          ClientID: Schema.String.annotate({
            description: 'Read Only after creation. The client id of the subscriber.',
          }),
          LastCheckin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ReadOnly. The timestamp of the last checkin.' }),
          ),
          UpdateGroupID: Schema.String.annotate({
            description: 'Read Only after creation. The update group to subscribe to.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
          PackageTypeID: Schema.optionalKey(Schema.String),
          ClientID: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ UpdateGroupSubscriptionID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupSubscriptionID: Schema.Number.check(Schema.isInt32()),
          ClientID: Schema.String.annotate({ description: 'The ClientID.' }),
          Include: Schema.Boolean.annotate({
            description: 'True to receive content of type indicated by PackageTypeID.',
          }),
          PackageTypeID: Schema.String.annotate({
            description: 'The PackageType to set subscription status for',
          }),
          UpdateGroupID: Schema.String.annotate({
            description: 'The Update Group this subscription is relevant for.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ UpdateGroupSubscriptionID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroups: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupsID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          Description: Schema.String.annotate({
            description: 'The description of the update group',
          }),
          InventoryFrequency: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
            }),
          ),
          InventoryPackage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Package ID of the package used for inventory',
            }),
          ),
          LocalizedDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The StringID used to localize the description of the update group',
            }),
          ),
          LocalizedName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The StringID used to localize the name of the update group',
            }),
          ),
          Priority: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          }),
          ReportField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            }),
          ),
          UpdateType: Schema.String.annotate({ description: 'The update type name' }),
          ValidatingField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            }),
          ),
          ValueToValidate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The value to validate the ValidationField against.',
            }),
          ),
          Version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupsIDBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          IncludeInactive: Schema.Boolean,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, userID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, userID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateSystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String,
          Preview: Schema.Boolean,
          RunAllInventories: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          contentDefinitionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserContentDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userContentDefinitionID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userContentDefinitionID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          hasRole: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsUserSchema))
    .output(Schema.toStandardSchemaV1(APIModelsUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(APIModelsUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersCurrent: t.procedure
    .input(Schema.toStandardSchemaV1(APIModelsUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrentPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Permission: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrentRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Role: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(APIModelsUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          ChangePassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Never Returned.  When changing a user's password, this field must contain the new password.",
            }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's email address" }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: "The user's name" })),
          Password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            }),
          ),
          UserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The user ID' }),
          ),
          Username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username used for authentication' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          Permission: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          Role: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(APIModelsUserRoleChangeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VoucherHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VoucherCode: Schema.optionalKey(Schema.String),
          ChangedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ChangedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Vouchers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.optionalKey(
            Schema.Literals(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
          ),
          DealerCode: Schema.optionalKey(Schema.String),
          LicenseTo: Schema.optionalKey(Schema.String),
          Purpose: Schema.optionalKey(Schema.String),
          OrderNumber: Schema.optionalKey(Schema.String),
          Email: Schema.optionalKey(Schema.String),
          ModifiedBy: Schema.optionalKey(Schema.String),
          CreatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          CreatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          PunchedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          PunchedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Punched: Schema.optionalKey(Schema.Boolean),
          ExpirationAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ExpirationBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Deleted: Schema.optionalKey(Schema.Literals(['NotDeleted', 'Deleted', 'All'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Vouchers: t.procedure
    .input(Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VoucherCode: Schema.String,
          Deleted: Schema.optionalKey(Schema.Literals(['NotDeleted', 'Deleted', 'All'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2VouchersVoucherCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VoucherCode: Schema.String,
          CreatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Read-Only. The date the voucher was created.' }),
          ),
          DealerCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
            }),
          ),
          Deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Read-Only. True if voucher has been deleted.',
            }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required for internal vouchers.' }),
          ),
          ExpirationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
            }),
          ),
          LicenseTo: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required for Internal Vouchers' }),
          ),
          ModifiedBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read-Only. The user that made the last modification to the voucher.',
            }),
          ),
          OrderNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
            }),
          ),
          Punched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if voucher has aleady been used.  False if the voucher has not been used.',
            }),
          ),
          PunchedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Read-Only. The date the voucher was punched.' }),
          ),
          Purpose: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
            }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['Commercial', 'Internal', 'Temporary', 'RightToRepair']).annotate({
              description: 'The type of voucher. Commercial is the default if not specified.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VouchersVoucherCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCodeVoucherHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VoucherCode: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          isIncludeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Activities: t.procedure
    .input(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityID: Schema.Number.check(Schema.isInt32()),
          isIncludeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivitiesActivityID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityID: Schema.Number.check(Schema.isInt32()),
          ActivityID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the activity',
            }),
          ),
          Deleted: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the activity' }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOParameterSchema).annotate({
              description: 'The parameters for this activity',
              readOnly: true,
            }),
          ),
          Steps: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOActivityStepSchema).annotate({
              description: 'The steps which are performed for this activity',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ActivitiesActivityID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ activityID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(
            Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivityRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ activityRunID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityRunID: Schema.Number.check(Schema.isInt32()),
          ActivityRunID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The identifier for the ActivityRun',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Read Only. The UTC date and time when the activity completed',
            }),
          ),
          JobActivityID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Read Only. The ID of the Job Activity that defines this activity run',
            }),
          ),
          JobRunID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Read Only. The ID of the JobRun under which this ActivityRun is executing',
            }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOParameterValueSchema).annotate({
              description:
                'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
              readOnly: true,
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Read Only. The UTC date and time when the activity started',
            }),
          ),
          Status: BuildSystemSharedDTOActivityRunStatusSchema,
          Steps: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOActivityStepSchema).annotate({
              description:
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ activityRunID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityRunID: Schema.Number.check(Schema.isInt32()),
          CurrentStep: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The activity step currently executing, indicated by numeric order',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate({
              description: 'The status of the ActivityRun',
            }),
          ),
          StepProgress: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The percent progress from the currently executing step.  This value shall be null if progress is not available',
            }),
          ),
          StepStatus: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status text from the currently executing step',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Agents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Agents: t.procedure
    .input(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsCurrentActivityRun: t.procedure
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsAgentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentID: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.Number.check(Schema.isInt32()),
          AgentID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of the Agent' }),
          ),
          KeepAliveInterval: Schema.Number.check(Schema.isInt32()).annotate({
            description: "The 'Heartbeat Interval' used by the Build Agent.",
          }),
          MachineName: Schema.String.annotate({
            description: 'The machine name of the computer the agent is running on',
          }),
          Status: BuildSystemSharedDTOAgentStatusSchema,
          StepConfigurations: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOStepConfigurationSchema).annotate({
              description: "The agent's step configurations",
              readOnly: true,
            }),
          ),
          UserID: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The UserID of the Agent',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgentsAgentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentID: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsAgentIDActivityRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentID: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDActivityRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.Number.check(Schema.isInt32()),
          ActivityRunID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The identifier for the ActivityRun',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Read Only. The UTC date and time when the activity completed',
            }),
          ),
          JobActivityID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Read Only. The ID of the Job Activity that defines this activity run',
            }),
          ),
          JobRunID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Read Only. The ID of the JobRun under which this ActivityRun is executing',
            }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOParameterValueSchema).annotate({
              description:
                'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
              readOnly: true,
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Read Only. The UTC date and time when the activity started',
            }),
          ),
          Status: BuildSystemSharedDTOActivityRunStatusSchema,
          Steps: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOActivityStepSchema).annotate({
              description:
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.Number.check(Schema.isInt32()),
          LastStatusUpdate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'ReadOnly. The UTC date and time of the last status update',
            }),
          ),
          Online: Schema.Boolean.annotate({ description: 'Indicates if the agent is online' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeActivityRunDetails: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2JobRuns: t.procedure
    .input(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRunsJobRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobRunID: Schema.Number.check(Schema.isInt32()),
          includeActivityRunDetails: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobRunsJobRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobRunID: Schema.Number.check(Schema.isInt32()),
          ActivityRuns: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOActivityRunSchema).annotate({
              description: 'The activity runs belonging to this JobRun',
              readOnly: true,
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The UTC date and time when the job completed' }),
          ),
          JobID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of the job that defines the run',
            }),
          ),
          JobRunID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The ID of this JobRun',
            }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOParameterValueSchema).annotate({
              description: 'The parameters used for this run of the job',
              readOnly: true,
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The UTC date and time when the job started' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate({
              description: 'The status of this JobRun',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobRunsJobRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobRunID: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Jobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          isIncludeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Jobs: t.procedure
    .input(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobsJobID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobID: Schema.Number.check(Schema.isInt32()),
          isIncludeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobsJobID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobID: Schema.Number.check(Schema.isInt32()),
          Activities: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOJobActivitySchema).annotate({
              description: 'The activities which are performed for the job',
              readOnly: true,
            }),
          ),
          Deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if the job has been deleted.' }),
          ),
          JobID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the job' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the job' })),
          Parameters: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOParameterSchema).annotate({
              description: 'The parameters for the job',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobsJobID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobID: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Steps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOStepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Steps: t.procedure
    .input(Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StepsStepID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepID: Schema.Number.check(Schema.isInt32()),
          isIncludeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StepsStepID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepID: Schema.Number.check(Schema.isInt32()),
          ConfigRequired: Schema.Boolean.annotate({
            description:
              'Indicates if the step requires configuration values to be provided by the build agent',
          }),
          Deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Read Only.  Indicates if the record is deleted.',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the step to be presented to a user',
            }),
          ),
          ImplementationID: Schema.String.annotate({
            description:
              'The implementation ID used to lookup the step implementation when it is executed',
          }),
          Name: Schema.String.annotate({ description: 'The name of the step' }),
          Parameters: Schema.optionalKey(
            Schema.Array(BuildSystemSharedDTOParameterSchema).annotate({
              description: 'The parameters for this step',
              readOnly: true,
            }),
          ),
          StepID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the step' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
