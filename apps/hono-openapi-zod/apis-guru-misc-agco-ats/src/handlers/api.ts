import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ serialNumber: z.string() })),
    validator('query', z.object({ EDTInstanceId: z.string() })),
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
    validator('param', z.object({ serialNumber: z.string() })),
    validator('query', z.object({ EDTInstanceId: z.string() })),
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
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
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
    validator('param', z.object({ serialNumber: z.string() })),
    validator('query', z.object({ EDTInstanceId: z.string() })),
    validator('json', z.array(z.string())),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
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
              schema: resolver(z.array(AGCOPowerServicesModelsProductionDataSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(AGCOPowerServicesModelsProductionDataSchema)),
            },
            'text/json': { schema: resolver(z.array(AGCOPowerServicesModelsProductionDataSchema)) },
            'text/xml': { schema: resolver(z.array(AGCOPowerServicesModelsProductionDataSchema)) },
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
    validator('param', z.object({ serialNumber: z.string() })),
    validator('query', z.object({ EDTInstanceId: z.string() })),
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
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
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
    validator('query', z.object({ voucherCode: z.string(), dealerCode: z.string() })),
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
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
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
      z.object({
        UserID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        definitionID: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userIDs: z.string().exactOptional(),
        categoryIDs: z.string().exactOptional(),
        includeCategories: z.stringbool().exactOptional(),
        includeUsers: z.stringbool().exactOptional(),
        userSearch: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.string(),
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        createdByUserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        deletedByUserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        categoryID: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z
        .object({
          AuthorizationID: z
            .string()
            .meta({ description: 'The value used for securing codes generated.' })
            .exactOptional(),
          CreatedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the user that created this definition. Read only.' })
            .exactOptional(),
          CreatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'A timestamp of when this definition was created. Read only.' })
            .exactOptional(),
          DataFields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  DigitsPrecision: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                    })
                    .exactOptional(),
                  MaxExponent: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                    })
                    .exactOptional(),
                  MaxValue: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                    })
                    .exactOptional(),
                  MinExponent: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                    })
                    .exactOptional(),
                  MinValue: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                    })
                    .exactOptional(),
                  Name: z.string().meta({ description: 'The name of the field.' }),
                  ScaleFactor: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                    })
                    .exactOptional(),
                  Signed: z
                    .stringbool()
                    .meta({
                      description:
                        "Indicates whether this value is signed. Required only by the 'Float' data type.",
                    })
                    .exactOptional(),
                  Type: z
                    .enum(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray'])
                    .meta({ description: 'The type of this data field.' }),
                }),
              ),
            )
            .meta({
              description:
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
            })
            .exactOptional(),
          DeletedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the user that deleted this definition. Read only.' })
            .exactOptional(),
          DeletedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'A timestamp of when this definition was deleted. Read only.' })
            .exactOptional(),
          Description: z
            .string()
            .meta({ description: 'A description of this definition. May not be updated.' })
            .exactOptional(),
          DurationAccuracy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
            })
            .exactOptional(),
          DurationAmount: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
            })
            .exactOptional(),
          DurationUnits: z
            .enum(['Weeks', 'Days', 'Hours', 'Minutes'])
            .meta({
              description:
                "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
            })
            .exactOptional(),
          HashLength: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
            })
            .exactOptional(),
          ID: z
            .string()
            .meta({ description: 'The ID of the authorization code definition. Read only.' })
            .exactOptional(),
          IsDeleted: z
            .stringbool()
            .meta({
              description:
                'Indicates whether this definition is enabled. True if generating codes is disabled.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({
              description: 'The name of the authorization code definition. May not be updated.',
            }),
          RandomLength: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
            })
            .exactOptional(),
          ValidationFields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuthorizationCodesSharedModelsValidationFieldSchema),
            )
            .meta({
              description:
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the model used to define how a type of authorization code is generated.',
        }),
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
    validator('param', z.object({ ID: z.string(), categoryID: z.string() })),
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
    validator('param', z.object({ ID: z.string(), categoryID: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    validator(
      'form',
      z
        .object({
          AuthorizationID: z
            .string()
            .meta({ description: 'The value used for securing codes generated.' })
            .exactOptional(),
          CreatedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the user that created this definition. Read only.' })
            .exactOptional(),
          CreatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'A timestamp of when this definition was created. Read only.' })
            .exactOptional(),
          DataFields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  DigitsPrecision: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                    })
                    .exactOptional(),
                  MaxExponent: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                    })
                    .exactOptional(),
                  MaxValue: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                    })
                    .exactOptional(),
                  MinExponent: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                    })
                    .exactOptional(),
                  MinValue: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                    })
                    .exactOptional(),
                  Name: z.string().meta({ description: 'The name of the field.' }),
                  ScaleFactor: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                    })
                    .exactOptional(),
                  Signed: z
                    .stringbool()
                    .meta({
                      description:
                        "Indicates whether this value is signed. Required only by the 'Float' data type.",
                    })
                    .exactOptional(),
                  Type: z
                    .enum(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray'])
                    .meta({ description: 'The type of this data field.' }),
                }),
              ),
            )
            .meta({
              description:
                'The defined fields to include in authorization codes generated from this definition. May not be updated.',
            })
            .exactOptional(),
          DeletedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the user that deleted this definition. Read only.' })
            .exactOptional(),
          DeletedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'A timestamp of when this definition was deleted. Read only.' })
            .exactOptional(),
          Description: z
            .string()
            .meta({ description: 'A description of this definition. May not be updated.' })
            .exactOptional(),
          DurationAccuracy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
            })
            .exactOptional(),
          DurationAmount: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
            })
            .exactOptional(),
          DurationUnits: z
            .enum(['Weeks', 'Days', 'Hours', 'Minutes'])
            .meta({
              description:
                "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
            })
            .exactOptional(),
          HashLength: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
            })
            .exactOptional(),
          ID: z
            .string()
            .meta({ description: 'The ID of the authorization code definition. Read only.' })
            .exactOptional(),
          IsDeleted: z
            .stringbool()
            .meta({
              description:
                'Indicates whether this definition is enabled. True if generating codes is disabled.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({
              description: 'The name of the authorization code definition. May not be updated.',
            }),
          RandomLength: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
            })
            .exactOptional(),
          ValidationFields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuthorizationCodesSharedModelsValidationFieldSchema),
            )
            .meta({
              description:
                'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the model used to define how a type of authorization code is generated.',
        }),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        code: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        definitionID: z.string().exactOptional(),
        createdByUserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        deletedByUserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          Code: z
            .string()
            .meta({ description: 'The code to enter to unlock a feature. Read only.' })
            .exactOptional(),
          CreatedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user that created this authorization code. Read only.',
            })
            .exactOptional(),
          CreatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'A timestamp of when this code was created. Read only.' })
            .exactOptional(),
          DataParameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuthorizationCodesSharedModelsParameterSchema),
            )
            .meta({
              description:
                'The parameters and values contained as data in this authorization code. May not be updated.',
            })
            .exactOptional(),
          DefinitionID: z
            .string()
            .meta({
              description:
                'The id of the definition for this authorization code. May not be updated.',
            })
            .exactOptional(),
          DeletedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user that deleted this authorization code. Read only.',
            })
            .exactOptional(),
          DeletedDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'A timestamp of when this authorization code was deleted. Read only.',
            })
            .exactOptional(),
          EffectiveDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A date at which this code should begin being valid. Optional. Set on create only.',
            })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The identifier for the authorization code. Read only.' })
            .exactOptional(),
          IsDeleted: z
            .stringbool()
            .meta({ description: 'Indicates whether this code is deleted.' })
            .exactOptional(),
          ValidationParameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuthorizationCodesSharedModelsParameterSchema),
            )
            .meta({
              description:
                'The parameters and values used to validate this authorization code. May not be updated.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
        }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    validator(
      'form',
      z
        .object({
          Code: z
            .string()
            .meta({ description: 'The code to enter to unlock a feature. Read only.' })
            .exactOptional(),
          CreatedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user that created this authorization code. Read only.',
            })
            .exactOptional(),
          CreatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'A timestamp of when this code was created. Read only.' })
            .exactOptional(),
          DataParameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuthorizationCodesSharedModelsParameterSchema),
            )
            .meta({
              description:
                'The parameters and values contained as data in this authorization code. May not be updated.',
            })
            .exactOptional(),
          DefinitionID: z
            .string()
            .meta({
              description:
                'The id of the definition for this authorization code. May not be updated.',
            })
            .exactOptional(),
          DeletedByUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user that deleted this authorization code. Read only.',
            })
            .exactOptional(),
          DeletedDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'A timestamp of when this authorization code was deleted. Read only.',
            })
            .exactOptional(),
          EffectiveDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A date at which this code should begin being valid. Optional. Set on create only.',
            })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The identifier for the authorization code. Read only.' })
            .exactOptional(),
          IsDeleted: z
            .stringbool()
            .meta({ description: 'Indicates whether this code is deleted.' })
            .exactOptional(),
          ValidationParameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuthorizationCodesSharedModelsParameterSchema),
            )
            .meta({
              description:
                'The parameters and values used to validate this authorization code. May not be updated.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
        }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        authorizationCode: z.string().exactOptional(),
        afterDate: z.iso.datetime({ offset: true }).exactOptional(),
        beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
        dealerCode: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z.object({
        AuthorizationCodeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'AuthorizationCode ID that the contact information ties into.' }),
        Code: z
          .string()
          .meta({ description: 'The authorization code. Read Only.' })
          .exactOptional(),
        Contact: z
          .string()
          .meta({
            description:
              'Name of contact requesting an authorization code. Minimum length of 3 characters.',
          }),
        CreatedBy: z
          .string()
          .meta({ description: 'The name of the user that created this code. Read Only.' })
          .exactOptional(),
        CreatedDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date the authorization code was created.' })
          .exactOptional(),
        DealerCode: z
          .string()
          .meta({
            description:
              'Dealer code that relates to the dealership. Minimum length of 3 characters.',
          }),
        Dealership: z
          .string()
          .meta({ description: 'Name of dealership. Minimum length of 3 characters.' }),
        DefinitionName: z
          .string()
          .meta({
            description:
              'The name of the definition used for generating this authorization code. Read Only.',
          })
          .exactOptional(),
        Email: z.string().meta({ description: 'Email of contact.' }).exactOptional(),
        ID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'ID of authorizationContactInformation' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Optional notes used for internal use.' })
          .exactOptional(),
        Phone: z.string().meta({ description: 'Phone number of contact.' }),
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        Active: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        BundleNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        Active: z
          .stringbool()
          .meta({
            description:
              'Default Value: false. During the creation of the Bundle, this field must be false.',
          })
          .exactOptional(),
        BundleID: z.string().meta({ description: 'Read-Only.' }).exactOptional(),
        BundleNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The bundle number' }),
        Description: z.string().meta({ description: 'The Bundle description.' }),
        UpdateGroupID: z.string().meta({ description: 'The update group this bundle belongs to.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('json', UpdateSystemModelsBundleSchema),
    validator(
      'form',
      z.object({
        Active: z
          .stringbool()
          .meta({
            description:
              'Default Value: false. During the creation of the Bundle, this field must be false.',
          })
          .exactOptional(),
        BundleID: z.string().meta({ description: 'Read-Only.' }).exactOptional(),
        BundleNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The bundle number' }),
        Description: z.string().meta({ description: 'The Bundle description.' }),
        UpdateGroupID: z.string().meta({ description: 'The update group this bundle belongs to.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        Tag: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
    validator('param', z.object({ ClientID: z.string() })),
    validator('query', z.object({ Expired: z.stringbool() })),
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
              schema: resolver(z.array(UpdateSystemModelsPackageReportSchema)),
            },
            'application/xml': { schema: resolver(z.array(UpdateSystemModelsPackageReportSchema)) },
            'text/json': { schema: resolver(z.array(UpdateSystemModelsPackageReportSchema)) },
            'text/xml': { schema: resolver(z.array(UpdateSystemModelsPackageReportSchema)) },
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
    validator('param', z.object({ ClientID: z.string() })),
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
    validator('param', z.object({ ClientID: z.string() })),
    validator('json', UpdateSystemModelsPackageReportSchema),
    validator(
      'form',
      z.object({
        Categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(UpdateSystemModelsAttributeValueSchema),
                  )
                  .exactOptional(),
                category: z.string().meta({ description: 'The category name' }),
              }),
            ),
          )
          .meta({ description: "The package report's categories." })
          .exactOptional(),
        PackageDescription: z
          .string()
          .meta({ description: 'Read Only. The package description' })
          .exactOptional(),
        PackageID: z.string().meta({ description: 'The PackageID.' }).exactOptional(),
      }),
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
    validator('param', z.object({ ClientID: z.string() })),
    validator('json', z.array(UpdateSystemModelsPackageReportSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Categories: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Values: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(UpdateSystemModelsAttributeValueSchema),
                      )
                      .exactOptional(),
                    category: z.string().meta({ description: 'The category name' }),
                  }),
                ),
              )
              .meta({ description: "The package report's categories." })
              .exactOptional(),
            PackageDescription: z
              .string()
              .meta({ description: 'Read Only. The package description' })
              .exactOptional(),
            PackageID: z.string().meta({ description: 'The PackageID.' }).exactOptional(),
          }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator(
      'query',
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ ID: z.string() })),
    validator(
      'query',
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ContentDefinitionID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The ID of the content definition to which this attribute belongs.',
                })
                .exactOptional(),
              ID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this attribute.' })
                .exactOptional(),
              Name: z
                .string()
                .regex(/[a-zA-Z0-9]+/)
                .meta({ description: 'The name of this Attribute.' }),
              Value: z
                .string()
                .meta({ description: 'The value of this Attribute' })
                .exactOptional(),
            })
            .meta({ description: 'An attribute of a definition of the content for submission' }),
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
      z.object({
        contentDefinitionAttributeID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    validator(
      'form',
      z
        .object({
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the content definition to which this attribute belongs.',
            })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this attribute.' })
            .exactOptional(),
          Name: z
            .string()
            .regex(/[a-zA-Z0-9]+/)
            .meta({ description: 'The name of this Attribute.' }),
          Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
        })
        .meta({ description: 'An attribute of a definition of the content for submission' }),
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
      z.object({
        contentDefinitionAttributeID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeAttributes: z.string().exactOptional(),
        name: z.string().exactOptional(),
        typeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        packageTypeID: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          Attributes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ContentDefinitionID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The ID of the content definition to which this attribute belongs.',
                      })
                      .exactOptional(),
                    ID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this attribute.' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .regex(/[a-zA-Z0-9]+/)
                      .meta({ description: 'The name of this Attribute.' }),
                    Value: z
                      .string()
                      .meta({ description: 'The value of this Attribute' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'An attribute of a definition of the content for submission',
                  }),
              ),
            )
            .meta({ description: 'Attributes of this ContentDefinition' })
            .exactOptional(),
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this content definition.' })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description: 'The description used on the package type in the AGCO Update System',
            }),
          Name: z
            .string()
            .meta({
              description:
                'The name of this content. Name must be valid for Attribute on PackageType.',
            })
            .exactOptional(),
          PackageTypeID: z
            .string()
            .meta({ description: 'Read Only. The ID of the package type used for this content.' })
            .exactOptional(),
          TypeID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The type of content.' })
            .exactOptional(),
        })
        .meta({ description: 'The definition of the content for submission' }),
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
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ includeAttributes: z.string().exactOptional() })),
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
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    validator(
      'form',
      z
        .object({
          Attributes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ContentDefinitionID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The ID of the content definition to which this attribute belongs.',
                      })
                      .exactOptional(),
                    ID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this attribute.' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .regex(/[a-zA-Z0-9]+/)
                      .meta({ description: 'The name of this Attribute.' }),
                    Value: z
                      .string()
                      .meta({ description: 'The value of this Attribute' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'An attribute of a definition of the content for submission',
                  }),
              ),
            )
            .meta({ description: 'Attributes of this ContentDefinition' })
            .exactOptional(),
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this content definition.' })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description: 'The description used on the package type in the AGCO Update System',
            }),
          Name: z
            .string()
            .meta({
              description:
                'The name of this content. Name must be valid for Attribute on PackageType.',
            })
            .exactOptional(),
          PackageTypeID: z
            .string()
            .meta({ description: 'Read Only. The ID of the package type used for this content.' })
            .exactOptional(),
          TypeID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The type of content.' })
            .exactOptional(),
        })
        .meta({ description: 'The definition of the content for submission' }),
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
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    validator(
      'form',
      z
        .object({
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the content definition to which this attribute belongs.',
            })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this attribute.' })
            .exactOptional(),
          Name: z
            .string()
            .regex(/[a-zA-Z0-9]+/)
            .meta({ description: 'The name of this Attribute.' }),
          Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
        })
        .meta({ description: 'An attribute of a definition of the content for submission' }),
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
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'json',
      z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ContentDefinitionID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The ID of the content definition to which this attribute belongs.',
                })
                .exactOptional(),
              ID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this attribute.' })
                .exactOptional(),
              Name: z
                .string()
                .regex(/[a-zA-Z0-9]+/)
                .meta({ description: 'The name of this Attribute.' }),
              Value: z
                .string()
                .meta({ description: 'The value of this Attribute' })
                .exactOptional(),
            })
            .meta({ description: 'An attribute of a definition of the content for submission' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        releaseID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        contentDefinitionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'ContentDefinitionID' })
            .exactOptional(),
          ContentReleaseID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'ContentReleaseID' })
            .exactOptional(),
          Deleted: z.stringbool().meta({ description: 'deleted flag' }).exactOptional(),
          PublisherUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'PublisherUser ID' })
            .exactOptional(),
          ReleaseID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'rele4ase Id' })
            .exactOptional(),
          TestReportUrl: z
            .string()
            .meta({ description: 'The URL at which test reports for this content can be found' })
            .exactOptional(),
          UpdatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Updated Date' })
            .exactOptional(),
          Version: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'version' })
            .exactOptional(),
        })
        .meta({ description: 'ContentReleaseVersion class' }),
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
      z.object({
        ContentReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        ContentReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    validator(
      'form',
      z
        .object({
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'ContentDefinitionID' })
            .exactOptional(),
          ContentReleaseID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'ContentReleaseID' })
            .exactOptional(),
          Deleted: z.stringbool().meta({ description: 'deleted flag' }).exactOptional(),
          PublisherUserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'PublisherUser ID' })
            .exactOptional(),
          ReleaseID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'rele4ase Id' })
            .exactOptional(),
          TestReportUrl: z
            .string()
            .meta({ description: 'The URL at which test reports for this content can be found' })
            .exactOptional(),
          UpdatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Updated Date' })
            .exactOptional(),
          Version: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'version' })
            .exactOptional(),
        })
        .meta({ description: 'ContentReleaseVersion class' }),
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
      z.object({
        ContentReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ContentSubmissionID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The ID of the content submission to which this attribute belongs.',
                })
                .exactOptional(),
              ID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this attribute.' })
                .exactOptional(),
              Name: z
                .string()
                .regex(/[a-zA-Z0-9]+/)
                .meta({ description: 'The name of this Attribute.' }),
              Value: z
                .string()
                .meta({ description: 'The value of this Attribute' })
                .exactOptional(),
            })
            .meta({ description: 'The definition of the content for submission' }),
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
      z.object({
        contentSubmissionAttributeID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    validator(
      'form',
      z
        .object({
          ContentSubmissionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the content submission to which this attribute belongs.',
            })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this attribute.' })
            .exactOptional(),
          Name: z
            .string()
            .regex(/[a-zA-Z0-9]+/)
            .meta({ description: 'The name of this Attribute.' }),
          Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
        })
        .meta({ description: 'The definition of the content for submission' }),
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
      z.object({
        contentSubmissionAttributeID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
                z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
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
    validator('query', z.object({ enabled: z.stringbool().exactOptional() })),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          AttributeTemplate: z
            .string()
            .meta({
              description:
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            })
            .exactOptional(),
          BuildDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
            })
            .exactOptional(),
          CategoryTemplate: z
            .string()
            .meta({
              description:
                'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({ description: 'A description for the Content Submission Type' }),
          Enabled: z
            .stringbool()
            .meta({ description: 'Indicates whether this submission type is available to be used' })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the Content Submission Type' })
            .exactOptional(),
          InventoryPackageID: z
            .string()
            .meta({
              description:
                'The ID of the Inventory Package from which to read the version of the package installed.',
            })
            .exactOptional(),
          JobID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
            })
            .exactOptional(),
          Name: z.string().meta({ description: 'The Name of the Content Submission Type' }),
          ReleaseNotesDescription: z
            .string()
            .meta({
              description:
                'A description of how release notes for this Content Submission Type are used',
            })
            .exactOptional(),
        })
        .meta({ description: 'A type of content available for submission' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    validator(
      'form',
      z
        .object({
          AttributeTemplate: z
            .string()
            .meta({
              description:
                'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            })
            .exactOptional(),
          BuildDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
            })
            .exactOptional(),
          CategoryTemplate: z
            .string()
            .meta({
              description:
                'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({ description: 'A description for the Content Submission Type' }),
          Enabled: z
            .stringbool()
            .meta({ description: 'Indicates whether this submission type is available to be used' })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the Content Submission Type' })
            .exactOptional(),
          InventoryPackageID: z
            .string()
            .meta({
              description:
                'The ID of the Inventory Package from which to read the version of the package installed.',
            })
            .exactOptional(),
          JobID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
            })
            .exactOptional(),
          Name: z.string().meta({ description: 'The Name of the Content Submission Type' }),
          ReleaseNotesDescription: z
            .string()
            .meta({
              description:
                'A description of how release notes for this Content Submission Type are used',
            })
            .exactOptional(),
        })
        .meta({ description: 'A type of content available for submission' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        contentDefinitionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeAttributes: z.string().exactOptional(),
        releaseID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        typeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDefinition: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          Attributes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ContentSubmissionID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The ID of the content submission to which this attribute belongs.',
                      })
                      .exactOptional(),
                    ID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this attribute.' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .regex(/[a-zA-Z0-9]+/)
                      .meta({ description: 'The name of this Attribute.' }),
                    Value: z
                      .string()
                      .meta({ description: 'The value of this Attribute' })
                      .exactOptional(),
                  })
                  .meta({ description: 'The definition of the content for submission' }),
              ),
            )
            .meta({ description: 'Attributes of this ContentSubmission' })
            .exactOptional(),
          BuildID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
            })
            .exactOptional(),
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the Content Definition.' })
            .exactOptional(),
          ContentSubmissionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this Content Submission.' })
            .exactOptional(),
          Definition: z
            .object({
              Attributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        ContentDefinitionID: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'The ID of the content definition to which this attribute belongs.',
                          })
                          .exactOptional(),
                        ID: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({ description: 'The ID of this attribute.' })
                          .exactOptional(),
                        Name: z
                          .string()
                          .regex(/[a-zA-Z0-9]+/)
                          .meta({ description: 'The name of this Attribute.' }),
                        Value: z
                          .string()
                          .meta({ description: 'The value of this Attribute' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'An attribute of a definition of the content for submission',
                      }),
                  ),
                )
                .meta({ description: 'Attributes of this ContentDefinition' })
                .exactOptional(),
              ContentDefinitionID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this content definition.' })
                .exactOptional(),
              Description: z
                .string()
                .meta({
                  description: 'The description used on the package type in the AGCO Update System',
                }),
              Name: z
                .string()
                .meta({
                  description:
                    'The name of this content. Name must be valid for Attribute on PackageType.',
                })
                .exactOptional(),
              PackageTypeID: z
                .string()
                .meta({
                  description: 'Read Only. The ID of the package type used for this content.',
                })
                .exactOptional(),
              TypeID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The type of content.' })
                .exactOptional(),
            })
            .meta({ description: 'The definition of the content for submission' })
            .exactOptional(),
          JobRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'ReadOnly. The ID of the JobRun which will build the content package.',
            })
            .exactOptional(),
          PackageID: z
            .string()
            .meta({ description: 'The ID of package generated by this content submission.' })
            .exactOptional(),
          ReleaseNotes: z
            .string()
            .meta({ description: 'Release Notes for this ContentSubmission' })
            .exactOptional(),
          Repository: z
            .string()
            .meta({
              description: 'The SVN repository used as the source of this content submission',
            })
            .exactOptional(),
          Revision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The SVN revision used as the source of this content submission.',
            })
            .exactOptional(),
          SubmissionDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Read Only. The UTC date and time the content submission was made.',
            })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Read Only. The ID of the user who submitted the content' })
            .exactOptional(),
          Version: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A content submission' }),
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ includeAttributes: z.string().exactOptional() })),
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    validator(
      'form',
      z
        .object({
          Attributes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ContentSubmissionID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The ID of the content submission to which this attribute belongs.',
                      })
                      .exactOptional(),
                    ID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this attribute.' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .regex(/[a-zA-Z0-9]+/)
                      .meta({ description: 'The name of this Attribute.' }),
                    Value: z
                      .string()
                      .meta({ description: 'The value of this Attribute' })
                      .exactOptional(),
                  })
                  .meta({ description: 'The definition of the content for submission' }),
              ),
            )
            .meta({ description: 'Attributes of this ContentSubmission' })
            .exactOptional(),
          BuildID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
            })
            .exactOptional(),
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the Content Definition.' })
            .exactOptional(),
          ContentSubmissionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this Content Submission.' })
            .exactOptional(),
          Definition: z
            .object({
              Attributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        ContentDefinitionID: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'The ID of the content definition to which this attribute belongs.',
                          })
                          .exactOptional(),
                        ID: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({ description: 'The ID of this attribute.' })
                          .exactOptional(),
                        Name: z
                          .string()
                          .regex(/[a-zA-Z0-9]+/)
                          .meta({ description: 'The name of this Attribute.' }),
                        Value: z
                          .string()
                          .meta({ description: 'The value of this Attribute' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'An attribute of a definition of the content for submission',
                      }),
                  ),
                )
                .meta({ description: 'Attributes of this ContentDefinition' })
                .exactOptional(),
              ContentDefinitionID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this content definition.' })
                .exactOptional(),
              Description: z
                .string()
                .meta({
                  description: 'The description used on the package type in the AGCO Update System',
                }),
              Name: z
                .string()
                .meta({
                  description:
                    'The name of this content. Name must be valid for Attribute on PackageType.',
                })
                .exactOptional(),
              PackageTypeID: z
                .string()
                .meta({
                  description: 'Read Only. The ID of the package type used for this content.',
                })
                .exactOptional(),
              TypeID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The type of content.' })
                .exactOptional(),
            })
            .meta({ description: 'The definition of the content for submission' })
            .exactOptional(),
          JobRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'ReadOnly. The ID of the JobRun which will build the content package.',
            })
            .exactOptional(),
          PackageID: z
            .string()
            .meta({ description: 'The ID of package generated by this content submission.' })
            .exactOptional(),
          ReleaseNotes: z
            .string()
            .meta({ description: 'Release Notes for this ContentSubmission' })
            .exactOptional(),
          Repository: z
            .string()
            .meta({
              description: 'The SVN repository used as the source of this content submission',
            })
            .exactOptional(),
          Revision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The SVN revision used as the source of this content submission.',
            })
            .exactOptional(),
          SubmissionDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Read Only. The UTC date and time the content submission was made.',
            })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Read Only. The ID of the user who submitted the content' })
            .exactOptional(),
          Version: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A content submission' }),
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    validator(
      'form',
      z
        .object({
          ContentSubmissionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the content submission to which this attribute belongs.',
            })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this attribute.' })
            .exactOptional(),
          Name: z
            .string()
            .regex(/[a-zA-Z0-9]+/)
            .meta({ description: 'The name of this Attribute.' }),
          Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
        })
        .meta({ description: 'The definition of the content for submission' }),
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'json',
      z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ContentSubmissionID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The ID of the content submission to which this attribute belongs.',
                })
                .exactOptional(),
              ID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this attribute.' })
                .exactOptional(),
              Name: z
                .string()
                .regex(/[a-zA-Z0-9]+/)
                .meta({ description: 'The name of this Attribute.' }),
              Value: z
                .string()
                .meta({ description: 'The value of this Attribute' })
                .exactOptional(),
            })
            .meta({ description: 'The definition of the content for submission' }),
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
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ includeActivityRunDetails: z.stringbool().exactOptional() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        Brand: z.string().exactOptional(),
        ShippingCountry: z.string().exactOptional(),
        DealerName: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ DealerCode: z.string() })),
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
      z.object({
        includeDeleted: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z
        .object({
          CRC: z
            .string()
            .meta({
              description:
                'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
            }),
          ContentType: z
            .string()
            .meta({ description: 'The type of file; sent as the content-type header.' }),
          Description: z.string().meta({ description: 'The description of the file.' }),
          Id: z.string().meta({ description: 'The Id of the file.' }).exactOptional(),
          IsPublic: z
            .stringbool()
            .meta({
              description: 'Indicates whether this file is available to the public for download.',
            }),
          Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
          Path: z.string().meta({ description: 'The Path of the file.' }),
          Size: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            })
            .exactOptional(),
          State: z
            .enum(['Created', 'Available', 'Removed'])
            .meta({
              description: "Indicates the state of this file. Must be 'Created' when created.",
            }),
        })
        .meta({ description: 'A language used for string translations.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    validator(
      'form',
      z
        .object({
          CRC: z
            .string()
            .meta({
              description:
                'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
            }),
          ContentType: z
            .string()
            .meta({ description: 'The type of file; sent as the content-type header.' }),
          Description: z.string().meta({ description: 'The description of the file.' }),
          Id: z.string().meta({ description: 'The Id of the file.' }).exactOptional(),
          IsPublic: z
            .stringbool()
            .meta({
              description: 'Indicates whether this file is available to the public for download.',
            }),
          Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
          Path: z.string().meta({ description: 'The Path of the file.' }),
          Size: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            })
            .exactOptional(),
          State: z
            .enum(['Created', 'Available', 'Removed'])
            .meta({
              description: "Indicates the state of this file. Must be 'Created' when created.",
            }),
        })
        .meta({ description: 'A language used for string translations.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        search: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
    validator('query', z.object({ overridePublisherOrDate: z.stringbool().exactOptional() })),
    validator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    validator(
      'form',
      z
        .object({
          CRC: z.string().meta({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
          Categories: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
            )
            .meta({ description: 'The category of the file.' })
            .exactOptional(),
          Date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date of the file.' })
            .exactOptional(),
          Description: z.string().meta({ description: 'The description of the file.' }),
          Height: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The height of the file.' }),
          Id: z
            .string()
            .meta({ description: 'The Id of the GlobalImage Metadata.' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
          Publisher: z.string().meta({ description: 'The Publisher of the file.' }).exactOptional(),
          Size: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            })
            .exactOptional(),
          State: z
            .enum(['Created', 'Available', 'Removed'])
            .meta({
              description:
                "Indicates the state of this file. Must be 'Created' when created. Read Only.",
            }),
          ThumbnailCRC: z
            .string()
            .meta({ description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).' }),
          ThumbnailSize: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            })
            .exactOptional(),
          Width: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The width of the file.' }),
        })
        .meta({ description: 'An image from the Global Image library.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('query', z.object({ overridePublisherOrDate: z.stringbool().exactOptional() })),
    validator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    validator(
      'form',
      z
        .object({
          CRC: z.string().meta({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
          Categories: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
            )
            .meta({ description: 'The category of the file.' })
            .exactOptional(),
          Date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date of the file.' })
            .exactOptional(),
          Description: z.string().meta({ description: 'The description of the file.' }),
          Height: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The height of the file.' }),
          Id: z
            .string()
            .meta({ description: 'The Id of the GlobalImage Metadata.' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
          Publisher: z.string().meta({ description: 'The Publisher of the file.' }).exactOptional(),
          Size: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            })
            .exactOptional(),
          State: z
            .enum(['Created', 'Available', 'Removed'])
            .meta({
              description:
                "Indicates the state of this file. Must be 'Created' when created. Read Only.",
            }),
          ThumbnailCRC: z
            .string()
            .meta({ description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).' }),
          ThumbnailSize: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
            })
            .exactOptional(),
          Width: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The width of the file.' }),
        })
        .meta({ description: 'An image from the Global Image library.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('query', z.object({ isFullImage: z.stringbool().exactOptional() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('query', z.object({ isFullImage: z.stringbool().exactOptional() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          Description: z
            .string()
            .meta({
              description: 'The description of the language (e.g. “English – United States”).',
            }),
          IsDeleted: z
            .stringbool()
            .meta({
              description:
                'Indicates whether the API supports the language. Must be false when created. Read Only.',
            })
            .exactOptional(),
          LocaleId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The Locale Id of the language.' }),
        })
        .meta({ description: 'A language used for string translations.' }),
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
      z.object({
        LocaleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        LocaleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsLanguageSchema),
    validator(
      'form',
      z
        .object({
          Description: z
            .string()
            .meta({
              description: 'The description of the language (e.g. “English – United States”).',
            }),
          IsDeleted: z
            .stringbool()
            .meta({
              description:
                'Indicates whether the API supports the language. Must be false when created. Read Only.',
            })
            .exactOptional(),
          LocaleId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The Locale Id of the language.' }),
        })
        .meta({ description: 'A language used for string translations.' }),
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
      z.object({
        LocaleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        VoucherCode: z.string().exactOptional(),
        DealerCode: z.string().exactOptional(),
        Status: z.enum(['Active', 'Inactive', 'All']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
    validator('query', z.object({ Message: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        CC_Addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        IsBodyHtml: z.stringbool(),
        MessageBody: z.string(),
        Subject: z.string(),
        To_Addresses: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        Attribute: z
          .string()
          .meta({
            description:
              'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
          })
          .exactOptional(),
        Category: z
          .string()
          .meta({
            description:
              'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
          })
          .exactOptional(),
        Description: z.string().meta({ description: 'The description of the package type' }),
        Icon: z
          .string()
          .meta({ description: 'Optional.  The icon to use for the PackageType, in base 64' })
          .exactOptional(),
        InventoryFrequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
          })
          .exactOptional(),
        InventoryPackage: z
          .string()
          .meta({
            description:
              'The inventory package used to determine what version of this package type is installed.',
          })
          .exactOptional(),
        LocalizedDescription: z
          .string()
          .meta({
            description:
              'Optional. The StringID used to localize the description of the PackageType',
          })
          .exactOptional(),
        LocalizedName: z
          .string()
          .meta({
            description: 'Optional. The StringID used to localize the name of the PackageType',
          })
          .exactOptional(),
        MaxDeltaPackages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The maximum number of "chained" delta packages to use when updating the client',
          })
          .exactOptional(),
        PackageTypeID: z
          .string()
          .meta({ description: 'Read Only. The package type id.' })
          .exactOptional(),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('json', UpdateSystemModelsPackageTypeSchema),
    validator(
      'form',
      z.object({
        Attribute: z
          .string()
          .meta({
            description:
              'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
          })
          .exactOptional(),
        Category: z
          .string()
          .meta({
            description:
              'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
          })
          .exactOptional(),
        Description: z.string().meta({ description: 'The description of the package type' }),
        Icon: z
          .string()
          .meta({ description: 'Optional.  The icon to use for the PackageType, in base 64' })
          .exactOptional(),
        InventoryFrequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
          })
          .exactOptional(),
        InventoryPackage: z
          .string()
          .meta({
            description:
              'The inventory package used to determine what version of this package type is installed.',
          })
          .exactOptional(),
        LocalizedDescription: z
          .string()
          .meta({
            description:
              'Optional. The StringID used to localize the description of the PackageType',
          })
          .exactOptional(),
        LocalizedName: z
          .string()
          .meta({
            description: 'Optional. The StringID used to localize the name of the PackageType',
          })
          .exactOptional(),
        MaxDeltaPackages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The maximum number of "chained" delta packages to use when updating the client',
          })
          .exactOptional(),
        PackageTypeID: z
          .string()
          .meta({ description: 'Read Only. The package type id.' })
          .exactOptional(),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        id: z.string(),
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.string(),
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        BundleID: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        BundleID: z.string().meta({ description: 'The bundle to include the package in.' }),
        PackageTypeID: z
          .string()
          .meta({ description: 'The package type id of the package to include' }),
        PackageVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The package version of the package to include' }),
        Priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .meta({
            description:
              'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          }),
        SubscriptionType: z
          .enum(['Required', 'IncludeByDefault', 'ExcludeByDefault'])
          .meta({
            description:
              'Optional. The type of subscription supported.  The default subscription type is Required.',
          })
          .exactOptional(),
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
      z.object({
        BundleID: z.string().meta({ description: 'The bundle to include the package in.' }),
        PackageTypeID: z
          .string()
          .meta({ description: 'The package type id of the package to include' }),
        PackageVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The package version of the package to include' }),
        Priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .meta({
            description:
              'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          }),
        SubscriptionType: z
          .enum(['Required', 'IncludeByDefault', 'ExcludeByDefault'])
          .meta({
            description:
              'Optional. The type of subscription supported.  The default subscription type is Required.',
          })
          .exactOptional(),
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
    validator('query', z.object({ BundleID: z.string(), PackageTypeID: z.string() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        PackageTypeID: z.string().exactOptional(),
        Version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Released: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        Autorun: z
          .stringbool()
          .meta({
            description:
              'Value is true if package should run automatically. Default value is false.',
          })
          .exactOptional(),
        CRC: z.string().meta({ description: 'The CRC used to validate the download.' }),
        Description: z.string().meta({ description: 'The package description' }),
        LocalizedName: z
          .string()
          .meta({ description: 'Optional. The StringID used to localize the name of the Package' })
          .exactOptional(),
        Notes: z.string().meta({ description: 'Notes about the package' }).exactOptional(),
        PackageID: z.string().meta({ description: 'Read Only. The package ID' }).exactOptional(),
        PackageTypeID: z
          .string()
          .meta({ description: 'The id of the package type this package belongs to.' }),
        PreviousVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({
            description:
              'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
          })
          .exactOptional(),
        ReleaseDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date the package was released' }),
        Released: z
          .stringbool()
          .meta({ description: 'True if the package is released.  Default value is False.' })
          .exactOptional(),
        RemoveOnSuccess: z
          .stringbool()
          .meta({
            description:
              'True to remove the package after successful execution.  Default value is False.',
          })
          .exactOptional(),
        Size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
          })
          .exactOptional(),
        Switches: z
          .string()
          .meta({
            description:
              'The command line arguments for the package.  Default value is an empty string.',
          })
          .exactOptional(),
        Url: z.string().meta({ description: 'The Url to download the package from.' }),
        Version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .meta({ description: 'The version.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('json', UpdateSystemModelsPackageSchema),
    validator(
      'form',
      z.object({
        Autorun: z
          .stringbool()
          .meta({
            description:
              'Value is true if package should run automatically. Default value is false.',
          })
          .exactOptional(),
        CRC: z.string().meta({ description: 'The CRC used to validate the download.' }),
        Description: z.string().meta({ description: 'The package description' }),
        LocalizedName: z
          .string()
          .meta({ description: 'Optional. The StringID used to localize the name of the Package' })
          .exactOptional(),
        Notes: z.string().meta({ description: 'Notes about the package' }).exactOptional(),
        PackageID: z.string().meta({ description: 'Read Only. The package ID' }).exactOptional(),
        PackageTypeID: z
          .string()
          .meta({ description: 'The id of the package type this package belongs to.' }),
        PreviousVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({
            description:
              'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
          })
          .exactOptional(),
        ReleaseDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date the package was released' }),
        Released: z
          .stringbool()
          .meta({ description: 'True if the package is released.  Default value is False.' })
          .exactOptional(),
        RemoveOnSuccess: z
          .stringbool()
          .meta({
            description:
              'True to remove the package after successful execution.  Default value is False.',
          })
          .exactOptional(),
        Size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
          })
          .exactOptional(),
        Switches: z
          .string()
          .meta({
            description:
              'The command line arguments for the package.  Default value is an empty string.',
          })
          .exactOptional(),
        Url: z.string().meta({ description: 'The Url to download the package from.' }),
        Version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .meta({ description: 'The version.' }),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z.object({
        DataDescription: z
          .string()
          .meta({ description: 'Description of data to be provided with Role Authorization' })
          .exactOptional(),
        DataRequired: z
          .enum(['Yes', 'No', 'Optional'])
          .meta({ description: 'Indicates if data is required or optional' }),
        Description: z.string().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The identifier of the permission.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The name of the permission.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', APIModelsPermissionSchema),
    validator(
      'form',
      z.object({
        DataDescription: z
          .string()
          .meta({ description: 'Description of data to be provided with Role Authorization' })
          .exactOptional(),
        DataRequired: z
          .enum(['Yes', 'No', 'Optional'])
          .meta({ description: 'Indicates if data is required or optional' }),
        Description: z.string().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The identifier of the permission.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The name of the permission.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        ClientID: z.string().exactOptional(),
        Status: z.enum(['Active', 'Completed', 'All']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        Autorun: z
          .stringbool()
          .meta({
            description:
              'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
          })
          .exactOptional(),
        CRC: z
          .string()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        ClientID: z
          .string()
          .meta({ description: 'The ID of the client to receive the priority package' }),
        Description: z
          .string()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        PackageID: z
          .string()
          .meta({ description: 'The ID of the package to push as a priority package.' }),
        PackageTypeID: z
          .string()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        PreviousVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        PriorityPackageID: z
          .string()
          .meta({ description: 'Read Only. The ID of the priority package.' })
          .exactOptional(),
        ReleaseDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Read Only. From the package specified by package ID.\r\n            The date the package was released',
          })
          .exactOptional(),
        Released: z
          .stringbool()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        RemoveOnSuccess: z
          .stringbool()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        Size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        Switches: z
          .string()
          .meta({
            description:
              'The command line arguments for the priority package.  Default value is an empty string.',
          })
          .exactOptional(),
        TimeStamp: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Read Only. The timestamp of the priority package.' })
          .exactOptional(),
        Url: z
          .string()
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
        Version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Read Only. From the package specified by package ID.' })
          .exactOptional(),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        visible: z.stringbool().exactOptional(),
        bundleID: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          BuildDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Build Date' })
            .exactOptional(),
          BundleIDs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'IDs of AUC Bundles associated with this Release.' })
            .exactOptional(),
          ReleaseDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Release Date' })
            .exactOptional(),
          ReleaseID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Release ID' })
            .exactOptional(),
          ReleaseNumber: z.string().meta({ description: 'Release Number' }).exactOptional(),
          Visible: z.stringbool().meta({ description: 'Visible' }).exactOptional(),
        })
        .meta({ description: 'Release class' }),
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
      z.object({
        ReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        ReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        BundleId: z.string(),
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
      z.object({
        ReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        BundleId: z.string(),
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
      z.object({
        releaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    validator(
      'form',
      z
        .object({
          BuildDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Build Date' })
            .exactOptional(),
          BundleIDs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'IDs of AUC Bundles associated with this Release.' })
            .exactOptional(),
          ReleaseDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Release Date' })
            .exactOptional(),
          ReleaseID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Release ID' })
            .exactOptional(),
          ReleaseNumber: z.string().meta({ description: 'Release Number' }).exactOptional(),
          Visible: z.stringbool().meta({ description: 'Visible' }).exactOptional(),
        })
        .meta({ description: 'Release class' }),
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
      z.object({
        BundleID: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        ID: z.string(),
        IncludeInactive: z.stringbool(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('query', z.object({ ClientID: z.string() })),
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
            'application/json': { schema: resolver(z.array(UpdateSystemModelsPackageSchema)) },
            'application/xml': { schema: resolver(z.array(UpdateSystemModelsPackageSchema)) },
            'text/json': { schema: resolver(z.array(UpdateSystemModelsPackageSchema)) },
            'text/xml': { schema: resolver(z.array(UpdateSystemModelsPackageSchema)) },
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
      z.object({
        ID: z.string(),
        SubscriptionTypeFilter: z.enum(['RequiredOnly', 'Default', 'All']).exactOptional(),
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
    validator('query', z.object({ ID: z.string() })),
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
      z.object({
        ClientID: z.string().exactOptional(),
        UpdateGroupID: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
    validator('query', z.object({ PackageID: z.string() })),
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
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        ClientID: z.string().exactOptional(),
        Tag: z.string().exactOptional(),
        ReportResult: z.string().exactOptional(),
        ReportResultIsValid: z.stringbool().exactOptional(),
        ReportValue: z.string().exactOptional(),
        LastCheckInBefore: z.iso.datetime({ offset: true }).exactOptional(),
        LastCheckInAfter: z.iso.datetime({ offset: true }).exactOptional(),
        OrderBy: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        UpdateGroupID: z.string(),
        bundleNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        permissionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        permissionName: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          Description: z.string().meta({ description: 'Role description' }),
          Id: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: "The role's identifier." })
            .exactOptional(),
          Name: z
            .string()
            .regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
            .meta({
              description:
                'The name of the role. Must be alpha-numeric strings separated by a period (.).',
            }),
        })
        .meta({ description: 'Defines an API Role' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', APIModelsRoleSchema),
    validator(
      'form',
      z
        .object({
          Description: z.string().meta({ description: 'Role description' }),
          Id: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: "The role's identifier." })
            .exactOptional(),
          Name: z
            .string()
            .regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
            .meta({
              description:
                'The name of the role. Must be alpha-numeric strings separated by a period (.).',
            }),
        })
        .meta({ description: 'Defines an API Role' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', z.array(APIModelsRolePermissionChangeSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(APIModelsRolePermissionChangeSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', z.array(APIModelsRoleUserChangeSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Action: z
              .enum(['Grant', 'Revoke'])
              .meta({ description: 'The action to take with the user' }),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'The Id of the User' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        modifiedAfterTimestamp: z.string().exactOptional(),
        includeTranslations: z.stringbool().exactOptional(),
        stringText: z.string().exactOptional(),
        descriptionText: z.string().exactOptional(),
        useFullText: z.stringbool().exactOptional(),
        includeDeletedLanguages: z.stringbool().exactOptional(),
        languageIds: z.string().exactOptional(),
        stringIds: z.string().exactOptional(),
        matchingTranslationsOnly: z.stringbool().exactOptional(),
      }),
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
    validator('json', z.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              DescriptionForTranslator: z
                .string()
                .meta({ description: 'The description of the string to be translated.' }),
              DoNotTranslate: z
                .stringbool()
                .meta({
                  description: 'True if the string should not be translated. False by default.',
                })
                .exactOptional(),
              Id: z
                .string()
                .meta({ description: 'The identifier for the string. Read Only.' })
                .exactOptional(),
              ParameterCount: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The number of parameters expected for the string.' })
                .exactOptional(),
              Timestamp: z
                .string()
                .meta({
                  description:
                    'A value indicating the last modification of this string. Read Only.',
                })
                .exactOptional(),
              Translations: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        AuthorId: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({ description: 'The id of the user to last edit thie translation' })
                          .exactOptional(),
                        LanguageId: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({ description: 'The id of the language of the translation' })
                          .exactOptional(),
                        State: z
                          .enum([
                            'Original',
                            'Requested',
                            'Processing',
                            'Processed',
                            'Validated',
                            'Invalidated',
                            'RequestPending',
                            'CreatePending',
                          ])
                          .meta({ description: 'The state of the translation' })
                          .exactOptional(),
                        StringId: z
                          .string()
                          .meta({ description: 'The id of the string that is translated' })
                          .exactOptional(),
                        StringValue: z.string().meta({ description: 'The translated string' }),
                        Timestamp: z
                          .string()
                          .meta({
                            description:
                              'A value indicating the last modification of this translation. Read Only.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'A translation of a string in a specific language' }),
                  ),
                )
                .meta({ description: 'Translations for the string.' })
                .exactOptional(),
            })
            .meta({ description: 'The definition of a string to be translated' }),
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
    validator('json', z.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              DescriptionForTranslator: z
                .string()
                .meta({ description: 'The description of the string to be translated.' }),
              DoNotTranslate: z
                .stringbool()
                .meta({
                  description: 'True if the string should not be translated. False by default.',
                })
                .exactOptional(),
              Id: z
                .string()
                .meta({ description: 'The identifier for the string. Read Only.' })
                .exactOptional(),
              ParameterCount: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The number of parameters expected for the string.' })
                .exactOptional(),
              Timestamp: z
                .string()
                .meta({
                  description:
                    'A value indicating the last modification of this string. Read Only.',
                })
                .exactOptional(),
              Translations: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        AuthorId: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({ description: 'The id of the user to last edit thie translation' })
                          .exactOptional(),
                        LanguageId: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({ description: 'The id of the language of the translation' })
                          .exactOptional(),
                        State: z
                          .enum([
                            'Original',
                            'Requested',
                            'Processing',
                            'Processed',
                            'Validated',
                            'Invalidated',
                            'RequestPending',
                            'CreatePending',
                          ])
                          .meta({ description: 'The state of the translation' })
                          .exactOptional(),
                        StringId: z
                          .string()
                          .meta({ description: 'The id of the string that is translated' })
                          .exactOptional(),
                        StringValue: z.string().meta({ description: 'The translated string' }),
                        Timestamp: z
                          .string()
                          .meta({
                            description:
                              'A value indicating the last modification of this translation. Read Only.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'A translation of a string in a specific language' }),
                  ),
                )
                .meta({ description: 'Translations for the string.' })
                .exactOptional(),
            })
            .meta({ description: 'The definition of a string to be translated' }),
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
    validator('param', z.object({ ID: z.string() })),
    validator(
      'query',
      z.object({
        includeTranslations: z.stringbool().exactOptional(),
        includeDeletedLanguages: z.stringbool().exactOptional(),
        languageIds: z.string().exactOptional(),
      }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        modifiedAfterTimestamp: z.string().exactOptional(),
      }),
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
    validator('json', z.array(GlobalResourcesSharedModelsStringTranslationSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              AuthorId: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The id of the user to last edit thie translation' })
                .exactOptional(),
              LanguageId: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The id of the language of the translation' })
                .exactOptional(),
              State: z
                .enum([
                  'Original',
                  'Requested',
                  'Processing',
                  'Processed',
                  'Validated',
                  'Invalidated',
                  'RequestPending',
                  'CreatePending',
                ])
                .meta({ description: 'The state of the translation' })
                .exactOptional(),
              StringId: z
                .string()
                .meta({ description: 'The id of the string that is translated' })
                .exactOptional(),
              StringValue: z.string().meta({ description: 'The translated string' }),
              Timestamp: z
                .string()
                .meta({
                  description:
                    'A value indicating the last modification of this translation. Read Only.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A translation of a string in a specific language' }),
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
      z.object({
        stringId: z.string(),
        languageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        stringId: z.string(),
        languageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsStringTranslationSchema),
    validator(
      'form',
      z
        .object({
          AuthorId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The id of the user to last edit thie translation' })
            .exactOptional(),
          LanguageId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The id of the language of the translation' })
            .exactOptional(),
          State: z
            .enum([
              'Original',
              'Requested',
              'Processing',
              'Processed',
              'Validated',
              'Invalidated',
              'RequestPending',
              'CreatePending',
            ])
            .meta({ description: 'The state of the translation' })
            .exactOptional(),
          StringId: z
            .string()
            .meta({ description: 'The id of the string that is translated' })
            .exactOptional(),
          StringValue: z.string().meta({ description: 'The translated string' }),
          Timestamp: z
            .string()
            .meta({
              description:
                'A value indicating the last modification of this translation. Read Only.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A translation of a string in a specific language' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        keyNames: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The identifier for the translationKey. Read Only.' })
            .exactOptional(),
          KeyName: z
            .string()
            .meta({ description: 'The key name of the item. One example is tkODX_HWIKM14R01' }),
          StringID: z.string().meta({ description: 'Foreign key to StringDefinitionID' }),
        })
        .meta({
          description:
            'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
        }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', OASSupportSharedModelsTranslationKeySchema),
    validator(
      'form',
      z
        .object({
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The identifier for the translationKey. Read Only.' })
            .exactOptional(),
          KeyName: z
            .string()
            .meta({ description: 'The key name of the item. One example is tkODX_HWIKM14R01' }),
          StringID: z.string().meta({ description: 'Foreign key to StringDefinitionID' }),
        })
        .meta({
          description:
            'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
        }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ApprovalUserId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user from which approval for the request is required',
            })
            .exactOptional(),
          CCEmailAddresses: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Additional email addresses to CC on emails pertaining to the request',
            }),
          ChargeToAccount: z
            .string()
            .meta({ description: 'The account to charge for the request' }),
          Deadline: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
            }),
          Id: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the request' })
            .exactOptional(),
          LocaleIds: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              ),
            )
            .meta({
              description: 'Locale IDs to which these strings are requested to be translated',
            }),
          Notes: z.string().meta({ description: 'Additional notes or comments about the request' }),
          QuestionsUserId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user to which to address questions regarding the request',
            })
            .exactOptional(),
          State: z
            .enum(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed'])
            .meta({ description: 'The state of the request' }),
          SubmittedBy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the User that submitted the request' })
            .exactOptional(),
          TranslatorEmail: z
            .string()
            .meta({ description: 'The email address for the translator' })
            .exactOptional(),
          TranslatorName: z
            .string()
            .meta({ description: 'The name of the translator' })
            .exactOptional(),
        })
        .meta({ description: 'A request to translate specified strings into specified locales' }),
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
      z.object({
        Id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        Id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ doResendRequest: z.stringbool().exactOptional() })),
    validator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    validator(
      'form',
      z
        .object({
          ApprovalUserId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user from which approval for the request is required',
            })
            .exactOptional(),
          CCEmailAddresses: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Additional email addresses to CC on emails pertaining to the request',
            }),
          ChargeToAccount: z
            .string()
            .meta({ description: 'The account to charge for the request' }),
          Deadline: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
            }),
          Id: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the request' })
            .exactOptional(),
          LocaleIds: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              ),
            )
            .meta({
              description: 'Locale IDs to which these strings are requested to be translated',
            }),
          Notes: z.string().meta({ description: 'Additional notes or comments about the request' }),
          QuestionsUserId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The ID of the user to which to address questions regarding the request',
            })
            .exactOptional(),
          State: z
            .enum(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed'])
            .meta({ description: 'The state of the request' }),
          SubmittedBy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the User that submitted the request' })
            .exactOptional(),
          TranslatorEmail: z
            .string()
            .meta({ description: 'The email address for the translator' })
            .exactOptional(),
          TranslatorName: z
            .string()
            .meta({ description: 'The name of the translator' })
            .exactOptional(),
        })
        .meta({ description: 'A request to translate specified strings into specified locales' }),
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
      z.object({
        Id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', z.array(z.string())),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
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
    validator('json', z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this attribute.' })
                .exactOptional(),
              Name: z
                .string()
                .regex(/[a-zA-Z0-9]+/)
                .meta({ description: 'The name of this Attribute.' }),
              TranslationSetID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The ID of the translation set to which this attribute belongs.',
                })
                .exactOptional(),
              Value: z
                .string()
                .meta({ description: 'The value of this Attribute' })
                .exactOptional(),
            })
            .meta({ description: 'An attribute of a' }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    validator(
      'form',
      z
        .object({
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this attribute.' })
            .exactOptional(),
          Name: z
            .string()
            .regex(/[a-zA-Z0-9]+/)
            .meta({ description: 'The name of this Attribute.' }),
          TranslationSetID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the translation set to which this attribute belongs.' })
            .exactOptional(),
          Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
        })
        .meta({ description: 'An attribute of a' }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        translationRequestID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z
          .enum([
            'OutForProcessing',
            'Processing',
            'PendingApproval',
            'OutForTranslation',
            'Cancelled',
            'Completed',
          ])
          .exactOptional(),
        stringId: z.string().exactOptional(),
        languageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeAttributes: z.string().exactOptional(),
      }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ includeAttributes: z.string().exactOptional() })),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetSchema),
    validator(
      'form',
      z
        .object({
          Attributes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this attribute.' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .regex(/[a-zA-Z0-9]+/)
                      .meta({ description: 'The name of this Attribute.' }),
                    TranslationSetID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The ID of the translation set to which this attribute belongs.',
                      })
                      .exactOptional(),
                    Value: z
                      .string()
                      .meta({ description: 'The value of this Attribute' })
                      .exactOptional(),
                  })
                  .meta({ description: 'An attribute of a' }),
              ),
            )
            .meta({ description: 'Attributes of the Translation Set' })
            .exactOptional(),
          FileIDs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'IDs for files related to this translation set. For example, the original and processed files',
            }),
          Id: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The id of the TranslationSet.' })
            .exactOptional(),
          InDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read Only. The date the translation set was returned.' })
            .exactOptional(),
          Notes: z.string().meta({ description: 'Notes on the TranslationSet' }).exactOptional(),
          OutDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read Only. The date the translation set was sent out.' })
            .exactOptional(),
          State: z
            .enum([
              'OutForProcessing',
              'Processing',
              'PendingApproval',
              'OutForTranslation',
              'Cancelled',
              'Completed',
            ])
            .meta({ description: 'An enum indicating the state of the translation set' }),
          TranslationRequestID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'Read Only. The Id of the TranslationRequest which generated this translation set.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A set of strings submitted for translation' }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    validator(
      'form',
      z
        .object({
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this attribute.' })
            .exactOptional(),
          Name: z
            .string()
            .regex(/[a-zA-Z0-9]+/)
            .meta({ description: 'The name of this Attribute.' }),
          TranslationSetID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the translation set to which this attribute belongs.' })
            .exactOptional(),
          Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
        })
        .meta({ description: 'An attribute of a' }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of this attribute.' })
                .exactOptional(),
              Name: z
                .string()
                .regex(/[a-zA-Z0-9]+/)
                .meta({ description: 'The name of this Attribute.' }),
              TranslationSetID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The ID of the translation set to which this attribute belongs.',
                })
                .exactOptional(),
              Value: z
                .string()
                .meta({ description: 'The value of this Attribute' })
                .exactOptional(),
            })
            .meta({ description: 'An attribute of a' }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', z.array(GlobalResourcesSharedModelsTranslationSetStringSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              LanguageID: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The ID of the language into which to translate the string' }),
              StringID: z
                .string()
                .meta({ description: 'The Id of the string translation that has been requested' }),
              StringValue: z
                .string()
                .meta({ description: 'The string value returned from the translator' })
                .exactOptional(),
              TranslationSetId: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'The id of the TranslationSet' }),
            })
            .meta({
              description:
                'The resulting translation in a translation set.  is the  to which the string will be translated.',
            }),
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
      z.object({
        ClientID: z.string().exactOptional(),
        UpdateGroupID: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Active: z.stringbool().exactOptional(),
      }),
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
      z.object({ ClientID: z.string(), UpdateGroupID: z.string(), Active: z.stringbool() }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        Active: z
          .stringbool()
          .meta({ description: 'The subscription status.  The status is active by default.' })
          .exactOptional(),
        ClientID: z
          .string()
          .meta({ description: 'Read Only after creation. The client id of the subscriber.' }),
        LastCheckin: z.iso
          .datetime({ offset: true })
          .meta({ description: 'ReadOnly. The timestamp of the last checkin.' })
          .exactOptional(),
        RelationshipID: z
          .string()
          .meta({
            description:
              'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
          })
          .exactOptional(),
        UpdateGroupID: z
          .string()
          .meta({ description: 'Read Only after creation. The update group to subscribe to.' }),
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
    validator('param', z.object({ RelationshipID: z.string() })),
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
    validator('param', z.object({ RelationshipID: z.string() })),
    validator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    validator(
      'form',
      z.object({
        Active: z
          .stringbool()
          .meta({ description: 'The subscription status.  The status is active by default.' })
          .exactOptional(),
        ClientID: z
          .string()
          .meta({ description: 'Read Only after creation. The client id of the subscriber.' }),
        LastCheckin: z.iso
          .datetime({ offset: true })
          .meta({ description: 'ReadOnly. The timestamp of the last checkin.' })
          .exactOptional(),
        RelationshipID: z
          .string()
          .meta({
            description:
              'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
          })
          .exactOptional(),
        UpdateGroupID: z
          .string()
          .meta({ description: 'Read Only after creation. The update group to subscribe to.' }),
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
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        PackageTypeID: z.string().exactOptional(),
        ClientID: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z.object({
        ClientID: z.string().meta({ description: 'The ClientID.' }),
        Include: z
          .stringbool()
          .meta({ description: 'True to receive content of type indicated by PackageTypeID.' }),
        PackageTypeID: z
          .string()
          .meta({ description: 'The PackageType to set subscription status for' }),
        UpdateGroupID: z
          .string()
          .meta({ description: 'The Update Group this subscription is relevant for.' }),
        UpdateGroupSubscriptionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
          })
          .exactOptional(),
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
    validator('json', z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            ClientID: z.string().meta({ description: 'The ClientID.' }),
            Include: z
              .stringbool()
              .meta({ description: 'True to receive content of type indicated by PackageTypeID.' }),
            PackageTypeID: z
              .string()
              .meta({ description: 'The PackageType to set subscription status for' }),
            UpdateGroupID: z
              .string()
              .meta({ description: 'The Update Group this subscription is relevant for.' }),
            UpdateGroupSubscriptionID: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description:
                  'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
              })
              .exactOptional(),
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
    validator('json', z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            ClientID: z.string().meta({ description: 'The ClientID.' }),
            Include: z
              .stringbool()
              .meta({ description: 'True to receive content of type indicated by PackageTypeID.' }),
            PackageTypeID: z
              .string()
              .meta({ description: 'The PackageType to set subscription status for' }),
            UpdateGroupID: z
              .string()
              .meta({ description: 'The Update Group this subscription is relevant for.' }),
            UpdateGroupSubscriptionID: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description:
                  'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
              })
              .exactOptional(),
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
      z.object({
        UpdateGroupSubscriptionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        UpdateGroupSubscriptionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    validator(
      'form',
      z.object({
        ClientID: z.string().meta({ description: 'The ClientID.' }),
        Include: z
          .stringbool()
          .meta({ description: 'True to receive content of type indicated by PackageTypeID.' }),
        PackageTypeID: z
          .string()
          .meta({ description: 'The PackageType to set subscription status for' }),
        UpdateGroupID: z
          .string()
          .meta({ description: 'The Update Group this subscription is relevant for.' }),
        UpdateGroupSubscriptionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
          })
          .exactOptional(),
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
      z.object({
        UpdateGroupSubscriptionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        Description: z.string().meta({ description: 'The description of the update group' }),
        ID: z.string().exactOptional(),
        InventoryFrequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
          })
          .exactOptional(),
        InventoryPackage: z
          .string()
          .meta({ description: 'The Package ID of the package used for inventory' })
          .exactOptional(),
        LocalizedDescription: z
          .string()
          .meta({
            description:
              'Optional. The StringID used to localize the description of the update group',
          })
          .exactOptional(),
        LocalizedName: z
          .string()
          .meta({
            description: 'Optional. The StringID used to localize the name of the update group',
          })
          .exactOptional(),
        Priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .meta({
            description:
              'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          }),
        ReportField: z
          .string()
          .meta({
            description:
              'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
          })
          .exactOptional(),
        UpdateType: z.string().meta({ description: 'The update type name' }),
        ValidatingField: z
          .string()
          .meta({
            description:
              'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
          })
          .exactOptional(),
        ValueToValidate: z
          .string()
          .meta({ description: 'The value to validate the ValidationField against.' })
          .exactOptional(),
        Version: z
          .string()
          .meta({
            description:
              'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
          })
          .exactOptional(),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator('json', UpdateSystemModelsUpdateGroupSchema),
    validator(
      'form',
      z.object({
        Description: z.string().meta({ description: 'The description of the update group' }),
        ID: z.string().exactOptional(),
        InventoryFrequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
          })
          .exactOptional(),
        InventoryPackage: z
          .string()
          .meta({ description: 'The Package ID of the package used for inventory' })
          .exactOptional(),
        LocalizedDescription: z
          .string()
          .meta({
            description:
              'Optional. The StringID used to localize the description of the update group',
          })
          .exactOptional(),
        LocalizedName: z
          .string()
          .meta({
            description: 'Optional. The StringID used to localize the name of the update group',
          })
          .exactOptional(),
        Priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .meta({
            description:
              'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          }),
        ReportField: z
          .string()
          .meta({
            description:
              'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
          })
          .exactOptional(),
        UpdateType: z.string().meta({ description: 'The update type name' }),
        ValidatingField: z
          .string()
          .meta({
            description:
              'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
          })
          .exactOptional(),
        ValueToValidate: z
          .string()
          .meta({ description: 'The value to validate the ValidationField against.' })
          .exactOptional(),
        Version: z
          .string()
          .meta({
            description:
              'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
          })
          .exactOptional(),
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
    validator('param', z.object({ ID: z.string() })),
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
    validator('param', z.object({ ID: z.string() })),
    validator(
      'query',
      z.object({
        IncludeInactive: z.stringbool(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        id: z.string(),
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.string(),
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        ClientID: z.string(),
        Preview: z.stringbool(),
        RunAllInventories: z.stringbool().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        contentDefinitionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the ContentDefinition.' })
            .exactOptional(),
          UserContentDefinitionID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'Read Only. The ID of the User to ContentDefinition relationship.',
            })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the user.' })
            .exactOptional(),
        })
        .meta({
          description: 'Relationship indicating that a User can manage submissions for the Content',
        }),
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
      z.object({
        userContentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        userContentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        hasRole: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        ChangePassword: z
          .string()
          .meta({
            description:
              "Never Returned.  When changing a user's password, this field must contain the new password.",
          })
          .exactOptional(),
        Email: z.string().meta({ description: "The user's email address" }).exactOptional(),
        Name: z.string().meta({ description: "The user's name" }).exactOptional(),
        Password: z
          .string()
          .meta({
            description:
              "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
          })
          .exactOptional(),
        UserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The user ID' })
          .exactOptional(),
        Username: z
          .string()
          .meta({ description: 'The username used for authentication' })
          .exactOptional(),
      }),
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
      z.object({
        ChangePassword: z
          .string()
          .meta({
            description:
              "Never Returned.  When changing a user's password, this field must contain the new password.",
          })
          .exactOptional(),
        Email: z.string().meta({ description: "The user's email address" }).exactOptional(),
        Name: z.string().meta({ description: "The user's name" }).exactOptional(),
        Password: z
          .string()
          .meta({
            description:
              "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
          })
          .exactOptional(),
        UserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The user ID' })
          .exactOptional(),
        Username: z
          .string()
          .meta({ description: 'The username used for authentication' })
          .exactOptional(),
      }),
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
      z.object({
        Permission: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        Role: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', APIModelsUserSchema),
    validator(
      'form',
      z.object({
        ChangePassword: z
          .string()
          .meta({
            description:
              "Never Returned.  When changing a user's password, this field must contain the new password.",
          })
          .exactOptional(),
        Email: z.string().meta({ description: "The user's email address" }).exactOptional(),
        Name: z.string().meta({ description: "The user's name" }).exactOptional(),
        Password: z
          .string()
          .meta({
            description:
              "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
          })
          .exactOptional(),
        UserID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The user ID' })
          .exactOptional(),
        Username: z
          .string()
          .meta({ description: 'The username used for authentication' })
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        Permission: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        Role: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', z.array(APIModelsUserRoleChangeSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(APIModelsUserRoleChangeSchema),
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
      z.object({
        VoucherCode: z.string().exactOptional(),
        ChangedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        ChangedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        Type: z.enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair']).exactOptional(),
        DealerCode: z.string().exactOptional(),
        LicenseTo: z.string().exactOptional(),
        Purpose: z.string().exactOptional(),
        OrderNumber: z.string().exactOptional(),
        Email: z.string().exactOptional(),
        ModifiedBy: z.string().exactOptional(),
        CreatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        CreatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        PunchedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        PunchedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        Punched: z.stringbool().exactOptional(),
        ExpirationAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ExpirationBefore: z.iso.datetime({ offset: true }).exactOptional(),
        Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
      z
        .object({
          CreatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read-Only. The date the voucher was created.' })
            .exactOptional(),
          DealerCode: z
            .string()
            .meta({
              description:
                'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
            })
            .exactOptional(),
          Deleted: z
            .stringbool()
            .meta({ description: 'Read-Only. True if voucher has been deleted.' })
            .exactOptional(),
          Email: z
            .string()
            .meta({ description: 'Required for internal vouchers.' })
            .exactOptional(),
          ExpirationDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
            })
            .exactOptional(),
          LicenseTo: z
            .string()
            .meta({ description: 'Required for Internal Vouchers' })
            .exactOptional(),
          ModifiedBy: z
            .string()
            .meta({
              description: 'Read-Only. The user that made the last modification to the voucher.',
            })
            .exactOptional(),
          OrderNumber: z
            .string()
            .meta({
              description:
                'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
            })
            .exactOptional(),
          Punched: z
            .stringbool()
            .meta({
              description:
                'True if voucher has aleady been used.  False if the voucher has not been used.',
            })
            .exactOptional(),
          PunchedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read-Only. The date the voucher was punched.' })
            .exactOptional(),
          Purpose: z
            .string()
            .meta({
              description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
            })
            .exactOptional(),
          Type: z
            .enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])
            .meta({
              description: 'The type of voucher. Commercial is the default if not specified.',
            })
            .exactOptional(),
          VoucherCode: z.string().meta({ description: 'The voucher code.' }).exactOptional(),
        })
        .meta({ description: 'A voucher for EDT activation' }),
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
    validator('param', z.object({ VoucherCode: z.string() })),
    validator(
      'query',
      z.object({ Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional() }),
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
    validator('param', z.object({ VoucherCode: z.string() })),
    validator('json', DealerDBModelsVoucherSchema),
    validator(
      'form',
      z
        .object({
          CreatedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read-Only. The date the voucher was created.' })
            .exactOptional(),
          DealerCode: z
            .string()
            .meta({
              description:
                'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
            })
            .exactOptional(),
          Deleted: z
            .stringbool()
            .meta({ description: 'Read-Only. True if voucher has been deleted.' })
            .exactOptional(),
          Email: z
            .string()
            .meta({ description: 'Required for internal vouchers.' })
            .exactOptional(),
          ExpirationDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
            })
            .exactOptional(),
          LicenseTo: z
            .string()
            .meta({ description: 'Required for Internal Vouchers' })
            .exactOptional(),
          ModifiedBy: z
            .string()
            .meta({
              description: 'Read-Only. The user that made the last modification to the voucher.',
            })
            .exactOptional(),
          OrderNumber: z
            .string()
            .meta({
              description:
                'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
            })
            .exactOptional(),
          Punched: z
            .stringbool()
            .meta({
              description:
                'True if voucher has aleady been used.  False if the voucher has not been used.',
            })
            .exactOptional(),
          PunchedDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read-Only. The date the voucher was punched.' })
            .exactOptional(),
          Purpose: z
            .string()
            .meta({
              description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
            })
            .exactOptional(),
          Type: z
            .enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])
            .meta({
              description: 'The type of voucher. Commercial is the default if not specified.',
            })
            .exactOptional(),
          VoucherCode: z.string().meta({ description: 'The voucher code.' }).exactOptional(),
        })
        .meta({ description: 'A voucher for EDT activation' }),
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
    validator('param', z.object({ VoucherCode: z.string() })),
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
    validator('param', z.object({ VoucherCode: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isIncludeDeleted: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ActivityID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the activity' })
            .exactOptional(),
          Deleted: z.stringbool().meta({ description: '' }).exactOptional(),
          Name: z.string().meta({ description: 'The name of the activity' }).exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterSchema),
            )
            .meta({ description: 'The parameters for this activity', readOnly: true })
            .exactOptional(),
          Steps: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the activity this activity step belongs to' })
                      .exactOptional(),
                    ActivityStepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of this activity step' })
                      .exactOptional(),
                    ImplementationID: z
                      .string()
                      .meta({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      })
                      .exactOptional(),
                    ParameterMappings: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterMappingSchema),
                      )
                      .meta({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      })
                      .exactOptional(),
                    RunOrder: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The order of this activity step relative to other activity steps',
                      })
                      .exactOptional(),
                    StepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the step' })
                      .exactOptional(),
                    StepName: z
                      .string()
                      .meta({ description: 'The name of the step' })
                      .exactOptional(),
                    UseConfig: z
                      .string()
                      .meta({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IActivityStep' }),
              ),
            )
            .meta({
              description: 'The steps which are performed for this activity',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IActivity' }),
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
      z.object({
        activityID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ isIncludeDeleted: z.stringbool().exactOptional() })),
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
      z.object({
        activityID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivitySchema),
    validator(
      'form',
      z
        .object({
          ActivityID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the activity' })
            .exactOptional(),
          Deleted: z.stringbool().meta({ description: '' }).exactOptional(),
          Name: z.string().meta({ description: 'The name of the activity' }).exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterSchema),
            )
            .meta({ description: 'The parameters for this activity', readOnly: true })
            .exactOptional(),
          Steps: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the activity this activity step belongs to' })
                      .exactOptional(),
                    ActivityStepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of this activity step' })
                      .exactOptional(),
                    ImplementationID: z
                      .string()
                      .meta({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      })
                      .exactOptional(),
                    ParameterMappings: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterMappingSchema),
                      )
                      .meta({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      })
                      .exactOptional(),
                    RunOrder: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The order of this activity step relative to other activity steps',
                      })
                      .exactOptional(),
                    StepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the step' })
                      .exactOptional(),
                    StepName: z
                      .string()
                      .meta({ description: 'The name of the step' })
                      .exactOptional(),
                    UseConfig: z
                      .string()
                      .meta({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IActivityStep' }),
              ),
            )
            .meta({
              description: 'The steps which are performed for this activity',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IActivity' }),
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
      z.object({
        activityID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z.enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).exactOptional(),
      }),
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
      z.object({
        activityRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        activityRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunSchema),
    validator(
      'form',
      z
        .object({
          ActivityRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The identifier for the ActivityRun' })
            .exactOptional(),
          EndDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read Only. The UTC date and time when the activity completed' })
            .exactOptional(),
          JobActivityID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'Read Only. The ID of the Job Activity that defines this activity run',
            })
            .exactOptional(),
          JobRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'Read Only. The ID of the JobRun under which this ActivityRun is executing',
            })
            .exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterValueSchema),
            )
            .meta({
              description:
                'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
              readOnly: true,
            })
            .exactOptional(),
          StartDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read Only. The UTC date and time when the activity started' })
            .exactOptional(),
          Status: z
            .object({
              CurrentStep: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The activity step currently executing, indicated by numeric order',
                })
                .exactOptional(),
              Status: z
                .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
                .meta({ description: 'The status of the ActivityRun' })
                .exactOptional(),
              StepProgress: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                })
                .exactOptional(),
              StepStatus: z
                .string()
                .meta({ description: 'The status text from the currently executing step' })
                .exactOptional(),
            })
            .meta({ description: 'A DTO for an IActivityRunStatus' }),
          Steps: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the activity this activity step belongs to' })
                      .exactOptional(),
                    ActivityStepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of this activity step' })
                      .exactOptional(),
                    ImplementationID: z
                      .string()
                      .meta({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      })
                      .exactOptional(),
                    ParameterMappings: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterMappingSchema),
                      )
                      .meta({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      })
                      .exactOptional(),
                    RunOrder: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The order of this activity step relative to other activity steps',
                      })
                      .exactOptional(),
                    StepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the step' })
                      .exactOptional(),
                    StepName: z
                      .string()
                      .meta({ description: 'The name of the step' })
                      .exactOptional(),
                    UseConfig: z
                      .string()
                      .meta({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IActivityStep' }),
              ),
            )
            .meta({
              description:
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IActivityRun' }),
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
      z.object({
        activityRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        activityRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunStatusSchema),
    validator(
      'form',
      z
        .object({
          CurrentStep: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'The activity step currently executing, indicated by numeric order',
            })
            .exactOptional(),
          Status: z
            .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
            .meta({ description: 'The status of the ActivityRun' })
            .exactOptional(),
          StepProgress: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'The percent progress from the currently executing step.  This value shall be null if progress is not available',
            })
            .exactOptional(),
          StepStatus: z
            .string()
            .meta({ description: 'The status text from the currently executing step' })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IActivityRunStatus' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          AgentID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The id of the Agent' })
            .exactOptional(),
          KeepAliveInterval: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: "The 'Heartbeat Interval' used by the Build Agent." }),
          MachineName: z
            .string()
            .meta({ description: 'The machine name of the computer the agent is running on' }),
          Status: z
            .object({
              LastStatusUpdate: z.iso
                .datetime({ offset: true })
                .meta({ description: 'ReadOnly. The UTC date and time of the last status update' })
                .exactOptional(),
              Online: z.stringbool().meta({ description: 'Indicates if the agent is online' }),
            })
            .meta({ description: 'A DTO for an IAgentStatus' }),
          StepConfigurations: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    Configurations: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                      })
                      .exactOptional(),
                    StepImplementationID: z
                      .string()
                      .meta({
                        description: 'The Implementation ID of the step this configuration is for',
                      }),
                  })
                  .meta({ description: 'Step Configuration' }),
              ),
            )
            .meta({ description: "The agent's step configurations", readOnly: true })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The UserID of the Agent' }),
        })
        .meta({ description: 'A DTO for an IAgent' }),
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
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOAgentSchema),
    validator(
      'form',
      z
        .object({
          AgentID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The id of the Agent' })
            .exactOptional(),
          KeepAliveInterval: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: "The 'Heartbeat Interval' used by the Build Agent." }),
          MachineName: z
            .string()
            .meta({ description: 'The machine name of the computer the agent is running on' }),
          Status: z
            .object({
              LastStatusUpdate: z.iso
                .datetime({ offset: true })
                .meta({ description: 'ReadOnly. The UTC date and time of the last status update' })
                .exactOptional(),
              Online: z.stringbool().meta({ description: 'Indicates if the agent is online' }),
            })
            .meta({ description: 'A DTO for an IAgentStatus' }),
          StepConfigurations: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    Configurations: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                      })
                      .exactOptional(),
                    StepImplementationID: z
                      .string()
                      .meta({
                        description: 'The Implementation ID of the step this configuration is for',
                      }),
                  })
                  .meta({ description: 'Step Configuration' }),
              ),
            )
            .meta({ description: "The agent's step configurations", readOnly: true })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The UserID of the Agent' }),
        })
        .meta({ description: 'A DTO for an IAgent' }),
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
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunSchema),
    validator(
      'form',
      z
        .object({
          ActivityRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The identifier for the ActivityRun' })
            .exactOptional(),
          EndDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read Only. The UTC date and time when the activity completed' })
            .exactOptional(),
          JobActivityID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'Read Only. The ID of the Job Activity that defines this activity run',
            })
            .exactOptional(),
          JobRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'Read Only. The ID of the JobRun under which this ActivityRun is executing',
            })
            .exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterValueSchema),
            )
            .meta({
              description:
                'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
              readOnly: true,
            })
            .exactOptional(),
          StartDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read Only. The UTC date and time when the activity started' })
            .exactOptional(),
          Status: z
            .object({
              CurrentStep: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description: 'The activity step currently executing, indicated by numeric order',
                })
                .exactOptional(),
              Status: z
                .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
                .meta({ description: 'The status of the ActivityRun' })
                .exactOptional(),
              StepProgress: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                })
                .exactOptional(),
              StepStatus: z
                .string()
                .meta({ description: 'The status text from the currently executing step' })
                .exactOptional(),
            })
            .meta({ description: 'A DTO for an IActivityRunStatus' }),
          Steps: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the activity this activity step belongs to' })
                      .exactOptional(),
                    ActivityStepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of this activity step' })
                      .exactOptional(),
                    ImplementationID: z
                      .string()
                      .meta({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      })
                      .exactOptional(),
                    ParameterMappings: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterMappingSchema),
                      )
                      .meta({
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      })
                      .exactOptional(),
                    RunOrder: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'The order of this activity step relative to other activity steps',
                      })
                      .exactOptional(),
                    StepID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The id of the step' })
                      .exactOptional(),
                    StepName: z
                      .string()
                      .meta({ description: 'The name of the step' })
                      .exactOptional(),
                    UseConfig: z
                      .string()
                      .meta({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IActivityStep' }),
              ),
            )
            .meta({
              description:
                'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IActivityRun' }),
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
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOAgentStatusSchema),
    validator(
      'form',
      z
        .object({
          LastStatusUpdate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'ReadOnly. The UTC date and time of the last status update' })
            .exactOptional(),
          Online: z.stringbool().meta({ description: 'Indicates if the agent is online' }),
        })
        .meta({ description: 'A DTO for an IAgentStatus' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeActivityRunDetails: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ActivityRuns: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityRunID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The identifier for the ActivityRun' })
                      .exactOptional(),
                    EndDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'Read Only. The UTC date and time when the activity completed',
                      })
                      .exactOptional(),
                    JobActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Read Only. The ID of the Job Activity that defines this activity run',
                      })
                      .exactOptional(),
                    JobRunID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                      })
                      .exactOptional(),
                    Parameters: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterValueSchema),
                      )
                      .meta({
                        description:
                          'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    StartDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'Read Only. The UTC date and time when the activity started',
                      })
                      .exactOptional(),
                    Status: z
                      .object({
                        CurrentStep: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'The activity step currently executing, indicated by numeric order',
                          })
                          .exactOptional(),
                        Status: z
                          .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
                          .meta({ description: 'The status of the ActivityRun' })
                          .exactOptional(),
                        StepProgress: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                          })
                          .exactOptional(),
                        StepStatus: z
                          .string()
                          .meta({
                            description: 'The status text from the currently executing step',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'A DTO for an IActivityRunStatus' }),
                    Steps: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z
                            .object({
                              ActivityID: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({
                                  description:
                                    'The id of the activity this activity step belongs to',
                                })
                                .exactOptional(),
                              ActivityStepID: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({ description: 'The id of this activity step' })
                                .exactOptional(),
                              ImplementationID: z
                                .string()
                                .meta({
                                  description:
                                    'The implementation id which is used to look up the step implementation',
                                })
                                .exactOptional(),
                              ParameterMappings: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(BuildSystemSharedDTOParameterMappingSchema),
                                )
                                .meta({
                                  description:
                                    'The mapping of values from a source to be used for the step parameters',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              RunOrder: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({
                                  description:
                                    'The order of this activity step relative to other activity steps',
                                })
                                .exactOptional(),
                              StepID: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({ description: 'The id of the step' })
                                .exactOptional(),
                              StepName: z
                                .string()
                                .meta({ description: 'The name of the step' })
                                .exactOptional(),
                              UseConfig: z
                                .string()
                                .meta({
                                  description:
                                    'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'A DTO for an IActivityStep' }),
                        ),
                      )
                      .meta({
                        description:
                          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IActivityRun' }),
              ),
            )
            .meta({ description: 'The activity runs belonging to this JobRun', readOnly: true })
            .exactOptional(),
          EndDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC date and time when the job completed' })
            .exactOptional(),
          JobID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the job that defines the run' })
            .exactOptional(),
          JobRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this JobRun' })
            .exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterValueSchema),
            )
            .meta({ description: 'The parameters used for this run of the job', readOnly: true })
            .exactOptional(),
          StartDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC date and time when the job started' })
            .exactOptional(),
          Status: z
            .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
            .meta({ description: 'The status of this JobRun' })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IJobRun' }),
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
      z.object({
        jobRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ includeActivityRunDetails: z.stringbool().exactOptional() })),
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
      z.object({
        jobRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOJobRunSchema),
    validator(
      'form',
      z
        .object({
          ActivityRuns: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityRunID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The identifier for the ActivityRun' })
                      .exactOptional(),
                    EndDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'Read Only. The UTC date and time when the activity completed',
                      })
                      .exactOptional(),
                    JobActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Read Only. The ID of the Job Activity that defines this activity run',
                      })
                      .exactOptional(),
                    JobRunID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                      })
                      .exactOptional(),
                    Parameters: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterValueSchema),
                      )
                      .meta({
                        description:
                          'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    StartDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'Read Only. The UTC date and time when the activity started',
                      })
                      .exactOptional(),
                    Status: z
                      .object({
                        CurrentStep: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'The activity step currently executing, indicated by numeric order',
                          })
                          .exactOptional(),
                        Status: z
                          .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
                          .meta({ description: 'The status of the ActivityRun' })
                          .exactOptional(),
                        StepProgress: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                          })
                          .exactOptional(),
                        StepStatus: z
                          .string()
                          .meta({
                            description: 'The status text from the currently executing step',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'A DTO for an IActivityRunStatus' }),
                    Steps: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z
                            .object({
                              ActivityID: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({
                                  description:
                                    'The id of the activity this activity step belongs to',
                                })
                                .exactOptional(),
                              ActivityStepID: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({ description: 'The id of this activity step' })
                                .exactOptional(),
                              ImplementationID: z
                                .string()
                                .meta({
                                  description:
                                    'The implementation id which is used to look up the step implementation',
                                })
                                .exactOptional(),
                              ParameterMappings: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(BuildSystemSharedDTOParameterMappingSchema),
                                )
                                .meta({
                                  description:
                                    'The mapping of values from a source to be used for the step parameters',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              RunOrder: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({
                                  description:
                                    'The order of this activity step relative to other activity steps',
                                })
                                .exactOptional(),
                              StepID: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.int32(),
                                )
                                .meta({ description: 'The id of the step' })
                                .exactOptional(),
                              StepName: z
                                .string()
                                .meta({ description: 'The name of the step' })
                                .exactOptional(),
                              UseConfig: z
                                .string()
                                .meta({
                                  description:
                                    'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'A DTO for an IActivityStep' }),
                        ),
                      )
                      .meta({
                        description:
                          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IActivityRun' }),
              ),
            )
            .meta({ description: 'The activity runs belonging to this JobRun', readOnly: true })
            .exactOptional(),
          EndDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC date and time when the job completed' })
            .exactOptional(),
          JobID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the job that defines the run' })
            .exactOptional(),
          JobRunID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of this JobRun' })
            .exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterValueSchema),
            )
            .meta({ description: 'The parameters used for this run of the job', readOnly: true })
            .exactOptional(),
          StartDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC date and time when the job started' })
            .exactOptional(),
          Status: z
            .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
            .meta({ description: 'The status of this JobRun' })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IJobRun' }),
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
      z.object({
        jobRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isIncludeDeleted: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          Activities: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of the activity to be run as part of the job' })
                      .exactOptional(),
                    JobActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this job activity' })
                      .exactOptional(),
                    JobID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of the job this job activity belongs to' })
                      .exactOptional(),
                    ParameterMappings: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterMappingSchema),
                      )
                      .meta({
                        description:
                          'The mapping of values from a source to be used for the activity parameters',
                        readOnly: true,
                      })
                      .exactOptional(),
                    RunOrder: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description: 'The order of this job activity relative to others in the job',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IJobActivity' }),
              ),
            )
            .meta({ description: 'The activities which are performed for the job', readOnly: true })
            .exactOptional(),
          Deleted: z
            .stringbool()
            .meta({ description: 'Indicates if the job has been deleted.' })
            .exactOptional(),
          JobID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the job' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The name of the job' }).exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterSchema),
            )
            .meta({ description: 'The parameters for the job', readOnly: true })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IJob' }),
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
      z.object({
        jobID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ isIncludeDeleted: z.stringbool().exactOptional() })),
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
      z.object({
        jobID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOJobSchema),
    validator(
      'form',
      z
        .object({
          Activities: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of the activity to be run as part of the job' })
                      .exactOptional(),
                    JobActivityID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of this job activity' })
                      .exactOptional(),
                    JobID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The ID of the job this job activity belongs to' })
                      .exactOptional(),
                    ParameterMappings: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BuildSystemSharedDTOParameterMappingSchema),
                      )
                      .meta({
                        description:
                          'The mapping of values from a source to be used for the activity parameters',
                        readOnly: true,
                      })
                      .exactOptional(),
                    RunOrder: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description: 'The order of this job activity relative to others in the job',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A DTO for an IJobActivity' }),
              ),
            )
            .meta({ description: 'The activities which are performed for the job', readOnly: true })
            .exactOptional(),
          Deleted: z
            .stringbool()
            .meta({ description: 'Indicates if the job has been deleted.' })
            .exactOptional(),
          JobID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the job' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The name of the job' }).exactOptional(),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterSchema),
            )
            .meta({ description: 'The parameters for the job', readOnly: true })
            .exactOptional(),
        })
        .meta({ description: 'A DTO for an IJob' }),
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
      z.object({
        jobID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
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
      z
        .object({
          ConfigRequired: z
            .stringbool()
            .meta({
              description:
                'Indicates if the step requires configuration values to be provided by the build agent',
            }),
          Deleted: z
            .stringbool()
            .meta({ description: 'Read Only.  Indicates if the record is deleted.' })
            .exactOptional(),
          Description: z
            .string()
            .meta({ description: 'A description of the step to be presented to a user' })
            .exactOptional(),
          ImplementationID: z
            .string()
            .meta({
              description:
                'The implementation ID used to lookup the step implementation when it is executed',
            }),
          Name: z.string().meta({ description: 'The name of the step' }),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterSchema),
            )
            .meta({ description: 'The parameters for this step', readOnly: true })
            .exactOptional(),
          StepID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the step' })
            .exactOptional(),
        })
        .meta({ description: 'Step' }),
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
      z.object({
        stepID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ isIncludeDeleted: z.stringbool().exactOptional() })),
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
      z.object({
        stepID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', BuildSystemSharedDTOStepSchema),
    validator(
      'form',
      z
        .object({
          ConfigRequired: z
            .stringbool()
            .meta({
              description:
                'Indicates if the step requires configuration values to be provided by the build agent',
            }),
          Deleted: z
            .stringbool()
            .meta({ description: 'Read Only.  Indicates if the record is deleted.' })
            .exactOptional(),
          Description: z
            .string()
            .meta({ description: 'A description of the step to be presented to a user' })
            .exactOptional(),
          ImplementationID: z
            .string()
            .meta({
              description:
                'The implementation ID used to lookup the step implementation when it is executed',
            }),
          Name: z.string().meta({ description: 'The name of the step' }),
          Parameters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildSystemSharedDTOParameterSchema),
            )
            .meta({ description: 'The parameters for this step', readOnly: true })
            .exactOptional(),
          StepID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The ID of the step' })
            .exactOptional(),
        })
        .meta({ description: 'Step' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
