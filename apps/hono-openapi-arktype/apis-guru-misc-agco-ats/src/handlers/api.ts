import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ serialNumber: 'string' })),
    validator('query', type({ EDTInstanceId: 'string' })),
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
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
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
    validator('param', type({ serialNumber: 'string' })),
    validator('query', type({ EDTInstanceId: 'string' })),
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
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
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
    validator('param', type({ serialNumber: 'string' })),
    validator('query', type({ EDTInstanceId: 'string' })),
    validator('json', type('string[]')),
    validator(
      'form',
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
              schema: resolver(type(AGCOPowerServicesModelsProductionDataSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(AGCOPowerServicesModelsProductionDataSchema).array()),
            },
            'text/json': {
              schema: resolver(type(AGCOPowerServicesModelsProductionDataSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(AGCOPowerServicesModelsProductionDataSchema).array()),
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
      summary: 'Get production calibration data for given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', type({ serialNumber: 'string' })),
    validator('query', type({ EDTInstanceId: 'string' })),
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
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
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
    validator('query', type({ voucherCode: 'string', dealerCode: 'string' })),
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
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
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
      type({
        UserID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'definitionID?': 'string',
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userIDs?': 'string',
        'categoryIDs?': 'string',
        'includeCategories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userSearch?': 'string',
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
      type({
        id: 'string',
        userID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: 'string',
        userID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'createdByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deletedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'categoryID?': 'string',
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'AuthorizationID?': type('string').describe('The value used for securing codes generated.'),
        'CreatedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that created this definition. Read only.'),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this definition was created. Read only.'),
        'DataFields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'DigitsPrecision?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                  ),
                'MaxExponent?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                  ),
                'MaxValue?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                  ),
                'MinExponent?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                  ),
                'MinValue?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                  ),
                Name: type('string').describe('The name of the field.'),
                'ScaleFactor?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                  ),
                'Signed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    "Indicates whether this value is signed. Required only by the 'Float' data type.",
                  ),
                Type: type("'Boolean' | 'Decimal' | 'Float' | 'VariableLengthByteArray'").describe(
                  'The type of this data field.',
                ),
              }),
            ).array(),
          )
          .describe(
            'The defined fields to include in authorization codes generated from this definition. May not be updated.',
          ),
        'DeletedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that deleted this definition. Read only.'),
        'DeletedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this definition was deleted. Read only.'),
        'Description?': type('string').describe(
          'A description of this definition. May not be updated.',
        ),
        'DurationAccuracy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
          ),
        'DurationAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
          ),
        'DurationUnits?': type("'Weeks' | 'Days' | 'Hours' | 'Minutes'").describe(
          "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
        ),
        'HashLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
          ),
        'ID?': type('string').describe('The ID of the authorization code definition. Read only.'),
        'IsDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates whether this definition is enabled. True if generating codes is disabled.',
          ),
        Name: type('string').describe(
          'The name of the authorization code definition. May not be updated.',
        ),
        'RandomLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
          ),
        'ValidationFields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AuthorizationCodesSharedModelsValidationFieldSchema).array(),
          )
          .describe(
            'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
          ),
      }).describe(
        'Represents the model used to define how a type of authorization code is generated.',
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
    validator('param', type({ ID: 'string', categoryID: 'string' })),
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
    validator('param', type({ ID: 'string', categoryID: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    validator(
      'form',
      type({
        'AuthorizationID?': type('string').describe('The value used for securing codes generated.'),
        'CreatedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that created this definition. Read only.'),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this definition was created. Read only.'),
        'DataFields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'DigitsPrecision?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                  ),
                'MaxExponent?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
                  ),
                'MaxValue?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                  ),
                'MinExponent?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
                  ),
                'MinValue?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
                  ),
                Name: type('string').describe('The name of the field.'),
                'ScaleFactor?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
                  ),
                'Signed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    "Indicates whether this value is signed. Required only by the 'Float' data type.",
                  ),
                Type: type("'Boolean' | 'Decimal' | 'Float' | 'VariableLengthByteArray'").describe(
                  'The type of this data field.',
                ),
              }),
            ).array(),
          )
          .describe(
            'The defined fields to include in authorization codes generated from this definition. May not be updated.',
          ),
        'DeletedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that deleted this definition. Read only.'),
        'DeletedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this definition was deleted. Read only.'),
        'Description?': type('string').describe(
          'A description of this definition. May not be updated.',
        ),
        'DurationAccuracy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
          ),
        'DurationAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
          ),
        'DurationUnits?': type("'Weeks' | 'Days' | 'Hours' | 'Minutes'").describe(
          "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
        ),
        'HashLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
          ),
        'ID?': type('string').describe('The ID of the authorization code definition. Read only.'),
        'IsDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates whether this definition is enabled. True if generating codes is disabled.',
          ),
        Name: type('string').describe(
          'The name of the authorization code definition. May not be updated.',
        ),
        'RandomLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
          ),
        'ValidationFields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AuthorizationCodesSharedModelsValidationFieldSchema).array(),
          )
          .describe(
            'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
          ),
      }).describe(
        'Represents the model used to define how a type of authorization code is generated.',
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
    validator('param', type({ id: 'string' })),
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
      type({
        'code?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'definitionID?': 'string',
        'createdByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deletedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'Code?': type('string').describe('The code to enter to unlock a feature. Read only.'),
        'CreatedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that created this authorization code. Read only.'),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this code was created. Read only.'),
        'DataParameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AuthorizationCodesSharedModelsParameterSchema).array(),
          )
          .describe(
            'The parameters and values contained as data in this authorization code. May not be updated.',
          ),
        'DefinitionID?': type('string').describe(
          'The id of the definition for this authorization code. May not be updated.',
        ),
        'DeletedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that deleted this authorization code. Read only.'),
        'DeletedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this authorization code was deleted. Read only.'),
        'EffectiveDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A date at which this code should begin being valid. Optional. Set on create only.',
        ),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier for the authorization code. Read only.'),
        'IsDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates whether this code is deleted.'),
        'ValidationParameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AuthorizationCodesSharedModelsParameterSchema).array(),
          )
          .describe(
            'The parameters and values used to validate this authorization code. May not be updated.',
          ),
      }).describe(
        'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    validator(
      'form',
      type({
        'Code?': type('string').describe('The code to enter to unlock a feature. Read only.'),
        'CreatedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that created this authorization code. Read only.'),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this code was created. Read only.'),
        'DataParameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AuthorizationCodesSharedModelsParameterSchema).array(),
          )
          .describe(
            'The parameters and values contained as data in this authorization code. May not be updated.',
          ),
        'DefinitionID?': type('string').describe(
          'The id of the definition for this authorization code. May not be updated.',
        ),
        'DeletedByUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user that deleted this authorization code. Read only.'),
        'DeletedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp of when this authorization code was deleted. Read only.'),
        'EffectiveDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A date at which this code should begin being valid. Optional. Set on create only.',
        ),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier for the authorization code. Read only.'),
        'IsDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates whether this code is deleted.'),
        'ValidationParameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AuthorizationCodesSharedModelsParameterSchema).array(),
          )
          .describe(
            'The parameters and values used to validate this authorization code. May not be updated.',
          ),
      }).describe(
        'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'authorizationCode?': 'string',
        'afterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dealerCode?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        AuthorizationCodeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('AuthorizationCode ID that the contact information ties into.'),
        'Code?': type('string').describe('The authorization code. Read Only.'),
        Contact: type('string').describe(
          'Name of contact requesting an authorization code. Minimum length of 3 characters.',
        ),
        'CreatedBy?': type('string').describe(
          'The name of the user that created this code. Read Only.',
        ),
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date the authorization code was created.'),
        DealerCode: type('string').describe(
          'Dealer code that relates to the dealership. Minimum length of 3 characters.',
        ),
        Dealership: type('string').describe('Name of dealership. Minimum length of 3 characters.'),
        'DefinitionName?': type('string').describe(
          'The name of the definition used for generating this authorization code. Read Only.',
        ),
        'Email?': type('string').describe('Email of contact.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ID of authorizationContactInformation'),
        'Notes?': type('string').describe('Optional notes used for internal use.'),
        Phone: type('string').describe('Phone number of contact.'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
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
      type({
        'UpdateGroupID?': 'string',
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'BundleNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Default Value: false. During the creation of the Bundle, this field must be false.',
          ),
        'BundleID?': type('string').describe('Read-Only.'),
        BundleNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The bundle number'),
        Description: type('string').describe('The Bundle description.'),
        UpdateGroupID: type('string').describe('The update group this bundle belongs to.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator('json', UpdateSystemModelsBundleSchema),
    validator(
      'form',
      type({
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Default Value: false. During the creation of the Bundle, this field must be false.',
          ),
        'BundleID?': type('string').describe('Read-Only.'),
        BundleNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The bundle number'),
        Description: type('string').describe('The Bundle description.'),
        UpdateGroupID: type('string').describe('The update group this bundle belongs to.'),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'Tag?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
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
    validator('param', type({ ClientID: 'string' })),
    validator(
      'query',
      type({
        Expired: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
              schema: resolver(type(UpdateSystemModelsPackageReportSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(UpdateSystemModelsPackageReportSchema).array()),
            },
            'text/json': { schema: resolver(type(UpdateSystemModelsPackageReportSchema).array()) },
            'text/xml': { schema: resolver(type(UpdateSystemModelsPackageReportSchema).array()) },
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
    validator('param', type({ ClientID: 'string' })),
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
    validator('param', type({ ClientID: 'string' })),
    validator('json', UpdateSystemModelsPackageReportSchema),
    validator(
      'form',
      type({
        'Categories?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Values?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(UpdateSystemModelsAttributeValueSchema).array(),
                ),
                category: type('string').describe('The category name'),
              }),
            ).array(),
          )
          .describe("The package report's categories."),
        'PackageDescription?': type('string').describe('Read Only. The package description'),
        'PackageID?': type('string').describe('The PackageID.'),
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
    validator('param', type({ ClientID: 'string' })),
    validator('json', type(UpdateSystemModelsPackageReportSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Categories?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'Values?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(UpdateSystemModelsAttributeValueSchema).array(),
                    ),
                    category: type('string').describe('The category name'),
                  }),
                ).array(),
              )
              .describe("The package report's categories."),
            'PackageDescription?': type('string').describe('Read Only. The package description'),
            'PackageID?': type('string').describe('The PackageID.'),
          }),
        ).array(),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        'UpdateGroupID?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        'UpdateGroupID?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    ),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ContentDefinitionID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the content definition to which this attribute belongs.'),
            'ID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of this attribute.'),
            Name: type('string')
              .and(/[a-zA-Z0-9]+/)
              .describe('The name of this Attribute.'),
            'Value?': type('string').describe('The value of this Attribute'),
          }).describe('An attribute of a definition of the content for submission'),
        ).array(),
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
      type({
        contentDefinitionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    validator(
      'form',
      type({
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the content definition to which this attribute belongs.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this attribute.'),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }).describe('An attribute of a definition of the content for submission'),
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
      type({
        contentDefinitionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeAttributes?': 'string',
        'name?': 'string',
        'typeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'packageTypeID?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'Attributes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ContentDefinitionID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the content definition to which this attribute belongs.'),
                'ID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this attribute.'),
                Name: type('string')
                  .and(/[a-zA-Z0-9]+/)
                  .describe('The name of this Attribute.'),
                'Value?': type('string').describe('The value of this Attribute'),
              }).describe('An attribute of a definition of the content for submission'),
            ).array(),
          )
          .describe('Attributes of this ContentDefinition'),
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this content definition.'),
        Description: type('string').describe(
          'The description used on the package type in the AGCO Update System',
        ),
        'Name?': type('string').describe(
          'The name of this content. Name must be valid for Attribute on PackageType.',
        ),
        'PackageTypeID?': type('string').describe(
          'Read Only. The ID of the package type used for this content.',
        ),
        'TypeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The type of content.'),
      }).describe('The definition of the content for submission'),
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
      type({
        contentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'includeAttributes?': 'string' })),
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
      type({
        contentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    validator(
      'form',
      type({
        'Attributes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ContentDefinitionID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the content definition to which this attribute belongs.'),
                'ID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this attribute.'),
                Name: type('string')
                  .and(/[a-zA-Z0-9]+/)
                  .describe('The name of this Attribute.'),
                'Value?': type('string').describe('The value of this Attribute'),
              }).describe('An attribute of a definition of the content for submission'),
            ).array(),
          )
          .describe('Attributes of this ContentDefinition'),
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this content definition.'),
        Description: type('string').describe(
          'The description used on the package type in the AGCO Update System',
        ),
        'Name?': type('string').describe(
          'The name of this content. Name must be valid for Attribute on PackageType.',
        ),
        'PackageTypeID?': type('string').describe(
          'Read Only. The ID of the package type used for this content.',
        ),
        'TypeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The type of content.'),
      }).describe('The definition of the content for submission'),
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
      type({
        contentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        contentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        contentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    validator(
      'form',
      type({
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the content definition to which this attribute belongs.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this attribute.'),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }).describe('An attribute of a definition of the content for submission'),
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
      type({
        contentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    ),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ContentDefinitionID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the content definition to which this attribute belongs.'),
            'ID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of this attribute.'),
            Name: type('string')
              .and(/[a-zA-Z0-9]+/)
              .describe('The name of this Attribute.'),
            'Value?': type('string').describe('The value of this Attribute'),
          }).describe('An attribute of a definition of the content for submission'),
        ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'releaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'contentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ContentDefinitionID'),
        'ContentReleaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ContentReleaseID'),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('deleted flag'),
        'PublisherUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('PublisherUser ID'),
        'ReleaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('rele4ase Id'),
        'TestReportUrl?': type('string').describe(
          'The URL at which test reports for this content can be found',
        ),
        'UpdatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Updated Date'),
        'Version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('version'),
      }).describe('ContentReleaseVersion class'),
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
      type({
        ContentReleaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ContentReleaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    validator(
      'form',
      type({
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ContentDefinitionID'),
        'ContentReleaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ContentReleaseID'),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('deleted flag'),
        'PublisherUserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('PublisherUser ID'),
        'ReleaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('rele4ase Id'),
        'TestReportUrl?': type('string').describe(
          'The URL at which test reports for this content can be found',
        ),
        'UpdatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Updated Date'),
        'Version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('version'),
      }).describe('ContentReleaseVersion class'),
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
      type({
        ContentReleaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    ),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ContentSubmissionID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the content submission to which this attribute belongs.'),
            'ID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of this attribute.'),
            Name: type('string')
              .and(/[a-zA-Z0-9]+/)
              .describe('The name of this Attribute.'),
            'Value?': type('string').describe('The value of this Attribute'),
          }).describe('The definition of the content for submission'),
        ).array(),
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
      type({
        contentSubmissionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    validator(
      'form',
      type({
        'ContentSubmissionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the content submission to which this attribute belongs.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this attribute.'),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }).describe('The definition of the content for submission'),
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
      type({
        contentSubmissionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
                type(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema).array(),
              ),
            },
            'text/json': {
              schema: resolver(
                type(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema).array(),
              ),
            },
            'text/xml': {
              schema: resolver(
                type(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema).array(),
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
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'AttributeTemplate?': type('string').describe(
          'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        ),
        'BuildDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
          ),
        'CategoryTemplate?': type('string').describe(
          'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        ),
        Description: type('string').describe('A description for the Content Submission Type'),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates whether this submission type is available to be used'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the Content Submission Type'),
        'InventoryPackageID?': type('string').describe(
          'The ID of the Inventory Package from which to read the version of the package installed.',
        ),
        'JobID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
          ),
        Name: type('string').describe('The Name of the Content Submission Type'),
        'ReleaseNotesDescription?': type('string').describe(
          'A description of how release notes for this Content Submission Type are used',
        ),
      }).describe('A type of content available for submission'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    validator(
      'form',
      type({
        'AttributeTemplate?': type('string').describe(
          'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        ),
        'BuildDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
          ),
        'CategoryTemplate?': type('string').describe(
          'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        ),
        Description: type('string').describe('A description for the Content Submission Type'),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates whether this submission type is available to be used'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the Content Submission Type'),
        'InventoryPackageID?': type('string').describe(
          'The ID of the Inventory Package from which to read the version of the package installed.',
        ),
        'JobID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
          ),
        Name: type('string').describe('The Name of the Content Submission Type'),
        'ReleaseNotesDescription?': type('string').describe(
          'A description of how release notes for this Content Submission Type are used',
        ),
      }).describe('A type of content available for submission'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'contentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeAttributes?': 'string',
        'releaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'typeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDefinition?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'Attributes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ContentSubmissionID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the content submission to which this attribute belongs.'),
                'ID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this attribute.'),
                Name: type('string')
                  .and(/[a-zA-Z0-9]+/)
                  .describe('The name of this Attribute.'),
                'Value?': type('string').describe('The value of this Attribute'),
              }).describe('The definition of the content for submission'),
            ).array(),
          )
          .describe('Attributes of this ContentSubmission'),
        'BuildID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
          ),
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the Content Definition.'),
        'ContentSubmissionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this Content Submission.'),
        'Definition?': type({
          'Attributes?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'ContentDefinitionID?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe('The ID of the content definition to which this attribute belongs.'),
                  'ID?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe('The ID of this attribute.'),
                  Name: type('string')
                    .and(/[a-zA-Z0-9]+/)
                    .describe('The name of this Attribute.'),
                  'Value?': type('string').describe('The value of this Attribute'),
                }).describe('An attribute of a definition of the content for submission'),
              ).array(),
            )
            .describe('Attributes of this ContentDefinition'),
          'ContentDefinitionID?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The ID of this content definition.'),
          Description: type('string').describe(
            'The description used on the package type in the AGCO Update System',
          ),
          'Name?': type('string').describe(
            'The name of this content. Name must be valid for Attribute on PackageType.',
          ),
          'PackageTypeID?': type('string').describe(
            'Read Only. The ID of the package type used for this content.',
          ),
          'TypeID?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The type of content.'),
        }).describe('The definition of the content for submission'),
        'JobRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ReadOnly. The ID of the JobRun which will build the content package.'),
        'PackageID?': type('string').describe(
          'The ID of package generated by this content submission.',
        ),
        'ReleaseNotes?': type('string').describe('Release Notes for this ContentSubmission'),
        'Repository?': type('string').describe(
          'The SVN repository used as the source of this content submission',
        ),
        'Revision?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The SVN revision used as the source of this content submission.'),
        'SubmissionDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time the content submission was made.'),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the user who submitted the content'),
        'Version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
          ),
      }).describe('A content submission'),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'includeAttributes?': 'string' })),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    validator(
      'form',
      type({
        'Attributes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ContentSubmissionID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the content submission to which this attribute belongs.'),
                'ID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this attribute.'),
                Name: type('string')
                  .and(/[a-zA-Z0-9]+/)
                  .describe('The name of this Attribute.'),
                'Value?': type('string').describe('The value of this Attribute'),
              }).describe('The definition of the content for submission'),
            ).array(),
          )
          .describe('Attributes of this ContentSubmission'),
        'BuildID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
          ),
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the Content Definition.'),
        'ContentSubmissionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this Content Submission.'),
        'Definition?': type({
          'Attributes?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'ContentDefinitionID?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe('The ID of the content definition to which this attribute belongs.'),
                  'ID?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe('The ID of this attribute.'),
                  Name: type('string')
                    .and(/[a-zA-Z0-9]+/)
                    .describe('The name of this Attribute.'),
                  'Value?': type('string').describe('The value of this Attribute'),
                }).describe('An attribute of a definition of the content for submission'),
              ).array(),
            )
            .describe('Attributes of this ContentDefinition'),
          'ContentDefinitionID?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The ID of this content definition.'),
          Description: type('string').describe(
            'The description used on the package type in the AGCO Update System',
          ),
          'Name?': type('string').describe(
            'The name of this content. Name must be valid for Attribute on PackageType.',
          ),
          'PackageTypeID?': type('string').describe(
            'Read Only. The ID of the package type used for this content.',
          ),
          'TypeID?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The type of content.'),
        }).describe('The definition of the content for submission'),
        'JobRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('ReadOnly. The ID of the JobRun which will build the content package.'),
        'PackageID?': type('string').describe(
          'The ID of package generated by this content submission.',
        ),
        'ReleaseNotes?': type('string').describe('Release Notes for this ContentSubmission'),
        'Repository?': type('string').describe(
          'The SVN repository used as the source of this content submission',
        ),
        'Revision?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The SVN revision used as the source of this content submission.'),
        'SubmissionDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time the content submission was made.'),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the user who submitted the content'),
        'Version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
          ),
      }).describe('A content submission'),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    validator(
      'form',
      type({
        'ContentSubmissionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the content submission to which this attribute belongs.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this attribute.'),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }).describe('The definition of the content for submission'),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    ),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ContentSubmissionID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the content submission to which this attribute belongs.'),
            'ID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of this attribute.'),
            Name: type('string')
              .and(/[a-zA-Z0-9]+/)
              .describe('The name of this Attribute.'),
            'Value?': type('string').describe('The value of this Attribute'),
          }).describe('The definition of the content for submission'),
        ).array(),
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
      type({
        contentSubmissionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'includeActivityRunDetails?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'Brand?': 'string',
        'ShippingCountry?': 'string',
        'DealerName?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ DealerCode: 'string' })),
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
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        CRC: type('string').describe(
          'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
        ),
        ContentType: type('string').describe('The type of file; sent as the content-type header.'),
        Description: type('string').describe('The description of the file.'),
        'Id?': type('string').describe('The Id of the file.'),
        IsPublic: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates whether this file is available to the public for download.'),
        Name: type('string').describe('The name of the file when downloaded.'),
        Path: type('string').describe('The Path of the file.'),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
      }).describe('A language used for string translations.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    validator(
      'form',
      type({
        CRC: type('string').describe(
          'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
        ),
        ContentType: type('string').describe('The type of file; sent as the content-type header.'),
        Description: type('string').describe('The description of the file.'),
        'Id?': type('string').describe('The Id of the file.'),
        IsPublic: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates whether this file is available to the public for download.'),
        Name: type('string').describe('The name of the file when downloaded.'),
        Path: type('string').describe('The Path of the file.'),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
      }).describe('A language used for string translations.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'search?': 'string',
        'categoryId?': 'string',
        'publisher?': 'string',
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'overridePublisherOrDate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    validator(
      'form',
      type({
        CRC: type('string').describe('The Hash of the file (SHA256, HEX-encoded).'),
        'Categories?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(GlobalResourcesSharedModelsGlobalImageCategorySchema).array(),
          )
          .describe('The category of the file.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date of the file.'),
        Description: type('string').describe('The description of the file.'),
        Height: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The height of the file.'),
        'Id?': type('string').describe('The Id of the GlobalImage Metadata.'),
        Name: type('string').describe('The name of the file when downloaded.'),
        'Publisher?': type('string').describe('The Publisher of the file.'),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        'ThumbnailSize?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        Width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The width of the file.'),
      }).describe('An image from the Global Image library.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        'overridePublisherOrDate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    validator(
      'form',
      type({
        CRC: type('string').describe('The Hash of the file (SHA256, HEX-encoded).'),
        'Categories?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(GlobalResourcesSharedModelsGlobalImageCategorySchema).array(),
          )
          .describe('The category of the file.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date of the file.'),
        Description: type('string').describe('The description of the file.'),
        Height: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The height of the file.'),
        'Id?': type('string').describe('The Id of the GlobalImage Metadata.'),
        Name: type('string').describe('The name of the file when downloaded.'),
        'Publisher?': type('string').describe('The Publisher of the file.'),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        'ThumbnailSize?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        Width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The width of the file.'),
      }).describe('An image from the Global Image library.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        'isFullImage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        'isFullImage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        Description: type('string').describe(
          'The description of the language (e.g. “English – United States”).',
        ),
        'IsDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates whether the API supports the language. Must be false when created. Read Only.',
          ),
        LocaleId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The Locale Id of the language.'),
      }).describe('A language used for string translations.'),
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
      type({
        LocaleID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        LocaleID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsLanguageSchema),
    validator(
      'form',
      type({
        Description: type('string').describe(
          'The description of the language (e.g. “English – United States”).',
        ),
        'IsDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates whether the API supports the language. Must be false when created. Read Only.',
          ),
        LocaleId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The Locale Id of the language.'),
      }).describe('A language used for string translations.'),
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
      type({
        LocaleID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'VoucherCode?': 'string',
        'DealerCode?': 'string',
        'Status?': "'Active' | 'Inactive' | 'All'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
    validator('query', type({ Message: 'string' })),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'CC_Addresses?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        IsBodyHtml: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        MessageBody: 'string',
        Subject: 'string',
        To_Addresses: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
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
        'InventoryFrequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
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
        'MaxDeltaPackages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The maximum number of "chained" delta packages to use when updating the client',
          ),
        'PackageTypeID?': type('string').describe('Read Only. The package type id.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator('json', UpdateSystemModelsPackageTypeSchema),
    validator(
      'form',
      type({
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
        'InventoryFrequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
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
        'MaxDeltaPackages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The maximum number of "chained" delta packages to use when updating the client',
          ),
        'PackageTypeID?': type('string').describe('Read Only. The package type id.'),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        id: 'string',
        userID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: 'string',
        userID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'BundleID?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        BundleID: type('string').describe('The bundle to include the package in.'),
        PackageTypeID: type('string').describe('The package type id of the package to include'),
        PackageVersion: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The package version of the package to include'),
        Priority: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe(
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          ),
        'SubscriptionType?': type("'Required' | 'IncludeByDefault' | 'ExcludeByDefault'").describe(
          'Optional. The type of subscription supported.  The default subscription type is Required.',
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
      type({
        BundleID: type('string').describe('The bundle to include the package in.'),
        PackageTypeID: type('string').describe('The package type id of the package to include'),
        PackageVersion: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The package version of the package to include'),
        Priority: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe(
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
          ),
        'SubscriptionType?': type("'Required' | 'IncludeByDefault' | 'ExcludeByDefault'").describe(
          'Optional. The type of subscription supported.  The default subscription type is Required.',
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
    validator('query', type({ BundleID: 'string', PackageTypeID: 'string' })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'PackageTypeID?': 'string',
        'Version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Released?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'Autorun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Value is true if package should run automatically. Default value is false.'),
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
        'PreviousVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          )
          .describe(
            'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
          ),
        ReleaseDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date the package was released'),
        'Released?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('True if the package is released.  Default value is False.'),
        'RemoveOnSuccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'True to remove the package after successful execution.  Default value is False.',
          ),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        Version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          )
          .describe('The version.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator('json', UpdateSystemModelsPackageSchema),
    validator(
      'form',
      type({
        'Autorun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Value is true if package should run automatically. Default value is false.'),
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
        'PreviousVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          )
          .describe(
            'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
          ),
        ReleaseDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date the package was released'),
        'Released?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('True if the package is released.  Default value is False.'),
        'RemoveOnSuccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'True to remove the package after successful execution.  Default value is False.',
          ),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        Version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          )
          .describe('The version.'),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'DataDescription?': type('string').describe(
          'Description of data to be provided with Role Authorization',
        ),
        DataRequired: type("'Yes' | 'No' | 'Optional'").describe(
          'Indicates if data is required or optional',
        ),
        'Description?': 'string',
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier of the permission.'),
        Name: type('string').describe('The name of the permission.'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', APIModelsPermissionSchema),
    validator(
      'form',
      type({
        'DataDescription?': type('string').describe(
          'Description of data to be provided with Role Authorization',
        ),
        DataRequired: type("'Yes' | 'No' | 'Optional'").describe(
          'Indicates if data is required or optional',
        ),
        'Description?': 'string',
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier of the permission.'),
        Name: type('string').describe('The name of the permission.'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ClientID?': 'string',
        'Status?': "'Active' | 'Completed' | 'All'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'Autorun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
          ),
        'CRC?': type('string').describe('Read Only. From the package specified by package ID.'),
        ClientID: type('string').describe('The ID of the client to receive the priority package'),
        'Description?': type('string').describe(
          'Read Only. From the package specified by package ID.',
        ),
        'Notes?': type('string').describe('Read Only. From the package specified by package ID.'),
        PackageID: type('string').describe('The ID of the package to push as a priority package.'),
        'PackageTypeID?': type('string').describe(
          'Read Only. From the package specified by package ID.',
        ),
        'PreviousVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. From the package specified by package ID.'),
        'PriorityPackageID?': type('string').describe('Read Only. The ID of the priority package.'),
        'ReleaseDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Read Only. From the package specified by package ID.\r\n            The date the package was released',
        ),
        'Released?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Read Only. From the package specified by package ID.'),
        'RemoveOnSuccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Read Only. From the package specified by package ID.'),
        'Size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Read Only. From the package specified by package ID.'),
        'Switches?': type('string').describe(
          'The command line arguments for the priority package.  Default value is an empty string.',
        ),
        'TimeStamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The timestamp of the priority package.'),
        'Url?': type('string').describe('Read Only. From the package specified by package ID.'),
        'Version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. From the package specified by package ID.'),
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundleID?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'BuildDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Build Date'),
        'BundleIDs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('IDs of AUC Bundles associated with this Release.'),
        'ReleaseDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Release Date'),
        'ReleaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Release ID'),
        'ReleaseNumber?': type('string').describe('Release Number'),
        'Visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Visible'),
      }).describe('Release class'),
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
      type({
        ReleaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ReleaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        BundleId: 'string',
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
      type({
        ReleaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        BundleId: 'string',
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
      type({
        releaseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    validator(
      'form',
      type({
        'BuildDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Build Date'),
        'BundleIDs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('IDs of AUC Bundles associated with this Release.'),
        'ReleaseDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Release Date'),
        'ReleaseID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Release ID'),
        'ReleaseNumber?': type('string').describe('Release Number'),
        'Visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Visible'),
      }).describe('Release class'),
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
      type({
        BundleID: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ID: 'string',
        IncludeInactive: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('query', type({ ClientID: 'string' })),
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
            'application/json': { schema: resolver(type(UpdateSystemModelsPackageSchema).array()) },
            'application/xml': { schema: resolver(type(UpdateSystemModelsPackageSchema).array()) },
            'text/json': { schema: resolver(type(UpdateSystemModelsPackageSchema).array()) },
            'text/xml': { schema: resolver(type(UpdateSystemModelsPackageSchema).array()) },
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
      type({ ID: 'string', 'SubscriptionTypeFilter?': "'RequiredOnly' | 'Default' | 'All'" }),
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
    validator('query', type({ ID: 'string' })),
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
      type({
        'ClientID?': 'string',
        'UpdateGroupID?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('query', type({ PackageID: 'string' })),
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
      type({
        'UpdateGroupID?': 'string',
        'ClientID?': 'string',
        'Tag?': 'string',
        'ReportResult?': 'string',
        'ReportResultIsValid?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ReportValue?': 'string',
        'LastCheckInBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'LastCheckInAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'OrderBy?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        UpdateGroupID: 'string',
        'bundleNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'permissionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'permissionName?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        Description: type('string').describe('Role description'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("The role's identifier."),
        Name: type('string')
          .and(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
          .describe(
            'The name of the role. Must be alpha-numeric strings separated by a period (.).',
          ),
      }).describe('Defines an API Role'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', APIModelsRoleSchema),
    validator(
      'form',
      type({
        Description: type('string').describe('Role description'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("The role's identifier."),
        Name: type('string')
          .and(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
          .describe(
            'The name of the role. Must be alpha-numeric strings separated by a period (.).',
          ),
      }).describe('Defines an API Role'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'name?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', type(APIModelsRolePermissionChangeSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(APIModelsRolePermissionChangeSchema).array(),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', type(APIModelsRoleUserChangeSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Action: type("'Grant' | 'Revoke'").describe('The action to take with the user'),
            Id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The Id of the User'),
          }),
        ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modifiedAfterTimestamp?': 'string',
        'includeTranslations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'stringText?': 'string',
        'descriptionText?': 'string',
        'useFullText?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDeletedLanguages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'languageIds?': 'string',
        'stringIds?': 'string',
        'matchingTranslationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('json', type(GlobalResourcesSharedModelsStringDefinitionSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            DescriptionForTranslator: type('string').describe(
              'The description of the string to be translated.',
            ),
            'DoNotTranslate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('True if the string should not be translated. False by default.'),
            'Id?': type('string').describe('The identifier for the string. Read Only.'),
            'ParameterCount?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The number of parameters expected for the string.'),
            'Timestamp?': type('string').describe(
              'A value indicating the last modification of this string. Read Only.',
            ),
            'Translations?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'AuthorId?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                      .describe('The id of the user to last edit thie translation'),
                    'LanguageId?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                      .describe('The id of the language of the translation'),
                    'State?': type(
                      "'Original' | 'Requested' | 'Processing' | 'Processed' | 'Validated' | 'Invalidated' | 'RequestPending' | 'CreatePending'",
                    ).describe('The state of the translation'),
                    'StringId?': type('string').describe('The id of the string that is translated'),
                    StringValue: type('string').describe('The translated string'),
                    'Timestamp?': type('string').describe(
                      'A value indicating the last modification of this translation. Read Only.',
                    ),
                  }).describe('A translation of a string in a specific language'),
                ).array(),
              )
              .describe('Translations for the string.'),
          }).describe('The definition of a string to be translated'),
        ).array(),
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
    validator('json', type(GlobalResourcesSharedModelsStringDefinitionSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            DescriptionForTranslator: type('string').describe(
              'The description of the string to be translated.',
            ),
            'DoNotTranslate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('True if the string should not be translated. False by default.'),
            'Id?': type('string').describe('The identifier for the string. Read Only.'),
            'ParameterCount?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The number of parameters expected for the string.'),
            'Timestamp?': type('string').describe(
              'A value indicating the last modification of this string. Read Only.',
            ),
            'Translations?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'AuthorId?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                      .describe('The id of the user to last edit thie translation'),
                    'LanguageId?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                      .describe('The id of the language of the translation'),
                    'State?': type(
                      "'Original' | 'Requested' | 'Processing' | 'Processed' | 'Validated' | 'Invalidated' | 'RequestPending' | 'CreatePending'",
                    ).describe('The state of the translation'),
                    'StringId?': type('string').describe('The id of the string that is translated'),
                    StringValue: type('string').describe('The translated string'),
                    'Timestamp?': type('string').describe(
                      'A value indicating the last modification of this translation. Read Only.',
                    ),
                  }).describe('A translation of a string in a specific language'),
                ).array(),
              )
              .describe('Translations for the string.'),
          }).describe('The definition of a string to be translated'),
        ).array(),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        'includeTranslations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeDeletedLanguages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'languageIds?': 'string',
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modifiedAfterTimestamp?': 'string',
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
    validator('json', type(GlobalResourcesSharedModelsStringTranslationSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'AuthorId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The id of the user to last edit thie translation'),
            'LanguageId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The id of the language of the translation'),
            'State?': type(
              "'Original' | 'Requested' | 'Processing' | 'Processed' | 'Validated' | 'Invalidated' | 'RequestPending' | 'CreatePending'",
            ).describe('The state of the translation'),
            'StringId?': type('string').describe('The id of the string that is translated'),
            StringValue: type('string').describe('The translated string'),
            'Timestamp?': type('string').describe(
              'A value indicating the last modification of this translation. Read Only.',
            ),
          }).describe('A translation of a string in a specific language'),
        ).array(),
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
      type({
        stringId: 'string',
        languageId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        stringId: 'string',
        languageId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsStringTranslationSchema),
    validator(
      'form',
      type({
        'AuthorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The id of the user to last edit thie translation'),
        'LanguageId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The id of the language of the translation'),
        'State?': type(
          "'Original' | 'Requested' | 'Processing' | 'Processed' | 'Validated' | 'Invalidated' | 'RequestPending' | 'CreatePending'",
        ).describe('The state of the translation'),
        'StringId?': type('string').describe('The id of the string that is translated'),
        StringValue: type('string').describe('The translated string'),
        'Timestamp?': type('string').describe(
          'A value indicating the last modification of this translation. Read Only.',
        ),
      }).describe('A translation of a string in a specific language'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'keyNames?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier for the translationKey. Read Only.'),
        KeyName: type('string').describe(
          'The key name of the item. One example is tkODX_HWIKM14R01',
        ),
        StringID: type('string').describe('Foreign key to StringDefinitionID'),
      }).describe(
        'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', OASSupportSharedModelsTranslationKeySchema),
    validator(
      'form',
      type({
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier for the translationKey. Read Only.'),
        KeyName: type('string').describe(
          'The key name of the item. One example is tkODX_HWIKM14R01',
        ),
        StringID: type('string').describe('Foreign key to StringDefinitionID'),
      }).describe(
        'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ApprovalUserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user from which approval for the request is required'),
        CCEmailAddresses: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Additional email addresses to CC on emails pertaining to the request'),
        ChargeToAccount: type('string').describe('The account to charge for the request'),
        Deadline: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
        ),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the request'),
        LocaleIds: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            ).array(),
          )
          .describe('Locale IDs to which these strings are requested to be translated'),
        Notes: type('string').describe('Additional notes or comments about the request'),
        'QuestionsUserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user to which to address questions regarding the request'),
        State: type("'NotSubmitted' | 'Submitted' | 'Cancelled' | 'Completed'").describe(
          'The state of the request',
        ),
        'SubmittedBy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the User that submitted the request'),
        'TranslatorEmail?': type('string').describe('The email address for the translator'),
        'TranslatorName?': type('string').describe('The name of the translator'),
      }).describe('A request to translate specified strings into specified locales'),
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
      type({
        Id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        Id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'doResendRequest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    validator(
      'form',
      type({
        'ApprovalUserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user from which approval for the request is required'),
        CCEmailAddresses: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Additional email addresses to CC on emails pertaining to the request'),
        ChargeToAccount: type('string').describe('The account to charge for the request'),
        Deadline: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
        ),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the request'),
        LocaleIds: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            ).array(),
          )
          .describe('Locale IDs to which these strings are requested to be translated'),
        Notes: type('string').describe('Additional notes or comments about the request'),
        'QuestionsUserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user to which to address questions regarding the request'),
        State: type("'NotSubmitted' | 'Submitted' | 'Cancelled' | 'Completed'").describe(
          'The state of the request',
        ),
        'SubmittedBy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the User that submitted the request'),
        'TranslatorEmail?': type('string').describe('The email address for the translator'),
        'TranslatorName?': type('string').describe('The name of the translator'),
      }).describe('A request to translate specified strings into specified locales'),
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
      type({
        Id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', type('string[]')),
    validator(
      'form',
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    validator('json', type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of this attribute.'),
            Name: type('string')
              .and(/[a-zA-Z0-9]+/)
              .describe('The name of this Attribute.'),
            'TranslationSetID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the translation set to which this attribute belongs.'),
            'Value?': type('string').describe('The value of this Attribute'),
          }).describe('An attribute of a'),
        ).array(),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    validator(
      'form',
      type({
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this attribute.'),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'TranslationSetID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the translation set to which this attribute belongs.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }).describe('An attribute of a'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'translationRequestID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'state?':
          "'OutForProcessing' | 'Processing' | 'PendingApproval' | 'OutForTranslation' | 'Cancelled' | 'Completed'",
        'stringId?': 'string',
        'languageId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeAttributes?': 'string',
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'includeAttributes?': 'string' })),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetSchema),
    validator(
      'form',
      type({
        'Attributes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this attribute.'),
                Name: type('string')
                  .and(/[a-zA-Z0-9]+/)
                  .describe('The name of this Attribute.'),
                'TranslationSetID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the translation set to which this attribute belongs.'),
                'Value?': type('string').describe('The value of this Attribute'),
              }).describe('An attribute of a'),
            ).array(),
          )
          .describe('Attributes of the Translation Set'),
        FileIDs: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'IDs for files related to this translation set. For example, the original and processed files',
          ),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The id of the TranslationSet.'),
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
        'TranslationRequestID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Read Only. The Id of the TranslationRequest which generated this translation set.',
          ),
      }).describe('A set of strings submitted for translation'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    validator(
      'form',
      type({
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this attribute.'),
        Name: type('string')
          .and(/[a-zA-Z0-9]+/)
          .describe('The name of this Attribute.'),
        'TranslationSetID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the translation set to which this attribute belongs.'),
        'Value?': type('string').describe('The value of this Attribute'),
      }).describe('An attribute of a'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of this attribute.'),
            Name: type('string')
              .and(/[a-zA-Z0-9]+/)
              .describe('The name of this Attribute.'),
            'TranslationSetID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the translation set to which this attribute belongs.'),
            'Value?': type('string').describe('The value of this Attribute'),
          }).describe('An attribute of a'),
        ).array(),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', type(GlobalResourcesSharedModelsTranslationSetStringSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            LanguageID: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The ID of the language into which to translate the string'),
            StringID: type('string').describe(
              'The Id of the string translation that has been requested',
            ),
            'StringValue?': type('string').describe(
              'The string value returned from the translator',
            ),
            TranslationSetId: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('The id of the TranslationSet'),
          }).describe(
            'The resulting translation in a translation set.  is the  to which the string will be translated.',
          ),
        ).array(),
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
      type({
        'ClientID?': 'string',
        'UpdateGroupID?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        ClientID: 'string',
        UpdateGroupID: 'string',
        Active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('The subscription status.  The status is active by default.'),
        ClientID: type('string').describe(
          'Read Only after creation. The client id of the subscriber.',
        ),
        'LastCheckin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ReadOnly. The timestamp of the last checkin.'),
        'RelationshipID?': type('string').describe(
          'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
        ),
        UpdateGroupID: type('string').describe(
          'Read Only after creation. The update group to subscribe to.',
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
    validator('param', type({ RelationshipID: 'string' })),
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
    validator('param', type({ RelationshipID: 'string' })),
    validator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    validator(
      'form',
      type({
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('The subscription status.  The status is active by default.'),
        ClientID: type('string').describe(
          'Read Only after creation. The client id of the subscriber.',
        ),
        'LastCheckin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ReadOnly. The timestamp of the last checkin.'),
        'RelationshipID?': type('string').describe(
          'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
        ),
        UpdateGroupID: type('string').describe(
          'Read Only after creation. The update group to subscribe to.',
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
      type({
        'UpdateGroupID?': 'string',
        'PackageTypeID?': 'string',
        'ClientID?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ClientID: type('string').describe('The ClientID.'),
        Include: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('True to receive content of type indicated by PackageTypeID.'),
        PackageTypeID: type('string').describe('The PackageType to set subscription status for'),
        UpdateGroupID: type('string').describe(
          'The Update Group this subscription is relevant for.',
        ),
        'UpdateGroupSubscriptionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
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
    validator('json', type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            ClientID: type('string').describe('The ClientID.'),
            Include: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('True to receive content of type indicated by PackageTypeID.'),
            PackageTypeID: type('string').describe(
              'The PackageType to set subscription status for',
            ),
            UpdateGroupID: type('string').describe(
              'The Update Group this subscription is relevant for.',
            ),
            'UpdateGroupSubscriptionID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
              ),
          }),
        ).array(),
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
    validator('json', type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            ClientID: type('string').describe('The ClientID.'),
            Include: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('True to receive content of type indicated by PackageTypeID.'),
            PackageTypeID: type('string').describe(
              'The PackageType to set subscription status for',
            ),
            UpdateGroupID: type('string').describe(
              'The Update Group this subscription is relevant for.',
            ),
            'UpdateGroupSubscriptionID?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
              ),
          }),
        ).array(),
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
      type({
        UpdateGroupSubscriptionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        UpdateGroupSubscriptionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    validator(
      'form',
      type({
        ClientID: type('string').describe('The ClientID.'),
        Include: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('True to receive content of type indicated by PackageTypeID.'),
        PackageTypeID: type('string').describe('The PackageType to set subscription status for'),
        UpdateGroupID: type('string').describe(
          'The Update Group this subscription is relevant for.',
        ),
        'UpdateGroupSubscriptionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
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
      type({
        UpdateGroupSubscriptionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        Description: type('string').describe('The description of the update group'),
        'ID?': 'string',
        'InventoryFrequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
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
        Priority: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe(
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator('json', UpdateSystemModelsUpdateGroupSchema),
    validator(
      'form',
      type({
        Description: type('string').describe('The description of the update group'),
        'ID?': 'string',
        'InventoryFrequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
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
        Priority: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe(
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
    validator('param', type({ ID: 'string' })),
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
    validator('param', type({ ID: 'string' })),
    validator(
      'query',
      type({
        IncludeInactive: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: 'string',
        userID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: 'string',
        userID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ClientID: 'string',
        Preview: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'RunAllInventories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'contentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the ContentDefinition.'),
        'UserContentDefinitionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the User to ContentDefinition relationship.'),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the user.'),
      }).describe('Relationship indicating that a User can manage submissions for the Content'),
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
      type({
        userContentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        userContentDefinitionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'username?': 'string',
        'email?': 'string',
        'name?': 'string',
        'hasRole?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ChangePassword?': type('string').describe(
          "Never Returned.  When changing a user's password, this field must contain the new password.",
        ),
        'Email?': type('string').describe("The user's email address"),
        'Name?': type('string').describe("The user's name"),
        'Password?': type('string').describe(
          "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
        ),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The user ID'),
        'Username?': type('string').describe('The username used for authentication'),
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
      type({
        'ChangePassword?': type('string').describe(
          "Never Returned.  When changing a user's password, this field must contain the new password.",
        ),
        'Email?': type('string').describe("The user's email address"),
        'Name?': type('string').describe("The user's name"),
        'Password?': type('string').describe(
          "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
        ),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The user ID'),
        'Username?': type('string').describe('The username used for authentication'),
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
      type({
        'Permission?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'Role?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', APIModelsUserSchema),
    validator(
      'form',
      type({
        'ChangePassword?': type('string').describe(
          "Never Returned.  When changing a user's password, this field must contain the new password.",
        ),
        'Email?': type('string').describe("The user's email address"),
        'Name?': type('string').describe("The user's name"),
        'Password?': type('string').describe(
          "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
        ),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The user ID'),
        'Username?': type('string').describe('The username used for authentication'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'Permission?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'Role?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', type(APIModelsUserRoleChangeSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(APIModelsUserRoleChangeSchema).array(),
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
      type({
        'VoucherCode?': 'string',
        'ChangedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ChangedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
        'Punched?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ExpirationAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ExpirationBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Deleted?': "'NotDeleted' | 'Deleted' | 'All'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read-Only. The date the voucher was created.'),
        'DealerCode?': type('string').describe(
          'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
        ),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Read-Only. True if voucher has been deleted.'),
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
        'Punched?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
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
        'VoucherCode?': type('string').describe('The voucher code.'),
      }).describe('A voucher for EDT activation'),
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
    validator('param', type({ VoucherCode: 'string' })),
    validator('query', type({ 'Deleted?': "'NotDeleted' | 'Deleted' | 'All'" })),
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
    validator('param', type({ VoucherCode: 'string' })),
    validator('json', DealerDBModelsVoucherSchema),
    validator(
      'form',
      type({
        'CreatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read-Only. The date the voucher was created.'),
        'DealerCode?': type('string').describe(
          'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
        ),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Read-Only. True if voucher has been deleted.'),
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
        'Punched?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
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
        'VoucherCode?': type('string').describe('The voucher code.'),
      }).describe('A voucher for EDT activation'),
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
    validator('param', type({ VoucherCode: 'string' })),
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
    validator('param', type({ VoucherCode: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ActivityID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the activity'),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(''),
        'Name?': type('string').describe('The name of the activity'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterSchema).array(),
          )
          .describe('The parameters for this activity'),
        'Steps?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the activity this activity step belongs to'),
                'ActivityStepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of this activity step'),
                'ImplementationID?': type('string').describe(
                  'The implementation id which is used to look up the step implementation',
                ),
                'ParameterMappings?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterMappingSchema).array(),
                  )
                  .describe(
                    'The mapping of values from a source to be used for the step parameters',
                  ),
                'RunOrder?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The order of this activity step relative to other activity steps'),
                'StepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the step'),
                'StepName?': type('string').describe('The name of the step'),
                'UseConfig?': type('string').describe(
                  'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                ),
              }).describe('A DTO for an IActivityStep'),
            ).array(),
          )
          .describe('The steps which are performed for this activity'),
      }).describe('A DTO for an IActivity'),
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
      type({
        activityID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        activityID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivitySchema),
    validator(
      'form',
      type({
        'ActivityID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the activity'),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(''),
        'Name?': type('string').describe('The name of the activity'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterSchema).array(),
          )
          .describe('The parameters for this activity'),
        'Steps?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the activity this activity step belongs to'),
                'ActivityStepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of this activity step'),
                'ImplementationID?': type('string').describe(
                  'The implementation id which is used to look up the step implementation',
                ),
                'ParameterMappings?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterMappingSchema).array(),
                  )
                  .describe(
                    'The mapping of values from a source to be used for the step parameters',
                  ),
                'RunOrder?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The order of this activity step relative to other activity steps'),
                'StepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the step'),
                'StepName?': type('string').describe('The name of the step'),
                'UseConfig?': type('string').describe(
                  'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                ),
              }).describe('A DTO for an IActivityStep'),
            ).array(),
          )
          .describe('The steps which are performed for this activity'),
      }).describe('A DTO for an IActivity'),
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
      type({
        activityID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': "'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'",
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
      type({
        activityRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        activityRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunSchema),
    validator(
      'form',
      type({
        'ActivityRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier for the ActivityRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity completed'),
        'JobActivityID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the Job Activity that defines this activity run'),
        'JobRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the JobRun under which this ActivityRun is executing'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterValueSchema).array(),
          )
          .describe(
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          ),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity started'),
        Status: type({
          'CurrentStep?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The activity step currently executing, indicated by numeric order'),
          'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
            'The status of the ActivityRun',
          ),
          'StepProgress?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(
              'The percent progress from the currently executing step.  This value shall be null if progress is not available',
            ),
          'StepStatus?': type('string').describe(
            'The status text from the currently executing step',
          ),
        }).describe('A DTO for an IActivityRunStatus'),
        'Steps?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the activity this activity step belongs to'),
                'ActivityStepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of this activity step'),
                'ImplementationID?': type('string').describe(
                  'The implementation id which is used to look up the step implementation',
                ),
                'ParameterMappings?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterMappingSchema).array(),
                  )
                  .describe(
                    'The mapping of values from a source to be used for the step parameters',
                  ),
                'RunOrder?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The order of this activity step relative to other activity steps'),
                'StepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the step'),
                'StepName?': type('string').describe('The name of the step'),
                'UseConfig?': type('string').describe(
                  'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                ),
              }).describe('A DTO for an IActivityStep'),
            ).array(),
          )
          .describe(
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          ),
      }).describe('A DTO for an IActivityRun'),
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
      type({
        activityRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        activityRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunStatusSchema),
    validator(
      'form',
      type({
        'CurrentStep?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The activity step currently executing, indicated by numeric order'),
        'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
          'The status of the ActivityRun',
        ),
        'StepProgress?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The percent progress from the currently executing step.  This value shall be null if progress is not available',
          ),
        'StepStatus?': type('string').describe('The status text from the currently executing step'),
      }).describe('A DTO for an IActivityRunStatus'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'AgentID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The id of the Agent'),
        KeepAliveInterval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("The 'Heartbeat Interval' used by the Build Agent."),
        MachineName: type('string').describe(
          'The machine name of the computer the agent is running on',
        ),
        Status: type({
          'LastStatusUpdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ReadOnly. The UTC date and time of the last status update'),
          Online: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Indicates if the agent is online'),
        }).describe('A DTO for an IAgentStatus'),
        'StepConfigurations?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Configurations?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                  ),
                StepImplementationID: type('string').describe(
                  'The Implementation ID of the step this configuration is for',
                ),
              }).describe('Step Configuration'),
            ).array(),
          )
          .describe("The agent's step configurations"),
        UserID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The UserID of the Agent'),
      }).describe('A DTO for an IAgent'),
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
      type({
        agentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        agentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOAgentSchema),
    validator(
      'form',
      type({
        'AgentID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The id of the Agent'),
        KeepAliveInterval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("The 'Heartbeat Interval' used by the Build Agent."),
        MachineName: type('string').describe(
          'The machine name of the computer the agent is running on',
        ),
        Status: type({
          'LastStatusUpdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ReadOnly. The UTC date and time of the last status update'),
          Online: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Indicates if the agent is online'),
        }).describe('A DTO for an IAgentStatus'),
        'StepConfigurations?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Configurations?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
                  ),
                StepImplementationID: type('string').describe(
                  'The Implementation ID of the step this configuration is for',
                ),
              }).describe('Step Configuration'),
            ).array(),
          )
          .describe("The agent's step configurations"),
        UserID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The UserID of the Agent'),
      }).describe('A DTO for an IAgent'),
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
      type({
        agentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        agentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        agentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOActivityRunSchema),
    validator(
      'form',
      type({
        'ActivityRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The identifier for the ActivityRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity completed'),
        'JobActivityID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the Job Activity that defines this activity run'),
        'JobRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Read Only. The ID of the JobRun under which this ActivityRun is executing'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterValueSchema).array(),
          )
          .describe(
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          ),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read Only. The UTC date and time when the activity started'),
        Status: type({
          'CurrentStep?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The activity step currently executing, indicated by numeric order'),
          'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
            'The status of the ActivityRun',
          ),
          'StepProgress?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(
              'The percent progress from the currently executing step.  This value shall be null if progress is not available',
            ),
          'StepStatus?': type('string').describe(
            'The status text from the currently executing step',
          ),
        }).describe('A DTO for an IActivityRunStatus'),
        'Steps?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the activity this activity step belongs to'),
                'ActivityStepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of this activity step'),
                'ImplementationID?': type('string').describe(
                  'The implementation id which is used to look up the step implementation',
                ),
                'ParameterMappings?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterMappingSchema).array(),
                  )
                  .describe(
                    'The mapping of values from a source to be used for the step parameters',
                  ),
                'RunOrder?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The order of this activity step relative to other activity steps'),
                'StepID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The id of the step'),
                'StepName?': type('string').describe('The name of the step'),
                'UseConfig?': type('string').describe(
                  'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                ),
              }).describe('A DTO for an IActivityStep'),
            ).array(),
          )
          .describe(
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          ),
      }).describe('A DTO for an IActivityRun'),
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
      type({
        agentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOAgentStatusSchema),
    validator(
      'form',
      type({
        'LastStatusUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ReadOnly. The UTC date and time of the last status update'),
        Online: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the agent is online'),
      }).describe('A DTO for an IAgentStatus'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeActivityRunDetails?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'ActivityRuns?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityRunID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The identifier for the ActivityRun'),
                'EndDate?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Read Only. The UTC date and time when the activity completed'),
                'JobActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Read Only. The ID of the Job Activity that defines this activity run'),
                'JobRunID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                  ),
                'Parameters?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterValueSchema).array(),
                  )
                  .describe(
                    'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                  ),
                'StartDate?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Read Only. The UTC date and time when the activity started'),
                Status: type({
                  'CurrentStep?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe('The activity step currently executing, indicated by numeric order'),
                  'Status?': type(
                    "'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'",
                  ).describe('The status of the ActivityRun'),
                  'StepProgress?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                    ),
                  'StepStatus?': type('string').describe(
                    'The status text from the currently executing step',
                  ),
                }).describe('A DTO for an IActivityRunStatus'),
                'Steps?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'ActivityID?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe('The id of the activity this activity step belongs to'),
                        'ActivityStepID?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe('The id of this activity step'),
                        'ImplementationID?': type('string').describe(
                          'The implementation id which is used to look up the step implementation',
                        ),
                        'ParameterMappings?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(BuildSystemSharedDTOParameterMappingSchema).array(),
                          )
                          .describe(
                            'The mapping of values from a source to be used for the step parameters',
                          ),
                        'RunOrder?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe(
                            'The order of this activity step relative to other activity steps',
                          ),
                        'StepID?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe('The id of the step'),
                        'StepName?': type('string').describe('The name of the step'),
                        'UseConfig?': type('string').describe(
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                        ),
                      }).describe('A DTO for an IActivityStep'),
                    ).array(),
                  )
                  .describe(
                    'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                  ),
              }).describe('A DTO for an IActivityRun'),
            ).array(),
          )
          .describe('The activity runs belonging to this JobRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC date and time when the job completed'),
        'JobID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the job that defines the run'),
        'JobRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this JobRun'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterValueSchema).array(),
          )
          .describe('The parameters used for this run of the job'),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC date and time when the job started'),
        'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
          'The status of this JobRun',
        ),
      }).describe('A DTO for an IJobRun'),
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
      type({
        jobRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'includeActivityRunDetails?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
      type({
        jobRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOJobRunSchema),
    validator(
      'form',
      type({
        'ActivityRuns?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityRunID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The identifier for the ActivityRun'),
                'EndDate?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Read Only. The UTC date and time when the activity completed'),
                'JobActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Read Only. The ID of the Job Activity that defines this activity run'),
                'JobRunID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    'Read Only. The ID of the JobRun under which this ActivityRun is executing',
                  ),
                'Parameters?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterValueSchema).array(),
                  )
                  .describe(
                    'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                  ),
                'StartDate?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Read Only. The UTC date and time when the activity started'),
                Status: type({
                  'CurrentStep?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe('The activity step currently executing, indicated by numeric order'),
                  'Status?': type(
                    "'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'",
                  ).describe('The status of the ActivityRun'),
                  'StepProgress?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      'The percent progress from the currently executing step.  This value shall be null if progress is not available',
                    ),
                  'StepStatus?': type('string').describe(
                    'The status text from the currently executing step',
                  ),
                }).describe('A DTO for an IActivityRunStatus'),
                'Steps?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'ActivityID?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe('The id of the activity this activity step belongs to'),
                        'ActivityStepID?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe('The id of this activity step'),
                        'ImplementationID?': type('string').describe(
                          'The implementation id which is used to look up the step implementation',
                        ),
                        'ParameterMappings?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(BuildSystemSharedDTOParameterMappingSchema).array(),
                          )
                          .describe(
                            'The mapping of values from a source to be used for the step parameters',
                          ),
                        'RunOrder?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe(
                            'The order of this activity step relative to other activity steps',
                          ),
                        'StepID?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe('The id of the step'),
                        'StepName?': type('string').describe('The name of the step'),
                        'UseConfig?': type('string').describe(
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                        ),
                      }).describe('A DTO for an IActivityStep'),
                    ).array(),
                  )
                  .describe(
                    'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                  ),
              }).describe('A DTO for an IActivityRun'),
            ).array(),
          )
          .describe('The activity runs belonging to this JobRun'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC date and time when the job completed'),
        'JobID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the job that defines the run'),
        'JobRunID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of this JobRun'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterValueSchema).array(),
          )
          .describe('The parameters used for this run of the job'),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC date and time when the job started'),
        'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
          'The status of this JobRun',
        ),
      }).describe('A DTO for an IJobRun'),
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
      type({
        jobRunID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'Activities?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the activity to be run as part of the job'),
                'JobActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this job activity'),
                'JobID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the job this job activity belongs to'),
                'ParameterMappings?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterMappingSchema).array(),
                  )
                  .describe(
                    'The mapping of values from a source to be used for the activity parameters',
                  ),
                'RunOrder?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The order of this job activity relative to others in the job'),
              }).describe('A DTO for an IJobActivity'),
            ).array(),
          )
          .describe('The activities which are performed for the job'),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the job has been deleted.'),
        'JobID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the job'),
        'Name?': type('string').describe('The name of the job'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterSchema).array(),
          )
          .describe('The parameters for the job'),
      }).describe('A DTO for an IJob'),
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
      type({
        jobID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        jobID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOJobSchema),
    validator(
      'form',
      type({
        'Activities?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the activity to be run as part of the job'),
                'JobActivityID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of this job activity'),
                'JobID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The ID of the job this job activity belongs to'),
                'ParameterMappings?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BuildSystemSharedDTOParameterMappingSchema).array(),
                  )
                  .describe(
                    'The mapping of values from a source to be used for the activity parameters',
                  ),
                'RunOrder?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The order of this job activity relative to others in the job'),
              }).describe('A DTO for an IJobActivity'),
            ).array(),
          )
          .describe('The activities which are performed for the job'),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the job has been deleted.'),
        'JobID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the job'),
        'Name?': type('string').describe('The name of the job'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterSchema).array(),
          )
          .describe('The parameters for the job'),
      }).describe('A DTO for an IJob'),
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
      type({
        jobID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ConfigRequired: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates if the step requires configuration values to be provided by the build agent',
          ),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Read Only.  Indicates if the record is deleted.'),
        'Description?': type('string').describe(
          'A description of the step to be presented to a user',
        ),
        ImplementationID: type('string').describe(
          'The implementation ID used to lookup the step implementation when it is executed',
        ),
        Name: type('string').describe('The name of the step'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterSchema).array(),
          )
          .describe('The parameters for this step'),
        'StepID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the step'),
      }).describe('Step'),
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
      type({
        stepID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        stepID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', BuildSystemSharedDTOStepSchema),
    validator(
      'form',
      type({
        ConfigRequired: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates if the step requires configuration values to be provided by the build agent',
          ),
        'Deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Read Only.  Indicates if the record is deleted.'),
        'Description?': type('string').describe(
          'A description of the step to be presented to a user',
        ),
        ImplementationID: type('string').describe(
          'The implementation ID used to lookup the step implementation when it is executed',
        ),
        Name: type('string').describe('The name of the step'),
        'Parameters?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BuildSystemSharedDTOParameterSchema).array(),
          )
          .describe('The parameters for this step'),
        'StepID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The ID of the step'),
      }).describe('Step'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
