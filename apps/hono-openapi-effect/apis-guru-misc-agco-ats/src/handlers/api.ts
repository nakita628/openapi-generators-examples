import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
  APIModelsUserRoleChangeSchema,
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
  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  AuthorizationCodesSharedModelsCategorySchema,
  AuthorizationCodesSharedModelsCodeValidationModelSchema,
  AuthorizationCodesSharedModelsParameterSchema,
  AuthorizationCodesSharedModelsValidationFieldSchema,
  BuildSystemSharedDTOActivitySchema,
  BuildSystemSharedDTOActivityRunSchema,
  BuildSystemSharedDTOActivityRunStatusSchema,
  BuildSystemSharedDTOAgentSchema,
  BuildSystemSharedDTOAgentStatusSchema,
  BuildSystemSharedDTOJobSchema,
  BuildSystemSharedDTOJobRunSchema,
  BuildSystemSharedDTOParameterSchema,
  BuildSystemSharedDTOParameterMappingSchema,
  BuildSystemSharedDTOParameterValueSchema,
  BuildSystemSharedDTOStepSchema,
  BuildSystemSharedInterfacesIJobRunSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ContentSubmissionSharedBusinessEntitiesReleaseSchema,
  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  DealerDBModelsDealerSchema,
  DealerDBModelsEDTLiteRegistrationSchema,
  DealerDBModelsLicenseSchema,
  DealerDBModelsLicenseActivationSchema,
  DealerDBModelsLicenseActivationConfirmSchema,
  DealerDBModelsLicenseActivationCreateSchema,
  DealerDBModelsLicenseActivationUpdateSchema,
  DealerDBModelsVoucherSchema,
  GlobalResourcesSharedModelsFileDownloadSchema,
  GlobalResourcesSharedModelsGlobalImageSchema,
  GlobalResourcesSharedModelsGlobalImageCategorySchema,
  GlobalResourcesSharedModelsLanguageSchema,
  GlobalResourcesSharedModelsStringDefinitionSchema,
  GlobalResourcesSharedModelsStringTranslationSchema,
  GlobalResourcesSharedModelsTranslationRequestSchema,
  GlobalResourcesSharedModelsTranslationSetSchema,
  GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
  GlobalResourcesSharedModelsTranslationSetStringSchema,
  OASSupportSharedModelsTranslationKeySchema,
  SystemObjectSchema,
  UpdateSystemModelsAttributeValueSchema,
  UpdateSystemModelsBundleSchema,
  UpdateSystemModelsCheckinResultSchema,
  UpdateSystemModelsClientSchema,
  UpdateSystemModelsClientInfoSchema,
  UpdateSystemModelsPackageSchema,
  UpdateSystemModelsPackageReportSchema,
  UpdateSystemModelsPackageStatusSummarySchema,
  UpdateSystemModelsPackageTypeSchema,
  UpdateSystemModelsPackageTypeIDtoBundleSchema,
  UpdateSystemModelsPriorityPackageSchema,
  UpdateSystemModelsUpdateGroupSchema,
  UpdateSystemModelsUpdateGroupClientRelationshipSchema,
  UpdateSystemModelsUpdateGroupSubscriptionSchema,
  UpdateSystemModelsUpdateMetricsDataSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/AftermarketServices/Certificates',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetCerts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['AftermarketServices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/ECUs/:serialNumber',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_PutECU',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Activate or Deactivate an ECU, or Report an ECU as Damaged.',
      tags: ['AftermarketServices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
    validator('form', Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetEngineIQACodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get injector codes given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_PutIQACodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Report the IQA codes used by an engine',
      tags: ['AftermarketServices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/ProductionData',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetProductionData',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AGCOPowerServicesModelsProductionDataSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AGCOPowerServicesModelsProductionDataSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AGCOPowerServicesModelsProductionDataSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AGCOPowerServicesModelsProductionDataSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get production calibration data for given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Hello',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetConnectionStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Check whether there is connectivity to AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/UserStatuses',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_GetUserStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Retrieve the status of an EDT Kit Registration with AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voucherCode: Schema.String, dealerCode: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/UserStatuses',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AftermarketServices_UpdateUserStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the status of an EDT Kit Registration with AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    validator('json', Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
    validator('form', Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthenticatedUsers/:UserID/Tokens',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Authentication_PutManageTokens',
      responses: { '204': { description: 'No Content' } },
      summary: 'Manage API tokens.',
      tags: ['Authentication'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(APIModelsTokenOptionsSchema)),
    validator('form', Schema.toStandardSchemaV1(APIModelsTokenOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Authentication',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Authentication_Default',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsAuthenticatedUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsAuthenticatedUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsAuthenticatedUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsAuthenticatedUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Authenticate a user.',
      tags: ['Authentication'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsCredentialsSchema)),
    validator('form', Schema.toStandardSchemaV1(APIModelsCredentialsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Authentication/IsAlive',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Authentication_IsAlive',
      responses: { '204': { description: 'No Content' } },
      summary: 'Acknowledges the connection to the API',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Authentication/RequestPasswordReset',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Authentication_RequestPasswordReset',
      responses: { '204': { description: 'No Content' } },
      summary: 'Request a password reset.',
      tags: ['Authentication'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsPasswordResetRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(APIModelsPasswordResetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Authentication/ResetPasword',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Authentication_ResetPasword',
      responses: { '204': { description: 'No Content' } },
      summary: 'Reset a password',
      tags: ['Authentication'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsPasswordResetSchema)),
    validator('form', Schema.toStandardSchemaV1(APIModelsPasswordResetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCategories',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization categories.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          definitionID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCategories',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('json', Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    validator('form', Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCategories/Users',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_GetUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Returns a report of access that users have to Authorization Categories.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userIDs: Schema.optionalKey(Schema.String),
          categoryIDs: Schema.optionalKey(Schema.String),
          includeCategories: Schema.optionalKey(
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
          includeUsers: Schema.optionalKey(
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
          userSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthorizationCategories/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Put',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    validator('form', Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_AddUser',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a category that a user can see.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCategories_RemoveUser',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes a category a user could see.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions',
    describeRoute({
      deprecated: false,
      description:
        'Additional searches: validationFields[Name]=true and dataFields[Name]=true. These can be used to search for authorization code definitions that have the specified data or validation fields.',
      operationId: 'AuthorizationCodeDefinitions_GetAuthorizationCodeDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization code definitions.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
          createdByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          deletedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeDeleted: Schema.optionalKey(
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
          categoryID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCodeDefinitions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_PostAuthorizationCodeDefinition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an authorization code definition.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthorizationID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value used for securing codes generated.' }),
          ),
          CreatedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    DigitsPrecision: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                        }),
                    ),
                    MaxExponent: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                        }),
                    ),
                    MaxValue: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        }),
                    ),
                    MinExponent: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                        }),
                    ),
                    MinValue: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        }),
                    ),
                    Name: Schema.String.annotate({ description: 'The name of the field.' }),
                    ScaleFactor: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                        }),
                    ),
                    Signed: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            "Indicates whether this value is signed. Required only by the 'Float' data type.",
                        }),
                    ),
                    Type: Schema.Literals([
                      'Boolean',
                      'Decimal',
                      'Float',
                      'VariableLengthByteArray',
                    ]).annotate({ description: 'The type of this data field.' }),
                  }),
                ),
              ),
            ).annotate({
              description:
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
            }),
          ),
          DeletedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
              }),
          ),
          DurationAmount: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.String.check(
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
              .annotate({
                description:
                  'Indicates whether this definition is enabled. True if generating codes is disabled.',
              }),
          ),
          Name: Schema.String.annotate({
            description: 'The name of the authorization code definition. May not be updated.',
          }),
          RandomLength: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
              }),
          ),
          ValidationFields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AuthorizationCodesSharedModelsValidationFieldSchema)),
            ).annotate({
              description:
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
            }),
          ),
        }).annotate({
          description:
            'Represents the model used to define how a type of authorization code is generated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_AddCategoryToDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a category to an authorizationCodeDefintion.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String, categoryID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_RemoveCategoryFromDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes the category from the authorization code definition.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String, categoryID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an authorization code definition by its ID',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_PutAuthorizationCodeDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization code definition',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthorizationID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value used for securing codes generated.' }),
          ),
          CreatedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    DigitsPrecision: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                        }),
                    ),
                    MaxExponent: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                        }),
                    ),
                    MaxValue: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        }),
                    ),
                    MinExponent: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                        }),
                    ),
                    MinValue: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        }),
                    ),
                    Name: Schema.String.annotate({ description: 'The name of the field.' }),
                    ScaleFactor: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                        }),
                    ),
                    Signed: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            "Indicates whether this value is signed. Required only by the 'Float' data type.",
                        }),
                    ),
                    Type: Schema.Literals([
                      'Boolean',
                      'Decimal',
                      'Float',
                      'VariableLengthByteArray',
                    ]).annotate({ description: 'The type of this data field.' }),
                  }),
                ),
              ),
            ).annotate({
              description:
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
            }),
          ),
          DeletedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
              }),
          ),
          DurationAmount: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.String.check(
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
              .annotate({
                description:
                  'Indicates whether this definition is enabled. True if generating codes is disabled.',
              }),
          ),
          Name: Schema.String.annotate({
            description: 'The name of the authorization code definition. May not be updated.',
          }),
          RandomLength: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
              }),
          ),
          ValidationFields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AuthorizationCodesSharedModelsValidationFieldSchema)),
            ).annotate({
              description:
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
            }),
          ),
        }).annotate({
          description:
            'Represents the model used to define how a type of authorization code is generated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodeDefinitions_DeleteAuthorizationCodeDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Disable an authorization code definition',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes',
    describeRoute({
      deprecated: false,
      description:
        'Additional searches: validationParameters[Name]=Value and dataParameters[Name]=Value. These can be used to search for authorization codes that have been generated using specified values for data or validation parameters.',
      operationId: 'AuthorizationCodes_GetAuthorizationCodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization codes.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          definitionID: Schema.optionalKey(Schema.String),
          createdByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          deletedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeDeleted: Schema.optionalKey(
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
    '/api/v2/AuthorizationCodes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_PostAuthorizationCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Generates an authorization code using the provided definition and parameters.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code to enter to unlock a feature. Read only.',
            }),
          ),
          CreatedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AuthorizationCodesSharedModelsParameterSchema)),
            ).annotate({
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier for the authorization code. Read only.' }),
          ),
          IsDeleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Indicates whether this code is deleted.' }),
          ),
          ValidationParameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AuthorizationCodesSharedModelsParameterSchema)),
            ).annotate({
              description:
                'The parameters and values used to validate this authorization code. May not be updated.',
            }),
          ),
        }).annotate({
          description:
            'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_GetAuthorizationCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an authorization code by its ID.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthorizationCodes/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_PutAuthorizationCode',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code to enter to unlock a feature. Read only.',
            }),
          ),
          CreatedByUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AuthorizationCodesSharedModelsParameterSchema)),
            ).annotate({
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier for the authorization code. Read only.' }),
          ),
          IsDeleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Indicates whether this code is deleted.' }),
          ),
          ValidationParameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AuthorizationCodesSharedModelsParameterSchema)),
            ).annotate({
              description:
                'The parameters and values used to validate this authorization code. May not be updated.',
            }),
          ),
        }).annotate({
          description:
            'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCodes/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_DeleteAuthorizationCode',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Hide an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes/:id/ContactInformation',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_GetContactInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get contact information for an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes/:id/Validate',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationCodes_ValidateAuthorizationCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationContactInformation',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationContactInformation_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get contact information for authorization codes.',
      tags: ['AuthorizationContactInformation'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationContactInformation',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'AuthorizationContactInformation_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add contact information for authorization code.',
      tags: ['AuthorizationContactInformation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthorizationCodeID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description: 'AuthorizationCode ID that the contact information ties into.',
            }),
          Code: Schema.optionalKey(
            Schema.String.annotate({ description: 'The authorization code. Read Only.' }),
          ),
          Contact: Schema.String.annotate({
            description:
              'Name of contact requesting an authorization code. Minimum length of 3 characters.',
          }),
          CreatedBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user that created this code. Read Only.',
            }),
          ),
          CreatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date the authorization code was created.' }),
          ),
          DealerCode: Schema.String.annotate({
            description:
              'Dealer code that relates to the dealership. Minimum length of 3 characters.',
          }),
          Dealership: Schema.String.annotate({
            description: 'Name of dealership. Minimum length of 3 characters.',
          }),
          DefinitionName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the definition used for generating this authorization code. Read Only.',
            }),
          ),
          Email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of contact.' })),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'ID of authorizationContactInformation' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional notes used for internal use.' }),
          ),
          Phone: Schema.String.annotate({ description: 'Phone number of contact.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Brands',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Brands_Brands',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets a list of Brands.',
      tags: ['Brands'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Bundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Bundles_GetBundles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the list of bundles.',
      tags: ['Bundles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
          Active: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          BundleNumber: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Bundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Bundles_PostBundle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Bundle to the Update System.',
      tags: ['Bundles'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Active: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Default Value: false. During the creation of the Bundle, this field must be false.',
              }),
          ),
          BundleID: Schema.optionalKey(Schema.String.annotate({ description: 'Read-Only.' })),
          BundleNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The bundle number' }),
          Description: Schema.String.annotate({ description: 'The Bundle description.' }),
          UpdateGroupID: Schema.String.annotate({
            description: 'The update group this bundle belongs to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Bundles/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Bundles_GetBundle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Bundle by ID.',
      tags: ['Bundles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Bundles/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Bundles_PutBundle',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Bundle in the Update System.',
      tags: ['Bundles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Active: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Default Value: false. During the creation of the Bundle, this field must be false.',
              }),
          ),
          BundleID: Schema.optionalKey(Schema.String.annotate({ description: 'Read-Only.' })),
          BundleNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The bundle number' }),
          Description: Schema.String.annotate({ description: 'The Bundle description.' }),
          UpdateGroupID: Schema.String.annotate({
            description: 'The update group this bundle belongs to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Bundles/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Bundles_DeleteBundle',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Bundle.',
      tags: ['Bundles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Clients_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsClientSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsClientSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a List of Clients in the Update System.',
      tags: ['Clients'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tag: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ClientID/CachedFiles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateSystem_GetCachedFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of Cached Files installed on the client Machine.',
      tags: ['UpdateSystem'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Expired: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ClientID/PackageReports',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageReports_Default',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the package reports for a client.',
      tags: ['PackageReports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Submit a package report',
      tags: ['PackageReports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageReportSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(UpdateSystemModelsAttributeValueSchema)),
                      ),
                    ),
                    category: Schema.String.annotate({ description: 'The category name' }),
                  }),
                ),
              ),
            ).annotate({ description: "The package report's categories." }),
          ),
          PackageDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The package description' }),
          ),
          PackageID: Schema.optionalKey(Schema.String.annotate({ description: 'The PackageID.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageReports_Batch',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Submit a batch of package reports',
      tags: ['PackageReports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Categories: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          Values: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(UpdateSystemModelsAttributeValueSchema)),
                            ),
                          ),
                          category: Schema.String.annotate({ description: 'The category name' }),
                        }),
                      ),
                    ),
                  ).annotate({ description: "The package report's categories." }),
                ),
                PackageDescription: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Read Only. The package description' }),
                ),
                PackageID: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The PackageID.' }),
                ),
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Client in the Update System.',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Clients/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Clients_Put',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Client.',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
    validator('form', Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ID/AvailableUpdateGroupSubscriptions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Clients_GetAvailableSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a Client's Available Update Group Subscriptions",
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ID/UpdateGroupSubscriptions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Clients_GetSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a Client's Current Update Group Subscriptions",
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentDefinitionAttributes/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_PutContentDefinitionAttributes',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ContentDefinitionID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'The ID of the content definition to which this attribute belongs.',
                    }),
                ),
                ID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The ID of this attribute.' }),
                ),
                Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                  description: 'The name of this Attribute.',
                }),
                Value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of this Attribute' }),
                ),
              }).annotate({
                description: 'An attribute of a definition of the content for submission',
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentDefinitionAttributes/:contentDefinitionAttributeID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_PutContentDefinitionAttributeAsync',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Attribute for a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionAttributeID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the content definition to which this attribute belongs.',
              }),
          ),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this attribute.' }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }).annotate({ description: 'An attribute of a definition of the content for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ContentDefinitionAttributes/:contentDefinitionAttributeID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_DeleteContentDefinitionAttribute',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an Attribute from a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionAttributeID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentDefinitions',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of ContentDefinitions. When successful, the response is a PagedResponse of ContentDefinitions.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_GetContentDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentDefinitions',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeAttributes: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          typeID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          packageTypeID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentDefinitions',
    describeRoute({
      deprecated: false,
      description:
        'Creates a ContentDefinition.  The body of the POST is the ContentDefinition to create.\r\n            The ContentDefinitionID will be assigned on creation of the Job.  When successful, the response\r\n            is the JobID.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_PostContentDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ContentDefinitionID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The ID of the content definition to which this attribute belongs.',
                        }),
                    ),
                    ID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this attribute.' }),
                    ),
                    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                      description: 'The name of this Attribute.',
                    }),
                    Value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The value of this Attribute' }),
                    ),
                  }).annotate({
                    description: 'An attribute of a definition of the content for submission',
                  }),
                ),
              ),
            ).annotate({ description: 'Attributes of this ContentDefinition' }),
          ),
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this content definition.' }),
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
              .check(Schema.isInt32())
              .annotate({ description: 'The type of content.' }),
          ),
        }).annotate({ description: 'The definition of the content for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    describeRoute({
      deprecated: false,
      description:
        'Gets a ContentDefinition by ID. When successful, the response is the requested ContentDefinition.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_GetContentDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a ContentDefinition by ID',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ includeAttributes: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    describeRoute({
      deprecated: false,
      description:
        'Updates a ContentDefinition.  The body of the PUT is the updated ContentDefinition.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentDefinitions_PutContentDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ContentDefinitionID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The ID of the content definition to which this attribute belongs.',
                        }),
                    ),
                    ID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this attribute.' }),
                    ),
                    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                      description: 'The name of this Attribute.',
                    }),
                    Value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The value of this Attribute' }),
                    ),
                  }).annotate({
                    description: 'An attribute of a definition of the content for submission',
                  }),
                ),
              ),
            ).annotate({ description: 'Attributes of this ContentDefinition' }),
          ),
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this content definition.' }),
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
              .check(Schema.isInt32())
              .annotate({ description: 'The type of content.' }),
          ),
        }).annotate({ description: 'The definition of the content for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes an ContentDefinition. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'ContentDefinitions_DeleteContentDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_GetContentDefinitionAttributes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Attributes for a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_PostContentDefinitionAttribute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Attribute to a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the content definition to which this attribute belongs.',
              }),
          ),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this attribute.' }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }).annotate({ description: 'An attribute of a definition of the content for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentDefinitions_PostContentDefinitionAttributes',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ContentDefinitionID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'The ID of the content definition to which this attribute belongs.',
                    }),
                ),
                ID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The ID of this attribute.' }),
                ),
                Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                  description: 'The name of this Attribute.',
                }),
                Value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of this Attribute' }),
                ),
              }).annotate({
                description: 'An attribute of a definition of the content for submission',
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentReleases',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of ContentReleaseVersion. When successful, the response is a PagedResponse of ContentReleaseVersion.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentRelease_GetContentReleaseVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          deleted: Schema.optionalKey(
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
          releaseID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          contentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          version: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentReleases',
    describeRoute({
      deprecated: false,
      description:
        'Creates a ContentReleaseVersion.  The body of the POST is the ContentReleaseVersion to create.\r\n            The ContentReleaseId will be assigned on creation of the Job.  When successful, the response\r\n            is the contentReleaseId.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentRelease_PostContentRelease',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'ContentDefinitionID' }),
          ),
          ContentReleaseID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'ContentReleaseID' }),
          ),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'deleted flag' }),
          ),
          PublisherUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'PublisherUser ID' }),
          ),
          ReleaseID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'rele4ase Id' }),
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
              .check(Schema.isInt32())
              .annotate({ description: 'version' }),
          ),
        }).annotate({ description: 'ContentReleaseVersion class' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentReleases/:ContentReleaseId',
    describeRoute({
      deprecated: false,
      description:
        'Gets a ContentReleaseVersion by ID. When successful, the response is the requested ContentReleaseVersion.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Content Release Version by ID',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentReleaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentReleases/:ContentReleaseId',
    describeRoute({
      deprecated: false,
      description:
        'Updates a ContentReleaseVersion.  The body of the PUT is the updated ContentReleaseVersion.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentRelease_PutContentDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentReleaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'ContentDefinitionID' }),
          ),
          ContentReleaseID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'ContentReleaseID' }),
          ),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'deleted flag' }),
          ),
          PublisherUserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'PublisherUser ID' }),
          ),
          ReleaseID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'rele4ase Id' }),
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
              .check(Schema.isInt32())
              .annotate({ description: 'version' }),
          ),
        }).annotate({ description: 'ContentReleaseVersion class' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ContentReleases/:ContentReleaseId',
    describeRoute({
      deprecated: false,
      description:
        'Deletes an ContentReleaseVersion. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'ContentRelease_DeleteContentReleaseVersionn',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentReleaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissionAttributes/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_PutContentSubmissionAttributes',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ContentSubmissionID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'The ID of the content submission to which this attribute belongs.',
                    }),
                ),
                ID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The ID of this attribute.' }),
                ),
                Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                  description: 'The name of this Attribute.',
                }),
                Value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of this Attribute' }),
                ),
              }).annotate({ description: 'The definition of the content for submission' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissionAttributes/:contentSubmissionAttributeID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_PutContentSubmissionAttributeAsync',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Attribute for a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionAttributeID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentSubmissionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the content submission to which this attribute belongs.',
              }),
          ),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this attribute.' }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }).annotate({ description: 'The definition of the content for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ContentSubmissionAttributes/:contentSubmissionAttributeID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_DeleteContentSubmissionAttribute',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an Attribute from a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionAttributeID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentSubmissionTypes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_GetContentSubmissionTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Returns available Content Submission Types.',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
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
    '/api/v2/ContentSubmissionTypes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_PostContentSubmissionType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttributeTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            }),
          ),
          BuildDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.String.check(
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
              .annotate({
                description: 'Indicates whether this submission type is available to be used',
              }),
          ),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the Content Submission Type' }),
          ),
          InventoryPackageID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Inventory Package from which to read the version of the package installed.',
            }),
          ),
          JobID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
        }).annotate({ description: 'A type of content available for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentSubmissionTypes/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_GetContentSubmissionType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Retrieves a Content Submission Type by its ID.',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissionTypes/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_PutContentSubmissionType',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttributeTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            }),
          ),
          BuildDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
            Schema.String.check(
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
              .annotate({
                description: 'Indicates whether this submission type is available to be used',
              }),
          ),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the Content Submission Type' }),
          ),
          InventoryPackageID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Inventory Package from which to read the version of the package installed.',
            }),
          ),
          JobID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
        }).annotate({ description: 'A type of content available for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ContentSubmissionTypes/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissionTypes_DeleteContentSubmissionType',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Remove a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentSubmissions',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of ContentSubmissions. When successful, the response is a PagedResponse of ContentSubmissions. Additional searches: attributes[Name]=Value. This can be used to search for submissions that have the specified values for attributes. Beginning and ending wildcard (*) supported for value.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_GetContentSubmissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentSubmissions',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          contentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeAttributes: Schema.optionalKey(Schema.String),
          releaseID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          typeID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          version: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeDefinition: Schema.optionalKey(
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
    '/api/v2/ContentSubmissions',
    describeRoute({
      deprecated: false,
      description:
        'Creates a ContentSubmission.  The body of the POST is the ContentSubmission to create.\r\n            The ContentSubmissionID will be assigned on creation of the Job.  When successful, the response\r\n            is the ContentSubmissionID.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_PostContentSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ContentSubmissionID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The ID of the content submission to which this attribute belongs.',
                        }),
                    ),
                    ID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this attribute.' }),
                    ),
                    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                      description: 'The name of this Attribute.',
                    }),
                    Value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The value of this Attribute' }),
                    ),
                  }).annotate({ description: 'The definition of the content for submission' }),
                ),
              ),
            ).annotate({ description: 'Attributes of this ContentSubmission' }),
          ),
          BuildID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
              }),
          ),
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the Content Definition.' }),
          ),
          ContentSubmissionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this Content Submission.' }),
          ),
          Definition: Schema.optionalKey(
            Schema.Struct({
              Attributes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        ContentDefinitionID: Schema.optionalKey(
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
                            .check(Schema.isInt32())
                            .annotate({
                              description:
                                'The ID of the content definition to which this attribute belongs.',
                            }),
                        ),
                        ID: Schema.optionalKey(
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
                            .check(Schema.isInt32())
                            .annotate({ description: 'The ID of this attribute.' }),
                        ),
                        Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                          description: 'The name of this Attribute.',
                        }),
                        Value: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The value of this Attribute' }),
                        ),
                      }).annotate({
                        description: 'An attribute of a definition of the content for submission',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Attributes of this ContentDefinition' }),
              ),
              ContentDefinitionID: Schema.optionalKey(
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
                  .check(Schema.isInt32())
                  .annotate({ description: 'The ID of this content definition.' }),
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
                  .check(Schema.isInt32())
                  .annotate({ description: 'The type of content.' }),
              ),
            }).annotate({ description: 'The definition of the content for submission' }),
          ),
          JobRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({ description: 'Read Only. The ID of the user who submitted the content' }),
          ),
          Version: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
              }),
          ),
        }).annotate({ description: 'A content submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    describeRoute({
      deprecated: false,
      description:
        'Gets a ContentSubmission by ID. When successful, the response is the requested ContentSubmission.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_GetContentSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a ContentSubmission by ID',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ includeAttributes: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    describeRoute({
      deprecated: false,
      description:
        'Updates a ContentSubmission.  The body of the PUT is the updated ContentSubmission.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ContentSubmissions_PutContentSubmission',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ContentSubmissionID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The ID of the content submission to which this attribute belongs.',
                        }),
                    ),
                    ID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this attribute.' }),
                    ),
                    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                      description: 'The name of this Attribute.',
                    }),
                    Value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The value of this Attribute' }),
                    ),
                  }).annotate({ description: 'The definition of the content for submission' }),
                ),
              ),
            ).annotate({ description: 'Attributes of this ContentSubmission' }),
          ),
          BuildID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
              }),
          ),
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the Content Definition.' }),
          ),
          ContentSubmissionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this Content Submission.' }),
          ),
          Definition: Schema.optionalKey(
            Schema.Struct({
              Attributes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        ContentDefinitionID: Schema.optionalKey(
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
                            .check(Schema.isInt32())
                            .annotate({
                              description:
                                'The ID of the content definition to which this attribute belongs.',
                            }),
                        ),
                        ID: Schema.optionalKey(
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
                            .check(Schema.isInt32())
                            .annotate({ description: 'The ID of this attribute.' }),
                        ),
                        Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                          description: 'The name of this Attribute.',
                        }),
                        Value: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The value of this Attribute' }),
                        ),
                      }).annotate({
                        description: 'An attribute of a definition of the content for submission',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Attributes of this ContentDefinition' }),
              ),
              ContentDefinitionID: Schema.optionalKey(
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
                  .check(Schema.isInt32())
                  .annotate({ description: 'The ID of this content definition.' }),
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
                  .check(Schema.isInt32())
                  .annotate({ description: 'The type of content.' }),
              ),
            }).annotate({ description: 'The definition of the content for submission' }),
          ),
          JobRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({ description: 'Read Only. The ID of the user who submitted the content' }),
          ),
          Version: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
              }),
          ),
        }).annotate({ description: 'A content submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes an ContentSubmission. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'ContentSubmissions_DeleteContentSubmission',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_GetContentSubmissionAttributes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Attributes for a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_PostContentSubmissionAttribute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Attribute to a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentSubmissionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the content submission to which this attribute belongs.',
              }),
          ),
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this attribute.' }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }).annotate({ description: 'The definition of the content for submission' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_PostContentSubmissionAttributes',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ContentSubmissionID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'The ID of the content submission to which this attribute belongs.',
                    }),
                ),
                ID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The ID of this attribute.' }),
                ),
                Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                  description: 'The name of this Attribute.',
                }),
                Value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of this Attribute' }),
                ),
              }).annotate({ description: 'The definition of the content for submission' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Status',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'ContentSubmissions_GetContentSubmissionStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the status of a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentSubmissionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeActivityRunDetails: Schema.optionalKey(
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
  .get(
    '/api/v2/DealerByCountry',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'DealerByCountry_GetCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a total count of dealers per country',
      tags: ['DealerByCountry'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Dealers',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Dealers_GetDealers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealerSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealerSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of dealers.',
      tags: ['Dealers'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Brand: Schema.optionalKey(Schema.String),
          ShippingCountry: Schema.optionalKey(Schema.String),
          DealerName: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Dealers/:DealerCode',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Dealers_GetDealerbyDealerCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsDealerSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsDealerSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsDealerSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsDealerSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Lookup a dealer using a dealer code.',
      tags: ['Dealers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ DealerCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Files',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Files_GetFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of file metadata.',
      tags: ['Files'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Files',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Files_PostFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Create the metadata for a file before uploading. The State of the File should be 'Created'.",
      tags: ['Files'],
    }),
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CRC: Schema.String.annotate({
            description:
              'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
          }),
          ContentType: Schema.String.annotate({
            description: 'The type of file; sent as the content-type header.',
          }),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the file.' })),
          IsPublic: Schema.String.check(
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
            .annotate({
              description: 'Indicates whether this file is available to the public for download.',
            }),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Path: Schema.String.annotate({ description: 'The Path of the file.' }),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            }),
          ),
          State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
            description: "Indicates the state of this file. Must be 'Created' when created.",
          }),
        }).annotate({ description: 'A language used for string translations.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Files/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Files_GetFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a file's metadata.",
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Files/:ID',
    describeRoute({
      deprecated: false,
      description:
        "Update the metadata for a file. Size may not be modified by the client. \r\n                Set status to 'Available' to publish a file. The file must be uploaded.\r\n                Set status to 'Created' to reset a file's contents and re-upload. \r\n                A file may only be 'Removed' by the DELETE method.",
      operationId: 'Files_PutFile',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the metadata for a file. Size may not be modified by the client.',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CRC: Schema.String.annotate({
            description:
              'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
          }),
          ContentType: Schema.String.annotate({
            description: 'The type of file; sent as the content-type header.',
          }),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the file.' })),
          IsPublic: Schema.String.check(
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
            .annotate({
              description: 'Indicates whether this file is available to the public for download.',
            }),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Path: Schema.String.annotate({ description: 'The Path of the file.' }),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            }),
          ),
          State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
            description: "Indicates the state of this file. Must be 'Created' when created.",
          }),
        }).annotate({ description: 'A language used for string translations.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Files/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Files_DeleteFile',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Mark a file as 'Removed'. Disables download of the file and hides metadata from GET all method",
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Files/:ID/FileContents',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Files_GetFileContents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Download the contents of a file. The current State of the File should be 'Available'.",
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Files/:ID/FileContents',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Files_PutFileContents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Upload the contents of a file. The current State of the File should be 'Created'.",
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImageCategories',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImageCategories_GetFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of file metadata.',
      tags: ['GlobalImageCategories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/GlobalImageCategories',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImageCategories_PostFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Create the metadata for a file before uploading. The State should be 'Created'.",
      tags: ['GlobalImageCategories'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImageCategories/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImageCategories_GetFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a file's metadata.",
      tags: ['GlobalImageCategories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_GetGlobalImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of GlobalImage.',
      tags: ['GlobalImages'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          includeDeleted: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/GlobalImages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_PostGlobalImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Create the metadata for a GlobalImage before uploading. The State should be 'Created'.",
      tags: ['GlobalImages'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overridePublisherOrDate: Schema.optionalKey(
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
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CRC: Schema.String.annotate({
            description: 'The Hash of the file (SHA256, HEX-encoded).',
          }),
          Categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema)),
            ).annotate({ description: 'The category of the file.' }),
          ),
          Date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date of the file.' }),
          ),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The height of the file.' }),
          Id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Id of the GlobalImage Metadata.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Publisher: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Publisher of the file.' }),
          ),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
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
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            }),
          ),
          Width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The width of the file.' }),
        }).annotate({ description: 'An image from the Global Image library.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_GetGlobalImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a GlobalImage's metadata.",
      tags: ['GlobalImages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/GlobalImages/:ID',
    describeRoute({
      deprecated: false,
      description:
        "Update the metadata for an image. Size may not be modified by the client. \r\n                Set status to 'Available' to publish an image. Both the image and thumbnail must be uploaded.\r\n                Set status to 'Created' to reset an image's contents and re-upload. \r\n                A file may only be 'Removed' by the DELETE method.",
      operationId: 'GlobalImages_PutGlobalImage',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the metadata for an image.',
      tags: ['GlobalImages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overridePublisherOrDate: Schema.optionalKey(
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
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CRC: Schema.String.annotate({
            description: 'The Hash of the file (SHA256, HEX-encoded).',
          }),
          Categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema)),
            ).annotate({ description: 'The category of the file.' }),
          ),
          Date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date of the file.' }),
          ),
          Description: Schema.String.annotate({ description: 'The description of the file.' }),
          Height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The height of the file.' }),
          Id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Id of the GlobalImage Metadata.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the file when downloaded.' }),
          Publisher: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Publisher of the file.' }),
          ),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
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
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            }),
          ),
          Width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The width of the file.' }),
        }).annotate({ description: 'An image from the Global Image library.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/GlobalImages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_DeleteFile',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Mark a file as 'Removed'. Disables download of the image and hides metadata from GET all method",
      tags: ['GlobalImages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImages/:ID/ImageContents',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'GlobalImages_GetGlobalImageContents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Download the contents of a GlobalImage. The current State of the GlobalImage should be 'Available'.",
      tags: ['GlobalImages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isFullImage: Schema.optionalKey(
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
    '/api/v2/GlobalImages/:ID/ImageContents',
    describeRoute({
      deprecated: false,
      description:
        "Both the image and thumbnail must be uploaded.\r\n                Set isFullImage = 'True' for Full Image, isFullImage = 'False' for Thumbnail",
      operationId: 'GlobalImages_PutGlobalImageContents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Upload the contents of a GlobalImage. The current State of the File for the GlobalImage should be 'Created'.",
      tags: ['GlobalImages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isFullImage: Schema.optionalKey(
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
  .get(
    '/api/v2/Languages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Languages_GetLanguages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get a list of the languages for which translations are supported. Returns a PagedResponse of Language objects.',
      tags: ['Languages'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeDeleted: Schema.optionalKey(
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
    '/api/v2/Languages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Languages_CreateLanguage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Add a Language to support for translations. Accepts a Language object. Returns the Id of the created object.',
      tags: ['Languages'],
    }),
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.String.annotate({
            description: 'The description of the language (e.g. “English – United States”).',
          }),
          IsDeleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Indicates whether the API supports the language. Must be false when created. Read Only.',
              }),
          ),
          LocaleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The Locale Id of the language.' }),
        }).annotate({ description: 'A language used for string translations.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Languages/:LocaleID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Languages_GetLanguage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a language by its id. Returns a Language object',
      tags: ['Languages'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LocaleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Languages/:LocaleID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Languages_UpdateLanguage',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a language’s description. Accepts a Language object.',
      tags: ['Languages'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LocaleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.String.annotate({
            description: 'The description of the language (e.g. “English – United States”).',
          }),
          IsDeleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Indicates whether the API supports the language. Must be false when created. Read Only.',
              }),
          ),
          LocaleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The Locale Id of the language.' }),
        }).annotate({ description: 'A language used for string translations.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Languages/:LocaleID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Languages_DeleteLanguage',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Remove a Language from those supported for translations. Marks language as deleted.',
      tags: ['Languages'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LocaleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/LicenseActivations',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a license activation.',
      tags: ['LicenseActivations'],
    }),
    validator('json', Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema)),
    validator('form', Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/LicenseActivations/RegisterEDTLite',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_PostRegisterEDTLite',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Register an EDT Lite with the Server',
      tags: ['LicenseActivations'],
    }),
    validator('json', Schema.toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema)),
    validator('form', Schema.toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/LicenseActivations/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a license activiation.',
      tags: ['LicenseActivations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationUpdateSchema)),
    validator('form', Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/LicenseActivations/:ID/Confirm',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'LicenseActivations_PutConfirm',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Confirm that the client has applied the updated license.',
      tags: ['LicenseActivations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationConfirmSchema)),
    validator('form', Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationConfirmSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Licenses',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Licenses_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsLicenseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsLicenseSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets a list of licenses with the specified criteria.',
      tags: ['Licenses'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VoucherCode: Schema.optionalKey(Schema.String),
          DealerCode: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(Schema.Literals(['Active', 'Inactive', 'All'])),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Licenses/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsLicenseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a license.',
      tags: ['Licenses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Logs',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Logs_GetLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsLogSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsLogSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the API System logs, most recent first.',
      tags: ['Logs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Logs',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Logs_PostLog',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Log entry',
      tags: ['Logs'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ Message: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Logs/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Logs_GetLog',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsLogSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsLogSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsLogSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsLogSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a log by ID',
      tags: ['Logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Notifications',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Notifications_PostMail',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Sends an email message.',
      tags: ['Notifications'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsNotificationSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CC_Addresses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          IsBodyHtml: Schema.String.check(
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
          MessageBody: Schema.String,
          Subject: Schema.String,
          To_Addresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/PackageTypes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get all of the Package Types.',
      tags: ['PackageTypes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/PackageTypes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The maximum number of "chained" delta packages to use when updating the client',
              }),
          ),
          PackageTypeID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The package type id.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/PackageTypes/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/PackageTypes/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Put',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The maximum number of "chained" delta packages to use when updating the client',
              }),
          ),
          PackageTypeID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The package type id.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/PackageTypes/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/PackageTypes/:id/Users/:userID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_AddPackageTypeUser',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a package type that a user can see.',
      tags: ['PackageTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/PackageTypes/:id/Users/:userID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypes_RemovePackageTypeUser',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes a package type a user could see.',
      tags: ['PackageTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/PackageTypetoBundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get all of the Package Type to Bundle Relationships.',
      tags: ['PackageTypetoBundles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BundleID: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/PackageTypetoBundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Put',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Package Type ID to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BundleID: Schema.String.annotate({
            description: 'The bundle to include the package in.',
          }),
          PackageTypeID: Schema.String.annotate({
            description: 'The package type id of the package to include',
          }),
          PackageVersion: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The package version of the package to include' }),
          Priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .annotate({
              description:
                'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
            }),
          SubscriptionType: Schema.optionalKey(
            Schema.Literals(['Required', 'IncludeByDefault', 'ExcludeByDefault']).annotate({
              description:
                'Optional. The type of subscription supported.  The default subscription type is Required.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/PackageTypetoBundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Post',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a new Package Type ID to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BundleID: Schema.String.annotate({
            description: 'The bundle to include the package in.',
          }),
          PackageTypeID: Schema.String.annotate({
            description: 'The package type id of the package to include',
          }),
          PackageVersion: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The package version of the package to include' }),
          Priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .annotate({
              description:
                'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
            }),
          SubscriptionType: Schema.optionalKey(
            Schema.Literals(['Required', 'IncludeByDefault', 'ExcludeByDefault']).annotate({
              description:
                'Optional. The type of subscription supported.  The default subscription type is Required.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/PackageTypetoBundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PackageTypetoBundles_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package Type to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ BundleID: Schema.String, PackageTypeID: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Packages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Packages_GetPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'List Packages.',
      tags: ['Packages'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          PackageTypeID: Schema.optionalKey(Schema.String),
          Version: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          Released: Schema.optionalKey(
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
    '/api/v2/Packages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Packages_PostPackage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Package to the Update System.',
      tags: ['Packages'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Autorun: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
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
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({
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
            Schema.String.check(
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
              .annotate({
                description: 'True if the package is released.  Default value is False.',
              }),
          ),
          RemoveOnSuccess: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'True to remove the package after successful execution.  Default value is False.',
              }),
          ),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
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
          Version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ description: 'The version.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Packages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Packages_GetPackage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Find a Package.',
      tags: ['Packages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Packages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Packages_PutPackage',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Packge to the Update System.',
      tags: ['Packages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Autorun: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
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
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({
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
            Schema.String.check(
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
              .annotate({
                description: 'True if the package is released.  Default value is False.',
              }),
          ),
          RemoveOnSuccess: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'True to remove the package after successful execution.  Default value is False.',
              }),
          ),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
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
          Version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ description: 'The version.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Packages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Packages_DeletePackage',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package.',
      tags: ['Packages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Permissions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Permissions_GetPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Permissions',
      tags: ['Permissions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Permissions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Permissions_PostPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Adds a Permission',
      tags: ['Permissions'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsPermissionSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier of the permission.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the permission.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Permissions/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Permissions_GetPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsPermissionSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsPermissionSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsPermissionSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsPermissionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Permission',
      tags: ['Permissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Permissions/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Permissions_PutPermission',
      responses: { '204': { description: 'No Content' } },
      summary: 'Updates a Permission',
      tags: ['Permissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(APIModelsPermissionSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier of the permission.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the permission.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Permissions/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Permissions_DeletePermission',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a Permission',
      tags: ['Permissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/PriorityPackages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_GetPriorityPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of Priority Packages by Client.',
      tags: ['PriorityPackages'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(Schema.Literals(['Active', 'Completed', 'All'])),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/PriorityPackages',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_PostPriorityPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Priority Package for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Autorun: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
              }),
          ),
          CRC: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read Only. From the package specified by package ID.',
            }),
          ),
          ClientID: Schema.String.annotate({
            description: 'The ID of the client to receive the priority package',
          }),
          Description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read Only. From the package specified by package ID.',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read Only. From the package specified by package ID.',
            }),
          ),
          PackageID: Schema.String.annotate({
            description: 'The ID of the package to push as a priority package.',
          }),
          PackageTypeID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read Only. From the package specified by package ID.',
            }),
          ),
          PreviousVersion: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          PriorityPackageID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Read Only. The ID of the priority package.' }),
          ),
          ReleaseDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Read Only. From the package specified by package ID.\r\n            The date the package was released',
            }),
          ),
          Released: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          RemoveOnSuccess: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          Size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          Switches: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The command line arguments for the priority package.  Default value is an empty string.',
            }),
          ),
          TimeStamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Read Only. The timestamp of the priority package.' }),
          ),
          Url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Read Only. From the package specified by package ID.',
            }),
          ),
          Version: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'Read Only. From the package specified by package ID.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/PriorityPackages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_GetPriorityPackage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Priority Packages for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/PriorityPackages/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'PriorityPackages_DeletePriorityPackages',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Priority Package for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Releases',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of Release. When successful, the response is a PagedResponse of Release.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_GetReleases',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Release',
      tags: ['Release'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          visible: Schema.optionalKey(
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
          bundleID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Releases',
    describeRoute({
      deprecated: false,
      description:
        'Creates a Release.  The body of the POST is the Release to create.\r\n            The ReleaseId will be assigned on creation of the Job.  When successful, the response\r\n            is the Release Id.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_PostRelease',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Release',
      tags: ['Release'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BuildDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Build Date' }),
          ),
          BundleIDs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'IDs of AUC Bundles associated with this Release.' }),
          ),
          ReleaseDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Release Date' }),
          ),
          ReleaseID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'Release ID' }),
          ),
          ReleaseNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Release Number' }),
          ),
          Visible: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Visible' }),
          ),
        }).annotate({ description: 'Release class' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Releases/:ReleaseId',
    describeRoute({
      deprecated: false,
      description:
        'Gets a Release by ID. When successful, the response is the requested Release.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_GetRelease',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a  Release by ID',
      tags: ['Release'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReleaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Releases/:ReleaseId/Bundle/:BundleId',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Release_PostReleaseBundle',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Associates the release with a bundle.',
      tags: ['Release'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReleaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          BundleId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Releases/:ReleaseId/Bundle/:BundleId',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Release_DeleteReleaseBundle',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes the association between a release and a bundle.',
      tags: ['Release'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReleaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          BundleId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Releases/:releaseId',
    describeRoute({
      deprecated: false,
      description:
        'Updates a Release.  The body of the PUT is the updated Release.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Release_PutContentDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Release',
      tags: ['Release'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          releaseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BuildDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Build Date' }),
          ),
          BundleIDs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'IDs of AUC Bundles associated with this Release.' }),
          ),
          ReleaseDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Release Date' }),
          ),
          ReleaseID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'Release ID' }),
          ),
          ReleaseNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Release Number' }),
          ),
          Visible: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Visible' }),
          ),
        }).annotate({ description: 'Release class' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/BundleStatusSummary',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_BundleStatusSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a summary of all Packages in a Bundle',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BundleID: Schema.String,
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/BundlesInUpdateGroup',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_BundlesInUpdateGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of bundles for UpdateGroup.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          IncludeInactive: Schema.String.check(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/ClientInfo',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_ClientInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Client Information',
      tags: ['Reporting'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/CurrentPackagesInUpdateGroup',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_CurrentPackagesInUpdateGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageSchema)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the current packages for an update group.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String,
          SubscriptionTypeFilter: Schema.optionalKey(
            Schema.Literals(['RequiredOnly', 'Default', 'All']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/GetClient',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_GetClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Client in the Update System.',
      tags: ['Reporting'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/GetSubscriptions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_GetSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of current Client Subscriptions.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.optionalKey(Schema.String),
          UpdateGroupID: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/PackageStatusSummary',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_PackageStatusSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a summary report for a Specific Package',
      tags: ['Reporting'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ PackageID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/RegisteredClients',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_RegisteredClients',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of subscribed clients',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
          ClientID: Schema.optionalKey(Schema.String),
          Tag: Schema.optionalKey(Schema.String),
          ReportResult: Schema.optionalKey(Schema.String),
          ReportResultIsValid: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/UpdateGroups',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_UpdateGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get a list of Update Groups.  Update Groups are used by the client to register for a specific type of update.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/UpdateMetrics',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Reporting_UpdateMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get data for pie charts in UpdateMetrics.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.String,
          bundleNumber: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Roles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_GetRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Roles',
      tags: ['Roles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
          permissionID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          permissionName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Roles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_PostRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Adds a User Role',
      tags: ['Roles'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsRoleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.String.annotate({ description: 'Role description' }),
          Id: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: "The role's identifier." }),
          ),
          Name: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/),
          ).annotate({
            description:
              'The name of the role. Must be alpha-numeric strings separated by a period (.).',
          }),
        }).annotate({ description: 'Defines an API Role' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Roles/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_GetRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsRoleSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsRoleSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsRoleSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsRoleSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a User Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Roles/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_PutRole',
      responses: { '204': { description: 'No Content' } },
      summary: 'Updates a User Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(APIModelsRoleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.String.annotate({ description: 'Role description' }),
          Id: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: "The role's identifier." }),
          ),
          Name: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/),
          ).annotate({
            description:
              'The name of the role. Must be alpha-numeric strings separated by a period (.).',
          }),
        }).annotate({ description: 'Defines an API Role' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Roles/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_DeleteRole',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a User Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Roles/:id/Permissions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_GetRolePermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get the Permissions for a Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Roles/:id/Permissions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Roles_PutRolePermissions',
      responses: { '204': { description: 'No Content' } },
      summary: 'Manage the Permissions for a Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(APIModelsRolePermissionChangeSchema))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(APIModelsRolePermissionChangeSchema)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Roles/:id/Users',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get all user's in a role",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Roles/:id/Users',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Update a Role's users",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(APIModelsRoleUserChangeSchema))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Action: Schema.Literals(['Grant', 'Revoke']).annotate({
                  description: 'The action to take with the user',
                }),
                Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'The Id of the User' }),
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/StringDefinitions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_GetDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Definitions.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          modifiedAfterTimestamp: Schema.optionalKey(Schema.String),
          includeTranslations: Schema.optionalKey(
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
          stringText: Schema.optionalKey(Schema.String),
          descriptionText: Schema.optionalKey(Schema.String),
          useFullText: Schema.optionalKey(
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
          includeDeletedLanguages: Schema.optionalKey(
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
          languageIds: Schema.optionalKey(Schema.String),
          stringIds: Schema.optionalKey(Schema.String),
          matchingTranslationsOnly: Schema.optionalKey(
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
    '/api/v2/StringDefinitions/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_UpdateDefinitions',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Update StringDefinition objects. Accepts an array of StringDefinition objects. This endpoint will add StringDefinitionChange objects to the database. The DescriptionForTranslator may not be modified after a String is submitted for translation.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                DescriptionForTranslator: Schema.String.annotate({
                  description: 'The description of the string to be translated.',
                }),
                DoNotTranslate: Schema.optionalKey(
                  Schema.String.check(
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
                    .annotate({
                      description: 'True if the string should not be translated. False by default.',
                    }),
                ),
                Id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The identifier for the string. Read Only.',
                  }),
                ),
                ParameterCount: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The number of parameters expected for the string.' }),
                ),
                Timestamp: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A value indicating the last modification of this string. Read Only.',
                  }),
                ),
                Translations: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          AuthorId: Schema.optionalKey(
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
                              .check(Schema.isInt32())
                              .annotate({
                                description: 'The id of the user to last edit thie translation',
                              }),
                          ),
                          LanguageId: Schema.optionalKey(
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
                              .check(Schema.isInt32())
                              .annotate({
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
                            Schema.String.annotate({
                              description: 'The id of the string that is translated',
                            }),
                          ),
                          StringValue: Schema.String.annotate({
                            description: 'The translated string',
                          }),
                          Timestamp: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A value indicating the last modification of this translation. Read Only.',
                            }),
                          ),
                        }).annotate({
                          description: 'A translation of a string in a specific language',
                        }),
                      ),
                    ),
                  ).annotate({ description: 'Translations for the string.' }),
                ),
              }).annotate({ description: 'The definition of a string to be translated' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/StringDefinitions/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_PostDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Create StringDefinition object. The originating translation must be provided. Accepts an array of StringDefinition objects. Returns nothing.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                DescriptionForTranslator: Schema.String.annotate({
                  description: 'The description of the string to be translated.',
                }),
                DoNotTranslate: Schema.optionalKey(
                  Schema.String.check(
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
                    .annotate({
                      description: 'True if the string should not be translated. False by default.',
                    }),
                ),
                Id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The identifier for the string. Read Only.',
                  }),
                ),
                ParameterCount: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The number of parameters expected for the string.' }),
                ),
                Timestamp: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A value indicating the last modification of this string. Read Only.',
                  }),
                ),
                Translations: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          AuthorId: Schema.optionalKey(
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
                              .check(Schema.isInt32())
                              .annotate({
                                description: 'The id of the user to last edit thie translation',
                              }),
                          ),
                          LanguageId: Schema.optionalKey(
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
                              .check(Schema.isInt32())
                              .annotate({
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
                            Schema.String.annotate({
                              description: 'The id of the string that is translated',
                            }),
                          ),
                          StringValue: Schema.String.annotate({
                            description: 'The translated string',
                          }),
                          Timestamp: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A value indicating the last modification of this translation. Read Only.',
                            }),
                          ),
                        }).annotate({
                          description: 'A translation of a string in a specific language',
                        }),
                      ),
                    ),
                  ).annotate({ description: 'Translations for the string.' }),
                ),
              }).annotate({ description: 'The definition of a string to be translated' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/StringDefinitions/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringDefinitions_GetDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Definitions.',
      tags: ['StringDefinitions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeTranslations: Schema.optionalKey(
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
          includeDeletedLanguages: Schema.optionalKey(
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
          languageIds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/StringTranslations',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_GetTranslations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Translations.',
      tags: ['StringTranslations'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          modifiedAfterTimestamp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/StringTranslations/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_UpdateTranslations',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update corrections to string translations',
      tags: ['StringTranslations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringTranslationSchema)),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                AuthorId: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The id of the user to last edit thie translation' }),
                ),
                LanguageId: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The id of the language of the translation' }),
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
                  Schema.String.annotate({
                    description: 'The id of the string that is translated',
                  }),
                ),
                StringValue: Schema.String.annotate({ description: 'The translated string' }),
                Timestamp: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A value indicating the last modification of this translation. Read Only.',
                  }),
                ),
              }).annotate({ description: 'A translation of a string in a specific language' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/StringTranslations/:stringId/:languageId',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_GetTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a single translation based upon stringId and languageId',
      tags: ['StringTranslations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stringId: Schema.String,
          languageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/StringTranslations/:stringId/:languageId',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'StringTranslations_UpdateTranslation',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a string value or a state for a string translation.',
      tags: ['StringTranslations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stringId: Schema.String,
          languageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthorId: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The id of the user to last edit thie translation' }),
          ),
          LanguageId: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The id of the language of the translation' }),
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
        }).annotate({ description: 'A translation of a string in a specific language' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationKeys',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'TranslationKeys_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of TranslationKeys.',
      tags: ['TranslationKeys'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          keyNames: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/TranslationKeys',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationKeys_CreateTranslationKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a translationKey object.',
      tags: ['TranslationKeys'],
    }),
    validator('json', Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier for the translationKey. Read Only.' }),
          ),
          KeyName: Schema.String.annotate({
            description: 'The key name of the item. One example is tkODX_HWIKM14R01',
          }),
          StringID: Schema.String.annotate({ description: 'Foreign key to StringDefinitionID' }),
        }).annotate({
          description:
            'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationKeys/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationKeys_GetTranslationKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get TranslationKey by ID',
      tags: ['TranslationKeys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationKeys/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationKeys_UpdateTranslationKey',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the StringID of the translationKey object.',
      tags: ['TranslationKeys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier for the translationKey. Read Only.' }),
          ),
          KeyName: Schema.String.annotate({
            description: 'The key name of the item. One example is tkODX_HWIKM14R01',
          }),
          StringID: Schema.String.annotate({ description: 'Foreign key to StringDefinitionID' }),
        }).annotate({
          description:
            'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationRequests',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_GetTranslationRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get all TranslationRequest objects. Returns a PagedResponse of TranslationRequest objects with their language ids and string ids.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/TranslationRequests',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_CreateTranslationRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Create a translation request. Accepts a TranslationRequest object. Returns the Id of the created object. The state of the TranslationRequest must be ‘NotSubmitted’.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApprovalUserId: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the user from which approval for the request is required',
              }),
          ),
          CCEmailAddresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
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
          Id: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the request' }),
          ),
          LocaleIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt32()),
              ),
            ),
          ).annotate({
            description: 'Locale IDs to which these strings are requested to be translated',
          }),
          Notes: Schema.String.annotate({
            description: 'Additional notes or comments about the request',
          }),
          QuestionsUserId: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The ID of the user to which to address questions regarding the request',
              }),
          ),
          State: Schema.Literals(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']).annotate({
            description: 'The state of the request',
          }),
          SubmittedBy: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the User that submitted the request' }),
          ),
          TranslatorEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address for the translator' }),
          ),
          TranslatorName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the translator' }),
          ),
        }).annotate({
          description: 'A request to translate specified strings into specified locales',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationRequests/:Id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_GetTranslationRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get a TranslationRequest object by id. Returns TranslationRequest object with its language ids and string ids.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationRequests/:Id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_UpdateTranslationRequest',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a TranslationRequest object by id. Accepts a TranslationRequest object.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doResendRequest: Schema.optionalKey(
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
    validator(
      'json',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApprovalUserId: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the user from which approval for the request is required',
              }),
          ),
          CCEmailAddresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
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
          Id: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the request' }),
          ),
          LocaleIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt32()),
              ),
            ),
          ).annotate({
            description: 'Locale IDs to which these strings are requested to be translated',
          }),
          Notes: Schema.String.annotate({
            description: 'Additional notes or comments about the request',
          }),
          QuestionsUserId: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The ID of the user to which to address questions regarding the request',
              }),
          ),
          State: Schema.Literals(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']).annotate({
            description: 'The state of the request',
          }),
          SubmittedBy: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the User that submitted the request' }),
          ),
          TranslatorEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address for the translator' }),
          ),
          TranslatorName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the translator' }),
          ),
        }).annotate({
          description: 'A request to translate specified strings into specified locales',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationRequests/:Id/Strings',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationRequests_UpdateTranslationRequestStrings',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSetAttributes/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSetAttributes',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The ID of this attribute.' }),
                ),
                Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                  description: 'The name of this Attribute.',
                }),
                TranslationSetID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description: 'The ID of the translation set to which this attribute belongs.',
                    }),
                ),
                Value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of this Attribute' }),
                ),
              }).annotate({ description: 'An attribute of a' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSetAttributes/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSetAttribute',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this attribute.' }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          TranslationSetID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the translation set to which this attribute belongs.',
              }),
          ),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }).annotate({ description: 'An attribute of a' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/TranslationSetAttributes/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_DeleteTranslationSetAttribute',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a set of TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationSets',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get a PagedResponse of TranslationSet objects. Related TranslationSetStrings are NOT returned',
      tags: ['TranslationSets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          translationRequestID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
          languageId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeAttributes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationSets/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get a TranslationSet object by its id. Related TranslationSetStrings are NOT returned.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ includeAttributes: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSets/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSet',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Update a Translation Set. Accepts a TranslationSet object. Only the state property may be updated.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this attribute.' }),
                    ),
                    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                      description: 'The name of this Attribute.',
                    }),
                    TranslationSetID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The ID of the translation set to which this attribute belongs.',
                        }),
                    ),
                    Value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The value of this Attribute' }),
                    ),
                  }).annotate({ description: 'An attribute of a' }),
                ),
              ),
            ).annotate({ description: 'Attributes of the Translation Set' }),
          ),
          FileIDs: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'IDs for files related to this translation set. For example, the original and processed files',
          }),
          Id: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The id of the TranslationSet.' }),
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Read Only. The Id of the TranslationRequest which generated this translation set.',
              }),
          ),
        }).annotate({ description: 'A set of strings submitted for translation' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationSets/:ID/Attributes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSetAttributes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a PagedResponse of TranslationSetAttribute objects',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/TranslationSets/:ID/Attributes',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_PostTranslationSetAttribute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this attribute.' }),
          ),
          Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
            description: 'The name of this Attribute.',
          }),
          TranslationSetID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The ID of the translation set to which this attribute belongs.',
              }),
          ),
          Value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value of this Attribute' }),
          ),
        }).annotate({ description: 'An attribute of a' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/TranslationSets/:ID/Attributes/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_PostTranslationSetAttributes',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({ description: 'The ID of this attribute.' }),
                ),
                Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
                  description: 'The name of this Attribute.',
                }),
                TranslationSetID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description: 'The ID of the translation set to which this attribute belongs.',
                    }),
                ),
                Value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of this Attribute' }),
                ),
              }).annotate({ description: 'An attribute of a' }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationSets/:ID/SourceStrings',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetSourceStrings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets the information needed to translate a string in a translation set',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationSets/:ID/Statistics',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetStatistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Gets the statistics for translation sets such as the language ids and count of string definitions.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/TranslationSets/:ID/Strings',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_GetTranslationSetStrings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a PagedResponse of TranslationSetString objects',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSets/:ID/Strings',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'TranslationSets_UpdateTranslationSetStrings',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(GlobalResourcesSharedModelsTranslationSetStringSchema),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                LanguageID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description: 'The ID of the language into which to translate the string',
                  }),
                StringID: Schema.String.annotate({
                  description: 'The Id of the string translation that has been requested',
                }),
                StringValue: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The string value returned from the translator',
                  }),
                ),
                TranslationSetId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'The id of the TranslationSet' }),
              }).annotate({
                description:
                  'The resulting translation in a translation set.  is the  to which the string will be translated.',
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroupClientRelationships',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_GetSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of current Client Subscriptions.',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.optionalKey(Schema.String),
          UpdateGroupID: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          Active: Schema.optionalKey(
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
    '/api/v2/UpdateGroupClientRelationships',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_PutSubscriptionByClientIDUpdateGroupID',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'DEPRECATED. Set client subscription status for an update group.',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String,
          UpdateGroupID: Schema.String,
          Active: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UpdateGroupClientRelationships',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_PostSubscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a subscription',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Active: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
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
          RelationshipID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
            }),
          ),
          UpdateGroupID: Schema.String.annotate({
            description: 'Read Only after creation. The update group to subscribe to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_GetSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a subscription by RelationshipID',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ RelationshipID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupClientRelationships_PutSubscription',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Updates a Subscription',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ RelationshipID: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Active: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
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
          RelationshipID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
            }),
          ),
          UpdateGroupID: Schema.String.annotate({
            description: 'Read Only after creation. The update group to subscribe to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroupSubscriptions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_GetUpdateGroupSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Update Group Subscriptions',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupID: Schema.optionalKey(Schema.String),
          PackageTypeID: Schema.optionalKey(Schema.String),
          ClientID: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UpdateGroupSubscriptions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PostUpdateGroupSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String.annotate({ description: 'The ClientID.' }),
          Include: Schema.String.check(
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
            .annotate({
              description: 'True to receive content of type indicated by PackageTypeID.',
            }),
          PackageTypeID: Schema.String.annotate({
            description: 'The PackageType to set subscription status for',
          }),
          UpdateGroupID: Schema.String.annotate({
            description: 'The Update Group this subscription is relevant for.',
          }),
          UpdateGroupSubscriptionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroupSubscriptions/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PutUpdateGroupSubscriptions',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ClientID: Schema.String.annotate({ description: 'The ClientID.' }),
                Include: Schema.String.check(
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
                  .annotate({
                    description: 'True to receive content of type indicated by PackageTypeID.',
                  }),
                PackageTypeID: Schema.String.annotate({
                  description: 'The PackageType to set subscription status for',
                }),
                UpdateGroupID: Schema.String.annotate({
                  description: 'The Update Group this subscription is relevant for.',
                }),
                UpdateGroupSubscriptionID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
                    }),
                ),
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UpdateGroupSubscriptions/Batch',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PostUpdateGroupSubscriptions',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                ClientID: Schema.String.annotate({ description: 'The ClientID.' }),
                Include: Schema.String.check(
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
                  .annotate({
                    description: 'True to receive content of type indicated by PackageTypeID.',
                  }),
                PackageTypeID: Schema.String.annotate({
                  description: 'The PackageType to set subscription status for',
                }),
                UpdateGroupID: Schema.String.annotate({
                  description: 'The Update Group this subscription is relevant for.',
                }),
                UpdateGroupSubscriptionID: Schema.optionalKey(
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
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
                    }),
                ),
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_GetUpdateGroupSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupSubscriptionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_PutUpdateGroupSubscription',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupSubscriptionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String.annotate({ description: 'The ClientID.' }),
          Include: Schema.String.check(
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
            .annotate({
              description: 'True to receive content of type indicated by PackageTypeID.',
            }),
          PackageTypeID: Schema.String.annotate({
            description: 'The PackageType to set subscription status for',
          }),
          UpdateGroupID: Schema.String.annotate({
            description: 'The Update Group this subscription is relevant for.',
          }),
          UpdateGroupSubscriptionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroupSubscriptions_DeleteUpdateGroupSubscription',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UpdateGroupSubscriptionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroups',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Get a list of Update Groups.  Update Groups are used by the client to register for a specific type of update.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UpdateGroups',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Add a new Update Group.  The report field is a string that has a dot based request for a specific piece of submitted data.',
      tags: ['UpdateGroups'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.String.annotate({
            description: 'The description of the update group',
          }),
          ID: Schema.optionalKey(Schema.String),
          InventoryFrequency: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
          Priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .annotate({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroups/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Update Group by ID.',
      tags: ['UpdateGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroups/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Put',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Modify an Update Group.',
      tags: ['UpdateGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.String.annotate({
            description: 'The description of the update group',
          }),
          ID: Schema.optionalKey(Schema.String),
          InventoryFrequency: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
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
          Priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .annotate({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/UpdateGroups/:ID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Update Group.',
      tags: ['UpdateGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateGroups/:ID/Bundles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_GetUpdateGroupBundles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of bundles for UpdateGroup.',
      tags: ['UpdateGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IncludeInactive: Schema.String.check(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UpdateGroups/:id/Users/:userID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_AddUpdateGroupUser',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an updateGroup that a user can see.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/UpdateGroups/:id/Users/:userID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateGroups_RemoveUpdateGroupUser',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes an update group a user could see.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UpdateSystem',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UpdateSystem_GetCheckin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Checks the Client ID into the Update System.',
      tags: ['UpdateSystem'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientID: Schema.String,
          Preview: Schema.String.check(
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
          RunAllInventories: Schema.optionalKey(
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
  .get(
    '/api/v2/UserContentDefinitions',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of UserContentDefinitions. When successful, the response is a PagedResponse of UserContentDefinitions.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'UserContentDefinitions_GetUserContentDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get UserContentDefinitions',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          contentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UserContentDefinitions',
    describeRoute({
      deprecated: false,
      description:
        'Creates a UserContentDefinition.  The body of the POST is the UserContentDefinition to create.\r\n            The UserContentDefinitionID will be assigned on creation of the Job.  When successful, the response\r\n            is the UserContentDefinitionID.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'UserContentDefinitions_PostUserContentDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a UserContentDefinition',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the ContentDefinition.' }),
          ),
          UserContentDefinitionID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'Read Only. The ID of the User to ContentDefinition relationship.',
              }),
          ),
          UserID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the user.' }),
          ),
        }).annotate({
          description: 'Relationship indicating that a User can manage submissions for the Content',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/UserContentDefinitions/:userContentDefinitionID',
    describeRoute({
      deprecated: false,
      description:
        'Gets a UserContentDefinition by ID. When successful, the response is the requested UserContentDefinition.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'UserContentDefinitions_GetUserContentDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a UserContentDefinition by ID',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userContentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/UserContentDefinitions/:userContentDefinitionID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes an UserContentDefinition. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'UserContentDefinitions_DeleteUserContentDefinition',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a UserContentDefinition',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userContentDefinitionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Users_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get users',
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          hasRole: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Users',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Users_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The user ID' }),
          ),
          Username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username used for authentication' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users/Current',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Users_GetCurrentUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the current user',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Users/Current',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Users_PutCurrentUser',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(APIModelsUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The user ID' }),
          ),
          Username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username used for authentication' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users/Current/Permissions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's permissions",
      tags: ['UserPermissions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Permission: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users/Current/Roles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetCurrentUserRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets the current user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Role: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a specific user',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Users/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Users_Put',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(APIModelsUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The user ID' }),
          ),
          Username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username used for authentication' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Users/:id',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Users_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users/:id/Permissions',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's permissions",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Permission: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Users/:id/Roles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_GetRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Role: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Users/:id/Roles',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'UserPermissions_Put',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Update a user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(APIModelsUserRoleChangeSchema))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(APIModelsUserRoleChangeSchema)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/VoucherHistory',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'VoucherHistory_GetVoucherHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets voucher history data',
      tags: ['VoucherHistory'],
    }),
    validator(
      'query',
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Vouchers',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of vouchers',
      tags: ['Vouchers'],
    }),
    validator(
      'query',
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
          Punched: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Vouchers',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a voucher',
      tags: ['Vouchers'],
    }),
    validator('json', Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            Schema.String.check(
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
              .annotate({ description: 'Read-Only. True if voucher has been deleted.' }),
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
            Schema.String.check(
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
              .annotate({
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
          VoucherCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The voucher code.' }),
          ),
        }).annotate({ description: 'A voucher for EDT activation' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a voucher',
      tags: ['Vouchers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Deleted: Schema.optionalKey(Schema.Literals(['NotDeleted', 'Deleted', 'All'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Vouchers/:VoucherCode',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Put',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update a voucher',
      tags: ['Vouchers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            Schema.String.check(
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
              .annotate({ description: 'Read-Only. True if voucher has been deleted.' }),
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
            Schema.String.check(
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
              .annotate({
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
          VoucherCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The voucher code.' }),
          ),
        }).annotate({ description: 'A voucher for EDT activation' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/Vouchers/:VoucherCode',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Vouchers_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a voucher',
      tags: ['Vouchers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode/VoucherHistory',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Vouchers_GetVoucherHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get a voucher's history.",
      tags: ['Vouchers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of Activities. When successful, the response is a PagedResponse of Activities.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Activities_GetActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivitySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivitySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Activities',
      tags: ['Activities'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          isIncludeDeleted: Schema.optionalKey(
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
    '/api/v2/activities',
    describeRoute({
      deprecated: false,
      description:
        'Creates an Activity.  The body of the POST is the Activity to create.  The ActivityID will be assigned\r\n            on creation of the Activity.  When successful, the response is the ActivityID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
      operationId: 'Activities_PostActivity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create an Activity',
      tags: ['Activities'],
    }),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the activity' }),
          ),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: '' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the activity' }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
            ).annotate({ description: 'The parameters for this activity', readOnly: true }),
          ),
          Steps: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The id of the activity this activity step belongs to',
                        }),
                    ),
                    ActivityStepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of this activity step' }),
                    ),
                    ImplementationID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterMappingSchema)),
                      ).annotate({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The order of this activity step relative to other activity steps',
                        }),
                    ),
                    StepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of the step' }),
                    ),
                    StepName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the step' }),
                    ),
                    UseConfig: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  }).annotate({ description: 'A DTO for an IActivityStep' }),
                ),
              ),
            ).annotate({
              description: 'The steps which are performed for this activity',
              readOnly: true,
            }),
          ),
        }).annotate({ description: 'A DTO for an IActivity' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities/:activityID',
    describeRoute({
      deprecated: false,
      description:
        'Gets an Activity by ID. When successful, the response is the requested Activity.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'Activities_GetActivity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an Activity by ID',
      tags: ['Activities'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isIncludeDeleted: Schema.optionalKey(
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
    '/api/v2/activities/:activityID',
    describeRoute({
      deprecated: false,
      description:
        'Updates an Activity.  The body of the PUT is the updated Activity.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Activities_PutActivity',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the activity' }),
          ),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: '' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the activity' }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
            ).annotate({ description: 'The parameters for this activity', readOnly: true }),
          ),
          Steps: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The id of the activity this activity step belongs to',
                        }),
                    ),
                    ActivityStepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of this activity step' }),
                    ),
                    ImplementationID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterMappingSchema)),
                      ).annotate({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The order of this activity step relative to other activity steps',
                        }),
                    ),
                    StepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of the step' }),
                    ),
                    StepName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the step' }),
                    ),
                    UseConfig: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  }).annotate({ description: 'A DTO for an IActivityStep' }),
                ),
              ),
            ).annotate({
              description: 'The steps which are performed for this activity',
              readOnly: true,
            }),
          ),
        }).annotate({ description: 'A DTO for an IActivity' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/activities/:activityID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes an Activity. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'Activities_DeleteActivity',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Mark the delete flag for the Activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activityRuns',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of ActivityRuns. When successful, the response is a PagedResponse of ActivityRuns.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_GetActivityRuns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ActivityRuns',
      tags: ['ActivityRuns'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activityRuns/:activityRunID',
    describeRoute({
      deprecated: false,
      description:
        'Gets an ActivityRun by ID. When successful, the response is the requested ActivityRun.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_GetActivityRun',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an ActivityRun by ID',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/activityRuns/:activityRunID',
    describeRoute({
      deprecated: false,
      description:
        'Updates the ActivityRunStatus of an ActivityRun.  The body of the PUT is the updated ActivityRunStatus.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_PutActivityRun',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier for the ActivityRun' }),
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
              .check(Schema.isInt32())
              .annotate({
                description: 'Read Only. The ID of the Job Activity that defines this activity run',
              }),
          ),
          JobRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Read Only. The ID of the JobRun under which this ActivityRun is executing',
              }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
            ).annotate({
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
          Status: Schema.Struct({
            CurrentStep: Schema.optionalKey(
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
                .check(Schema.isInt32())
                .annotate({
                  description: 'The activity step currently executing, indicated by numeric order',
                }),
            ),
            Status: Schema.optionalKey(
              Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate(
                { description: 'The status of the ActivityRun' },
              ),
            ),
            StepProgress: Schema.optionalKey(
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
                .check(Schema.isInt32())
                .annotate({
                  description:
                    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                }),
            ),
            StepStatus: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The status text from the currently executing step',
              }),
            ),
          }).annotate({ description: 'A DTO for an IActivityRunStatus' }),
          Steps: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The id of the activity this activity step belongs to',
                        }),
                    ),
                    ActivityStepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of this activity step' }),
                    ),
                    ImplementationID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterMappingSchema)),
                      ).annotate({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The order of this activity step relative to other activity steps',
                        }),
                    ),
                    StepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of the step' }),
                    ),
                    StepName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the step' }),
                    ),
                    UseConfig: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  }).annotate({ description: 'A DTO for an IActivityStep' }),
                ),
              ),
            ).annotate({
              description:
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              readOnly: true,
            }),
          ),
        }).annotate({ description: 'A DTO for an IActivityRun' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activityRuns/:activityRunID/status',
    describeRoute({
      deprecated: false,
      description:
        'Gets the ActivityRunStatus of an ActivityRun.  When successful, the response is the requested ActivityRunStatus.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_GetActivityRunStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the ActivityRunStatus of an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/activityRuns/:activityRunID/status',
    describeRoute({
      deprecated: false,
      description:
        'Updates the ActivityRunStatus of an ActivityRun.  The body of the PUT is the updated ActivityRunStatus.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'ActivityRuns_PutActivityRunStatus',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the ActivityRunStatus of an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CurrentStep: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'The activity step currently executing, indicated by numeric order',
              }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate({
              description: 'The status of the ActivityRun',
            }),
          ),
          StepProgress: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The percent progress from the currently executing step.  This value shall be null if progress is not available',
              }),
          ),
          StepStatus: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status text from the currently executing step',
            }),
          ),
        }).annotate({ description: 'A DTO for an IActivityRunStatus' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agents',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of Agents. When successful, the response is a PagedResponse of Agents.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_GetAgents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOAgentSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOAgentSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agents',
      tags: ['Agents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/agents',
    describeRoute({
      deprecated: false,
      description:
        'Creates an Agent.  The body of the POST is the Agent to create.  The AgentID will be assigned\r\n            on creation of the Agent.  When successful, the response is the AgentID.  If unsuccessful, an\r\n            appropriate ApiError is returned.',
      operationId: 'Agents_PostAgent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create an Agent',
      tags: ['Agents'],
    }),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AgentID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The id of the Agent' }),
          ),
          KeepAliveInterval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: "The 'Heartbeat Interval' used by the Build Agent." }),
          MachineName: Schema.String.annotate({
            description: 'The machine name of the computer the agent is running on',
          }),
          Status: Schema.Struct({
            LastStatusUpdate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'ReadOnly. The UTC date and time of the last status update',
              }),
            ),
            Online: Schema.String.check(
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
              .annotate({ description: 'Indicates if the agent is online' }),
          }).annotate({ description: 'A DTO for an IAgentStatus' }),
          StepConfigurations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Configurations: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                      }),
                    ),
                    StepImplementationID: Schema.String.annotate({
                      description: 'The Implementation ID of the step this configuration is for',
                    }),
                  }).annotate({ description: 'Step Configuration' }),
                ),
              ),
            ).annotate({ description: "The agent's step configurations", readOnly: true }),
          ),
          UserID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The UserID of the Agent' }),
        }).annotate({ description: 'A DTO for an IAgent' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agents/Current',
    describeRoute({
      deprecated: false,
      description:
        'Gets the Agent associated with the current user. When successful, the response is the requested Agent.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'Agents_GetCurrentAgentAsync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agent associated with the current user',
      tags: ['Agents'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agents/Current/ActivityRun',
    describeRoute({
      deprecated: false,
      description:
        'Gets the activity run assigned to an agent.  When successful, the response is the ActivityRun\r\n            assigned to the Agent.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_GetCurrentAgentActivityRun',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the ActivityRun of Agent associated with the current user',
      tags: ['Agents'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agents/:agentID',
    describeRoute({
      deprecated: false,
      description:
        'Gets an Agent by ID. When successful, the response is the requested Agent.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
      operationId: 'Agents_GetAgentAsync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agents/:agentID',
    describeRoute({
      deprecated: false,
      description:
        'Updates an Agent.  The body of the PUT is the updated Agent.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_PutAgent',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AgentID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The id of the Agent' }),
          ),
          KeepAliveInterval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: "The 'Heartbeat Interval' used by the Build Agent." }),
          MachineName: Schema.String.annotate({
            description: 'The machine name of the computer the agent is running on',
          }),
          Status: Schema.Struct({
            LastStatusUpdate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'ReadOnly. The UTC date and time of the last status update',
              }),
            ),
            Online: Schema.String.check(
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
              .annotate({ description: 'Indicates if the agent is online' }),
          }).annotate({ description: 'A DTO for an IAgentStatus' }),
          StepConfigurations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Configurations: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                      }),
                    ),
                    StepImplementationID: Schema.String.annotate({
                      description: 'The Implementation ID of the step this configuration is for',
                    }),
                  }).annotate({ description: 'Step Configuration' }),
                ),
              ),
            ).annotate({ description: "The agent's step configurations", readOnly: true }),
          ),
          UserID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The UserID of the Agent' }),
        }).annotate({ description: 'A DTO for an IAgent' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/agents/:agentID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes an Agent. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'Agents_DeleteAgent',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agents/:agentID/ActivityRun',
    describeRoute({
      deprecated: false,
      description:
        'Gets the activity run assigned to an agent.  When successful, the response is the ActivityRun\r\n            assigned to the Agent.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_GetAgentActivityRun',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get an Agent's ActivityRun",
      tags: ['Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agents/:agentID/ActivityRun',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Agents_PutAgentActivityRun',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the ActivityRun assigned to the Agent.',
      tags: ['Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The identifier for the ActivityRun' }),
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
              .check(Schema.isInt32())
              .annotate({
                description: 'Read Only. The ID of the Job Activity that defines this activity run',
              }),
          ),
          JobRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Read Only. The ID of the JobRun under which this ActivityRun is executing',
              }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
            ).annotate({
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
          Status: Schema.Struct({
            CurrentStep: Schema.optionalKey(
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
                .check(Schema.isInt32())
                .annotate({
                  description: 'The activity step currently executing, indicated by numeric order',
                }),
            ),
            Status: Schema.optionalKey(
              Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate(
                { description: 'The status of the ActivityRun' },
              ),
            ),
            StepProgress: Schema.optionalKey(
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
                .check(Schema.isInt32())
                .annotate({
                  description:
                    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                }),
            ),
            StepStatus: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The status text from the currently executing step',
              }),
            ),
          }).annotate({ description: 'A DTO for an IActivityRunStatus' }),
          Steps: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The id of the activity this activity step belongs to',
                        }),
                    ),
                    ActivityStepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of this activity step' }),
                    ),
                    ImplementationID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterMappingSchema)),
                      ).annotate({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The order of this activity step relative to other activity steps',
                        }),
                    ),
                    StepID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The id of the step' }),
                    ),
                    StepName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the step' }),
                    ),
                    UseConfig: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  }).annotate({ description: 'A DTO for an IActivityStep' }),
                ),
              ),
            ).annotate({
              description:
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              readOnly: true,
            }),
          ),
        }).annotate({ description: 'A DTO for an IActivityRun' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agents/:agentID/Status',
    describeRoute({
      deprecated: false,
      description:
        'Updates the status of an Agent.The body of the PUT is the updated Agent status.  When successful,\r\n            the response is empty.If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Agents_PutAgentStatus',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentStatusSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LastStatusUpdate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'ReadOnly. The UTC date and time of the last status update',
            }),
          ),
          Online: Schema.String.check(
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
            .annotate({ description: 'Indicates if the agent is online' }),
        }).annotate({ description: 'A DTO for an IAgentStatus' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/jobRuns',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of JobRuns. When successful, the response is a PagedResponse of JobRuns.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'JobRuns_GetJobRuns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobRunSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobRunSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get JobRuns',
      tags: ['JobRuns'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeActivityRunDetails: Schema.optionalKey(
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
    '/api/v2/jobRuns',
    describeRoute({
      deprecated: false,
      description:
        'Creates a JobRun.  The body of the POST is the JobRun to create.  The JobRunID will be assigned on\r\n            creation of the JobRun.  When successful, the response is the JobRunID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
      operationId: 'JobRuns_PostJobRun',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a JobRun',
      tags: ['JobRuns'],
    }),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityRuns: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityRunID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The identifier for the ActivityRun' }),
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'Read Only. The ID of the Job Activity that defines this activity run',
                        }),
                    ),
                    JobRunID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                        }),
                    ),
                    Parameters: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
                      ).annotate({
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
                    Status: Schema.Struct({
                      CurrentStep: Schema.optionalKey(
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
                          .check(Schema.isInt32())
                          .annotate({
                            description:
                              'The activity step currently executing, indicated by numeric order',
                          }),
                      ),
                      Status: Schema.optionalKey(
                        Schema.Literals([
                          'Ready',
                          'InProgress',
                          'Succeeded',
                          'Cancelled',
                          'Failed',
                        ]).annotate({ description: 'The status of the ActivityRun' }),
                      ),
                      StepProgress: Schema.optionalKey(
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
                          .check(Schema.isInt32())
                          .annotate({
                            description:
                              'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                          }),
                      ),
                      StepStatus: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The status text from the currently executing step',
                        }),
                      ),
                    }).annotate({ description: 'A DTO for an IActivityRunStatus' }),
                    Steps: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              ActivityID: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({
                                    description:
                                      'The id of the activity this activity step belongs to',
                                  }),
                              ),
                              ActivityStepID: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({ description: 'The id of this activity step' }),
                              ),
                              ImplementationID: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The implementation id which is used to look up the step implementation',
                                }),
                              ),
                              ParameterMappings: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(BuildSystemSharedDTOParameterMappingSchema),
                                  ),
                                ).annotate({
                                  description:
                                    'The mapping of values from a source to be used for the step parameters',
                                  readOnly: true,
                                }),
                              ),
                              RunOrder: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({
                                    description:
                                      'The order of this activity step relative to other activity steps',
                                  }),
                              ),
                              StepID: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({ description: 'The id of the step' }),
                              ),
                              StepName: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The name of the step' }),
                              ),
                              UseConfig: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                                }),
                              ),
                            }).annotate({ description: 'A DTO for an IActivityStep' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                        readOnly: true,
                      }),
                    ),
                  }).annotate({ description: 'A DTO for an IActivityRun' }),
                ),
              ),
            ).annotate({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the job that defines the run' }),
          ),
          JobRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this JobRun' }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
            ).annotate({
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
        }).annotate({ description: 'A DTO for an IJobRun' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/jobRuns/:jobRunID',
    describeRoute({
      deprecated: false,
      description:
        'Gets a JobRun by ID. When successful, the response is the requested JobRun.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'JobRuns_GetJobRun',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a JobRun by ID',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeActivityRunDetails: Schema.optionalKey(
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
    '/api/v2/jobRuns/:jobRunID',
    describeRoute({
      deprecated: false,
      description:
        '/// \r\n            Updates a JobRun.  The body of the PUT is the updated JobRun.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'JobRuns_PutJobRun',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a JobRun',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityRuns: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityRunID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The identifier for the ActivityRun' }),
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'Read Only. The ID of the Job Activity that defines this activity run',
                        }),
                    ),
                    JobRunID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                        }),
                    ),
                    Parameters: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
                      ).annotate({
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
                    Status: Schema.Struct({
                      CurrentStep: Schema.optionalKey(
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
                          .check(Schema.isInt32())
                          .annotate({
                            description:
                              'The activity step currently executing, indicated by numeric order',
                          }),
                      ),
                      Status: Schema.optionalKey(
                        Schema.Literals([
                          'Ready',
                          'InProgress',
                          'Succeeded',
                          'Cancelled',
                          'Failed',
                        ]).annotate({ description: 'The status of the ActivityRun' }),
                      ),
                      StepProgress: Schema.optionalKey(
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
                          .check(Schema.isInt32())
                          .annotate({
                            description:
                              'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                          }),
                      ),
                      StepStatus: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The status text from the currently executing step',
                        }),
                      ),
                    }).annotate({ description: 'A DTO for an IActivityRunStatus' }),
                    Steps: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              ActivityID: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({
                                    description:
                                      'The id of the activity this activity step belongs to',
                                  }),
                              ),
                              ActivityStepID: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({ description: 'The id of this activity step' }),
                              ),
                              ImplementationID: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The implementation id which is used to look up the step implementation',
                                }),
                              ),
                              ParameterMappings: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(BuildSystemSharedDTOParameterMappingSchema),
                                  ),
                                ).annotate({
                                  description:
                                    'The mapping of values from a source to be used for the step parameters',
                                  readOnly: true,
                                }),
                              ),
                              RunOrder: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({
                                    description:
                                      'The order of this activity step relative to other activity steps',
                                  }),
                              ),
                              StepID: Schema.optionalKey(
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
                                  .check(Schema.isInt32())
                                  .annotate({ description: 'The id of the step' }),
                              ),
                              StepName: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The name of the step' }),
                              ),
                              UseConfig: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                                }),
                              ),
                            }).annotate({ description: 'A DTO for an IActivityStep' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                        readOnly: true,
                      }),
                    ),
                  }).annotate({ description: 'A DTO for an IActivityRun' }),
                ),
              ),
            ).annotate({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the job that defines the run' }),
          ),
          JobRunID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of this JobRun' }),
          ),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
            ).annotate({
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
        }).annotate({ description: 'A DTO for an IJobRun' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/jobRuns/:jobRunID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes a JobRun. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'JobRuns_DeleteJobRun',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a JobRun',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobRunID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/jobs',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of Jobs. When successful, the response is a PagedResponse of Jobs.\r\n            If unsuccessful, an appropriate ApiError is returned. \r\n            ///',
      operationId: 'Jobs_GetJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Jobs',
      tags: ['Jobs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          isIncludeDeleted: Schema.optionalKey(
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
    '/api/v2/jobs',
    describeRoute({
      deprecated: false,
      description:
        'Creates a Job.  The body of the POST is the Job to create.  The JobID will be assigned on\r\n            creation of the Job.  When successful, the response is the JobID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
      operationId: 'Jobs_PostJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Job',
      tags: ['Jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Activities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The ID of the activity to be run as part of the job',
                        }),
                    ),
                    JobActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this job activity' }),
                    ),
                    JobID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The ID of the job this job activity belongs to',
                        }),
                    ),
                    ParameterMappings: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterMappingSchema)),
                      ).annotate({
                        description:
                          'The mapping of values from a source to be used for the activity parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The order of this job activity relative to others in the job',
                        }),
                    ),
                  }).annotate({ description: 'A DTO for an IJobActivity' }),
                ),
              ),
            ).annotate({
              description: 'The activities which are performed for the job',
              readOnly: true,
            }),
          ),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Indicates if the job has been deleted.' }),
          ),
          JobID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the job' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the job' })),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
            ).annotate({ description: 'The parameters for the job', readOnly: true }),
          ),
        }).annotate({ description: 'A DTO for an IJob' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/jobs/:jobID',
    describeRoute({
      deprecated: false,
      description:
        'Gets a Job by ID. When successful, the response is the requested Job.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Jobs_GetJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Job by ID',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isIncludeDeleted: Schema.optionalKey(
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
    '/api/v2/jobs/:jobID',
    describeRoute({
      deprecated: false,
      description:
        'Updates a Job.  The body of the PUT is the updated Job.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
      operationId: 'Jobs_PutJob',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Job',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Activities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The ID of the activity to be run as part of the job',
                        }),
                    ),
                    JobActivityID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The ID of this job activity' }),
                    ),
                    JobID: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The ID of the job this job activity belongs to',
                        }),
                    ),
                    ParameterMappings: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterMappingSchema)),
                      ).annotate({
                        description:
                          'The mapping of values from a source to be used for the activity parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'The order of this job activity relative to others in the job',
                        }),
                    ),
                  }).annotate({ description: 'A DTO for an IJobActivity' }),
                ),
              ),
            ).annotate({
              description: 'The activities which are performed for the job',
              readOnly: true,
            }),
          ),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Indicates if the job has been deleted.' }),
          ),
          JobID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the job' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the job' })),
          Parameters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
            ).annotate({ description: 'The parameters for the job', readOnly: true }),
          ),
        }).annotate({ description: 'A DTO for an IJob' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/jobs/:jobID',
    describeRoute({
      deprecated: false,
      description:
        'Deletes a Job. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
      operationId: 'Jobs_DeleteJob',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Mark the delete flag for the Job',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/steps',
    describeRoute({
      deprecated: false,
      description:
        'Gets a collection of Steps. When successful, the response is a PagedResponse of Steps.\r\n            If unsuccessful, an appropriate ApiError is returned.  Steps.Read permission is required.',
      operationId: 'Steps_GetSteps',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOStepSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOStepSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Steps',
      tags: ['Steps'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          includeDeleted: Schema.optionalKey(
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
    '/api/v2/steps',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Steps_PostStep',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Step',
      tags: ['Steps'],
    }),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigRequired: Schema.String.check(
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
            .annotate({
              description:
                'Indicates if the step requires configuration values to be provided by the build agent',
            }),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Read Only.  Indicates if the record is deleted.' }),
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
            ).annotate({ description: 'The parameters for this step', readOnly: true }),
          ),
          StepID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the step' }),
          ),
        }).annotate({ description: 'Step' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/steps/:stepID',
    describeRoute({
      deprecated: false,
      description:
        'Gets a Step by ID. When successful, the response is the requested Step.\r\n            If unsuccessful, an appropriate ApiError is returned.  Steps.Read permission is required.',
      operationId: 'Steps_GetStep',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Step by ID',
      tags: ['Steps'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isIncludeDeleted: Schema.optionalKey(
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
    '/api/v2/steps/:stepID',
    describeRoute({
      deprecated: false,
      description: 'No Documentation Found.',
      operationId: 'Steps_PutStep',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Step',
      tags: ['Steps'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigRequired: Schema.String.check(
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
            .annotate({
              description:
                'Indicates if the step requires configuration values to be provided by the build agent',
            }),
          Deleted: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Read Only.  Indicates if the record is deleted.' }),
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
            ).annotate({ description: 'The parameters for this step', readOnly: true }),
          ),
          StepID: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The ID of the step' }),
          ),
        }).annotate({ description: 'Step' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
