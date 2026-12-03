import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
            'application/json': { schema: resolver(AGCOPowerServicesModelsECUSchema) },
            'application/xml': { schema: resolver(AGCOPowerServicesModelsECUSchema) },
            'text/json': { schema: resolver(AGCOPowerServicesModelsECUSchema) },
            'text/xml': { schema: resolver(AGCOPowerServicesModelsECUSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Activate or Deactivate an ECU, or Report an ECU as Damaged.',
      tags: ['AftermarketServices'],
    }),
    validator('param', v.object({ serialNumber: v.string() })),
    validator('query', v.object({ EDTInstanceId: v.string() })),
    validator('json', AGCOPowerServicesModelsECUSchema),
    validator('form', AGCOPowerServicesModelsECUSchema),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
            'text/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get injector codes given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', v.object({ serialNumber: v.string() })),
    validator('query', v.object({ EDTInstanceId: v.string() })),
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
            'application/json': { schema: resolver(v.boolean()) },
            'application/xml': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
            'text/xml': { schema: resolver(v.boolean()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Report the IQA codes used by an engine',
      tags: ['AftermarketServices'],
    }),
    validator('param', v.object({ serialNumber: v.string() })),
    validator('query', v.object({ EDTInstanceId: v.string() })),
    validator('json', v.array(v.string())),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
              schema: resolver(v.array(AGCOPowerServicesModelsProductionDataSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(AGCOPowerServicesModelsProductionDataSchema)),
            },
            'text/json': { schema: resolver(v.array(AGCOPowerServicesModelsProductionDataSchema)) },
            'text/xml': { schema: resolver(v.array(AGCOPowerServicesModelsProductionDataSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get production calibration data for given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', v.object({ serialNumber: v.string() })),
    validator('query', v.object({ EDTInstanceId: v.string() })),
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
            'application/json': { schema: resolver(v.boolean()) },
            'application/xml': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
            'text/xml': { schema: resolver(v.boolean()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
            'application/json': { schema: resolver(AGCOPowerServicesModelsUserStatusSchema) },
            'application/xml': { schema: resolver(AGCOPowerServicesModelsUserStatusSchema) },
            'text/json': { schema: resolver(AGCOPowerServicesModelsUserStatusSchema) },
            'text/xml': { schema: resolver(AGCOPowerServicesModelsUserStatusSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Retrieve the status of an EDT Kit Registration with AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    validator('query', v.object({ voucherCode: v.string(), dealerCode: v.string() })),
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
            'application/json': { schema: resolver(v.boolean()) },
            'application/xml': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
            'text/xml': { schema: resolver(v.boolean()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the status of an EDT Kit Registration with AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    validator('json', AGCOPowerServicesModelsUserStatusSchema),
    validator('form', AGCOPowerServicesModelsUserStatusSchema),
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
      v.object({
        UserID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', APIModelsTokenOptionsSchema),
    validator('form', APIModelsTokenOptionsSchema),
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
            'application/json': { schema: resolver(APIModelsAuthenticatedUserSchema) },
            'application/xml': { schema: resolver(APIModelsAuthenticatedUserSchema) },
            'text/json': { schema: resolver(APIModelsAuthenticatedUserSchema) },
            'text/xml': { schema: resolver(APIModelsAuthenticatedUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Authenticate a user.',
      tags: ['Authentication'],
    }),
    validator('json', APIModelsCredentialsSchema),
    validator('form', APIModelsCredentialsSchema),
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
    validator('json', APIModelsPasswordResetRequestSchema),
    validator('form', APIModelsPasswordResetRequestSchema),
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
    validator('json', APIModelsPasswordResetSchema),
    validator('form', APIModelsPasswordResetSchema),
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
              schema: resolver(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization categories.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          definitionID: v.string(),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('json', AuthorizationCodesSharedModelsCategorySchema),
    validator('form', AuthorizationCodesSharedModelsCategorySchema),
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
                APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Returns a report of access that users have to Authorization Categories.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userIDs: v.string(),
          categoryIDs: v.string(),
          includeCategories: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeUsers: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userSearch: v.string(),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', AuthorizationCodesSharedModelsCategorySchema),
    validator('form', AuthorizationCodesSharedModelsCategorySchema),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('param', v.object({ id: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a category that a user can see.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes a category a user could see.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization code definitions.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
          createdByUserID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deletedByUserID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          categoryID: v.string(),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an authorization code definition.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AuthorizationID: v.optional(
            v.pipe(v.string(), v.description('The value used for securing codes generated.')),
          ),
          CreatedByUserID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that created this definition. Read only.'),
            ),
          ),
          CreatedDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this definition was created. Read only.'),
            ),
          ),
          DataFields: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    DigitsPrecision: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                        ),
                      ),
                    ),
                    MaxExponent: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                        ),
                      ),
                    ),
                    MaxValue: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        ),
                      ),
                    ),
                    MinExponent: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                        ),
                      ),
                    ),
                    MinValue: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        ),
                      ),
                    ),
                    Name: v.pipe(v.string(), v.description('The name of the field.')),
                    ScaleFactor: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                        ),
                      ),
                    ),
                    Signed: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          "Indicates whether this value is signed. Required only by the 'Float' data type.",
                        ),
                      ),
                    ),
                    Type: v.pipe(
                      v.picklist(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray']),
                      v.description('The type of this data field.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
              ),
            ),
          ),
          DeletedByUserID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that deleted this definition. Read only.'),
            ),
          ),
          DeletedDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this definition was deleted. Read only.'),
            ),
          ),
          Description: v.optional(
            v.pipe(
              v.string(),
              v.description('A description of this definition. May not be updated.'),
            ),
          ),
          DurationAccuracy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
              ),
            ),
          ),
          DurationAmount: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
              ),
            ),
          ),
          DurationUnits: v.optional(
            v.pipe(
              v.picklist(['Weeks', 'Days', 'Hours', 'Minutes']),
              v.description(
                "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
              ),
            ),
          ),
          HashLength: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
              ),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the authorization code definition. Read only.'),
            ),
          ),
          IsDeleted: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether this definition is enabled. True if generating codes is disabled.',
              ),
            ),
          ),
          Name: v.pipe(
            v.string(),
            v.description('The name of the authorization code definition. May not be updated.'),
          ),
          RandomLength: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
              ),
            ),
          ),
          ValidationFields: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AuthorizationCodesSharedModelsValidationFieldSchema),
              ),
              v.description(
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
              ),
            ),
          ),
        }),
        v.description(
          'Represents the model used to define how a type of authorization code is generated.',
        ),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a category to an authorizationCodeDefintion.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', v.object({ ID: v.string(), categoryID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes the category from the authorization code definition.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', v.object({ ID: v.string(), categoryID: v.string() })),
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
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
            },
            'application/xml': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
            },
            'text/json': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
            },
            'text/xml': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an authorization code definition by its ID',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', v.object({ id: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization code definition',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AuthorizationID: v.optional(
            v.pipe(v.string(), v.description('The value used for securing codes generated.')),
          ),
          CreatedByUserID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that created this definition. Read only.'),
            ),
          ),
          CreatedDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this definition was created. Read only.'),
            ),
          ),
          DataFields: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    DigitsPrecision: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                        ),
                      ),
                    ),
                    MaxExponent: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                        ),
                      ),
                    ),
                    MaxValue: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        ),
                      ),
                    ),
                    MinExponent: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                        ),
                      ),
                    ),
                    MinValue: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                        ),
                      ),
                    ),
                    Name: v.pipe(v.string(), v.description('The name of the field.')),
                    ScaleFactor: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                        ),
                      ),
                    ),
                    Signed: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          "Indicates whether this value is signed. Required only by the 'Float' data type.",
                        ),
                      ),
                    ),
                    Type: v.pipe(
                      v.picklist(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray']),
                      v.description('The type of this data field.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
              ),
            ),
          ),
          DeletedByUserID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that deleted this definition. Read only.'),
            ),
          ),
          DeletedDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this definition was deleted. Read only.'),
            ),
          ),
          Description: v.optional(
            v.pipe(
              v.string(),
              v.description('A description of this definition. May not be updated.'),
            ),
          ),
          DurationAccuracy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
              ),
            ),
          ),
          DurationAmount: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
              ),
            ),
          ),
          DurationUnits: v.optional(
            v.pipe(
              v.picklist(['Weeks', 'Days', 'Hours', 'Minutes']),
              v.description(
                "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
              ),
            ),
          ),
          HashLength: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
              ),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the authorization code definition. Read only.'),
            ),
          ),
          IsDeleted: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether this definition is enabled. True if generating codes is disabled.',
              ),
            ),
          ),
          Name: v.pipe(
            v.string(),
            v.description('The name of the authorization code definition. May not be updated.'),
          ),
          RandomLength: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
              ),
            ),
          ),
          ValidationFields: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AuthorizationCodesSharedModelsValidationFieldSchema),
              ),
              v.description(
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
              ),
            ),
          ),
        }),
        v.description(
          'Represents the model used to define how a type of authorization code is generated.',
        ),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Disable an authorization code definition',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', v.object({ id: v.string() })),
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
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization codes.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          code: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          definitionID: v.string(),
          createdByUserID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deletedByUserID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Generates an authorization code using the provided definition and parameters.',
      tags: ['AuthorizationCodes'],
    }),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Code: v.pipe(
              v.string(),
              v.description('The code to enter to unlock a feature. Read only.'),
            ),
            CreatedByUserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that created this authorization code. Read only.'),
            ),
            CreatedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this code was created. Read only.'),
            ),
            DataParameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AuthorizationCodesSharedModelsParameterSchema),
              ),
              v.description(
                'The parameters and values contained as data in this authorization code. May not be updated.',
              ),
            ),
            DefinitionID: v.pipe(
              v.string(),
              v.description(
                'The id of the definition for this authorization code. May not be updated.',
              ),
            ),
            DeletedByUserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that deleted this authorization code. Read only.'),
            ),
            DeletedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this authorization code was deleted. Read only.'),
            ),
            EffectiveDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A date at which this code should begin being valid. Optional. Set on create only.',
              ),
            ),
            ID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The identifier for the authorization code. Read only.'),
            ),
            IsDeleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Indicates whether this code is deleted.'),
            ),
            ValidationParameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AuthorizationCodesSharedModelsParameterSchema),
              ),
              v.description(
                'The parameters and values used to validate this authorization code. May not be updated.',
              ),
            ),
          }),
        ),
        v.description(
          'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
        ),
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
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
            },
            'application/xml': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
            },
            'text/json': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
            },
            'text/xml': { schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an authorization code by its ID.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Code: v.pipe(
              v.string(),
              v.description('The code to enter to unlock a feature. Read only.'),
            ),
            CreatedByUserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that created this authorization code. Read only.'),
            ),
            CreatedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this code was created. Read only.'),
            ),
            DataParameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AuthorizationCodesSharedModelsParameterSchema),
              ),
              v.description(
                'The parameters and values contained as data in this authorization code. May not be updated.',
              ),
            ),
            DefinitionID: v.pipe(
              v.string(),
              v.description(
                'The id of the definition for this authorization code. May not be updated.',
              ),
            ),
            DeletedByUserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user that deleted this authorization code. Read only.'),
            ),
            DeletedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('A timestamp of when this authorization code was deleted. Read only.'),
            ),
            EffectiveDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A date at which this code should begin being valid. Optional. Set on create only.',
              ),
            ),
            ID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The identifier for the authorization code. Read only.'),
            ),
            IsDeleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Indicates whether this code is deleted.'),
            ),
            ValidationParameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AuthorizationCodesSharedModelsParameterSchema),
              ),
              v.description(
                'The parameters and values used to validate this authorization code. May not be updated.',
              ),
            ),
          }),
        ),
        v.description(
          'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
        ),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Hide an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
            },
            'application/xml': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
            },
            'text/json': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
            },
            'text/xml': {
              schema: resolver(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get contact information for an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(AuthorizationCodesSharedModelsCodeValidationModelSchema),
            },
            'application/xml': {
              schema: resolver(AuthorizationCodesSharedModelsCodeValidationModelSchema),
            },
            'text/json': {
              schema: resolver(AuthorizationCodesSharedModelsCodeValidationModelSchema),
            },
            'text/xml': {
              schema: resolver(AuthorizationCodesSharedModelsCodeValidationModelSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get contact information for authorization codes.',
      tags: ['AuthorizationContactInformation'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          authorizationCode: v.string(),
          afterDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          beforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          dealerCode: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add contact information for authorization code.',
      tags: ['AuthorizationContactInformation'],
    }),
    validator('json', AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
    validator(
      'form',
      v.object({
        AuthorizationCodeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('AuthorizationCode ID that the contact information ties into.'),
        ),
        Code: v.optional(v.pipe(v.string(), v.description('The authorization code. Read Only.'))),
        Contact: v.pipe(
          v.string(),
          v.description(
            'Name of contact requesting an authorization code. Minimum length of 3 characters.',
          ),
        ),
        CreatedBy: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the user that created this code. Read Only.'),
          ),
        ),
        CreatedDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date the authorization code was created.'),
          ),
        ),
        DealerCode: v.pipe(
          v.string(),
          v.description(
            'Dealer code that relates to the dealership. Minimum length of 3 characters.',
          ),
        ),
        Dealership: v.pipe(
          v.string(),
          v.description('Name of dealership. Minimum length of 3 characters.'),
        ),
        DefinitionName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the definition used for generating this authorization code. Read Only.',
            ),
          ),
        ),
        Email: v.optional(v.pipe(v.string(), v.description('Email of contact.'))),
        ID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('ID of authorizationContactInformation'),
          ),
        ),
        Notes: v.optional(
          v.pipe(v.string(), v.description('Optional notes used for internal use.')),
        ),
        Phone: v.pipe(v.string(), v.description('Phone number of contact.')),
      }),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
            'text/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
              schema: resolver(APIPagedResponseUpdateSystemModelsBundleSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsBundleSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the list of bundles.',
      tags: ['Bundles'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          Active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          BundleNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Bundle to the Update System.',
      tags: ['Bundles'],
    }),
    validator('json', UpdateSystemModelsBundleSchema),
    validator(
      'form',
      v.object({
        Active: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Default Value: false. During the creation of the Bundle, this field must be false.',
            ),
          ),
        ),
        BundleID: v.optional(v.pipe(v.string(), v.description('Read-Only.'))),
        BundleNumber: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The bundle number'),
        ),
        Description: v.pipe(v.string(), v.description('The Bundle description.')),
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('The update group this bundle belongs to.'),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsBundleSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsBundleSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsBundleSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsBundleSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Bundle by ID.',
      tags: ['Bundles'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Bundle in the Update System.',
      tags: ['Bundles'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', UpdateSystemModelsBundleSchema),
    validator(
      'form',
      v.object({
        Active: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Default Value: false. During the creation of the Bundle, this field must be false.',
            ),
          ),
        ),
        BundleID: v.optional(v.pipe(v.string(), v.description('Read-Only.'))),
        BundleNumber: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The bundle number'),
        ),
        Description: v.pipe(v.string(), v.description('The Bundle description.')),
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('The update group this bundle belongs to.'),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Bundle.',
      tags: ['Bundles'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsClientSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsClientSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a List of Clients in the Update System.',
      tags: ['Clients'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Tag: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
            'text/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of Cached Files installed on the client Machine.',
      tags: ['UpdateSystem'],
    }),
    validator('param', v.object({ ClientID: v.string() })),
    validator(
      'query',
      v.object({
        Expired: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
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
              schema: resolver(v.array(UpdateSystemModelsPackageReportSchema)),
            },
            'application/xml': { schema: resolver(v.array(UpdateSystemModelsPackageReportSchema)) },
            'text/json': { schema: resolver(v.array(UpdateSystemModelsPackageReportSchema)) },
            'text/xml': { schema: resolver(v.array(UpdateSystemModelsPackageReportSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the package reports for a client.',
      tags: ['PackageReports'],
    }),
    validator('param', v.object({ ClientID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Submit a package report',
      tags: ['PackageReports'],
    }),
    validator('param', v.object({ ClientID: v.string() })),
    validator('json', UpdateSystemModelsPackageReportSchema),
    validator(
      'form',
      v.partial(
        v.object({
          Categories: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  Values: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(UpdateSystemModelsAttributeValueSchema),
                    ),
                  ),
                  category: v.pipe(v.string(), v.description('The category name')),
                }),
              ),
            ),
            v.description("The package report's categories."),
          ),
          PackageDescription: v.pipe(
            v.string(),
            v.description('Read Only. The package description'),
          ),
          PackageID: v.pipe(v.string(), v.description('The PackageID.')),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Submit a batch of package reports',
      tags: ['PackageReports'],
    }),
    validator('param', v.object({ ClientID: v.string() })),
    validator('json', v.array(UpdateSystemModelsPackageReportSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              Categories: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      Values: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(UpdateSystemModelsAttributeValueSchema),
                        ),
                      ),
                      category: v.pipe(v.string(), v.description('The category name')),
                    }),
                  ),
                ),
                v.description("The package report's categories."),
              ),
              PackageDescription: v.pipe(
                v.string(),
                v.description('Read Only. The package description'),
              ),
              PackageID: v.pipe(v.string(), v.description('The PackageID.')),
            }),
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
            'application/json': { schema: resolver(UpdateSystemModelsClientSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsClientSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsClientSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsClientSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Client in the Update System.',
      tags: ['Clients'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Client.',
      tags: ['Clients'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', UpdateSystemModelsClientSchema),
    validator('form', UpdateSystemModelsClientSchema),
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
                APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a Client's Available Update Group Subscriptions",
      tags: ['Clients'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a Client's Current Update Group Subscriptions",
      tags: ['Clients'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ContentDefinitionID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The ID of the content definition to which this attribute belongs.',
                  ),
                ),
              ),
              ID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of this attribute.'),
                ),
              ),
              Name: v.pipe(
                v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                v.description('The name of this Attribute.'),
              ),
              Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
            }),
            v.description('An attribute of a definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Attribute for a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionAttributeID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ContentDefinitionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the content definition to which this attribute belongs.'),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this attribute.'),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
            v.description('The name of this Attribute.'),
          ),
          Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
        }),
        v.description('An attribute of a definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an Attribute from a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionAttributeID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentDefinitions',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeAttributes: v.string(),
          name: v.string(),
          typeID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          packageTypeID: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Attributes: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ContentDefinitionID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The ID of the content definition to which this attribute belongs.',
                          ),
                        ),
                      ),
                      ID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this attribute.'),
                        ),
                      ),
                      Name: v.pipe(
                        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                        v.description('The name of this Attribute.'),
                      ),
                      Value: v.optional(
                        v.pipe(v.string(), v.description('The value of this Attribute')),
                      ),
                    }),
                    v.description('An attribute of a definition of the content for submission'),
                  ),
                ),
              ),
              v.description('Attributes of this ContentDefinition'),
            ),
          ),
          ContentDefinitionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this content definition.'),
            ),
          ),
          Description: v.pipe(
            v.string(),
            v.description('The description used on the package type in the AGCO Update System'),
          ),
          Name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name of this content. Name must be valid for Attribute on PackageType.',
              ),
            ),
          ),
          PackageTypeID: v.optional(
            v.pipe(
              v.string(),
              v.description('Read Only. The ID of the package type used for this content.'),
            ),
          ),
          TypeID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The type of content.'),
            ),
          ),
        }),
        v.description('The definition of the content for submission'),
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
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
            },
            'application/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
            },
            'text/json': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
            },
            'text/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a ContentDefinition by ID',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ includeAttributes: v.string() }))),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Attributes: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ContentDefinitionID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The ID of the content definition to which this attribute belongs.',
                          ),
                        ),
                      ),
                      ID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this attribute.'),
                        ),
                      ),
                      Name: v.pipe(
                        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                        v.description('The name of this Attribute.'),
                      ),
                      Value: v.optional(
                        v.pipe(v.string(), v.description('The value of this Attribute')),
                      ),
                    }),
                    v.description('An attribute of a definition of the content for submission'),
                  ),
                ),
              ),
              v.description('Attributes of this ContentDefinition'),
            ),
          ),
          ContentDefinitionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this content definition.'),
            ),
          ),
          Description: v.pipe(
            v.string(),
            v.description('The description used on the package type in the AGCO Update System'),
          ),
          Name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name of this content. Name must be valid for Attribute on PackageType.',
              ),
            ),
          ),
          PackageTypeID: v.optional(
            v.pipe(
              v.string(),
              v.description('Read Only. The ID of the package type used for this content.'),
            ),
          ),
          TypeID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The type of content.'),
            ),
          ),
        }),
        v.description('The definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Attributes for a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Attribute to a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ContentDefinitionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the content definition to which this attribute belongs.'),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this attribute.'),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
            v.description('The name of this Attribute.'),
          ),
          Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
        }),
        v.description('An attribute of a definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        contentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ContentDefinitionID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The ID of the content definition to which this attribute belongs.',
                  ),
                ),
              ),
              ID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of this attribute.'),
                ),
              ),
              Name: v.pipe(
                v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                v.description('The name of this Attribute.'),
              ),
              Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
            }),
            v.description('An attribute of a definition of the content for submission'),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          releaseID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          contentDefinitionID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ContentDefinitionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('ContentDefinitionID'),
            ),
            ContentReleaseID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('ContentReleaseID'),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('deleted flag'),
            ),
            PublisherUserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('PublisherUser ID'),
            ),
            ReleaseID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('rele4ase Id'),
            ),
            TestReportUrl: v.pipe(
              v.string(),
              v.description('The URL at which test reports for this content can be found'),
            ),
            UpdatedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Updated Date'),
            ),
            Version: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('version'),
            ),
          }),
        ),
        v.description('ContentReleaseVersion class'),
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
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
            },
            'application/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
            },
            'text/json': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
            },
            'text/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Content Release Version by ID',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      v.object({
        ContentReleaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      v.object({
        ContentReleaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ContentDefinitionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('ContentDefinitionID'),
            ),
            ContentReleaseID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('ContentReleaseID'),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('deleted flag'),
            ),
            PublisherUserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('PublisherUser ID'),
            ),
            ReleaseID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('rele4ase Id'),
            ),
            TestReportUrl: v.pipe(
              v.string(),
              v.description('The URL at which test reports for this content can be found'),
            ),
            UpdatedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Updated Date'),
            ),
            Version: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('version'),
            ),
          }),
        ),
        v.description('ContentReleaseVersion class'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      v.object({
        ContentReleaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ContentSubmissionID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The ID of the content submission to which this attribute belongs.',
                  ),
                ),
              ),
              ID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of this attribute.'),
                ),
              ),
              Name: v.pipe(
                v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                v.description('The name of this Attribute.'),
              ),
              Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
            }),
            v.description('The definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Attribute for a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionAttributeID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ContentSubmissionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the content submission to which this attribute belongs.'),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this attribute.'),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
            v.description('The name of this Attribute.'),
          ),
          Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
        }),
        v.description('The definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an Attribute from a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionAttributeID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Returns available Content Submission Types.',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AttributeTemplate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              ),
            ),
          ),
          BuildDefinitionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
              ),
            ),
          ),
          CategoryTemplate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              ),
            ),
          ),
          Description: v.pipe(
            v.string(),
            v.description('A description for the Content Submission Type'),
          ),
          Enabled: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Indicates whether this submission type is available to be used'),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the Content Submission Type'),
            ),
          ),
          InventoryPackageID: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The ID of the Inventory Package from which to read the version of the package installed.',
              ),
            ),
          ),
          JobID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
              ),
            ),
          ),
          Name: v.pipe(v.string(), v.description('The Name of the Content Submission Type')),
          ReleaseNotesDescription: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A description of how release notes for this Content Submission Type are used',
              ),
            ),
          ),
        }),
        v.description('A type of content available for submission'),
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
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
            },
            'application/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
            },
            'text/json': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
            },
            'text/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Retrieves a Content Submission Type by its ID.',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AttributeTemplate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              ),
            ),
          ),
          BuildDefinitionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
              ),
            ),
          ),
          CategoryTemplate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              ),
            ),
          ),
          Description: v.pipe(
            v.string(),
            v.description('A description for the Content Submission Type'),
          ),
          Enabled: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Indicates whether this submission type is available to be used'),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the Content Submission Type'),
            ),
          ),
          InventoryPackageID: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The ID of the Inventory Package from which to read the version of the package installed.',
              ),
            ),
          ),
          JobID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
              ),
            ),
          ),
          Name: v.pipe(v.string(), v.description('The Name of the Content Submission Type')),
          ReleaseNotesDescription: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A description of how release notes for this Content Submission Type are used',
              ),
            ),
          ),
        }),
        v.description('A type of content available for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentSubmissions',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          contentDefinitionID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeAttributes: v.string(),
          releaseID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          typeID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDefinition: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Attributes: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ContentSubmissionID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The ID of the content submission to which this attribute belongs.',
                          ),
                        ),
                      ),
                      ID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this attribute.'),
                        ),
                      ),
                      Name: v.pipe(
                        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                        v.description('The name of this Attribute.'),
                      ),
                      Value: v.optional(
                        v.pipe(v.string(), v.description('The value of this Attribute')),
                      ),
                    }),
                    v.description('The definition of the content for submission'),
                  ),
                ),
              ),
              v.description('Attributes of this ContentSubmission'),
            ),
            BuildID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
              ),
            ),
            ContentDefinitionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the Content Definition.'),
            ),
            ContentSubmissionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this Content Submission.'),
            ),
            Definition: v.pipe(
              v.object({
                Attributes: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.object({
                            ContentDefinitionID: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    minimum: -2147483648,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'The ID of the content definition to which this attribute belongs.',
                                ),
                              ),
                            ),
                            ID: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    minimum: -2147483648,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('The ID of this attribute.'),
                              ),
                            ),
                            Name: v.pipe(
                              v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                              v.description('The name of this Attribute.'),
                            ),
                            Value: v.optional(
                              v.pipe(v.string(), v.description('The value of this Attribute')),
                            ),
                          }),
                          v.description(
                            'An attribute of a definition of the content for submission',
                          ),
                        ),
                      ),
                    ),
                    v.description('Attributes of this ContentDefinition'),
                  ),
                ),
                ContentDefinitionID: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The ID of this content definition.'),
                  ),
                ),
                Description: v.pipe(
                  v.string(),
                  v.description(
                    'The description used on the package type in the AGCO Update System',
                  ),
                ),
                Name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The name of this content. Name must be valid for Attribute on PackageType.',
                    ),
                  ),
                ),
                PackageTypeID: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Read Only. The ID of the package type used for this content.'),
                  ),
                ),
                TypeID: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The type of content.'),
                  ),
                ),
              }),
              v.description('The definition of the content for submission'),
            ),
            JobRunID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('ReadOnly. The ID of the JobRun which will build the content package.'),
            ),
            PackageID: v.pipe(
              v.string(),
              v.description('The ID of package generated by this content submission.'),
            ),
            ReleaseNotes: v.pipe(
              v.string(),
              v.description('Release Notes for this ContentSubmission'),
            ),
            Repository: v.pipe(
              v.string(),
              v.description('The SVN repository used as the source of this content submission'),
            ),
            Revision: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The SVN revision used as the source of this content submission.'),
            ),
            SubmissionDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The UTC date and time the content submission was made.'),
            ),
            UserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Read Only. The ID of the user who submitted the content'),
            ),
            Version: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
              ),
            ),
          }),
        ),
        v.description('A content submission'),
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
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
            },
            'application/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
            },
            'text/json': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
            },
            'text/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a ContentSubmission by ID',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ includeAttributes: v.string() }))),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Attributes: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ContentSubmissionID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The ID of the content submission to which this attribute belongs.',
                          ),
                        ),
                      ),
                      ID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this attribute.'),
                        ),
                      ),
                      Name: v.pipe(
                        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                        v.description('The name of this Attribute.'),
                      ),
                      Value: v.optional(
                        v.pipe(v.string(), v.description('The value of this Attribute')),
                      ),
                    }),
                    v.description('The definition of the content for submission'),
                  ),
                ),
              ),
              v.description('Attributes of this ContentSubmission'),
            ),
            BuildID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
              ),
            ),
            ContentDefinitionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the Content Definition.'),
            ),
            ContentSubmissionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this Content Submission.'),
            ),
            Definition: v.pipe(
              v.object({
                Attributes: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.object({
                            ContentDefinitionID: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    minimum: -2147483648,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'The ID of the content definition to which this attribute belongs.',
                                ),
                              ),
                            ),
                            ID: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    minimum: -2147483648,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('The ID of this attribute.'),
                              ),
                            ),
                            Name: v.pipe(
                              v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                              v.description('The name of this Attribute.'),
                            ),
                            Value: v.optional(
                              v.pipe(v.string(), v.description('The value of this Attribute')),
                            ),
                          }),
                          v.description(
                            'An attribute of a definition of the content for submission',
                          ),
                        ),
                      ),
                    ),
                    v.description('Attributes of this ContentDefinition'),
                  ),
                ),
                ContentDefinitionID: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The ID of this content definition.'),
                  ),
                ),
                Description: v.pipe(
                  v.string(),
                  v.description(
                    'The description used on the package type in the AGCO Update System',
                  ),
                ),
                Name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The name of this content. Name must be valid for Attribute on PackageType.',
                    ),
                  ),
                ),
                PackageTypeID: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Read Only. The ID of the package type used for this content.'),
                  ),
                ),
                TypeID: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The type of content.'),
                  ),
                ),
              }),
              v.description('The definition of the content for submission'),
            ),
            JobRunID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('ReadOnly. The ID of the JobRun which will build the content package.'),
            ),
            PackageID: v.pipe(
              v.string(),
              v.description('The ID of package generated by this content submission.'),
            ),
            ReleaseNotes: v.pipe(
              v.string(),
              v.description('Release Notes for this ContentSubmission'),
            ),
            Repository: v.pipe(
              v.string(),
              v.description('The SVN repository used as the source of this content submission'),
            ),
            Revision: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The SVN revision used as the source of this content submission.'),
            ),
            SubmissionDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The UTC date and time the content submission was made.'),
            ),
            UserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Read Only. The ID of the user who submitted the content'),
            ),
            Version: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
              ),
            ),
          }),
        ),
        v.description('A content submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Attributes for a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Attribute to a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ContentSubmissionID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the content submission to which this attribute belongs.'),
            ),
          ),
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this attribute.'),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
            v.description('The name of this Attribute.'),
          ),
          Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
        }),
        v.description('The definition of the content for submission'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ContentSubmissionID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The ID of the content submission to which this attribute belongs.',
                  ),
                ),
              ),
              ID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of this attribute.'),
                ),
              ),
              Name: v.pipe(
                v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                v.description('The name of this Attribute.'),
              ),
              Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
            }),
            v.description('The definition of the content for submission'),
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
            'application/json': { schema: resolver(BuildSystemSharedInterfacesIJobRunSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedInterfacesIJobRunSchema) },
            'text/json': { schema: resolver(BuildSystemSharedInterfacesIJobRunSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedInterfacesIJobRunSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the status of a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      v.object({
        contentSubmissionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeActivityRunDetails: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a total count of dealers per country',
      tags: ['DealerByCountry'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(APIPagedResponseDealerDBModelsDealerSchema) },
            'text/json': { schema: resolver(APIPagedResponseDealerDBModelsDealerSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of dealers.',
      tags: ['Dealers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Brand: v.string(),
          ShippingCountry: v.string(),
          DealerName: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(DealerDBModelsDealerSchema) },
            'application/xml': { schema: resolver(DealerDBModelsDealerSchema) },
            'text/json': { schema: resolver(DealerDBModelsDealerSchema) },
            'text/xml': { schema: resolver(DealerDBModelsDealerSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Lookup a dealer using a dealer code.',
      tags: ['Dealers'],
    }),
    validator('param', v.object({ DealerCode: v.string() })),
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
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of file metadata.',
      tags: ['Files'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Create the metadata for a file before uploading. The State of the File should be 'Created'.",
      tags: ['Files'],
    }),
    validator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          CRC: v.pipe(
            v.string(),
            v.description(
              'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
            ),
          ),
          ContentType: v.pipe(
            v.string(),
            v.description('The type of file; sent as the content-type header.'),
          ),
          Description: v.pipe(v.string(), v.description('The description of the file.')),
          Id: v.optional(v.pipe(v.string(), v.description('The Id of the file.'))),
          IsPublic: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicates whether this file is available to the public for download.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
          Path: v.pipe(v.string(), v.description('The Path of the file.')),
          Size: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              ),
            ),
          ),
          State: v.pipe(
            v.picklist(['Created', 'Available', 'Removed']),
            v.description("Indicates the state of this file. Must be 'Created' when created."),
          ),
        }),
        v.description('A language used for string translations.'),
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
            'application/json': { schema: resolver(GlobalResourcesSharedModelsFileDownloadSchema) },
            'application/xml': { schema: resolver(GlobalResourcesSharedModelsFileDownloadSchema) },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsFileDownloadSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsFileDownloadSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a file's metadata.",
      tags: ['Files'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the metadata for a file. Size may not be modified by the client.',
      tags: ['Files'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          CRC: v.pipe(
            v.string(),
            v.description(
              'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
            ),
          ),
          ContentType: v.pipe(
            v.string(),
            v.description('The type of file; sent as the content-type header.'),
          ),
          Description: v.pipe(v.string(), v.description('The description of the file.')),
          Id: v.optional(v.pipe(v.string(), v.description('The Id of the file.'))),
          IsPublic: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicates whether this file is available to the public for download.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
          Path: v.pipe(v.string(), v.description('The Path of the file.')),
          Size: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              ),
            ),
          ),
          State: v.pipe(
            v.picklist(['Created', 'Available', 'Removed']),
            v.description("Indicates the state of this file. Must be 'Created' when created."),
          ),
        }),
        v.description('A language used for string translations.'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary:
        "Mark a file as 'Removed'. Disables download of the file and hides metadata from GET all method",
      tags: ['Files'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Download the contents of a file. The current State of the File should be 'Available'.",
      tags: ['Files'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Upload the contents of a file. The current State of the File should be 'Created'.",
      tags: ['Files'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
                APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of file metadata.',
      tags: ['GlobalImageCategories'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Create the metadata for a file before uploading. The State should be 'Created'.",
      tags: ['GlobalImageCategories'],
    }),
    validator('json', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    validator('form', GlobalResourcesSharedModelsGlobalImageCategorySchema),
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
              schema: resolver(GlobalResourcesSharedModelsGlobalImageCategorySchema),
            },
            'application/xml': {
              schema: resolver(GlobalResourcesSharedModelsGlobalImageCategorySchema),
            },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsGlobalImageCategorySchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsGlobalImageCategorySchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a file's metadata.",
      tags: ['GlobalImageCategories'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of GlobalImage.',
      tags: ['GlobalImages'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          categoryId: v.string(),
          publisher: v.string(),
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.partial(
        v.object({
          overridePublisherOrDate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
          Categories: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
              v.description('The category of the file.'),
            ),
          ),
          Date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date of the file.'),
            ),
          ),
          Description: v.pipe(v.string(), v.description('The description of the file.')),
          Height: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The height of the file.'),
          ),
          Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Metadata.'))),
          Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
          Publisher: v.optional(v.pipe(v.string(), v.description('The Publisher of the file.'))),
          Size: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              ),
            ),
          ),
          State: v.pipe(
            v.picklist(['Created', 'Available', 'Removed']),
            v.description(
              "Indicates the state of this file. Must be 'Created' when created. Read Only.",
            ),
          ),
          ThumbnailCRC: v.pipe(
            v.string(),
            v.description('The Hash of the thumbnail file (SHA256, HEX-encoded).'),
          ),
          ThumbnailSize: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              ),
            ),
          ),
          Width: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The width of the file.'),
          ),
        }),
        v.description('An image from the Global Image library.'),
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
            'application/json': { schema: resolver(GlobalResourcesSharedModelsGlobalImageSchema) },
            'application/xml': { schema: resolver(GlobalResourcesSharedModelsGlobalImageSchema) },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsGlobalImageSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsGlobalImageSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a GlobalImage's metadata.",
      tags: ['GlobalImages'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the metadata for an image.',
      tags: ['GlobalImages'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          overridePublisherOrDate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
          Categories: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
              v.description('The category of the file.'),
            ),
          ),
          Date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date of the file.'),
            ),
          ),
          Description: v.pipe(v.string(), v.description('The description of the file.')),
          Height: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The height of the file.'),
          ),
          Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Metadata.'))),
          Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
          Publisher: v.optional(v.pipe(v.string(), v.description('The Publisher of the file.'))),
          Size: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              ),
            ),
          ),
          State: v.pipe(
            v.picklist(['Created', 'Available', 'Removed']),
            v.description(
              "Indicates the state of this file. Must be 'Created' when created. Read Only.",
            ),
          ),
          ThumbnailCRC: v.pipe(
            v.string(),
            v.description('The Hash of the thumbnail file (SHA256, HEX-encoded).'),
          ),
          ThumbnailSize: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
              ),
            ),
          ),
          Width: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The width of the file.'),
          ),
        }),
        v.description('An image from the Global Image library.'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary:
        "Mark a file as 'Removed'. Disables download of the image and hides metadata from GET all method",
      tags: ['GlobalImages'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Download the contents of a GlobalImage. The current State of the GlobalImage should be 'Available'.",
      tags: ['GlobalImages'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          isFullImage: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Upload the contents of a GlobalImage. The current State of the File for the GlobalImage should be 'Created'.",
      tags: ['GlobalImages'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          isFullImage: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Add a Language to support for translations. Accepts a Language object. Returns the Id of the created object.',
      tags: ['Languages'],
    }),
    validator('json', GlobalResourcesSharedModelsLanguageSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Description: v.pipe(
            v.string(),
            v.description('The description of the language (e.g. “English – United States”).'),
          ),
          IsDeleted: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether the API supports the language. Must be false when created. Read Only.',
              ),
            ),
          ),
          LocaleId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The Locale Id of the language.'),
          ),
        }),
        v.description('A language used for string translations.'),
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
            'application/json': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
            'application/xml': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a language by its id. Returns a Language object',
      tags: ['Languages'],
    }),
    validator(
      'param',
      v.object({
        LocaleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a language’s description. Accepts a Language object.',
      tags: ['Languages'],
    }),
    validator(
      'param',
      v.object({
        LocaleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsLanguageSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Description: v.pipe(
            v.string(),
            v.description('The description of the language (e.g. “English – United States”).'),
          ),
          IsDeleted: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether the API supports the language. Must be false when created. Read Only.',
              ),
            ),
          ),
          LocaleId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The Locale Id of the language.'),
          ),
        }),
        v.description('A language used for string translations.'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Remove a Language from those supported for translations. Marks language as deleted.',
      tags: ['Languages'],
    }),
    validator(
      'param',
      v.object({
        LocaleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
            'application/xml': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
            'text/json': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
            'text/xml': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a license activation.',
      tags: ['LicenseActivations'],
    }),
    validator('json', DealerDBModelsLicenseActivationCreateSchema),
    validator('form', DealerDBModelsLicenseActivationCreateSchema),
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
            'application/json': { schema: resolver(v.boolean()) },
            'application/xml': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
            'text/xml': { schema: resolver(v.boolean()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Register an EDT Lite with the Server',
      tags: ['LicenseActivations'],
    }),
    validator('json', DealerDBModelsEDTLiteRegistrationSchema),
    validator('form', DealerDBModelsEDTLiteRegistrationSchema),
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
            'application/json': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
            'application/xml': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
            'text/json': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
            'text/xml': { schema: resolver(DealerDBModelsLicenseActivationSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a license activiation.',
      tags: ['LicenseActivations'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', DealerDBModelsLicenseActivationUpdateSchema),
    validator('form', DealerDBModelsLicenseActivationUpdateSchema),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Confirm that the client has applied the updated license.',
      tags: ['LicenseActivations'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', DealerDBModelsLicenseActivationConfirmSchema),
    validator('form', DealerDBModelsLicenseActivationConfirmSchema),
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
            'application/json': { schema: resolver(APIPagedResponseDealerDBModelsLicenseSchema) },
            'text/json': { schema: resolver(APIPagedResponseDealerDBModelsLicenseSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets a list of licenses with the specified criteria.',
      tags: ['Licenses'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          VoucherCode: v.string(),
          DealerCode: v.string(),
          Status: v.picklist(['Active', 'Inactive', 'All']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(DealerDBModelsLicenseSchema) },
            'application/xml': { schema: resolver(DealerDBModelsLicenseSchema) },
            'text/json': { schema: resolver(DealerDBModelsLicenseSchema) },
            'text/xml': { schema: resolver(DealerDBModelsLicenseSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a license.',
      tags: ['Licenses'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsLogSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsLogSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the API System logs, most recent first.',
      tags: ['Logs'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Log entry',
      tags: ['Logs'],
    }),
    validator('query', v.object({ Message: v.string() })),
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
            'application/json': { schema: resolver(APIModelsLogSchema) },
            'application/xml': { schema: resolver(APIModelsLogSchema) },
            'text/json': { schema: resolver(APIModelsLogSchema) },
            'text/xml': { schema: resolver(APIModelsLogSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a log by ID',
      tags: ['Logs'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Sends an email message.',
      tags: ['Notifications'],
    }),
    validator('json', APIModelsNotificationSchema),
    validator(
      'form',
      v.object({
        CC_Addresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        IsBodyHtml: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        MessageBody: v.string(),
        Subject: v.string(),
        To_Addresses: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsPackageTypeSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsPackageTypeSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get all of the Package Types.',
      tags: ['PackageTypes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('json', UpdateSystemModelsPackageTypeSchema),
    validator(
      'form',
      v.object({
        Attribute: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
            ),
          ),
        ),
        Category: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
            ),
          ),
        ),
        Description: v.pipe(v.string(), v.description('The description of the package type')),
        Icon: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional.  The icon to use for the PackageType, in base 64'),
          ),
        ),
        InventoryFrequency: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
            ),
          ),
        ),
        InventoryPackage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The inventory package used to determine what version of this package type is installed.',
            ),
          ),
        ),
        LocalizedDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The StringID used to localize the description of the PackageType',
            ),
          ),
        ),
        LocalizedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The StringID used to localize the name of the PackageType'),
          ),
        ),
        MaxDeltaPackages: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The maximum number of "chained" delta packages to use when updating the client',
            ),
          ),
        ),
        PackageTypeID: v.optional(
          v.pipe(v.string(), v.description('Read Only. The package type id.')),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsPackageTypeSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsPackageTypeSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsPackageTypeSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsPackageTypeSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', UpdateSystemModelsPackageTypeSchema),
    validator(
      'form',
      v.object({
        Attribute: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
            ),
          ),
        ),
        Category: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
            ),
          ),
        ),
        Description: v.pipe(v.string(), v.description('The description of the package type')),
        Icon: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional.  The icon to use for the PackageType, in base 64'),
          ),
        ),
        InventoryFrequency: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
            ),
          ),
        ),
        InventoryPackage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The inventory package used to determine what version of this package type is installed.',
            ),
          ),
        ),
        LocalizedDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The StringID used to localize the description of the PackageType',
            ),
          ),
        ),
        LocalizedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The StringID used to localize the name of the PackageType'),
          ),
        ),
        MaxDeltaPackages: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The maximum number of "chained" delta packages to use when updating the client',
            ),
          ),
        ),
        PackageTypeID: v.optional(
          v.pipe(v.string(), v.description('Read Only. The package type id.')),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a package type that a user can see.',
      tags: ['PackageTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes a package type a user could see.',
      tags: ['PackageTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get all of the Package Type to Bundle Relationships.',
      tags: ['PackageTypetoBundles'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          BundleID: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Package Type ID to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    validator(
      'form',
      v.object({
        BundleID: v.pipe(v.string(), v.description('The bundle to include the package in.')),
        PackageTypeID: v.pipe(
          v.string(),
          v.description('The package type id of the package to include'),
        ),
        PackageVersion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The package version of the package to include'),
        ),
        Priority: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          ),
        ),
        SubscriptionType: v.optional(
          v.pipe(
            v.picklist(['Required', 'IncludeByDefault', 'ExcludeByDefault']),
            v.description(
              'Optional. The type of subscription supported.  The default subscription type is Required.',
            ),
          ),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a new Package Type ID to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    validator(
      'form',
      v.object({
        BundleID: v.pipe(v.string(), v.description('The bundle to include the package in.')),
        PackageTypeID: v.pipe(
          v.string(),
          v.description('The package type id of the package to include'),
        ),
        PackageVersion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The package version of the package to include'),
        ),
        Priority: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          ),
        ),
        SubscriptionType: v.optional(
          v.pipe(
            v.picklist(['Required', 'IncludeByDefault', 'ExcludeByDefault']),
            v.description(
              'Optional. The type of subscription supported.  The default subscription type is Required.',
            ),
          ),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package Type to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('query', v.object({ BundleID: v.string(), PackageTypeID: v.string() })),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsPackageSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsPackageSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'List Packages.',
      tags: ['Packages'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PackageTypeID: v.string(),
          Version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Released: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Package to the Update System.',
      tags: ['Packages'],
    }),
    validator('json', UpdateSystemModelsPackageSchema),
    validator(
      'form',
      v.object({
        Autorun: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Value is true if package should run automatically. Default value is false.',
            ),
          ),
        ),
        CRC: v.pipe(v.string(), v.description('The CRC used to validate the download.')),
        Description: v.pipe(v.string(), v.description('The package description')),
        LocalizedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The StringID used to localize the name of the Package'),
          ),
        ),
        Notes: v.optional(v.pipe(v.string(), v.description('Notes about the package'))),
        PackageID: v.optional(v.pipe(v.string(), v.description('Read Only. The package ID'))),
        PackageTypeID: v.pipe(
          v.string(),
          v.description('The id of the package type this package belongs to.'),
        ),
        PreviousVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description(
              'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
            ),
          ),
        ),
        ReleaseDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the package was released'),
        ),
        Released: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('True if the package is released.  Default value is False.'),
          ),
        ),
        RemoveOnSuccess: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'True to remove the package after successful execution.  Default value is False.',
            ),
          ),
        ),
        Size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
            ),
          ),
        ),
        Switches: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The command line arguments for the package.  Default value is an empty string.',
            ),
          ),
        ),
        Url: v.pipe(v.string(), v.description('The Url to download the package from.')),
        Version: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('The version.'),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsPackageSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsPackageSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsPackageSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsPackageSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Find a Package.',
      tags: ['Packages'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Packge to the Update System.',
      tags: ['Packages'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', UpdateSystemModelsPackageSchema),
    validator(
      'form',
      v.object({
        Autorun: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Value is true if package should run automatically. Default value is false.',
            ),
          ),
        ),
        CRC: v.pipe(v.string(), v.description('The CRC used to validate the download.')),
        Description: v.pipe(v.string(), v.description('The package description')),
        LocalizedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The StringID used to localize the name of the Package'),
          ),
        ),
        Notes: v.optional(v.pipe(v.string(), v.description('Notes about the package'))),
        PackageID: v.optional(v.pipe(v.string(), v.description('Read Only. The package ID'))),
        PackageTypeID: v.pipe(
          v.string(),
          v.description('The id of the package type this package belongs to.'),
        ),
        PreviousVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description(
              'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
            ),
          ),
        ),
        ReleaseDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the package was released'),
        ),
        Released: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('True if the package is released.  Default value is False.'),
          ),
        ),
        RemoveOnSuccess: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'True to remove the package after successful execution.  Default value is False.',
            ),
          ),
        ),
        Size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
            ),
          ),
        ),
        Switches: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The command line arguments for the package.  Default value is an empty string.',
            ),
          ),
        ),
        Url: v.pipe(v.string(), v.description('The Url to download the package from.')),
        Version: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('The version.'),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package.',
      tags: ['Packages'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsPermissionSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsPermissionSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'List Permissions',
      tags: ['Permissions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Adds a Permission',
      tags: ['Permissions'],
    }),
    validator('json', APIModelsPermissionSchema),
    validator(
      'form',
      v.object({
        DataDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of data to be provided with Role Authorization'),
          ),
        ),
        DataRequired: v.pipe(
          v.picklist(['Yes', 'No', 'Optional']),
          v.description('Indicates if data is required or optional'),
        ),
        Description: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The identifier of the permission.'),
          ),
        ),
        Name: v.pipe(v.string(), v.description('The name of the permission.')),
      }),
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
            'application/json': { schema: resolver(APIModelsPermissionSchema) },
            'application/xml': { schema: resolver(APIModelsPermissionSchema) },
            'text/json': { schema: resolver(APIModelsPermissionSchema) },
            'text/xml': { schema: resolver(APIModelsPermissionSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Permission',
      tags: ['Permissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', APIModelsPermissionSchema),
    validator(
      'form',
      v.object({
        DataDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of data to be provided with Role Authorization'),
          ),
        ),
        DataRequired: v.pipe(
          v.picklist(['Yes', 'No', 'Optional']),
          v.description('Indicates if data is required or optional'),
        ),
        Description: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The identifier of the permission.'),
          ),
        ),
        Name: v.pipe(v.string(), v.description('The name of the permission.')),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of Priority Packages by Client.',
      tags: ['PriorityPackages'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ClientID: v.string(),
          Status: v.picklist(['Active', 'Completed', 'All']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Priority Package for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('json', UpdateSystemModelsPriorityPackageSchema),
    validator(
      'form',
      v.object({
        Autorun: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
            ),
          ),
        ),
        CRC: v.optional(
          v.pipe(v.string(), v.description('Read Only. From the package specified by package ID.')),
        ),
        ClientID: v.pipe(
          v.string(),
          v.description('The ID of the client to receive the priority package'),
        ),
        Description: v.optional(
          v.pipe(v.string(), v.description('Read Only. From the package specified by package ID.')),
        ),
        Notes: v.optional(
          v.pipe(v.string(), v.description('Read Only. From the package specified by package ID.')),
        ),
        PackageID: v.pipe(
          v.string(),
          v.description('The ID of the package to push as a priority package.'),
        ),
        PackageTypeID: v.optional(
          v.pipe(v.string(), v.description('Read Only. From the package specified by package ID.')),
        ),
        PreviousVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Read Only. From the package specified by package ID.'),
          ),
        ),
        PriorityPackageID: v.optional(
          v.pipe(v.string(), v.description('Read Only. The ID of the priority package.')),
        ),
        ReleaseDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Read Only. From the package specified by package ID.\r\n            The date the package was released',
            ),
          ),
        ),
        Released: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Read Only. From the package specified by package ID.'),
          ),
        ),
        RemoveOnSuccess: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Read Only. From the package specified by package ID.'),
          ),
        ),
        Size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Read Only. From the package specified by package ID.'),
          ),
        ),
        Switches: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The command line arguments for the priority package.  Default value is an empty string.',
            ),
          ),
        ),
        TimeStamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Read Only. The timestamp of the priority package.'),
          ),
        ),
        Url: v.optional(
          v.pipe(v.string(), v.description('Read Only. From the package specified by package ID.')),
        ),
        Version: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Read Only. From the package specified by package ID.'),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsPriorityPackageSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsPriorityPackageSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsPriorityPackageSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsPriorityPackageSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Priority Packages for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Priority Package for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Release',
      tags: ['Release'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          visible: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundleID: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Release',
      tags: ['Release'],
    }),
    validator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            BuildDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Build Date'),
            ),
            BundleIDs: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('IDs of AUC Bundles associated with this Release.'),
            ),
            ReleaseDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Release Date'),
            ),
            ReleaseID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Release ID'),
            ),
            ReleaseNumber: v.pipe(v.string(), v.description('Release Number')),
            Visible: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Visible'),
            ),
          }),
        ),
        v.description('Release class'),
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
              schema: resolver(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
            },
            'application/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
            },
            'text/json': { schema: resolver(ContentSubmissionSharedBusinessEntitiesReleaseSchema) },
            'text/xml': { schema: resolver(ContentSubmissionSharedBusinessEntitiesReleaseSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a  Release by ID',
      tags: ['Release'],
    }),
    validator(
      'param',
      v.object({
        ReleaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Associates the release with a bundle.',
      tags: ['Release'],
    }),
    validator(
      'param',
      v.object({
        ReleaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        BundleId: v.string(),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes the association between a release and a bundle.',
      tags: ['Release'],
    }),
    validator(
      'param',
      v.object({
        ReleaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        BundleId: v.string(),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Release',
      tags: ['Release'],
    }),
    validator(
      'param',
      v.object({
        releaseId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            BuildDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Build Date'),
            ),
            BundleIDs: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('IDs of AUC Bundles associated with this Release.'),
            ),
            ReleaseDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Release Date'),
            ),
            ReleaseID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Release ID'),
            ),
            ReleaseNumber: v.pipe(v.string(), v.description('Release Number')),
            Visible: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Visible'),
            ),
          }),
        ),
        v.description('Release class'),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a summary of all Packages in a Bundle',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.object({
        BundleID: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsBundleSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsBundleSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of bundles for UpdateGroup.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.object({
        ID: v.string(),
        IncludeInactive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsClientInfoSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsClientInfoSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsClientInfoSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsClientInfoSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Client Information',
      tags: ['Reporting'],
    }),
    validator('query', v.object({ ClientID: v.string() })),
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
            'application/json': { schema: resolver(v.array(UpdateSystemModelsPackageSchema)) },
            'application/xml': { schema: resolver(v.array(UpdateSystemModelsPackageSchema)) },
            'text/json': { schema: resolver(v.array(UpdateSystemModelsPackageSchema)) },
            'text/xml': { schema: resolver(v.array(UpdateSystemModelsPackageSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the current packages for an update group.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.object({
        ID: v.string(),
        SubscriptionTypeFilter: v.optional(v.picklist(['RequiredOnly', 'Default', 'All'])),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsClientSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsClientSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsClientSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsClientSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Client in the Update System.',
      tags: ['Reporting'],
    }),
    validator('query', v.object({ ID: v.string() })),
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
                APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of current Client Subscriptions.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ClientID: v.string(),
          UpdateGroupID: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(UpdateSystemModelsPackageStatusSummarySchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsPackageStatusSummarySchema) },
            'text/json': { schema: resolver(UpdateSystemModelsPackageStatusSummarySchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsPackageStatusSummarySchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a summary report for a Specific Package',
      tags: ['Reporting'],
    }),
    validator('query', v.object({ PackageID: v.string() })),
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
                APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of subscribed clients',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          ClientID: v.string(),
          Tag: v.string(),
          ReportResult: v.string(),
          ReportResultIsValid: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ReportValue: v.string(),
          LastCheckInBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          LastCheckInAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          OrderBy: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(UpdateSystemModelsUpdateMetricsDataSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsUpdateMetricsDataSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsUpdateMetricsDataSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsUpdateMetricsDataSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get data for pie charts in UpdateMetrics.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      v.object({
        UpdateGroupID: v.string(),
        bundleNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsRoleSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsRoleSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'List Roles',
      tags: ['Roles'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
          permissionID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          permissionName: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Adds a User Role',
      tags: ['Roles'],
    }),
    validator('json', APIModelsRoleSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Description: v.pipe(v.string(), v.description('Role description')),
          Id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description("The role's identifier."),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)),
            v.description(
              'The name of the role. Must be alpha-numeric strings separated by a period (.).',
            ),
          ),
        }),
        v.description('Defines an API Role'),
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
            'application/json': { schema: resolver(APIModelsRoleSchema) },
            'application/xml': { schema: resolver(APIModelsRoleSchema) },
            'text/json': { schema: resolver(APIModelsRoleSchema) },
            'text/xml': { schema: resolver(APIModelsRoleSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a User Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', APIModelsRoleSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Description: v.pipe(v.string(), v.description('Role description')),
          Id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description("The role's identifier."),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)),
            v.description(
              'The name of the role. Must be alpha-numeric strings separated by a period (.).',
            ),
          ),
        }),
        v.description('Defines an API Role'),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsPermissionSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsPermissionSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the Permissions for a Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', v.array(APIModelsRolePermissionChangeSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(APIModelsRolePermissionChangeSchema),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsUserSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsUserSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get all user's in a role",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: "Update a Role's users",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', v.array(APIModelsRoleUserChangeSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            Action: v.pipe(
              v.picklist(['Grant', 'Revoke']),
              v.description('The action to take with the user'),
            ),
            Id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The Id of the User'),
            ),
          }),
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
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Definitions.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          modifiedAfterTimestamp: v.string(),
          includeTranslations: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stringText: v.string(),
          descriptionText: v.string(),
          useFullText: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeDeletedLanguages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          languageIds: v.string(),
          stringIds: v.string(),
          matchingTranslationsOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Update StringDefinition objects. Accepts an array of StringDefinition objects. This endpoint will add StringDefinitionChange objects to the database. The DescriptionForTranslator may not be modified after a String is submitted for translation.',
      tags: ['StringDefinitions'],
    }),
    validator('json', v.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              DescriptionForTranslator: v.pipe(
                v.string(),
                v.description('The description of the string to be translated.'),
              ),
              DoNotTranslate: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('True if the string should not be translated. False by default.'),
                ),
              ),
              Id: v.optional(
                v.pipe(v.string(), v.description('The identifier for the string. Read Only.')),
              ),
              ParameterCount: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The number of parameters expected for the string.'),
                ),
              ),
              Timestamp: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A value indicating the last modification of this string. Read Only.',
                  ),
                ),
              ),
              Translations: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.object({
                          AuthorId: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The id of the user to last edit thie translation'),
                            ),
                          ),
                          LanguageId: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The id of the language of the translation'),
                            ),
                          ),
                          State: v.optional(
                            v.pipe(
                              v.picklist([
                                'Original',
                                'Requested',
                                'Processing',
                                'Processed',
                                'Validated',
                                'Invalidated',
                                'RequestPending',
                                'CreatePending',
                              ]),
                              v.description('The state of the translation'),
                            ),
                          ),
                          StringId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The id of the string that is translated'),
                            ),
                          ),
                          StringValue: v.pipe(v.string(), v.description('The translated string')),
                          Timestamp: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A value indicating the last modification of this translation. Read Only.',
                              ),
                            ),
                          ),
                        }),
                        v.description('A translation of a string in a specific language'),
                      ),
                    ),
                  ),
                  v.description('Translations for the string.'),
                ),
              ),
            }),
            v.description('The definition of a string to be translated'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Create StringDefinition object. The originating translation must be provided. Accepts an array of StringDefinition objects. Returns nothing.',
      tags: ['StringDefinitions'],
    }),
    validator('json', v.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              DescriptionForTranslator: v.pipe(
                v.string(),
                v.description('The description of the string to be translated.'),
              ),
              DoNotTranslate: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('True if the string should not be translated. False by default.'),
                ),
              ),
              Id: v.optional(
                v.pipe(v.string(), v.description('The identifier for the string. Read Only.')),
              ),
              ParameterCount: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The number of parameters expected for the string.'),
                ),
              ),
              Timestamp: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A value indicating the last modification of this string. Read Only.',
                  ),
                ),
              ),
              Translations: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.object({
                          AuthorId: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The id of the user to last edit thie translation'),
                            ),
                          ),
                          LanguageId: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The id of the language of the translation'),
                            ),
                          ),
                          State: v.optional(
                            v.pipe(
                              v.picklist([
                                'Original',
                                'Requested',
                                'Processing',
                                'Processed',
                                'Validated',
                                'Invalidated',
                                'RequestPending',
                                'CreatePending',
                              ]),
                              v.description('The state of the translation'),
                            ),
                          ),
                          StringId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The id of the string that is translated'),
                            ),
                          ),
                          StringValue: v.pipe(v.string(), v.description('The translated string')),
                          Timestamp: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A value indicating the last modification of this translation. Read Only.',
                              ),
                            ),
                          ),
                        }),
                        v.description('A translation of a string in a specific language'),
                      ),
                    ),
                  ),
                  v.description('Translations for the string.'),
                ),
              ),
            }),
            v.description('The definition of a string to be translated'),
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
              schema: resolver(GlobalResourcesSharedModelsStringDefinitionSchema),
            },
            'application/xml': {
              schema: resolver(GlobalResourcesSharedModelsStringDefinitionSchema),
            },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsStringDefinitionSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsStringDefinitionSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Definitions.',
      tags: ['StringDefinitions'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          includeTranslations: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeDeletedLanguages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          languageIds: v.string(),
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
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Translations.',
      tags: ['StringTranslations'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          modifiedAfterTimestamp: v.string(),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update corrections to string translations',
      tags: ['StringTranslations'],
    }),
    validator('json', v.array(GlobalResourcesSharedModelsStringTranslationSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              AuthorId: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The id of the user to last edit thie translation'),
                ),
              ),
              LanguageId: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The id of the language of the translation'),
                ),
              ),
              State: v.optional(
                v.pipe(
                  v.picklist([
                    'Original',
                    'Requested',
                    'Processing',
                    'Processed',
                    'Validated',
                    'Invalidated',
                    'RequestPending',
                    'CreatePending',
                  ]),
                  v.description('The state of the translation'),
                ),
              ),
              StringId: v.optional(
                v.pipe(v.string(), v.description('The id of the string that is translated')),
              ),
              StringValue: v.pipe(v.string(), v.description('The translated string')),
              Timestamp: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A value indicating the last modification of this translation. Read Only.',
                  ),
                ),
              ),
            }),
            v.description('A translation of a string in a specific language'),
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
              schema: resolver(GlobalResourcesSharedModelsStringTranslationSchema),
            },
            'application/xml': {
              schema: resolver(GlobalResourcesSharedModelsStringTranslationSchema),
            },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsStringTranslationSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsStringTranslationSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a single translation based upon stringId and languageId',
      tags: ['StringTranslations'],
    }),
    validator(
      'param',
      v.object({
        stringId: v.string(),
        languageId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a string value or a state for a string translation.',
      tags: ['StringTranslations'],
    }),
    validator(
      'param',
      v.object({
        stringId: v.string(),
        languageId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsStringTranslationSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AuthorId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The id of the user to last edit thie translation'),
            ),
          ),
          LanguageId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The id of the language of the translation'),
            ),
          ),
          State: v.optional(
            v.pipe(
              v.picklist([
                'Original',
                'Requested',
                'Processing',
                'Processed',
                'Validated',
                'Invalidated',
                'RequestPending',
                'CreatePending',
              ]),
              v.description('The state of the translation'),
            ),
          ),
          StringId: v.optional(
            v.pipe(v.string(), v.description('The id of the string that is translated')),
          ),
          StringValue: v.pipe(v.string(), v.description('The translated string')),
          Timestamp: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A value indicating the last modification of this translation. Read Only.',
              ),
            ),
          ),
        }),
        v.description('A translation of a string in a specific language'),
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
              schema: resolver(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of TranslationKeys.',
      tags: ['TranslationKeys'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          keyNames: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a translationKey object.',
      tags: ['TranslationKeys'],
    }),
    validator('json', OASSupportSharedModelsTranslationKeySchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The identifier for the translationKey. Read Only.'),
            ),
          ),
          KeyName: v.pipe(
            v.string(),
            v.description('The key name of the item. One example is tkODX_HWIKM14R01'),
          ),
          StringID: v.pipe(v.string(), v.description('Foreign key to StringDefinitionID')),
        }),
        v.description(
          'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
        ),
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
            'application/json': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
            'application/xml': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
            'text/json': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
            'text/xml': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get TranslationKey by ID',
      tags: ['TranslationKeys'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the StringID of the translationKey object.',
      tags: ['TranslationKeys'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', OASSupportSharedModelsTranslationKeySchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The identifier for the translationKey. Read Only.'),
            ),
          ),
          KeyName: v.pipe(
            v.string(),
            v.description('The key name of the item. One example is tkODX_HWIKM14R01'),
          ),
          StringID: v.pipe(v.string(), v.description('Foreign key to StringDefinitionID')),
        }),
        v.description(
          'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
        ),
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
                APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Create a translation request. Accepts a TranslationRequest object. Returns the Id of the created object. The state of the TranslationRequest must be ‘NotSubmitted’.',
      tags: ['TranslationRequests'],
    }),
    validator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ApprovalUserId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user from which approval for the request is required'),
            ),
          ),
          CCEmailAddresses: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Additional email addresses to CC on emails pertaining to the request'),
          ),
          ChargeToAccount: v.pipe(
            v.string(),
            v.description('The account to charge for the request'),
          ),
          Deadline: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
            ),
          ),
          Id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the request'),
            ),
          ),
          LocaleIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Locale IDs to which these strings are requested to be translated'),
          ),
          Notes: v.pipe(
            v.string(),
            v.description('Additional notes or comments about the request'),
          ),
          QuestionsUserId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The ID of the user to which to address questions regarding the request',
              ),
            ),
          ),
          State: v.pipe(
            v.picklist(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']),
            v.description('The state of the request'),
          ),
          SubmittedBy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the User that submitted the request'),
            ),
          ),
          TranslatorEmail: v.optional(
            v.pipe(v.string(), v.description('The email address for the translator')),
          ),
          TranslatorName: v.optional(
            v.pipe(v.string(), v.description('The name of the translator')),
          ),
        }),
        v.description('A request to translate specified strings into specified locales'),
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
              schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema),
            },
            'application/xml': {
              schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema),
            },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a TranslationRequest object by id. Accepts a TranslationRequest object.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          doResendRequest: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ApprovalUserId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user from which approval for the request is required'),
            ),
          ),
          CCEmailAddresses: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Additional email addresses to CC on emails pertaining to the request'),
          ),
          ChargeToAccount: v.pipe(
            v.string(),
            v.description('The account to charge for the request'),
          ),
          Deadline: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
            ),
          ),
          Id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the request'),
            ),
          ),
          LocaleIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Locale IDs to which these strings are requested to be translated'),
          ),
          Notes: v.pipe(
            v.string(),
            v.description('Additional notes or comments about the request'),
          ),
          QuestionsUserId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The ID of the user to which to address questions regarding the request',
              ),
            ),
          ),
          State: v.pipe(
            v.picklist(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']),
            v.description('The state of the request'),
          ),
          SubmittedBy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the User that submitted the request'),
            ),
          ),
          TranslatorEmail: v.optional(
            v.pipe(v.string(), v.description('The email address for the translator')),
          ),
          TranslatorName: v.optional(
            v.pipe(v.string(), v.description('The name of the translator')),
          ),
        }),
        v.description('A request to translate specified strings into specified locales'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', v.array(v.string())),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator('json', v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of this attribute.'),
                ),
              ),
              Name: v.pipe(
                v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                v.description('The name of this Attribute.'),
              ),
              TranslationSetID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of the translation set to which this attribute belongs.'),
                ),
              ),
              Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
            }),
            v.description('An attribute of a'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this attribute.'),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
            v.description('The name of this Attribute.'),
          ),
          TranslationSetID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the translation set to which this attribute belongs.'),
            ),
          ),
          Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
        }),
        v.description('An attribute of a'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a set of TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema),
            },
            'application/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema),
            },
            'text/json': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema),
            },
            'text/xml': {
              schema: resolver(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          translationRequestID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          state: v.picklist([
            'OutForProcessing',
            'Processing',
            'PendingApproval',
            'OutForTranslation',
            'Cancelled',
            'Completed',
          ]),
          stringId: v.string(),
          languageId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeAttributes: v.string(),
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
              schema: resolver(GlobalResourcesSharedModelsTranslationSetSchema),
            },
            'application/xml': {
              schema: resolver(GlobalResourcesSharedModelsTranslationSetSchema),
            },
            'text/json': { schema: resolver(GlobalResourcesSharedModelsTranslationSetSchema) },
            'text/xml': { schema: resolver(GlobalResourcesSharedModelsTranslationSetSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ includeAttributes: v.string() }))),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Update a Translation Set. Accepts a TranslationSet object. Only the state property may be updated.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          Attributes: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this attribute.'),
                        ),
                      ),
                      Name: v.pipe(
                        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                        v.description('The name of this Attribute.'),
                      ),
                      TranslationSetID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The ID of the translation set to which this attribute belongs.',
                          ),
                        ),
                      ),
                      Value: v.optional(
                        v.pipe(v.string(), v.description('The value of this Attribute')),
                      ),
                    }),
                    v.description('An attribute of a'),
                  ),
                ),
              ),
              v.description('Attributes of the Translation Set'),
            ),
          ),
          FileIDs: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'IDs for files related to this translation set. For example, the original and processed files',
            ),
          ),
          Id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The id of the TranslationSet.'),
            ),
          ),
          InDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The date the translation set was returned.'),
            ),
          ),
          Notes: v.optional(v.pipe(v.string(), v.description('Notes on the TranslationSet'))),
          OutDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The date the translation set was sent out.'),
            ),
          ),
          State: v.pipe(
            v.picklist([
              'OutForProcessing',
              'Processing',
              'PendingApproval',
              'OutForTranslation',
              'Cancelled',
              'Completed',
            ]),
            v.description('An enum indicating the state of the translation set'),
          ),
          TranslationRequestID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Read Only. The Id of the TranslationRequest which generated this translation set.',
              ),
            ),
          ),
        }),
        v.description('A set of strings submitted for translation'),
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
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a PagedResponse of TranslationSetAttribute objects',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this attribute.'),
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
            v.description('The name of this Attribute.'),
          ),
          TranslationSetID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the translation set to which this attribute belongs.'),
            ),
          ),
          Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
        }),
        v.description('An attribute of a'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of this attribute.'),
                ),
              ),
              Name: v.pipe(
                v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
                v.description('The name of this Attribute.'),
              ),
              TranslationSetID: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('The ID of the translation set to which this attribute belongs.'),
                ),
              ),
              Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
            }),
            v.description('An attribute of a'),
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
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets the information needed to translate a string in a translation set',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
            },
            'application/xml': {
              schema: resolver(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
            },
            'text/json': {
              schema: resolver(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
            },
            'text/xml': {
              schema: resolver(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
              ),
            },
            'text/xml': {
              schema: resolver(
                APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a PagedResponse of TranslationSetString objects',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', v.array(GlobalResourcesSharedModelsTranslationSetStringSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              LanguageID: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('The ID of the language into which to translate the string'),
              ),
              StringID: v.pipe(
                v.string(),
                v.description('The Id of the string translation that has been requested'),
              ),
              StringValue: v.optional(
                v.pipe(v.string(), v.description('The string value returned from the translator')),
              ),
              TranslationSetId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('The id of the TranslationSet'),
              ),
            }),
            v.description(
              'The resulting translation in a translation set.  is the  to which the string will be translated.',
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
                APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of current Client Subscriptions.',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ClientID: v.string(),
          UpdateGroupID: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'DEPRECATED. Set client subscription status for an update group.',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'query',
      v.object({
        ClientID: v.string(),
        UpdateGroupID: v.string(),
        Active: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a subscription',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    validator(
      'form',
      v.object({
        Active: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('The subscription status.  The status is active by default.'),
          ),
        ),
        ClientID: v.pipe(
          v.string(),
          v.description('Read Only after creation. The client id of the subscriber.'),
        ),
        LastCheckin: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ReadOnly. The timestamp of the last checkin.'),
          ),
        ),
        RelationshipID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
            ),
          ),
        ),
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('Read Only after creation. The update group to subscribe to.'),
        ),
      }),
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
              schema: resolver(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
            },
            'application/xml': {
              schema: resolver(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
            },
            'text/json': {
              schema: resolver(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
            },
            'text/xml': { schema: resolver(UpdateSystemModelsUpdateGroupClientRelationshipSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a subscription by RelationshipID',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('param', v.object({ RelationshipID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Updates a Subscription',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('param', v.object({ RelationshipID: v.string() })),
    validator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    validator(
      'form',
      v.object({
        Active: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('The subscription status.  The status is active by default.'),
          ),
        ),
        ClientID: v.pipe(
          v.string(),
          v.description('Read Only after creation. The client id of the subscriber.'),
        ),
        LastCheckin: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ReadOnly. The timestamp of the last checkin.'),
          ),
        ),
        RelationshipID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
            ),
          ),
        ),
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('Read Only after creation. The update group to subscribe to.'),
        ),
      }),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Update Group Subscriptions',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          PackageTypeID: v.string(),
          ClientID: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    validator(
      'form',
      v.object({
        ClientID: v.pipe(v.string(), v.description('The ClientID.')),
        Include: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('True to receive content of type indicated by PackageTypeID.'),
        ),
        PackageTypeID: v.pipe(
          v.string(),
          v.description('The PackageType to set subscription status for'),
        ),
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('The Update Group this subscription is relevant for.'),
        ),
        UpdateGroupSubscriptionID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
            ),
          ),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator('json', v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            ClientID: v.pipe(v.string(), v.description('The ClientID.')),
            Include: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('True to receive content of type indicated by PackageTypeID.'),
            ),
            PackageTypeID: v.pipe(
              v.string(),
              v.description('The PackageType to set subscription status for'),
            ),
            UpdateGroupID: v.pipe(
              v.string(),
              v.description('The Update Group this subscription is relevant for.'),
            ),
            UpdateGroupSubscriptionID: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description(
                  'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
                ),
              ),
            ),
          }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator('json', v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            ClientID: v.pipe(v.string(), v.description('The ClientID.')),
            Include: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('True to receive content of type indicated by PackageTypeID.'),
            ),
            PackageTypeID: v.pipe(
              v.string(),
              v.description('The PackageType to set subscription status for'),
            ),
            UpdateGroupID: v.pipe(
              v.string(),
              v.description('The Update Group this subscription is relevant for.'),
            ),
            UpdateGroupSubscriptionID: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description(
                  'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
                ),
              ),
            ),
          }),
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
              schema: resolver(UpdateSystemModelsUpdateGroupSubscriptionSchema),
            },
            'application/xml': {
              schema: resolver(UpdateSystemModelsUpdateGroupSubscriptionSchema),
            },
            'text/json': { schema: resolver(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      v.object({
        UpdateGroupSubscriptionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      v.object({
        UpdateGroupSubscriptionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    validator(
      'form',
      v.object({
        ClientID: v.pipe(v.string(), v.description('The ClientID.')),
        Include: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('True to receive content of type indicated by PackageTypeID.'),
        ),
        PackageTypeID: v.pipe(
          v.string(),
          v.description('The PackageType to set subscription status for'),
        ),
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('The Update Group this subscription is relevant for.'),
        ),
        UpdateGroupSubscriptionID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
            ),
          ),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      v.object({
        UpdateGroupSubscriptionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsUpdateGroupSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Add a new Update Group.  The report field is a string that has a dot based request for a specific piece of submitted data.',
      tags: ['UpdateGroups'],
    }),
    validator('json', UpdateSystemModelsUpdateGroupSchema),
    validator(
      'form',
      v.object({
        Description: v.pipe(v.string(), v.description('The description of the update group')),
        ID: v.optional(v.string()),
        InventoryFrequency: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
            ),
          ),
        ),
        InventoryPackage: v.optional(
          v.pipe(v.string(), v.description('The Package ID of the package used for inventory')),
        ),
        LocalizedDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The StringID used to localize the description of the update group',
            ),
          ),
        ),
        LocalizedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The StringID used to localize the name of the update group'),
          ),
        ),
        Priority: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          ),
        ),
        ReportField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            ),
          ),
        ),
        UpdateType: v.pipe(v.string(), v.description('The update type name')),
        ValidatingField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            ),
          ),
        ),
        ValueToValidate: v.optional(
          v.pipe(v.string(), v.description('The value to validate the ValidationField against.')),
        ),
        Version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
            ),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsUpdateGroupSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsUpdateGroupSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsUpdateGroupSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsUpdateGroupSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Update Group by ID.',
      tags: ['UpdateGroups'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify an Update Group.',
      tags: ['UpdateGroups'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator('json', UpdateSystemModelsUpdateGroupSchema),
    validator(
      'form',
      v.object({
        Description: v.pipe(v.string(), v.description('The description of the update group')),
        ID: v.optional(v.string()),
        InventoryFrequency: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
            ),
          ),
        ),
        InventoryPackage: v.optional(
          v.pipe(v.string(), v.description('The Package ID of the package used for inventory')),
        ),
        LocalizedDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The StringID used to localize the description of the update group',
            ),
          ),
        ),
        LocalizedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The StringID used to localize the name of the update group'),
          ),
        ),
        Priority: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          ),
        ),
        ReportField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            ),
          ),
        ),
        UpdateType: v.pipe(v.string(), v.description('The update type name')),
        ValidatingField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            ),
          ),
        ),
        ValueToValidate: v.optional(
          v.pipe(v.string(), v.description('The value to validate the ValidationField against.')),
        ),
        Version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
            ),
          ),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Update Group.',
      tags: ['UpdateGroups'],
    }),
    validator('param', v.object({ ID: v.string() })),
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
              schema: resolver(APIPagedResponseUpdateSystemModelsBundleSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseUpdateSystemModelsBundleSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of bundles for UpdateGroup.',
      tags: ['UpdateGroups'],
    }),
    validator('param', v.object({ ID: v.string() })),
    validator(
      'query',
      v.object({
        IncludeInactive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add an updateGroup that a user can see.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes an update group a user could see.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSystemModelsCheckinResultSchema) },
            'application/xml': { schema: resolver(UpdateSystemModelsCheckinResultSchema) },
            'text/json': { schema: resolver(UpdateSystemModelsCheckinResultSchema) },
            'text/xml': { schema: resolver(UpdateSystemModelsCheckinResultSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Checks the Client ID into the Update System.',
      tags: ['UpdateSystem'],
    }),
    validator(
      'query',
      v.object({
        ClientID: v.string(),
        Preview: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        RunAllInventories: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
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
                APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get UserContentDefinitions',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          contentDefinitionID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a UserContentDefinition',
      tags: ['UserContentDefinitions'],
    }),
    validator('json', ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ContentDefinitionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the ContentDefinition.'),
            ),
            UserContentDefinitionID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Read Only. The ID of the User to ContentDefinition relationship.'),
            ),
            UserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the user.'),
            ),
          }),
        ),
        v.description('Relationship indicating that a User can manage submissions for the Content'),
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
              schema: resolver(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
            },
            'application/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
            },
            'text/json': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
            },
            'text/xml': {
              schema: resolver(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a UserContentDefinition by ID',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        userContentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a UserContentDefinition',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'param',
      v.object({
        userContentDefinitionID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsUserSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get users',
      tags: ['Users'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          email: v.string(),
          name: v.string(),
          hasRole: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(APIModelsUserSchema) },
            'application/xml': { schema: resolver(APIModelsUserSchema) },
            'text/json': { schema: resolver(APIModelsUserSchema) },
            'text/xml': { schema: resolver(APIModelsUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator('json', APIModelsUserSchema),
    validator(
      'form',
      v.partial(
        v.object({
          ChangePassword: v.pipe(
            v.string(),
            v.description(
              "Never Returned.  When changing a user's password, this field must contain the new password.",
            ),
          ),
          Email: v.pipe(v.string(), v.description("The user's email address")),
          Name: v.pipe(v.string(), v.description("The user's name")),
          Password: v.pipe(
            v.string(),
            v.description(
              "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            ),
          ),
          UserID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The user ID'),
          ),
          Username: v.pipe(v.string(), v.description('The username used for authentication')),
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
            'application/json': { schema: resolver(APIModelsUserSchema) },
            'application/xml': { schema: resolver(APIModelsUserSchema) },
            'text/json': { schema: resolver(APIModelsUserSchema) },
            'text/xml': { schema: resolver(APIModelsUserSchema) },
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
    validator('json', APIModelsUserSchema),
    validator(
      'form',
      v.partial(
        v.object({
          ChangePassword: v.pipe(
            v.string(),
            v.description(
              "Never Returned.  When changing a user's password, this field must contain the new password.",
            ),
          ),
          Email: v.pipe(v.string(), v.description("The user's email address")),
          Name: v.pipe(v.string(), v.description("The user's name")),
          Password: v.pipe(
            v.string(),
            v.description(
              "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            ),
          ),
          UserID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The user ID'),
          ),
          Username: v.pipe(v.string(), v.description('The username used for authentication')),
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
              schema: resolver(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's permissions",
      tags: ['UserPermissions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Permission: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsRoleSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsRoleSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets the current user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Role: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(APIModelsUserSchema) },
            'application/xml': { schema: resolver(APIModelsUserSchema) },
            'text/json': { schema: resolver(APIModelsUserSchema) },
            'text/xml': { schema: resolver(APIModelsUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a specific user',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', APIModelsUserSchema),
    validator(
      'form',
      v.partial(
        v.object({
          ChangePassword: v.pipe(
            v.string(),
            v.description(
              "Never Returned.  When changing a user's password, this field must contain the new password.",
            ),
          ),
          Email: v.pipe(v.string(), v.description("The user's email address")),
          Name: v.pipe(v.string(), v.description("The user's name")),
          Password: v.pipe(
            v.string(),
            v.description(
              "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            ),
          ),
          UserID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The user ID'),
          ),
          Username: v.pipe(v.string(), v.description('The username used for authentication')),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's permissions",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Permission: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(APIPagedResponseAPIModelsRoleSchema) },
            'text/json': { schema: resolver(APIPagedResponseAPIModelsRoleSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Role: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: "Update a user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', v.array(APIModelsUserRoleChangeSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(APIModelsUserRoleChangeSchema),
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
              schema: resolver(APIPagedResponseDealerDBModelsVoucherHistorySchema),
            },
            'text/json': { schema: resolver(APIPagedResponseDealerDBModelsVoucherHistorySchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets voucher history data',
      tags: ['VoucherHistory'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          VoucherCode: v.string(),
          ChangedBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ChangedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(APIPagedResponseDealerDBModelsVoucherSchema) },
            'text/json': { schema: resolver(APIPagedResponseDealerDBModelsVoucherSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of vouchers',
      tags: ['Vouchers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Type: v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
          DealerCode: v.string(),
          LicenseTo: v.string(),
          Purpose: v.string(),
          OrderNumber: v.string(),
          Email: v.string(),
          ModifiedBy: v.string(),
          CreatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          CreatedBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          PunchedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          PunchedBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Punched: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ExpirationAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ExpirationBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Deleted: v.picklist(['NotDeleted', 'Deleted', 'All']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a voucher',
      tags: ['Vouchers'],
    }),
    validator('json', DealerDBModelsVoucherSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            CreatedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read-Only. The date the voucher was created.'),
            ),
            DealerCode: v.pipe(
              v.string(),
              v.description(
                'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
              ),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Read-Only. True if voucher has been deleted.'),
            ),
            Email: v.pipe(v.string(), v.description('Required for internal vouchers.')),
            ExpirationDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
              ),
            ),
            LicenseTo: v.pipe(v.string(), v.description('Required for Internal Vouchers')),
            ModifiedBy: v.pipe(
              v.string(),
              v.description('Read-Only. The user that made the last modification to the voucher.'),
            ),
            OrderNumber: v.pipe(
              v.string(),
              v.description(
                'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
              ),
            ),
            Punched: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'True if voucher has aleady been used.  False if the voucher has not been used.',
              ),
            ),
            PunchedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read-Only. The date the voucher was punched.'),
            ),
            Purpose: v.pipe(
              v.string(),
              v.description('Required for Internal Vouchers. Not supported for other Vouchers.'),
            ),
            Type: v.pipe(
              v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
              v.description('The type of voucher. Commercial is the default if not specified.'),
            ),
            VoucherCode: v.pipe(v.string(), v.description('The voucher code.')),
          }),
        ),
        v.description('A voucher for EDT activation'),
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
            'application/json': { schema: resolver(DealerDBModelsVoucherSchema) },
            'application/xml': { schema: resolver(DealerDBModelsVoucherSchema) },
            'text/json': { schema: resolver(DealerDBModelsVoucherSchema) },
            'text/xml': { schema: resolver(DealerDBModelsVoucherSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a voucher',
      tags: ['Vouchers'],
    }),
    validator('param', v.object({ VoucherCode: v.string() })),
    validator(
      'query',
      v.partial(v.object({ Deleted: v.picklist(['NotDeleted', 'Deleted', 'All']) })),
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
    validator('param', v.object({ VoucherCode: v.string() })),
    validator('json', DealerDBModelsVoucherSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            CreatedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read-Only. The date the voucher was created.'),
            ),
            DealerCode: v.pipe(
              v.string(),
              v.description(
                'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
              ),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Read-Only. True if voucher has been deleted.'),
            ),
            Email: v.pipe(v.string(), v.description('Required for internal vouchers.')),
            ExpirationDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
              ),
            ),
            LicenseTo: v.pipe(v.string(), v.description('Required for Internal Vouchers')),
            ModifiedBy: v.pipe(
              v.string(),
              v.description('Read-Only. The user that made the last modification to the voucher.'),
            ),
            OrderNumber: v.pipe(
              v.string(),
              v.description(
                'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
              ),
            ),
            Punched: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'True if voucher has aleady been used.  False if the voucher has not been used.',
              ),
            ),
            PunchedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read-Only. The date the voucher was punched.'),
            ),
            Purpose: v.pipe(
              v.string(),
              v.description('Required for Internal Vouchers. Not supported for other Vouchers.'),
            ),
            Type: v.pipe(
              v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
              v.description('The type of voucher. Commercial is the default if not specified.'),
            ),
            VoucherCode: v.pipe(v.string(), v.description('The voucher code.')),
          }),
        ),
        v.description('A voucher for EDT activation'),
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
    validator('param', v.object({ VoucherCode: v.string() })),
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
              schema: resolver(APIPagedResponseDealerDBModelsVoucherHistorySchema),
            },
            'text/json': { schema: resolver(APIPagedResponseDealerDBModelsVoucherHistorySchema) },
          },
          description: 'OK',
        },
      },
      summary: "Get a voucher's history.",
      tags: ['Vouchers'],
    }),
    validator('param', v.object({ VoucherCode: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(APIPagedResponseBuildSystemSharedDTOActivitySchema),
            },
            'text/json': { schema: resolver(APIPagedResponseBuildSystemSharedDTOActivitySchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Activities',
      tags: ['Activities'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          isIncludeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create an Activity',
      tags: ['Activities'],
    }),
    validator('json', BuildSystemSharedDTOActivitySchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ActivityID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the activity'),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(''),
            ),
            Name: v.pipe(v.string(), v.description('The name of the activity')),
            Parameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterSchema),
              ),
              v.description('The parameters for this activity'),
              v.metadata({ readOnly: true }),
            ),
            Steps: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the activity this activity step belongs to'),
                        ),
                        ActivityStepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of this activity step'),
                        ),
                        ImplementationID: v.pipe(
                          v.string(),
                          v.description(
                            'The implementation id which is used to look up the step implementation',
                          ),
                        ),
                        ParameterMappings: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterMappingSchema),
                          ),
                          v.description(
                            'The mapping of values from a source to be used for the step parameters',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        RunOrder: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The order of this activity step relative to other activity steps',
                          ),
                        ),
                        StepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the step'),
                        ),
                        StepName: v.pipe(v.string(), v.description('The name of the step')),
                        UseConfig: v.pipe(
                          v.string(),
                          v.description(
                            'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                          ),
                        ),
                      }),
                    ),
                    v.description('A DTO for an IActivityStep'),
                  ),
                ),
              ),
              v.description('The steps which are performed for this activity'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('A DTO for an IActivity'),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOActivitySchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOActivitySchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOActivitySchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOActivitySchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an Activity by ID',
      tags: ['Activities'],
    }),
    validator(
      'param',
      v.object({
        activityID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          isIncludeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      v.object({
        activityID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivitySchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ActivityID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the activity'),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(''),
            ),
            Name: v.pipe(v.string(), v.description('The name of the activity')),
            Parameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterSchema),
              ),
              v.description('The parameters for this activity'),
              v.metadata({ readOnly: true }),
            ),
            Steps: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the activity this activity step belongs to'),
                        ),
                        ActivityStepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of this activity step'),
                        ),
                        ImplementationID: v.pipe(
                          v.string(),
                          v.description(
                            'The implementation id which is used to look up the step implementation',
                          ),
                        ),
                        ParameterMappings: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterMappingSchema),
                          ),
                          v.description(
                            'The mapping of values from a source to be used for the step parameters',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        RunOrder: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The order of this activity step relative to other activity steps',
                          ),
                        ),
                        StepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the step'),
                        ),
                        StepName: v.pipe(v.string(), v.description('The name of the step')),
                        UseConfig: v.pipe(
                          v.string(),
                          v.description(
                            'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                          ),
                        ),
                      }),
                    ),
                    v.description('A DTO for an IActivityStep'),
                  ),
                ),
              ),
              v.description('The steps which are performed for this activity'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('A DTO for an IActivity'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Mark the delete flag for the Activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      v.object({
        activityID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
            },
            'text/json': {
              schema: resolver(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ActivityRuns',
      tags: ['ActivityRuns'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          status: v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an ActivityRun by ID',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      v.object({
        activityRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      v.object({
        activityRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ActivityRunID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The identifier for the ActivityRun'),
            ),
          ),
          EndDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The UTC date and time when the activity completed'),
            ),
          ),
          JobActivityID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Read Only. The ID of the Job Activity that defines this activity run'),
            ),
          ),
          JobRunID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Read Only. The ID of the JobRun under which this ActivityRun is executing',
              ),
            ),
          ),
          Parameters: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterValueSchema),
              ),
              v.description(
                'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          StartDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The UTC date and time when the activity started'),
            ),
          ),
          Status: v.pipe(
            v.partial(
              v.object({
                CurrentStep: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The activity step currently executing, indicated by numeric order',
                  ),
                ),
                Status: v.pipe(
                  v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
                  v.description('The status of the ActivityRun'),
                ),
                StepProgress: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                  ),
                ),
                StepStatus: v.pipe(
                  v.string(),
                  v.description('The status text from the currently executing step'),
                ),
              }),
            ),
            v.description('A DTO for an IActivityRunStatus'),
          ),
          Steps: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the activity this activity step belongs to'),
                        ),
                        ActivityStepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of this activity step'),
                        ),
                        ImplementationID: v.pipe(
                          v.string(),
                          v.description(
                            'The implementation id which is used to look up the step implementation',
                          ),
                        ),
                        ParameterMappings: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterMappingSchema),
                          ),
                          v.description(
                            'The mapping of values from a source to be used for the step parameters',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        RunOrder: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The order of this activity step relative to other activity steps',
                          ),
                        ),
                        StepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the step'),
                        ),
                        StepName: v.pipe(v.string(), v.description('The name of the step')),
                        UseConfig: v.pipe(
                          v.string(),
                          v.description(
                            'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                          ),
                        ),
                      }),
                    ),
                    v.description('A DTO for an IActivityStep'),
                  ),
                ),
              ),
              v.description(
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.description('A DTO for an IActivityRun'),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOActivityRunStatusSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOActivityRunStatusSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOActivityRunStatusSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOActivityRunStatusSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the ActivityRunStatus of an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      v.object({
        activityRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the ActivityRunStatus of an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      v.object({
        activityRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunStatusSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            CurrentStep: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The activity step currently executing, indicated by numeric order'),
            ),
            Status: v.pipe(
              v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
              v.description('The status of the ActivityRun'),
            ),
            StepProgress: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The percent progress from the currently executing step.  This value shall be null if progress is not available',
              ),
            ),
            StepStatus: v.pipe(
              v.string(),
              v.description('The status text from the currently executing step'),
            ),
          }),
        ),
        v.description('A DTO for an IActivityRunStatus'),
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
              schema: resolver(APIPagedResponseBuildSystemSharedDTOAgentSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseBuildSystemSharedDTOAgentSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agents',
      tags: ['Agents'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create an Agent',
      tags: ['Agents'],
    }),
    validator('json', BuildSystemSharedDTOAgentSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AgentID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The id of the Agent'),
            ),
          ),
          KeepAliveInterval: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description("The 'Heartbeat Interval' used by the Build Agent."),
          ),
          MachineName: v.pipe(
            v.string(),
            v.description('The machine name of the computer the agent is running on'),
          ),
          Status: v.pipe(
            v.object({
              LastStatusUpdate: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('ReadOnly. The UTC date and time of the last status update'),
                ),
              ),
              Online: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Indicates if the agent is online'),
              ),
            }),
            v.description('A DTO for an IAgentStatus'),
          ),
          StepConfigurations: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      Configurations: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                          ),
                        ),
                      ),
                      StepImplementationID: v.pipe(
                        v.string(),
                        v.description(
                          'The Implementation ID of the step this configuration is for',
                        ),
                      ),
                    }),
                    v.description('Step Configuration'),
                  ),
                ),
              ),
              v.description("The agent's step configurations"),
              v.metadata({ readOnly: true }),
            ),
          ),
          UserID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The UserID of the Agent'),
          ),
        }),
        v.description('A DTO for an IAgent'),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
            'application/json': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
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
            'application/json': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOAgentSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      v.object({
        agentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      v.object({
        agentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOAgentSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          AgentID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The id of the Agent'),
            ),
          ),
          KeepAliveInterval: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description("The 'Heartbeat Interval' used by the Build Agent."),
          ),
          MachineName: v.pipe(
            v.string(),
            v.description('The machine name of the computer the agent is running on'),
          ),
          Status: v.pipe(
            v.object({
              LastStatusUpdate: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('ReadOnly. The UTC date and time of the last status update'),
                ),
              ),
              Online: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Indicates if the agent is online'),
              ),
            }),
            v.description('A DTO for an IAgentStatus'),
          ),
          StepConfigurations: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      Configurations: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                          ),
                        ),
                      ),
                      StepImplementationID: v.pipe(
                        v.string(),
                        v.description(
                          'The Implementation ID of the step this configuration is for',
                        ),
                      ),
                    }),
                    v.description('Step Configuration'),
                  ),
                ),
              ),
              v.description("The agent's step configurations"),
              v.metadata({ readOnly: true }),
            ),
          ),
          UserID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The UserID of the Agent'),
          ),
        }),
        v.description('A DTO for an IAgent'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      v.object({
        agentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOActivityRunSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get an Agent's ActivityRun",
      tags: ['Agents'],
    }),
    validator(
      'param',
      v.object({
        agentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the ActivityRun assigned to the Agent.',
      tags: ['Agents'],
    }),
    validator(
      'param',
      v.object({
        agentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ActivityRunID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The identifier for the ActivityRun'),
            ),
          ),
          EndDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The UTC date and time when the activity completed'),
            ),
          ),
          JobActivityID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Read Only. The ID of the Job Activity that defines this activity run'),
            ),
          ),
          JobRunID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Read Only. The ID of the JobRun under which this ActivityRun is executing',
              ),
            ),
          ),
          Parameters: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterValueSchema),
              ),
              v.description(
                'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          StartDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Read Only. The UTC date and time when the activity started'),
            ),
          ),
          Status: v.pipe(
            v.partial(
              v.object({
                CurrentStep: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The activity step currently executing, indicated by numeric order',
                  ),
                ),
                Status: v.pipe(
                  v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
                  v.description('The status of the ActivityRun'),
                ),
                StepProgress: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                  ),
                ),
                StepStatus: v.pipe(
                  v.string(),
                  v.description('The status text from the currently executing step'),
                ),
              }),
            ),
            v.description('A DTO for an IActivityRunStatus'),
          ),
          Steps: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the activity this activity step belongs to'),
                        ),
                        ActivityStepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of this activity step'),
                        ),
                        ImplementationID: v.pipe(
                          v.string(),
                          v.description(
                            'The implementation id which is used to look up the step implementation',
                          ),
                        ),
                        ParameterMappings: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterMappingSchema),
                          ),
                          v.description(
                            'The mapping of values from a source to be used for the step parameters',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        RunOrder: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The order of this activity step relative to other activity steps',
                          ),
                        ),
                        StepID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The id of the step'),
                        ),
                        StepName: v.pipe(v.string(), v.description('The name of the step')),
                        UseConfig: v.pipe(
                          v.string(),
                          v.description(
                            'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                          ),
                        ),
                      }),
                    ),
                    v.description('A DTO for an IActivityStep'),
                  ),
                ),
              ),
              v.description(
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.description('A DTO for an IActivityRun'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      v.object({
        agentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOAgentStatusSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          LastStatusUpdate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ReadOnly. The UTC date and time of the last status update'),
            ),
          ),
          Online: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicates if the agent is online'),
          ),
        }),
        v.description('A DTO for an IAgentStatus'),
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
              schema: resolver(APIPagedResponseBuildSystemSharedDTOJobRunSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseBuildSystemSharedDTOJobRunSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get JobRuns',
      tags: ['JobRuns'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeActivityRunDetails: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a JobRun',
      tags: ['JobRuns'],
    }),
    validator('json', BuildSystemSharedDTOJobRunSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ActivityRuns: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ActivityRunID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The identifier for the ActivityRun'),
                        ),
                      ),
                      EndDate: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Read Only. The UTC date and time when the activity completed',
                          ),
                        ),
                      ),
                      JobActivityID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Read Only. The ID of the Job Activity that defines this activity run',
                          ),
                        ),
                      ),
                      JobRunID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                          ),
                        ),
                      ),
                      Parameters: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterValueSchema),
                          ),
                          v.description(
                            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      StartDate: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Read Only. The UTC date and time when the activity started',
                          ),
                        ),
                      ),
                      Status: v.pipe(
                        v.partial(
                          v.object({
                            CurrentStep: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'The activity step currently executing, indicated by numeric order',
                              ),
                            ),
                            Status: v.pipe(
                              v.picklist([
                                'Ready',
                                'InProgress',
                                'Succeeded',
                                'Cancelled',
                                'Failed',
                              ]),
                              v.description('The status of the ActivityRun'),
                            ),
                            StepProgress: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                              ),
                            ),
                            StepStatus: v.pipe(
                              v.string(),
                              v.description('The status text from the currently executing step'),
                            ),
                          }),
                        ),
                        v.description('A DTO for an IActivityRunStatus'),
                      ),
                      Steps: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    ActivityID: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description(
                                        'The id of the activity this activity step belongs to',
                                      ),
                                    ),
                                    ActivityStepID: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description('The id of this activity step'),
                                    ),
                                    ImplementationID: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The implementation id which is used to look up the step implementation',
                                      ),
                                    ),
                                    ParameterMappings: v.pipe(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(BuildSystemSharedDTOParameterMappingSchema),
                                      ),
                                      v.description(
                                        'The mapping of values from a source to be used for the step parameters',
                                      ),
                                      v.metadata({ readOnly: true }),
                                    ),
                                    RunOrder: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description(
                                        'The order of this activity step relative to other activity steps',
                                      ),
                                    ),
                                    StepID: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description('The id of the step'),
                                    ),
                                    StepName: v.pipe(
                                      v.string(),
                                      v.description('The name of the step'),
                                    ),
                                    UseConfig: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('A DTO for an IActivityStep'),
                              ),
                            ),
                          ),
                          v.description(
                            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                    }),
                    v.description('A DTO for an IActivityRun'),
                  ),
                ),
              ),
              v.description('The activity runs belonging to this JobRun'),
              v.metadata({ readOnly: true }),
            ),
            EndDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC date and time when the job completed'),
            ),
            JobID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the job that defines the run'),
            ),
            JobRunID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this JobRun'),
            ),
            Parameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterValueSchema),
              ),
              v.description('The parameters used for this run of the job'),
              v.metadata({ readOnly: true }),
            ),
            StartDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC date and time when the job started'),
            ),
            Status: v.pipe(
              v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
              v.description('The status of this JobRun'),
            ),
          }),
        ),
        v.description('A DTO for an IJobRun'),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOJobRunSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOJobRunSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOJobRunSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOJobRunSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a JobRun by ID',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      v.object({
        jobRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeActivityRunDetails: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a JobRun',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      v.object({
        jobRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOJobRunSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            ActivityRuns: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      ActivityRunID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The identifier for the ActivityRun'),
                        ),
                      ),
                      EndDate: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Read Only. The UTC date and time when the activity completed',
                          ),
                        ),
                      ),
                      JobActivityID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Read Only. The ID of the Job Activity that defines this activity run',
                          ),
                        ),
                      ),
                      JobRunID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                          ),
                        ),
                      ),
                      Parameters: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterValueSchema),
                          ),
                          v.description(
                            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      StartDate: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Read Only. The UTC date and time when the activity started',
                          ),
                        ),
                      ),
                      Status: v.pipe(
                        v.partial(
                          v.object({
                            CurrentStep: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'The activity step currently executing, indicated by numeric order',
                              ),
                            ),
                            Status: v.pipe(
                              v.picklist([
                                'Ready',
                                'InProgress',
                                'Succeeded',
                                'Cancelled',
                                'Failed',
                              ]),
                              v.description('The status of the ActivityRun'),
                            ),
                            StepProgress: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                              ),
                            ),
                            StepStatus: v.pipe(
                              v.string(),
                              v.description('The status text from the currently executing step'),
                            ),
                          }),
                        ),
                        v.description('A DTO for an IActivityRunStatus'),
                      ),
                      Steps: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    ActivityID: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description(
                                        'The id of the activity this activity step belongs to',
                                      ),
                                    ),
                                    ActivityStepID: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description('The id of this activity step'),
                                    ),
                                    ImplementationID: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The implementation id which is used to look up the step implementation',
                                      ),
                                    ),
                                    ParameterMappings: v.pipe(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(BuildSystemSharedDTOParameterMappingSchema),
                                      ),
                                      v.description(
                                        'The mapping of values from a source to be used for the step parameters',
                                      ),
                                      v.metadata({ readOnly: true }),
                                    ),
                                    RunOrder: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description(
                                        'The order of this activity step relative to other activity steps',
                                      ),
                                    ),
                                    StepID: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description('The id of the step'),
                                    ),
                                    StepName: v.pipe(
                                      v.string(),
                                      v.description('The name of the step'),
                                    ),
                                    UseConfig: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('A DTO for an IActivityStep'),
                              ),
                            ),
                          ),
                          v.description(
                            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                    }),
                    v.description('A DTO for an IActivityRun'),
                  ),
                ),
              ),
              v.description('The activity runs belonging to this JobRun'),
              v.metadata({ readOnly: true }),
            ),
            EndDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC date and time when the job completed'),
            ),
            JobID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the job that defines the run'),
            ),
            JobRunID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of this JobRun'),
            ),
            Parameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterValueSchema),
              ),
              v.description('The parameters used for this run of the job'),
              v.metadata({ readOnly: true }),
            ),
            StartDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC date and time when the job started'),
            ),
            Status: v.pipe(
              v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
              v.description('The status of this JobRun'),
            ),
          }),
        ),
        v.description('A DTO for an IJobRun'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a JobRun',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      v.object({
        jobRunID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(APIPagedResponseBuildSystemSharedDTOJobSchema) },
            'text/json': { schema: resolver(APIPagedResponseBuildSystemSharedDTOJobSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Jobs',
      tags: ['Jobs'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          isIncludeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Job',
      tags: ['Jobs'],
    }),
    validator('json', BuildSystemSharedDTOJobSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Activities: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of the activity to be run as part of the job'),
                        ),
                        JobActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this job activity'),
                        ),
                        JobID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of the job this job activity belongs to'),
                        ),
                        ParameterMappings: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterMappingSchema),
                          ),
                          v.description(
                            'The mapping of values from a source to be used for the activity parameters',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        RunOrder: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The order of this job activity relative to others in the job',
                          ),
                        ),
                      }),
                    ),
                    v.description('A DTO for an IJobActivity'),
                  ),
                ),
              ),
              v.description('The activities which are performed for the job'),
              v.metadata({ readOnly: true }),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Indicates if the job has been deleted.'),
            ),
            JobID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the job'),
            ),
            Name: v.pipe(v.string(), v.description('The name of the job')),
            Parameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterSchema),
              ),
              v.description('The parameters for the job'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('A DTO for an IJob'),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOJobSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOJobSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOJobSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOJobSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Job by ID',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      v.object({
        jobID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          isIncludeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Job',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      v.object({
        jobID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOJobSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Activities: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of the activity to be run as part of the job'),
                        ),
                        JobActivityID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of this job activity'),
                        ),
                        JobID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The ID of the job this job activity belongs to'),
                        ),
                        ParameterMappings: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuildSystemSharedDTOParameterMappingSchema),
                          ),
                          v.description(
                            'The mapping of values from a source to be used for the activity parameters',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        RunOrder: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The order of this job activity relative to others in the job',
                          ),
                        ),
                      }),
                    ),
                    v.description('A DTO for an IJobActivity'),
                  ),
                ),
              ),
              v.description('The activities which are performed for the job'),
              v.metadata({ readOnly: true }),
            ),
            Deleted: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Indicates if the job has been deleted.'),
            ),
            JobID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the job'),
            ),
            Name: v.pipe(v.string(), v.description('The name of the job')),
            Parameters: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterSchema),
              ),
              v.description('The parameters for the job'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('A DTO for an IJob'),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Mark the delete flag for the Job',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      v.object({
        jobID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
              schema: resolver(APIPagedResponseBuildSystemSharedDTOStepSchema),
            },
            'text/json': { schema: resolver(APIPagedResponseBuildSystemSharedDTOStepSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Steps',
      tags: ['Steps'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Step',
      tags: ['Steps'],
    }),
    validator('json', BuildSystemSharedDTOStepSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ConfigRequired: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Indicates if the step requires configuration values to be provided by the build agent',
            ),
          ),
          Deleted: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Read Only.  Indicates if the record is deleted.'),
            ),
          ),
          Description: v.optional(
            v.pipe(
              v.string(),
              v.description('A description of the step to be presented to a user'),
            ),
          ),
          ImplementationID: v.pipe(
            v.string(),
            v.description(
              'The implementation ID used to lookup the step implementation when it is executed',
            ),
          ),
          Name: v.pipe(v.string(), v.description('The name of the step')),
          Parameters: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterSchema),
              ),
              v.description('The parameters for this step'),
              v.metadata({ readOnly: true }),
            ),
          ),
          StepID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the step'),
            ),
          ),
        }),
        v.description('Step'),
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
            'application/json': { schema: resolver(BuildSystemSharedDTOStepSchema) },
            'application/xml': { schema: resolver(BuildSystemSharedDTOStepSchema) },
            'text/json': { schema: resolver(BuildSystemSharedDTOStepSchema) },
            'text/xml': { schema: resolver(BuildSystemSharedDTOStepSchema) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(APIModelsApiErrorSchema) },
            'application/xml': { schema: resolver(APIModelsApiErrorSchema) },
            'text/json': { schema: resolver(APIModelsApiErrorSchema) },
            'text/xml': { schema: resolver(APIModelsApiErrorSchema) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Step by ID',
      tags: ['Steps'],
    }),
    validator(
      'param',
      v.object({
        stepID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          isIncludeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { '*/*': { schema: resolver(APIModelsApiErrorSchema) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Step',
      tags: ['Steps'],
    }),
    validator(
      'param',
      v.object({
        stepID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOStepSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          ConfigRequired: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Indicates if the step requires configuration values to be provided by the build agent',
            ),
          ),
          Deleted: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Read Only.  Indicates if the record is deleted.'),
            ),
          ),
          Description: v.optional(
            v.pipe(
              v.string(),
              v.description('A description of the step to be presented to a user'),
            ),
          ),
          ImplementationID: v.pipe(
            v.string(),
            v.description(
              'The implementation ID used to lookup the step implementation when it is executed',
            ),
          ),
          Name: v.pipe(v.string(), v.description('The name of the step')),
          Parameters: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BuildSystemSharedDTOParameterSchema),
              ),
              v.description('The parameters for this step'),
              v.metadata({ readOnly: true }),
            ),
          ),
          StepID: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The ID of the step'),
            ),
          ),
        }),
        v.description('Step'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
