import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  BuildSystemSharedDTOStepConfigurationSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
              schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Activate or Deactivate an ECU, or Report an ECU as Damaged.',
      tags: ['AftermarketServices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serialNumber: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ EDTInstanceId: Type.String() }))),
    validator('json', toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
    validator('form', toStandardSchemaV1(AGCOPowerServicesModelsECUSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get injector codes given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serialNumber: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ EDTInstanceId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Report the IQA codes used by an engine',
      tags: ['AftermarketServices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serialNumber: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ EDTInstanceId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
    validator('form', toStandardSchemaV1(Type.Array(Type.String()))),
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
                toStandardSchemaV1(Type.Array(AGCOPowerServicesModelsProductionDataSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(AGCOPowerServicesModelsProductionDataSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(AGCOPowerServicesModelsProductionDataSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(AGCOPowerServicesModelsProductionDataSchema)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get production calibration data for given engine.',
      tags: ['AftermarketServices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serialNumber: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ EDTInstanceId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
              schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Retrieve the status of an EDT Kit Registration with AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ voucherCode: Type.String(), dealerCode: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update the status of an EDT Kit Registration with AGCO Power Web Services',
      tags: ['AftermarketServices'],
    }),
    validator('json', toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
    validator('form', toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          UserID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(APIModelsTokenOptionsSchema)),
    validator('form', toStandardSchemaV1(APIModelsTokenOptionsSchema)),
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
              schema: resolver(toStandardSchemaV1(APIModelsAuthenticatedUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(APIModelsAuthenticatedUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsAuthenticatedUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsAuthenticatedUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Authenticate a user.',
      tags: ['Authentication'],
    }),
    validator('json', toStandardSchemaV1(APIModelsCredentialsSchema)),
    validator('form', toStandardSchemaV1(APIModelsCredentialsSchema)),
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
    validator('json', toStandardSchemaV1(APIModelsPasswordResetRequestSchema)),
    validator('form', toStandardSchemaV1(APIModelsPasswordResetRequestSchema)),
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
    validator('json', toStandardSchemaV1(APIModelsPasswordResetSchema)),
    validator('form', toStandardSchemaV1(APIModelsPasswordResetSchema)),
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
                toStandardSchemaV1(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization categories.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          definitionID: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('json', toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    validator('form', toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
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
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Returns a report of access that users have to Authorization Categories.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userIDs: Type.Optional(Type.String()),
          categoryIDs: Type.Optional(Type.String()),
          includeCategories: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeUsers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          userSearch: Type.Optional(Type.String()),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    validator('form', toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an authorization category.',
      tags: ['AuthorizationCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a category that a user can see.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes a category a user could see.',
      tags: ['AuthorizationCategories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization code definitions.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          createdByUserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          deletedByUserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryID: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an authorization code definition.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AuthorizationID: Type.Optional(
              Type.String({ description: 'The value used for securing codes generated.' }),
            ),
            CreatedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CreatedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this definition was created. Read only.',
              }),
            ),
            DataFields: Type.Optional(
              Type.Array(
                Type.Object({
                  DigitsPrecision: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MaxExponent: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MaxValue: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MinExponent: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MinValue: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Name: Type.String({ description: 'The name of the field.' }),
                  ScaleFactor: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Signed: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  Type: Type.Union(
                    [
                      Type.Literal('Boolean'),
                      Type.Literal('Decimal'),
                      Type.Literal('Float'),
                      Type.Literal('VariableLengthByteArray'),
                    ],
                    { description: 'The type of this data field.' },
                  ),
                }),
                {
                  description:
                    'The defined fields to include in authorization codes generated from this definition. May not be updated.',
                },
              ),
            ),
            DeletedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DeletedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this definition was deleted. Read only.',
              }),
            ),
            Description: Type.Optional(
              Type.String({ description: 'A description of this definition. May not be updated.' }),
            ),
            DurationAccuracy: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DurationAmount: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DurationUnits: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Weeks'),
                  Type.Literal('Days'),
                  Type.Literal('Hours'),
                  Type.Literal('Minutes'),
                ],
                {
                  description:
                    "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
                },
              ),
            ),
            HashLength: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ID: Type.Optional(
              Type.String({
                description: 'The ID of the authorization code definition. Read only.',
              }),
            ),
            IsDeleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Name: Type.String({
              description: 'The name of the authorization code definition. May not be updated.',
            }),
            RandomLength: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ValidationFields: Type.Optional(
              Type.Array(AuthorizationCodesSharedModelsValidationFieldSchema, {
                description:
                  'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
              }),
            ),
          },
          {
            description:
              'Represents the model used to define how a type of authorization code is generated.',
          },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a category to an authorizationCodeDefintion.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ID: Type.String(), categoryID: Type.String() })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes the category from the authorization code definition.',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ID: Type.String(), categoryID: Type.String() })),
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
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an authorization code definition by its ID',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization code definition',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AuthorizationID: Type.Optional(
              Type.String({ description: 'The value used for securing codes generated.' }),
            ),
            CreatedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CreatedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this definition was created. Read only.',
              }),
            ),
            DataFields: Type.Optional(
              Type.Array(
                Type.Object({
                  DigitsPrecision: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MaxExponent: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MaxValue: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MinExponent: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MinValue: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Name: Type.String({ description: 'The name of the field.' }),
                  ScaleFactor: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Signed: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  Type: Type.Union(
                    [
                      Type.Literal('Boolean'),
                      Type.Literal('Decimal'),
                      Type.Literal('Float'),
                      Type.Literal('VariableLengthByteArray'),
                    ],
                    { description: 'The type of this data field.' },
                  ),
                }),
                {
                  description:
                    'The defined fields to include in authorization codes generated from this definition. May not be updated.',
                },
              ),
            ),
            DeletedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DeletedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this definition was deleted. Read only.',
              }),
            ),
            Description: Type.Optional(
              Type.String({ description: 'A description of this definition. May not be updated.' }),
            ),
            DurationAccuracy: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DurationAmount: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DurationUnits: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Weeks'),
                  Type.Literal('Days'),
                  Type.Literal('Hours'),
                  Type.Literal('Minutes'),
                ],
                {
                  description:
                    "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
                },
              ),
            ),
            HashLength: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ID: Type.Optional(
              Type.String({
                description: 'The ID of the authorization code definition. Read only.',
              }),
            ),
            IsDeleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Name: Type.String({
              description: 'The name of the authorization code definition. May not be updated.',
            }),
            RandomLength: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ValidationFields: Type.Optional(
              Type.Array(AuthorizationCodesSharedModelsValidationFieldSchema, {
                description:
                  'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
              }),
            ),
          },
          {
            description:
              'Represents the model used to define how a type of authorization code is generated.',
          },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Disable an authorization code definition',
      tags: ['AuthorizationCodeDefinitions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get authorization codes.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          definitionID: Type.Optional(Type.String()),
          createdByUserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          deletedByUserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Generates an authorization code using the provided definition and parameters.',
      tags: ['AuthorizationCodes'],
    }),
    validator('json', toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Code: Type.Optional(
              Type.String({ description: 'The code to enter to unlock a feature. Read only.' }),
            ),
            CreatedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CreatedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this code was created. Read only.',
              }),
            ),
            DataParameters: Type.Optional(
              Type.Array(AuthorizationCodesSharedModelsParameterSchema, {
                description:
                  'The parameters and values contained as data in this authorization code. May not be updated.',
              }),
            ),
            DefinitionID: Type.Optional(
              Type.String({
                description:
                  'The id of the definition for this authorization code. May not be updated.',
              }),
            ),
            DeletedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DeletedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this authorization code was deleted. Read only.',
              }),
            ),
            EffectiveDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'A date at which this code should begin being valid. Optional. Set on create only.',
              }),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            IsDeleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ValidationParameters: Type.Optional(
              Type.Array(AuthorizationCodesSharedModelsParameterSchema, {
                description:
                  'The parameters and values used to validate this authorization code. May not be updated.',
              }),
            ),
          },
          {
            description:
              'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
          },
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
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an authorization code by its ID.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Code: Type.Optional(
              Type.String({ description: 'The code to enter to unlock a feature. Read only.' }),
            ),
            CreatedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CreatedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this code was created. Read only.',
              }),
            ),
            DataParameters: Type.Optional(
              Type.Array(AuthorizationCodesSharedModelsParameterSchema, {
                description:
                  'The parameters and values contained as data in this authorization code. May not be updated.',
              }),
            ),
            DefinitionID: Type.Optional(
              Type.String({
                description:
                  'The id of the definition for this authorization code. May not be updated.',
              }),
            ),
            DeletedByUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DeletedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'A timestamp of when this authorization code was deleted. Read only.',
              }),
            ),
            EffectiveDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'A date at which this code should begin being valid. Optional. Set on create only.',
              }),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            IsDeleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ValidationParameters: Type.Optional(
              Type.Array(AuthorizationCodesSharedModelsParameterSchema, {
                description:
                  'The parameters and values used to validate this authorization code. May not be updated.',
              }),
            ),
          },
          {
            description:
              'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
          },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Hide an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get contact information for an authorization code.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['AuthorizationCodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get contact information for authorization codes.',
      tags: ['AuthorizationContactInformation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          authorizationCode: Type.Optional(Type.String()),
          afterDate: Type.Optional(Type.String({ format: 'date-time' })),
          beforeDate: Type.Optional(Type.String({ format: 'date-time' })),
          dealerCode: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add contact information for authorization code.',
      tags: ['AuthorizationContactInformation'],
    }),
    validator(
      'json',
      toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AuthorizationCodeID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Code: Type.Optional(Type.String({ description: 'The authorization code. Read Only.' })),
          Contact: Type.String({
            description:
              'Name of contact requesting an authorization code. Minimum length of 3 characters.',
          }),
          CreatedBy: Type.Optional(
            Type.String({ description: 'The name of the user that created this code. Read Only.' }),
          ),
          CreatedDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The date the authorization code was created.',
            }),
          ),
          DealerCode: Type.String({
            description:
              'Dealer code that relates to the dealership. Minimum length of 3 characters.',
          }),
          Dealership: Type.String({
            description: 'Name of dealership. Minimum length of 3 characters.',
          }),
          DefinitionName: Type.Optional(
            Type.String({
              description:
                'The name of the definition used for generating this authorization code. Read Only.',
            }),
          ),
          Email: Type.Optional(Type.String({ description: 'Email of contact.' })),
          ID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Notes: Type.Optional(
            Type.String({ description: 'Optional notes used for internal use.' }),
          ),
          Phone: Type.String({ description: 'Phone number of contact.' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the list of bundles.',
      tags: ['Bundles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupID: Type.Optional(Type.String()),
          Active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          BundleNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Bundle to the Update System.',
      tags: ['Bundles'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          BundleID: Type.Optional(Type.String({ description: 'Read-Only.' })),
          BundleNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Description: Type.String({ description: 'The Bundle description.' }),
          UpdateGroupID: Type.String({ description: 'The update group this bundle belongs to.' }),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsBundleSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsBundleSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Bundle by ID.',
      tags: ['Bundles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Bundle in the Update System.',
      tags: ['Bundles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsBundleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          BundleID: Type.Optional(Type.String({ description: 'Read-Only.' })),
          BundleNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Description: Type.String({ description: 'The Bundle description.' }),
          UpdateGroupID: Type.String({ description: 'The update group this bundle belongs to.' }),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Bundle.',
      tags: ['Bundles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsClientSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsClientSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a List of Clients in the Update System.',
      tags: ['Clients'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Tag: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of Cached Files installed on the client Machine.',
      tags: ['UpdateSystem'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ClientID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Expired: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageReportSchema)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the package reports for a client.',
      tags: ['PackageReports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ClientID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Submit a package report',
      tags: ['PackageReports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ClientID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageReportSchema)),
    validator('form', toStandardSchemaV1(UpdateSystemModelsPackageReportSchema)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Submit a batch of package reports',
      tags: ['PackageReports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ClientID: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageReportSchema))),
    validator('form', toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageReportSchema))),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Client in the Update System.',
      tags: ['Clients'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Client.',
      tags: ['Clients'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsClientSchema)),
    validator('form', toStandardSchemaV1(UpdateSystemModelsClientSchema)),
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
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a Client's Available Update Group Subscriptions",
      tags: ['Clients'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupID: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a Client's Current Update Group Subscriptions",
      tags: ['Clients'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupID: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              ContentDefinitionID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.String({
                pattern: '[a-zA-Z0-9]+',
                description: 'The name of this Attribute.',
              }),
              Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
            },
            { description: 'An attribute of a definition of the content for submission' },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Attribute for a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionAttributeID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '[a-zA-Z0-9]+',
              description: 'The name of this Attribute.',
            }),
            Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
          },
          { description: 'An attribute of a definition of the content for submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an Attribute from a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionAttributeID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentDefinitions',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeAttributes: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          typeID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          packageTypeID: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Attributes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ContentDefinitionID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.String({
                      pattern: '[a-zA-Z0-9]+',
                      description: 'The name of this Attribute.',
                    }),
                    Value: Type.Optional(
                      Type.String({ description: 'The value of this Attribute' }),
                    ),
                  },
                  { description: 'An attribute of a definition of the content for submission' },
                ),
                { description: 'Attributes of this ContentDefinition' },
              ),
            ),
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Description: Type.String({
              description: 'The description used on the package type in the AGCO Update System',
            }),
            Name: Type.Optional(
              Type.String({
                description:
                  'The name of this content. Name must be valid for Attribute on PackageType.',
              }),
            ),
            PackageTypeID: Type.Optional(
              Type.String({
                description: 'Read Only. The ID of the package type used for this content.',
              }),
            ),
            TypeID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'The definition of the content for submission' },
        ),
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
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a ContentDefinition by ID',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ includeAttributes: Type.Optional(Type.String()) })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Attributes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ContentDefinitionID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.String({
                      pattern: '[a-zA-Z0-9]+',
                      description: 'The name of this Attribute.',
                    }),
                    Value: Type.Optional(
                      Type.String({ description: 'The value of this Attribute' }),
                    ),
                  },
                  { description: 'An attribute of a definition of the content for submission' },
                ),
                { description: 'Attributes of this ContentDefinition' },
              ),
            ),
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Description: Type.String({
              description: 'The description used on the package type in the AGCO Update System',
            }),
            Name: Type.Optional(
              Type.String({
                description:
                  'The name of this content. Name must be valid for Attribute on PackageType.',
              }),
            ),
            PackageTypeID: Type.Optional(
              Type.String({
                description: 'Read Only. The ID of the package type used for this content.',
              }),
            ),
            TypeID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'The definition of the content for submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Attributes for a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Attribute to a ContentDefinition',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '[a-zA-Z0-9]+',
              description: 'The name of this Attribute.',
            }),
            Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
          },
          { description: 'An attribute of a definition of the content for submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              ContentDefinitionID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.String({
                pattern: '[a-zA-Z0-9]+',
                description: 'The name of this Attribute.',
              }),
              Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
            },
            { description: 'An attribute of a definition of the content for submission' },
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          releaseID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contentDefinitionID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ContentReleaseID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            PublisherUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ReleaseID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            TestReportUrl: Type.Optional(
              Type.String({
                description: 'The URL at which test reports for this content can be found',
              }),
            ),
            UpdatedDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Updated Date' }),
            ),
            Version: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'ContentReleaseVersion class' },
        ),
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
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Content Release Version by ID',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ContentReleaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ContentReleaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ContentReleaseID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            PublisherUserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ReleaseID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            TestReportUrl: Type.Optional(
              Type.String({
                description: 'The URL at which test reports for this content can be found',
              }),
            ),
            UpdatedDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Updated Date' }),
            ),
            Version: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'ContentReleaseVersion class' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentReleaseVersion',
      tags: ['ContentRelease'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ContentReleaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              ContentSubmissionID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.String({
                pattern: '[a-zA-Z0-9]+',
                description: 'The name of this Attribute.',
              }),
              Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
            },
            { description: 'The definition of the content for submission' },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Attribute for a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionAttributeID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentSubmissionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '[a-zA-Z0-9]+',
              description: 'The name of this Attribute.',
            }),
            Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
          },
          { description: 'The definition of the content for submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove an Attribute from a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionAttributeID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Returns available Content Submission Types.',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AttributeTemplate: Type.Optional(
              Type.String({
                description:
                  'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              }),
            ),
            BuildDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CategoryTemplate: Type.Optional(
              Type.String({
                description:
                  'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              }),
            ),
            Description: Type.String({
              description: 'A description for the Content Submission Type',
            }),
            Enabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            InventoryPackageID: Type.Optional(
              Type.String({
                description:
                  'The ID of the Inventory Package from which to read the version of the package installed.',
              }),
            ),
            JobID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({ description: 'The Name of the Content Submission Type' }),
            ReleaseNotesDescription: Type.Optional(
              Type.String({
                description:
                  'A description of how release notes for this Content Submission Type are used',
              }),
            ),
          },
          { description: 'A type of content available for submission' },
        ),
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
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Retrieves a Content Submission Type by its ID.',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AttributeTemplate: Type.Optional(
              Type.String({
                description:
                  'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              }),
            ),
            BuildDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CategoryTemplate: Type.Optional(
              Type.String({
                description:
                  'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
              }),
            ),
            Description: Type.String({
              description: 'A description for the Content Submission Type',
            }),
            Enabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            InventoryPackageID: Type.Optional(
              Type.String({
                description:
                  'The ID of the Inventory Package from which to read the version of the package installed.',
              }),
            ),
            JobID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({ description: 'The Name of the Content Submission Type' }),
            ReleaseNotesDescription: Type.Optional(
              Type.String({
                description:
                  'A description of how release notes for this Content Submission Type are used',
              }),
            ),
          },
          { description: 'A type of content available for submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Remove a Content Submission Type',
      tags: ['ContentSubmissionTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ContentSubmissions',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contentDefinitionID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeAttributes: Type.Optional(Type.String()),
          releaseID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          typeID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeDefinition: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Attributes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ContentSubmissionID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.String({
                      pattern: '[a-zA-Z0-9]+',
                      description: 'The name of this Attribute.',
                    }),
                    Value: Type.Optional(
                      Type.String({ description: 'The value of this Attribute' }),
                    ),
                  },
                  { description: 'The definition of the content for submission' },
                ),
                { description: 'Attributes of this ContentSubmission' },
              ),
            ),
            BuildID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ContentSubmissionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Definition: Type.Optional(
              Type.Object(
                {
                  Attributes: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          ContentDefinitionID: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          ID: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          Name: Type.String({
                            pattern: '[a-zA-Z0-9]+',
                            description: 'The name of this Attribute.',
                          }),
                          Value: Type.Optional(
                            Type.String({ description: 'The value of this Attribute' }),
                          ),
                        },
                        {
                          description: 'An attribute of a definition of the content for submission',
                        },
                      ),
                      { description: 'Attributes of this ContentDefinition' },
                    ),
                  ),
                  ContentDefinitionID: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Description: Type.String({
                    description:
                      'The description used on the package type in the AGCO Update System',
                  }),
                  Name: Type.Optional(
                    Type.String({
                      description:
                        'The name of this content. Name must be valid for Attribute on PackageType.',
                    }),
                  ),
                  PackageTypeID: Type.Optional(
                    Type.String({
                      description: 'Read Only. The ID of the package type used for this content.',
                    }),
                  ),
                  TypeID: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                { description: 'The definition of the content for submission' },
              ),
            ),
            JobRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            PackageID: Type.Optional(
              Type.String({
                description: 'The ID of package generated by this content submission.',
              }),
            ),
            ReleaseNotes: Type.Optional(
              Type.String({ description: 'Release Notes for this ContentSubmission' }),
            ),
            Repository: Type.Optional(
              Type.String({
                description: 'The SVN repository used as the source of this content submission',
              }),
            ),
            Revision: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            SubmissionDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The UTC date and time the content submission was made.',
              }),
            ),
            UserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Version: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'A content submission' },
        ),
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
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a ContentSubmission by ID',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ includeAttributes: Type.Optional(Type.String()) })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Attributes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ContentSubmissionID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.String({
                      pattern: '[a-zA-Z0-9]+',
                      description: 'The name of this Attribute.',
                    }),
                    Value: Type.Optional(
                      Type.String({ description: 'The value of this Attribute' }),
                    ),
                  },
                  { description: 'The definition of the content for submission' },
                ),
                { description: 'Attributes of this ContentSubmission' },
              ),
            ),
            BuildID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ContentSubmissionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Definition: Type.Optional(
              Type.Object(
                {
                  Attributes: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          ContentDefinitionID: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          ID: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          Name: Type.String({
                            pattern: '[a-zA-Z0-9]+',
                            description: 'The name of this Attribute.',
                          }),
                          Value: Type.Optional(
                            Type.String({ description: 'The value of this Attribute' }),
                          ),
                        },
                        {
                          description: 'An attribute of a definition of the content for submission',
                        },
                      ),
                      { description: 'Attributes of this ContentDefinition' },
                    ),
                  ),
                  ContentDefinitionID: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Description: Type.String({
                    description:
                      'The description used on the package type in the AGCO Update System',
                  }),
                  Name: Type.Optional(
                    Type.String({
                      description:
                        'The name of this content. Name must be valid for Attribute on PackageType.',
                    }),
                  ),
                  PackageTypeID: Type.Optional(
                    Type.String({
                      description: 'Read Only. The ID of the package type used for this content.',
                    }),
                  ),
                  TypeID: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                { description: 'The definition of the content for submission' },
              ),
            ),
            JobRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            PackageID: Type.Optional(
              Type.String({
                description: 'The ID of package generated by this content submission.',
              }),
            ),
            ReleaseNotes: Type.Optional(
              Type.String({ description: 'Release Notes for this ContentSubmission' }),
            ),
            Repository: Type.Optional(
              Type.String({
                description: 'The SVN repository used as the source of this content submission',
              }),
            ),
            Revision: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            SubmissionDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The UTC date and time the content submission was made.',
              }),
            ),
            UserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Version: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'A content submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Attributes for a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Attribute to a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentSubmissionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '[a-zA-Z0-9]+',
              description: 'The name of this Attribute.',
            }),
            Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
          },
          { description: 'The definition of the content for submission' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              ContentSubmissionID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.String({
                pattern: '[a-zA-Z0-9]+',
                description: 'The name of this Attribute.',
              }),
              Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
            },
            { description: 'The definition of the content for submission' },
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the status of a ContentSubmission',
      tags: ['ContentSubmissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          contentSubmissionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeActivityRunDetails: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a total count of dealers per country',
      tags: ['DealerByCountry'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseDealerDBModelsDealerSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseDealerDBModelsDealerSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of dealers.',
      tags: ['Dealers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Brand: Type.Optional(Type.String()),
          ShippingCountry: Type.Optional(Type.String()),
          DealerName: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(DealerDBModelsDealerSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(DealerDBModelsDealerSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DealerDBModelsDealerSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DealerDBModelsDealerSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Lookup a dealer using a dealer code.',
      tags: ['Dealers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ DealerCode: Type.String() }))),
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
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of file metadata.',
      tags: ['Files'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Create the metadata for a file before uploading. The State of the File should be 'Created'.",
      tags: ['Files'],
    }),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CRC: Type.String({
              description:
                'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
            }),
            ContentType: Type.String({
              description: 'The type of file; sent as the content-type header.',
            }),
            Description: Type.String({ description: 'The description of the file.' }),
            Id: Type.Optional(Type.String({ description: 'The Id of the file.' })),
            IsPublic: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Name: Type.String({ description: 'The name of the file when downloaded.' }),
            Path: Type.String({ description: 'The Path of the file.' }),
            Size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Union(
              [Type.Literal('Created'), Type.Literal('Available'), Type.Literal('Removed')],
              { description: "Indicates the state of this file. Must be 'Created' when created." },
            ),
          },
          { description: 'A language used for string translations.' },
        ),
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
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a file's metadata.",
      tags: ['Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the metadata for a file. Size may not be modified by the client.',
      tags: ['Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CRC: Type.String({
              description:
                'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
            }),
            ContentType: Type.String({
              description: 'The type of file; sent as the content-type header.',
            }),
            Description: Type.String({ description: 'The description of the file.' }),
            Id: Type.Optional(Type.String({ description: 'The Id of the file.' })),
            IsPublic: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Name: Type.String({ description: 'The name of the file when downloaded.' }),
            Path: Type.String({ description: 'The Path of the file.' }),
            Size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Union(
              [Type.Literal('Created'), Type.Literal('Available'), Type.Literal('Removed')],
              { description: "Indicates the state of this file. Must be 'Created' when created." },
            ),
          },
          { description: 'A language used for string translations.' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary:
        "Mark a file as 'Removed'. Disables download of the file and hides metadata from GET all method",
      tags: ['Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Download the contents of a file. The current State of the File should be 'Available'.",
      tags: ['Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Upload the contents of a file. The current State of the File should be 'Created'.",
      tags: ['Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of file metadata.',
      tags: ['GlobalImageCategories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Create the metadata for a file before uploading. The State should be 'Created'.",
      tags: ['GlobalImageCategories'],
    }),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema)),
    validator('form', toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema)),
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
                toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a file's metadata.",
      tags: ['GlobalImageCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of GlobalImage.',
      tags: ['GlobalImages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          categoryId: Type.Optional(Type.String()),
          publisher: Type.Optional(Type.String()),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          overridePublisherOrDate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CRC: Type.String({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
            Categories: Type.Optional(
              Type.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema, {
                description: 'The category of the file.',
              }),
            ),
            Date: Type.Optional(
              Type.String({ format: 'date-time', description: 'The date of the file.' }),
            ),
            Description: Type.String({ description: 'The description of the file.' }),
            Height: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Id: Type.Optional(Type.String({ description: 'The Id of the GlobalImage Metadata.' })),
            Name: Type.String({ description: 'The name of the file when downloaded.' }),
            Publisher: Type.Optional(Type.String({ description: 'The Publisher of the file.' })),
            Size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Union(
              [Type.Literal('Created'), Type.Literal('Available'), Type.Literal('Removed')],
              {
                description:
                  "Indicates the state of this file. Must be 'Created' when created. Read Only.",
              },
            ),
            ThumbnailCRC: Type.String({
              description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).',
            }),
            ThumbnailSize: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Width: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { description: 'An image from the Global Image library.' },
        ),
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
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets a GlobalImage's metadata.",
      tags: ['GlobalImages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the metadata for an image.',
      tags: ['GlobalImages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          overridePublisherOrDate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CRC: Type.String({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
            Categories: Type.Optional(
              Type.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema, {
                description: 'The category of the file.',
              }),
            ),
            Date: Type.Optional(
              Type.String({ format: 'date-time', description: 'The date of the file.' }),
            ),
            Description: Type.String({ description: 'The description of the file.' }),
            Height: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Id: Type.Optional(Type.String({ description: 'The Id of the GlobalImage Metadata.' })),
            Name: Type.String({ description: 'The name of the file when downloaded.' }),
            Publisher: Type.Optional(Type.String({ description: 'The Publisher of the file.' })),
            Size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Union(
              [Type.Literal('Created'), Type.Literal('Available'), Type.Literal('Removed')],
              {
                description:
                  "Indicates the state of this file. Must be 'Created' when created. Read Only.",
              },
            ),
            ThumbnailCRC: Type.String({
              description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).',
            }),
            ThumbnailSize: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Width: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { description: 'An image from the Global Image library.' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary:
        "Mark a file as 'Removed'. Disables download of the image and hides metadata from GET all method",
      tags: ['GlobalImages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Download the contents of a GlobalImage. The current State of the GlobalImage should be 'Available'.",
      tags: ['GlobalImages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isFullImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        "Upload the contents of a GlobalImage. The current State of the File for the GlobalImage should be 'Created'.",
      tags: ['GlobalImages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isFullImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Add a Language to support for translations. Accepts a Language object. Returns the Id of the created object.',
      tags: ['Languages'],
    }),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Description: Type.String({
              description: 'The description of the language (e.g. “English – United States”).',
            }),
            IsDeleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            LocaleId: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { description: 'A language used for string translations.' },
        ),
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
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a language by its id. Returns a Language object',
      tags: ['Languages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          LocaleID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a language’s description. Accepts a Language object.',
      tags: ['Languages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          LocaleID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Description: Type.String({
              description: 'The description of the language (e.g. “English – United States”).',
            }),
            IsDeleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            LocaleId: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { description: 'A language used for string translations.' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Remove a Language from those supported for translations. Marks language as deleted.',
      tags: ['Languages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          LocaleID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a license activation.',
      tags: ['LicenseActivations'],
    }),
    validator('json', toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema)),
    validator('form', toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Register an EDT Lite with the Server',
      tags: ['LicenseActivations'],
    }),
    validator('json', toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema)),
    validator('form', toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema)),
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
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseActivationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Update a license activiation.',
      tags: ['LicenseActivations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(DealerDBModelsLicenseActivationUpdateSchema)),
    validator('form', toStandardSchemaV1(DealerDBModelsLicenseActivationUpdateSchema)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Confirm that the client has applied the updated license.',
      tags: ['LicenseActivations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(DealerDBModelsLicenseActivationConfirmSchema)),
    validator('form', toStandardSchemaV1(DealerDBModelsLicenseActivationConfirmSchema)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseDealerDBModelsLicenseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseDealerDBModelsLicenseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets a list of licenses with the specified criteria.',
      tags: ['Licenses'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          VoucherCode: Type.Optional(Type.String()),
          DealerCode: Type.Optional(Type.String()),
          Status: Type.Optional(
            Type.Union([Type.Literal('Active'), Type.Literal('Inactive'), Type.Literal('All')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DealerDBModelsLicenseSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a license.',
      tags: ['Licenses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsLogSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsLogSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the API System logs, most recent first.',
      tags: ['Logs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Log entry',
      tags: ['Logs'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ Message: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsLogSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsLogSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsLogSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsLogSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a log by ID',
      tags: ['Logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Sends an email message.',
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(APIModelsNotificationSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          CC_Addresses: Type.Optional(Type.Array(Type.String())),
          IsBodyHtml: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          MessageBody: Type.String(),
          Subject: Type.String(),
          To_Addresses: Type.Array(Type.String()),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get all of the Package Types.',
      tags: ['PackageTypes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Attribute: Type.Optional(
            Type.String({
              description:
                'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
            }),
          ),
          Category: Type.Optional(
            Type.String({
              description:
                'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
            }),
          ),
          Description: Type.String({ description: 'The description of the package type' }),
          Icon: Type.Optional(
            Type.String({
              description: 'Optional.  The icon to use for the PackageType, in base 64',
            }),
          ),
          InventoryFrequency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          InventoryPackage: Type.Optional(
            Type.String({
              description:
                'The inventory package used to determine what version of this package type is installed.',
            }),
          ),
          LocalizedDescription: Type.Optional(
            Type.String({
              description:
                'Optional. The StringID used to localize the description of the PackageType',
            }),
          ),
          LocalizedName: Type.Optional(
            Type.String({
              description: 'Optional. The StringID used to localize the name of the PackageType',
            }),
          ),
          MaxDeltaPackages: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          PackageTypeID: Type.Optional(
            Type.String({ description: 'Read Only. The package type id.' }),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Attribute: Type.Optional(
            Type.String({
              description:
                'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
            }),
          ),
          Category: Type.Optional(
            Type.String({
              description:
                'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
            }),
          ),
          Description: Type.String({ description: 'The description of the package type' }),
          Icon: Type.Optional(
            Type.String({
              description: 'Optional.  The icon to use for the PackageType, in base 64',
            }),
          ),
          InventoryFrequency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          InventoryPackage: Type.Optional(
            Type.String({
              description:
                'The inventory package used to determine what version of this package type is installed.',
            }),
          ),
          LocalizedDescription: Type.Optional(
            Type.String({
              description:
                'Optional. The StringID used to localize the description of the PackageType',
            }),
          ),
          LocalizedName: Type.Optional(
            Type.String({
              description: 'Optional. The StringID used to localize the name of the PackageType',
            }),
          ),
          MaxDeltaPackages: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          PackageTypeID: Type.Optional(
            Type.String({ description: 'Read Only. The package type id.' }),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package Type.',
      tags: ['PackageTypes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a package type that a user can see.',
      tags: ['PackageTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes a package type a user could see.',
      tags: ['PackageTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get all of the Package Type to Bundle Relationships.',
      tags: ['PackageTypetoBundles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          BundleID: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Package Type ID to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          BundleID: Type.String({ description: 'The bundle to include the package in.' }),
          PackageTypeID: Type.String({
            description: 'The package type id of the package to include',
          }),
          PackageVersion: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Priority: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          SubscriptionType: Type.Optional(
            Type.Union(
              [
                Type.Literal('Required'),
                Type.Literal('IncludeByDefault'),
                Type.Literal('ExcludeByDefault'),
              ],
              {
                description:
                  'Optional. The type of subscription supported.  The default subscription type is Required.',
              },
            ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add a new Package Type ID to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          BundleID: Type.String({ description: 'The bundle to include the package in.' }),
          PackageTypeID: Type.String({
            description: 'The package type id of the package to include',
          }),
          PackageVersion: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Priority: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          SubscriptionType: Type.Optional(
            Type.Union(
              [
                Type.Literal('Required'),
                Type.Literal('IncludeByDefault'),
                Type.Literal('ExcludeByDefault'),
              ],
              {
                description:
                  'Optional. The type of subscription supported.  The default subscription type is Required.',
              },
            ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package Type to Bundle Relationship.',
      tags: ['PackageTypetoBundles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ BundleID: Type.String(), PackageTypeID: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'List Packages.',
      tags: ['Packages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          PackageTypeID: Type.Optional(Type.String()),
          Version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Package to the Update System.',
      tags: ['Packages'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Autorun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CRC: Type.String({ description: 'The CRC used to validate the download.' }),
          Description: Type.String({ description: 'The package description' }),
          LocalizedName: Type.Optional(
            Type.String({
              description: 'Optional. The StringID used to localize the name of the Package',
            }),
          ),
          Notes: Type.Optional(Type.String({ description: 'Notes about the package' })),
          PackageID: Type.Optional(Type.String({ description: 'Read Only. The package ID' })),
          PackageTypeID: Type.String({
            description: 'The id of the package type this package belongs to.',
          }),
          PreviousVersion: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ReleaseDate: Type.String({
            format: 'date-time',
            description: 'The date the package was released',
          }),
          Released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          RemoveOnSuccess: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Switches: Type.Optional(
            Type.String({
              description:
                'The command line arguments for the package.  Default value is an empty string.',
            }),
          ),
          Url: Type.String({ description: 'The Url to download the package from.' }),
          Version: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Find a Package.',
      tags: ['Packages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify a Packge to the Update System.',
      tags: ['Packages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPackageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Autorun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CRC: Type.String({ description: 'The CRC used to validate the download.' }),
          Description: Type.String({ description: 'The package description' }),
          LocalizedName: Type.Optional(
            Type.String({
              description: 'Optional. The StringID used to localize the name of the Package',
            }),
          ),
          Notes: Type.Optional(Type.String({ description: 'Notes about the package' })),
          PackageID: Type.Optional(Type.String({ description: 'Read Only. The package ID' })),
          PackageTypeID: Type.String({
            description: 'The id of the package type this package belongs to.',
          }),
          PreviousVersion: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ReleaseDate: Type.String({
            format: 'date-time',
            description: 'The date the package was released',
          }),
          Released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          RemoveOnSuccess: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Switches: Type.Optional(
            Type.String({
              description:
                'The command line arguments for the package.  Default value is an empty string.',
            }),
          ),
          Url: Type.String({ description: 'The Url to download the package from.' }),
          Version: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Package.',
      tags: ['Packages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Adds a Permission',
      tags: ['Permissions'],
    }),
    validator('json', toStandardSchemaV1(APIModelsPermissionSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          DataDescription: Type.Optional(
            Type.String({
              description: 'Description of data to be provided with Role Authorization',
            }),
          ),
          DataRequired: Type.Union(
            [Type.Literal('Yes'), Type.Literal('No'), Type.Literal('Optional')],
            { description: 'Indicates if data is required or optional' },
          ),
          Description: Type.Optional(Type.String()),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Name: Type.String({ description: 'The name of the permission.' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsPermissionSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsPermissionSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsPermissionSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsPermissionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Permission',
      tags: ['Permissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(APIModelsPermissionSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          DataDescription: Type.Optional(
            Type.String({
              description: 'Description of data to be provided with Role Authorization',
            }),
          ),
          DataRequired: Type.Union(
            [Type.Literal('Yes'), Type.Literal('No'), Type.Literal('Optional')],
            { description: 'Indicates if data is required or optional' },
          ),
          Description: Type.Optional(Type.String()),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Name: Type.String({ description: 'The name of the permission.' }),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of Priority Packages by Client.',
      tags: ['PriorityPackages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.Optional(Type.String()),
          Status: Type.Optional(
            Type.Union([Type.Literal('Active'), Type.Literal('Completed'), Type.Literal('All')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a Priority Package for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Autorun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CRC: Type.Optional(
            Type.String({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          ClientID: Type.String({
            description: 'The ID of the client to receive the priority package',
          }),
          Description: Type.Optional(
            Type.String({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          Notes: Type.Optional(
            Type.String({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          PackageID: Type.String({
            description: 'The ID of the package to push as a priority package.',
          }),
          PackageTypeID: Type.Optional(
            Type.String({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          PreviousVersion: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          PriorityPackageID: Type.Optional(
            Type.String({ description: 'Read Only. The ID of the priority package.' }),
          ),
          ReleaseDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Read Only. From the package specified by package ID.\r\n            The date the package was released',
            }),
          ),
          Released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          RemoveOnSuccess: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Switches: Type.Optional(
            Type.String({
              description:
                'The command line arguments for the priority package.  Default value is an empty string.',
            }),
          ),
          TimeStamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Read Only. The timestamp of the priority package.',
            }),
          ),
          Url: Type.Optional(
            Type.String({ description: 'Read Only. From the package specified by package ID.' }),
          ),
          Version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Priority Packages for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a Priority Package for a Client.',
      tags: ['PriorityPackages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Release',
      tags: ['Release'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          visible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          bundleID: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Release',
      tags: ['Release'],
    }),
    validator('json', toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            BuildDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Build Date' }),
            ),
            BundleIDs: Type.Optional(
              Type.Array(Type.String(), {
                description: 'IDs of AUC Bundles associated with this Release.',
              }),
            ),
            ReleaseDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Release Date' }),
            ),
            ReleaseID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ReleaseNumber: Type.Optional(Type.String({ description: 'Release Number' })),
            Visible: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          { description: 'Release class' },
        ),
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
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a  Release by ID',
      tags: ['Release'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ReleaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Associates the release with a bundle.',
      tags: ['Release'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ReleaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          BundleId: Type.String(),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes the association between a release and a bundle.',
      tags: ['Release'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ReleaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          BundleId: Type.String(),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Release',
      tags: ['Release'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          releaseId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            BuildDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Build Date' }),
            ),
            BundleIDs: Type.Optional(
              Type.Array(Type.String(), {
                description: 'IDs of AUC Bundles associated with this Release.',
              }),
            ),
            ReleaseDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Release Date' }),
            ),
            ReleaseID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ReleaseNumber: Type.Optional(Type.String({ description: 'Release Number' })),
            Visible: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          { description: 'Release class' },
        ),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a summary of all Packages in a Bundle',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          BundleID: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of bundles for UpdateGroup.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ID: Type.String(),
          IncludeInactive: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientInfoSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Client Information',
      tags: ['Reporting'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ ClientID: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(UpdateSystemModelsPackageSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the current packages for an update group.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ID: Type.String(),
          SubscriptionTypeFilter: Type.Optional(
            Type.Union([
              Type.Literal('RequiredOnly'),
              Type.Literal('Default'),
              Type.Literal('All'),
            ]),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UpdateSystemModelsClientSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Client in the Update System.',
      tags: ['Reporting'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of current Client Subscriptions.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.Optional(Type.String()),
          UpdateGroupID: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a summary report for a Specific Package',
      tags: ['Reporting'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ PackageID: Type.String() }))),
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
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of subscribed clients',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupID: Type.Optional(Type.String()),
          ClientID: Type.Optional(Type.String()),
          Tag: Type.Optional(Type.String()),
          ReportResult: Type.Optional(Type.String()),
          ReportResultIsValid: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ReportValue: Type.Optional(Type.String()),
          LastCheckInBefore: Type.Optional(Type.String({ format: 'date-time' })),
          LastCheckInAfter: Type.Optional(Type.String({ format: 'date-time' })),
          OrderBy: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get data for pie charts in UpdateMetrics.',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupID: Type.String(),
          bundleNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          permissionID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          permissionName: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Adds a User Role',
      tags: ['Roles'],
    }),
    validator('json', toStandardSchemaV1(APIModelsRoleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Description: Type.String({ description: 'Role description' }),
            Id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$',
              description:
                'The name of the role. Must be alpha-numeric strings separated by a period (.).',
            }),
          },
          { description: 'Defines an API Role' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsRoleSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsRoleSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsRoleSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsRoleSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a User Role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(APIModelsRoleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Description: Type.String({ description: 'Role description' }),
            Id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$',
              description:
                'The name of the role. Must be alpha-numeric strings separated by a period (.).',
            }),
          },
          { description: 'Defines an API Role' },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(APIModelsRolePermissionChangeSchema))),
    validator('form', toStandardSchemaV1(Type.Array(APIModelsRolePermissionChangeSchema))),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get all user's in a role",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: "Update a Role's users",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(APIModelsRoleUserChangeSchema))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            Action: Type.Union([Type.Literal('Grant'), Type.Literal('Revoke')], {
              description: 'The action to take with the user',
            }),
            Id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Definitions.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          modifiedAfterTimestamp: Type.Optional(Type.String()),
          includeTranslations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stringText: Type.Optional(Type.String()),
          descriptionText: Type.Optional(Type.String()),
          useFullText: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeDeletedLanguages: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          languageIds: Type.Optional(Type.String()),
          stringIds: Type.Optional(Type.String()),
          matchingTranslationsOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Update StringDefinition objects. Accepts an array of StringDefinition objects. This endpoint will add StringDefinitionChange objects to the database. The DescriptionForTranslator may not be modified after a String is submitted for translation.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              DescriptionForTranslator: Type.String({
                description: 'The description of the string to be translated.',
              }),
              DoNotTranslate: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Id: Type.Optional(
                Type.String({ description: 'The identifier for the string. Read Only.' }),
              ),
              ParameterCount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Timestamp: Type.Optional(
                Type.String({
                  description:
                    'A value indicating the last modification of this string. Read Only.',
                }),
              ),
              Translations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      AuthorId: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      LanguageId: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      State: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Original'),
                            Type.Literal('Requested'),
                            Type.Literal('Processing'),
                            Type.Literal('Processed'),
                            Type.Literal('Validated'),
                            Type.Literal('Invalidated'),
                            Type.Literal('RequestPending'),
                            Type.Literal('CreatePending'),
                          ],
                          { description: 'The state of the translation' },
                        ),
                      ),
                      StringId: Type.Optional(
                        Type.String({ description: 'The id of the string that is translated' }),
                      ),
                      StringValue: Type.String({ description: 'The translated string' }),
                      Timestamp: Type.Optional(
                        Type.String({
                          description:
                            'A value indicating the last modification of this translation. Read Only.',
                        }),
                      ),
                    },
                    { description: 'A translation of a string in a specific language' },
                  ),
                  { description: 'Translations for the string.' },
                ),
              ),
            },
            { description: 'The definition of a string to be translated' },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Create StringDefinition object. The originating translation must be provided. Accepts an array of StringDefinition objects. Returns nothing.',
      tags: ['StringDefinitions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              DescriptionForTranslator: Type.String({
                description: 'The description of the string to be translated.',
              }),
              DoNotTranslate: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Id: Type.Optional(
                Type.String({ description: 'The identifier for the string. Read Only.' }),
              ),
              ParameterCount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Timestamp: Type.Optional(
                Type.String({
                  description:
                    'A value indicating the last modification of this string. Read Only.',
                }),
              ),
              Translations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      AuthorId: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      LanguageId: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      State: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Original'),
                            Type.Literal('Requested'),
                            Type.Literal('Processing'),
                            Type.Literal('Processed'),
                            Type.Literal('Validated'),
                            Type.Literal('Invalidated'),
                            Type.Literal('RequestPending'),
                            Type.Literal('CreatePending'),
                          ],
                          { description: 'The state of the translation' },
                        ),
                      ),
                      StringId: Type.Optional(
                        Type.String({ description: 'The id of the string that is translated' }),
                      ),
                      StringValue: Type.String({ description: 'The translated string' }),
                      Timestamp: Type.Optional(
                        Type.String({
                          description:
                            'A value indicating the last modification of this translation. Read Only.',
                        }),
                      ),
                    },
                    { description: 'A translation of a string in a specific language' },
                  ),
                  { description: 'Translations for the string.' },
                ),
              ),
            },
            { description: 'The definition of a string to be translated' },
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
                toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Definitions.',
      tags: ['StringDefinitions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeTranslations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeDeletedLanguages: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          languageIds: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of Global String Translations.',
      tags: ['StringTranslations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          modifiedAfterTimestamp: Type.Optional(Type.String()),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update corrections to string translations',
      tags: ['StringTranslations'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsStringTranslationSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              AuthorId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              LanguageId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              State: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('Original'),
                    Type.Literal('Requested'),
                    Type.Literal('Processing'),
                    Type.Literal('Processed'),
                    Type.Literal('Validated'),
                    Type.Literal('Invalidated'),
                    Type.Literal('RequestPending'),
                    Type.Literal('CreatePending'),
                  ],
                  { description: 'The state of the translation' },
                ),
              ),
              StringId: Type.Optional(
                Type.String({ description: 'The id of the string that is translated' }),
              ),
              StringValue: Type.String({ description: 'The translated string' }),
              Timestamp: Type.Optional(
                Type.String({
                  description:
                    'A value indicating the last modification of this translation. Read Only.',
                }),
              ),
            },
            { description: 'A translation of a string in a specific language' },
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
                toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a single translation based upon stringId and languageId',
      tags: ['StringTranslations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stringId: Type.String(),
          languageId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a string value or a state for a string translation.',
      tags: ['StringTranslations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stringId: Type.String(),
          languageId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AuthorId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            LanguageId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Original'),
                  Type.Literal('Requested'),
                  Type.Literal('Processing'),
                  Type.Literal('Processed'),
                  Type.Literal('Validated'),
                  Type.Literal('Invalidated'),
                  Type.Literal('RequestPending'),
                  Type.Literal('CreatePending'),
                ],
                { description: 'The state of the translation' },
              ),
            ),
            StringId: Type.Optional(
              Type.String({ description: 'The id of the string that is translated' }),
            ),
            StringValue: Type.String({ description: 'The translated string' }),
            Timestamp: Type.Optional(
              Type.String({
                description:
                  'A value indicating the last modification of this translation. Read Only.',
              }),
            ),
          },
          { description: 'A translation of a string in a specific language' },
        ),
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
                toStandardSchemaV1(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a paged response of TranslationKeys.',
      tags: ['TranslationKeys'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          keyNames: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a translationKey object.',
      tags: ['TranslationKeys'],
    }),
    validator('json', toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            KeyName: Type.String({
              description: 'The key name of the item. One example is tkODX_HWIKM14R01',
            }),
            StringID: Type.String({ description: 'Foreign key to StringDefinitionID' }),
          },
          {
            description:
              'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
          },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get TranslationKey by ID',
      tags: ['TranslationKeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the StringID of the translationKey object.',
      tags: ['TranslationKeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            KeyName: Type.String({
              description: 'The key name of the item. One example is tkODX_HWIKM14R01',
            }),
            StringID: Type.String({ description: 'Foreign key to StringDefinitionID' }),
          },
          {
            description:
              'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
          },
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Create a translation request. Accepts a TranslationRequest object. Returns the Id of the created object. The state of the TranslationRequest must be ‘NotSubmitted’.',
      tags: ['TranslationRequests'],
    }),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ApprovalUserId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CCEmailAddresses: Type.Array(Type.String(), {
              description: 'Additional email addresses to CC on emails pertaining to the request',
            }),
            ChargeToAccount: Type.String({ description: 'The account to charge for the request' }),
            Deadline: Type.String({
              format: 'date-time',
              description:
                'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
            }),
            Id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            LocaleIds: Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { description: 'Locale IDs to which these strings are requested to be translated' },
            ),
            Notes: Type.String({ description: 'Additional notes or comments about the request' }),
            QuestionsUserId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Union(
              [
                Type.Literal('NotSubmitted'),
                Type.Literal('Submitted'),
                Type.Literal('Cancelled'),
                Type.Literal('Completed'),
              ],
              { description: 'The state of the request' },
            ),
            SubmittedBy: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            TranslatorEmail: Type.Optional(
              Type.String({ description: 'The email address for the translator' }),
            ),
            TranslatorName: Type.Optional(
              Type.String({ description: 'The name of the translator' }),
            ),
          },
          { description: 'A request to translate specified strings into specified locales' },
        ),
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
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          Id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a TranslationRequest object by id. Accepts a TranslationRequest object.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          doResendRequest: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ApprovalUserId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CCEmailAddresses: Type.Array(Type.String(), {
              description: 'Additional email addresses to CC on emails pertaining to the request',
            }),
            ChargeToAccount: Type.String({ description: 'The account to charge for the request' }),
            Deadline: Type.String({
              format: 'date-time',
              description:
                'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
            }),
            Id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            LocaleIds: Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { description: 'Locale IDs to which these strings are requested to be translated' },
            ),
            Notes: Type.String({ description: 'Additional notes or comments about the request' }),
            QuestionsUserId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            State: Type.Union(
              [
                Type.Literal('NotSubmitted'),
                Type.Literal('Submitted'),
                Type.Literal('Cancelled'),
                Type.Literal('Completed'),
              ],
              { description: 'The state of the request' },
            ),
            SubmittedBy: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            TranslatorEmail: Type.Optional(
              Type.String({ description: 'The email address for the translator' }),
            ),
            TranslatorName: Type.Optional(
              Type.String({ description: 'The name of the translator' }),
            ),
          },
          { description: 'A request to translate specified strings into specified locales' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationRequests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
    validator('form', toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              ID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.String({
                pattern: '[a-zA-Z0-9]+',
                description: 'The name of this Attribute.',
              }),
              TranslationSetID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
            },
            { description: 'An attribute of a' },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '[a-zA-Z0-9]+',
              description: 'The name of this Attribute.',
            }),
            TranslationSetID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
          },
          { description: 'An attribute of a' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a set of TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          translationRequestID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.Union([
              Type.Literal('OutForProcessing'),
              Type.Literal('Processing'),
              Type.Literal('PendingApproval'),
              Type.Literal('OutForTranslation'),
              Type.Literal('Cancelled'),
              Type.Literal('Completed'),
            ]),
          ),
          stringId: Type.Optional(Type.String()),
          languageId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeAttributes: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ includeAttributes: Type.Optional(Type.String()) })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary:
        'Update a Translation Set. Accepts a TranslationSet object. Only the state property may be updated.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Attributes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.String({
                      pattern: '[a-zA-Z0-9]+',
                      description: 'The name of this Attribute.',
                    }),
                    TranslationSetID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Value: Type.Optional(
                      Type.String({ description: 'The value of this Attribute' }),
                    ),
                  },
                  { description: 'An attribute of a' },
                ),
                { description: 'Attributes of the Translation Set' },
              ),
            ),
            FileIDs: Type.Array(Type.String(), {
              description:
                'IDs for files related to this translation set. For example, the original and processed files',
            }),
            Id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            InDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The date the translation set was returned.',
              }),
            ),
            Notes: Type.Optional(Type.String({ description: 'Notes on the TranslationSet' })),
            OutDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The date the translation set was sent out.',
              }),
            ),
            State: Type.Union(
              [
                Type.Literal('OutForProcessing'),
                Type.Literal('Processing'),
                Type.Literal('PendingApproval'),
                Type.Literal('OutForTranslation'),
                Type.Literal('Cancelled'),
                Type.Literal('Completed'),
              ],
              { description: 'An enum indicating the state of the translation set' },
            ),
            TranslationRequestID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'A set of strings submitted for translation' },
        ),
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a PagedResponse of TranslationSetAttribute objects',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a TranslationSetAttribute object',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.String({
              pattern: '[a-zA-Z0-9]+',
              description: 'The name of this Attribute.',
            }),
            TranslationSetID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
          },
          { description: 'An attribute of a' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              ID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.String({
                pattern: '[a-zA-Z0-9]+',
                description: 'The name of this Attribute.',
              }),
              TranslationSetID: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
            },
            { description: 'An attribute of a' },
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Gets the information needed to translate a string in a translation set',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a PagedResponse of TranslationSetString objects',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['TranslationSets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetStringSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              LanguageID: Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              StringID: Type.String({
                description: 'The Id of the string translation that has been requested',
              }),
              StringValue: Type.Optional(
                Type.String({ description: 'The string value returned from the translator' }),
              ),
              TranslationSetId: Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            },
            {
              description:
                'The resulting translation in a translation set.  is the  to which the string will be translated.',
            },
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
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of current Client Subscriptions.',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.Optional(Type.String()),
          UpdateGroupID: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'DEPRECATED. Set client subscription status for an update group.',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.String(),
          UpdateGroupID: Type.String(),
          Active: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add a subscription',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ClientID: Type.String({
            description: 'Read Only after creation. The client id of the subscriber.',
          }),
          LastCheckin: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'ReadOnly. The timestamp of the last checkin.',
            }),
          ),
          RelationshipID: Type.Optional(
            Type.String({
              description:
                'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
            }),
          ),
          UpdateGroupID: Type.String({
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
                toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a subscription by RelationshipID',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ RelationshipID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Updates a Subscription',
      tags: ['UpdateGroupClientRelationships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ RelationshipID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ClientID: Type.String({
            description: 'Read Only after creation. The client id of the subscriber.',
          }),
          LastCheckin: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'ReadOnly. The timestamp of the last checkin.',
            }),
          ),
          RelationshipID: Type.Optional(
            Type.String({
              description:
                'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
            }),
          ),
          UpdateGroupID: Type.String({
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Update Group Subscriptions',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupID: Type.Optional(Type.String()),
          PackageTypeID: Type.Optional(Type.String()),
          ClientID: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Add an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.String({ description: 'The ClientID.' }),
          Include: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          PackageTypeID: Type.String({
            description: 'The PackageType to set subscription status for',
          }),
          UpdateGroupID: Type.String({
            description: 'The Update Group this subscription is relevant for.',
          }),
          UpdateGroupSubscriptionID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            ClientID: Type.String({ description: 'The ClientID.' }),
            Include: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            PackageTypeID: Type.String({
              description: 'The PackageType to set subscription status for',
            }),
            UpdateGroupID: Type.String({
              description: 'The Update Group this subscription is relevant for.',
            }),
            UpdateGroupSubscriptionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'No Documentation Found.',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            ClientID: Type.String({ description: 'The ClientID.' }),
            Include: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            PackageTypeID: Type.String({
              description: 'The PackageType to set subscription status for',
            }),
            UpdateGroupID: Type.String({
              description: 'The Update Group this subscription is relevant for.',
            }),
            UpdateGroupSubscriptionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupSubscriptionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupSubscriptionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.String({ description: 'The ClientID.' }),
          Include: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          PackageTypeID: Type.String({
            description: 'The PackageType to set subscription status for',
          }),
          UpdateGroupID: Type.String({
            description: 'The Update Group this subscription is relevant for.',
          }),
          UpdateGroupSubscriptionID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Update Group Subscription',
      tags: ['UpdateGroupSubscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UpdateGroupSubscriptionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary:
        'Add a new Update Group.  The report field is a string that has a dot based request for a specific piece of submitted data.',
      tags: ['UpdateGroups'],
    }),
    validator('json', toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.String({ description: 'The description of the update group' }),
          ID: Type.Optional(Type.String()),
          InventoryFrequency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          InventoryPackage: Type.Optional(
            Type.String({ description: 'The Package ID of the package used for inventory' }),
          ),
          LocalizedDescription: Type.Optional(
            Type.String({
              description:
                'Optional. The StringID used to localize the description of the update group',
            }),
          ),
          LocalizedName: Type.Optional(
            Type.String({
              description: 'Optional. The StringID used to localize the name of the update group',
            }),
          ),
          Priority: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ReportField: Type.Optional(
            Type.String({
              description:
                'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            }),
          ),
          UpdateType: Type.String({ description: 'The update type name' }),
          ValidatingField: Type.Optional(
            Type.String({
              description:
                'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            }),
          ),
          ValueToValidate: Type.Optional(
            Type.String({ description: 'The value to validate the ValidationField against.' }),
          ),
          Version: Type.Optional(
            Type.String({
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a specific Update Group by ID.',
      tags: ['UpdateGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Modify an Update Group.',
      tags: ['UpdateGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.String({ description: 'The description of the update group' }),
          ID: Type.Optional(Type.String()),
          InventoryFrequency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          InventoryPackage: Type.Optional(
            Type.String({ description: 'The Package ID of the package used for inventory' }),
          ),
          LocalizedDescription: Type.Optional(
            Type.String({
              description:
                'Optional. The StringID used to localize the description of the update group',
            }),
          ),
          LocalizedName: Type.Optional(
            Type.String({
              description: 'Optional. The StringID used to localize the name of the update group',
            }),
          ),
          Priority: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ReportField: Type.Optional(
            Type.String({
              description:
                'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            }),
          ),
          UpdateType: Type.String({ description: 'The update type name' }),
          ValidatingField: Type.Optional(
            Type.String({
              description:
                'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
            }),
          ),
          ValueToValidate: Type.Optional(
            Type.String({ description: 'The value to validate the ValidationField against.' }),
          ),
          Version: Type.Optional(
            Type.String({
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Update Group.',
      tags: ['UpdateGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a list of bundles for UpdateGroup.',
      tags: ['UpdateGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          IncludeInactive: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Add an updateGroup that a user can see.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Deletes an update group a user could see.',
      tags: ['UpdateGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Checks the Client ID into the Update System.',
      tags: ['UpdateSystem'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClientID: Type.String(),
          Preview: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          RunAllInventories: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get UserContentDefinitions',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contentDefinitionID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a UserContentDefinition',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            UserContentDefinitionID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            UserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            description:
              'Relationship indicating that a User can manage submissions for the Content',
          },
        ),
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
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a UserContentDefinition by ID',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userContentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a UserContentDefinition',
      tags: ['UserContentDefinitions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userContentDefinitionID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          username: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          hasRole: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(APIModelsUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ChangePassword: Type.Optional(
            Type.String({
              description:
                "Never Returned.  When changing a user's password, this field must contain the new password.",
            }),
          ),
          Email: Type.Optional(Type.String({ description: "The user's email address" })),
          Name: Type.Optional(Type.String({ description: "The user's name" })),
          Password: Type.Optional(
            Type.String({
              description:
                "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            }),
          ),
          UserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Username: Type.Optional(
            Type.String({ description: 'The username used for authentication' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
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
    validator('json', toStandardSchemaV1(APIModelsUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ChangePassword: Type.Optional(
            Type.String({
              description:
                "Never Returned.  When changing a user's password, this field must contain the new password.",
            }),
          ),
          Email: Type.Optional(Type.String({ description: "The user's email address" })),
          Name: Type.Optional(Type.String({ description: "The user's name" })),
          Password: Type.Optional(
            Type.String({
              description:
                "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            }),
          ),
          UserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Username: Type.Optional(
            Type.String({ description: 'The username used for authentication' }),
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
                toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's permissions",
      tags: ['UserPermissions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Permission: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Gets the current user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Role: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a specific user',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(APIModelsUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ChangePassword: Type.Optional(
            Type.String({
              description:
                "Never Returned.  When changing a user's password, this field must contain the new password.",
            }),
          ),
          Email: Type.Optional(Type.String({ description: "The user's email address" })),
          Name: Type.Optional(Type.String({ description: "The user's name" })),
          Password: Type.Optional(
            Type.String({
              description:
                "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
            }),
          ),
          UserID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Username: Type.Optional(
            Type.String({ description: 'The username used for authentication' }),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's permissions",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Permission: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get a user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Role: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: "Update a user's roles",
      tags: ['UserPermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(APIModelsUserRoleChangeSchema))),
    validator('form', toStandardSchemaV1(Type.Array(APIModelsUserRoleChangeSchema))),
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
                toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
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
      toStandardSchemaV1(
        Type.Object({
          VoucherCode: Type.Optional(Type.String()),
          ChangedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          ChangedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          Type: Type.Optional(
            Type.Union([
              Type.Literal('Commercial'),
              Type.Literal('Internal'),
              Type.Literal('Temporary'),
              Type.Literal('RightToRepair'),
            ]),
          ),
          DealerCode: Type.Optional(Type.String()),
          LicenseTo: Type.Optional(Type.String()),
          Purpose: Type.Optional(Type.String()),
          OrderNumber: Type.Optional(Type.String()),
          Email: Type.Optional(Type.String()),
          ModifiedBy: Type.Optional(Type.String()),
          CreatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          CreatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          PunchedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          PunchedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          Punched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ExpirationAfter: Type.Optional(Type.String({ format: 'date-time' })),
          ExpirationBefore: Type.Optional(Type.String({ format: 'date-time' })),
          Deleted: Type.Optional(
            Type.Union([Type.Literal('NotDeleted'), Type.Literal('Deleted'), Type.Literal('All')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a voucher',
      tags: ['Vouchers'],
    }),
    validator('json', toStandardSchemaV1(DealerDBModelsVoucherSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CreatedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read-Only. The date the voucher was created.',
              }),
            ),
            DealerCode: Type.Optional(
              Type.String({
                description:
                  'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
              }),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Email: Type.Optional(Type.String({ description: 'Required for internal vouchers.' })),
            ExpirationDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
              }),
            ),
            LicenseTo: Type.Optional(
              Type.String({ description: 'Required for Internal Vouchers' }),
            ),
            ModifiedBy: Type.Optional(
              Type.String({
                description: 'Read-Only. The user that made the last modification to the voucher.',
              }),
            ),
            OrderNumber: Type.Optional(
              Type.String({
                description:
                  'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
              }),
            ),
            Punched: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            PunchedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read-Only. The date the voucher was punched.',
              }),
            ),
            Purpose: Type.Optional(
              Type.String({
                description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
              }),
            ),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Commercial'),
                  Type.Literal('Internal'),
                  Type.Literal('Temporary'),
                  Type.Literal('RightToRepair'),
                ],
                { description: 'The type of voucher. Commercial is the default if not specified.' },
              ),
            ),
            VoucherCode: Type.Optional(Type.String({ description: 'The voucher code.' })),
          },
          { description: 'A voucher for EDT activation' },
        ),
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
              schema: resolver(toStandardSchemaV1(DealerDBModelsVoucherSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DealerDBModelsVoucherSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DealerDBModelsVoucherSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DealerDBModelsVoucherSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a voucher',
      tags: ['Vouchers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ VoucherCode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Deleted: Type.Optional(
            Type.Union([Type.Literal('NotDeleted'), Type.Literal('Deleted'), Type.Literal('All')]),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ VoucherCode: Type.String() }))),
    validator('json', toStandardSchemaV1(DealerDBModelsVoucherSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CreatedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read-Only. The date the voucher was created.',
              }),
            ),
            DealerCode: Type.Optional(
              Type.String({
                description:
                  'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
              }),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Email: Type.Optional(Type.String({ description: 'Required for internal vouchers.' })),
            ExpirationDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
              }),
            ),
            LicenseTo: Type.Optional(
              Type.String({ description: 'Required for Internal Vouchers' }),
            ),
            ModifiedBy: Type.Optional(
              Type.String({
                description: 'Read-Only. The user that made the last modification to the voucher.',
              }),
            ),
            OrderNumber: Type.Optional(
              Type.String({
                description:
                  'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
              }),
            ),
            Punched: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            PunchedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read-Only. The date the voucher was punched.',
              }),
            ),
            Purpose: Type.Optional(
              Type.String({
                description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
              }),
            ),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Commercial'),
                  Type.Literal('Internal'),
                  Type.Literal('Temporary'),
                  Type.Literal('RightToRepair'),
                ],
                { description: 'The type of voucher. Commercial is the default if not specified.' },
              ),
            ),
            VoucherCode: Type.Optional(Type.String({ description: 'The voucher code.' })),
          },
          { description: 'A voucher for EDT activation' },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ VoucherCode: Type.String() }))),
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
                toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get a voucher's history.",
      tags: ['Vouchers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ VoucherCode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivitySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivitySchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Activities',
      tags: ['Activities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          isIncludeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create an Activity',
      tags: ['Activities'],
    }),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivityID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Name: Type.Optional(Type.String({ description: 'The name of the activity' })),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterSchema, {
                description: 'The parameters for this activity',
                readOnly: true,
              }),
            ),
            Steps: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ActivityStepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ImplementationID: Type.Optional(
                      Type.String({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepName: Type.Optional(Type.String({ description: 'The name of the step' })),
                    UseConfig: Type.Optional(
                      Type.String({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  },
                  { description: 'A DTO for an IActivityStep' },
                ),
                { description: 'The steps which are performed for this activity', readOnly: true },
              ),
            ),
          },
          { description: 'A DTO for an IActivity' },
        ),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an Activity by ID',
      tags: ['Activities'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isIncludeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOActivitySchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivityID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Name: Type.Optional(Type.String({ description: 'The name of the activity' })),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterSchema, {
                description: 'The parameters for this activity',
                readOnly: true,
              }),
            ),
            Steps: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ActivityStepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ImplementationID: Type.Optional(
                      Type.String({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepName: Type.Optional(Type.String({ description: 'The name of the step' })),
                    UseConfig: Type.Optional(
                      Type.String({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  },
                  { description: 'A DTO for an IActivityStep' },
                ),
                { description: 'The steps which are performed for this activity', readOnly: true },
              ),
            ),
          },
          { description: 'A DTO for an IActivity' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Mark the delete flag for the Activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get ActivityRuns',
      tags: ['ActivityRuns'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('Ready'),
              Type.Literal('InProgress'),
              Type.Literal('Succeeded'),
              Type.Literal('Cancelled'),
              Type.Literal('Failed'),
            ]),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get an ActivityRun by ID',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivityRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            EndDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The UTC date and time when the activity completed',
              }),
            ),
            JobActivityID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            JobRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterValueSchema, {
                description:
                  'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                readOnly: true,
              }),
            ),
            StartDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The UTC date and time when the activity started',
              }),
            ),
            Status: Type.Object(
              {
                CurrentStep: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Ready'),
                      Type.Literal('InProgress'),
                      Type.Literal('Succeeded'),
                      Type.Literal('Cancelled'),
                      Type.Literal('Failed'),
                    ],
                    { description: 'The status of the ActivityRun' },
                  ),
                ),
                StepProgress: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                StepStatus: Type.Optional(
                  Type.String({ description: 'The status text from the currently executing step' }),
                ),
              },
              { description: 'A DTO for an IActivityRunStatus' },
            ),
            Steps: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ActivityStepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ImplementationID: Type.Optional(
                      Type.String({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepName: Type.Optional(Type.String({ description: 'The name of the step' })),
                    UseConfig: Type.Optional(
                      Type.String({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  },
                  { description: 'A DTO for an IActivityStep' },
                ),
                {
                  description:
                    'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                  readOnly: true,
                },
              ),
            ),
          },
          { description: 'A DTO for an IActivityRun' },
        ),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get the ActivityRunStatus of an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the ActivityRunStatus of an ActivityRun',
      tags: ['ActivityRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activityRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CurrentStep: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Ready'),
                  Type.Literal('InProgress'),
                  Type.Literal('Succeeded'),
                  Type.Literal('Cancelled'),
                  Type.Literal('Failed'),
                ],
                { description: 'The status of the ActivityRun' },
              ),
            ),
            StepProgress: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            StepStatus: Type.Optional(
              Type.String({ description: 'The status text from the currently executing step' }),
            ),
          },
          { description: 'A DTO for an IActivityRunStatus' },
        ),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOAgentSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOAgentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agents',
      tags: ['Agents'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create an Agent',
      tags: ['Agents'],
    }),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AgentID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            KeepAliveInterval: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            MachineName: Type.String({
              description: 'The machine name of the computer the agent is running on',
            }),
            Status: Type.Object(
              {
                LastStatusUpdate: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'ReadOnly. The UTC date and time of the last status update',
                  }),
                ),
                Online: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              },
              { description: 'A DTO for an IAgentStatus' },
            ),
            StepConfigurations: Type.Optional(
              Type.Array(BuildSystemSharedDTOStepConfigurationSchema, {
                description: "The agent's step configurations",
                readOnly: true,
              }),
            ),
            UserID: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { description: 'A DTO for an IAgent' },
        ),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOAgentSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AgentID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            KeepAliveInterval: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            MachineName: Type.String({
              description: 'The machine name of the computer the agent is running on',
            }),
            Status: Type.Object(
              {
                LastStatusUpdate: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'ReadOnly. The UTC date and time of the last status update',
                  }),
                ),
                Online: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              },
              { description: 'A DTO for an IAgentStatus' },
            ),
            StepConfigurations: Type.Optional(
              Type.Array(BuildSystemSharedDTOStepConfigurationSchema, {
                description: "The agent's step configurations",
                readOnly: true,
              }),
            ),
            UserID: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { description: 'A DTO for an IAgent' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: "Get an Agent's ActivityRun",
      tags: ['Agents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update the ActivityRun assigned to the Agent.',
      tags: ['Agents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivityRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            EndDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The UTC date and time when the activity completed',
              }),
            ),
            JobActivityID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            JobRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterValueSchema, {
                description:
                  'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                readOnly: true,
              }),
            ),
            StartDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Read Only. The UTC date and time when the activity started',
              }),
            ),
            Status: Type.Object(
              {
                CurrentStep: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Ready'),
                      Type.Literal('InProgress'),
                      Type.Literal('Succeeded'),
                      Type.Literal('Cancelled'),
                      Type.Literal('Failed'),
                    ],
                    { description: 'The status of the ActivityRun' },
                  ),
                ),
                StepProgress: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                StepStatus: Type.Optional(
                  Type.String({ description: 'The status text from the currently executing step' }),
                ),
              },
              { description: 'A DTO for an IActivityRunStatus' },
            ),
            Steps: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ActivityStepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ImplementationID: Type.Optional(
                      Type.String({
                        description:
                          'The implementation id which is used to look up the step implementation',
                      }),
                    ),
                    ParameterMappings: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                        description:
                          'The mapping of values from a source to be used for the step parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    StepName: Type.Optional(Type.String({ description: 'The name of the step' })),
                    UseConfig: Type.Optional(
                      Type.String({
                        description:
                          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                      }),
                    ),
                  },
                  { description: 'A DTO for an IActivityStep' },
                ),
                {
                  description:
                    'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                  readOnly: true,
                },
              ),
            ),
          },
          { description: 'A DTO for an IActivityRun' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update an Agent',
      tags: ['Agents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOAgentStatusSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            LastStatusUpdate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'ReadOnly. The UTC date and time of the last status update',
              }),
            ),
            Online: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          },
          { description: 'A DTO for an IAgentStatus' },
        ),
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
                toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobRunSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobRunSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get JobRuns',
      tags: ['JobRuns'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeActivityRunDetails: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a JobRun',
      tags: ['JobRuns'],
    }),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivityRuns: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityRunID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    EndDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Read Only. The UTC date and time when the activity completed',
                      }),
                    ),
                    JobActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    JobRunID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Parameters: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterValueSchema, {
                        description:
                          'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                        readOnly: true,
                      }),
                    ),
                    StartDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Read Only. The UTC date and time when the activity started',
                      }),
                    ),
                    Status: Type.Object(
                      {
                        CurrentStep: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        Status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('Ready'),
                              Type.Literal('InProgress'),
                              Type.Literal('Succeeded'),
                              Type.Literal('Cancelled'),
                              Type.Literal('Failed'),
                            ],
                            { description: 'The status of the ActivityRun' },
                          ),
                        ),
                        StepProgress: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        StepStatus: Type.Optional(
                          Type.String({
                            description: 'The status text from the currently executing step',
                          }),
                        ),
                      },
                      { description: 'A DTO for an IActivityRunStatus' },
                    ),
                    Steps: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            ActivityID: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            ActivityStepID: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            ImplementationID: Type.Optional(
                              Type.String({
                                description:
                                  'The implementation id which is used to look up the step implementation',
                              }),
                            ),
                            ParameterMappings: Type.Optional(
                              Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                                description:
                                  'The mapping of values from a source to be used for the step parameters',
                                readOnly: true,
                              }),
                            ),
                            RunOrder: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            StepID: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            StepName: Type.Optional(
                              Type.String({ description: 'The name of the step' }),
                            ),
                            UseConfig: Type.Optional(
                              Type.String({
                                description:
                                  'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                              }),
                            ),
                          },
                          { description: 'A DTO for an IActivityStep' },
                        ),
                        {
                          description:
                            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                          readOnly: true,
                        },
                      ),
                    ),
                  },
                  { description: 'A DTO for an IActivityRun' },
                ),
                { description: 'The activity runs belonging to this JobRun', readOnly: true },
              ),
            ),
            EndDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'The UTC date and time when the job completed',
              }),
            ),
            JobID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            JobRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterValueSchema, {
                description: 'The parameters used for this run of the job',
                readOnly: true,
              }),
            ),
            StartDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'The UTC date and time when the job started',
              }),
            ),
            Status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Ready'),
                  Type.Literal('InProgress'),
                  Type.Literal('Succeeded'),
                  Type.Literal('Cancelled'),
                  Type.Literal('Failed'),
                ],
                { description: 'The status of this JobRun' },
              ),
            ),
          },
          { description: 'A DTO for an IJobRun' },
        ),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a JobRun by ID',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeActivityRunDetails: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a JobRun',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivityRuns: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityRunID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    EndDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Read Only. The UTC date and time when the activity completed',
                      }),
                    ),
                    JobActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    JobRunID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Parameters: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterValueSchema, {
                        description:
                          'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
                        readOnly: true,
                      }),
                    ),
                    StartDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Read Only. The UTC date and time when the activity started',
                      }),
                    ),
                    Status: Type.Object(
                      {
                        CurrentStep: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        Status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('Ready'),
                              Type.Literal('InProgress'),
                              Type.Literal('Succeeded'),
                              Type.Literal('Cancelled'),
                              Type.Literal('Failed'),
                            ],
                            { description: 'The status of the ActivityRun' },
                          ),
                        ),
                        StepProgress: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        StepStatus: Type.Optional(
                          Type.String({
                            description: 'The status text from the currently executing step',
                          }),
                        ),
                      },
                      { description: 'A DTO for an IActivityRunStatus' },
                    ),
                    Steps: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            ActivityID: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            ActivityStepID: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            ImplementationID: Type.Optional(
                              Type.String({
                                description:
                                  'The implementation id which is used to look up the step implementation',
                              }),
                            ),
                            ParameterMappings: Type.Optional(
                              Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                                description:
                                  'The mapping of values from a source to be used for the step parameters',
                                readOnly: true,
                              }),
                            ),
                            RunOrder: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            StepID: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            StepName: Type.Optional(
                              Type.String({ description: 'The name of the step' }),
                            ),
                            UseConfig: Type.Optional(
                              Type.String({
                                description:
                                  'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
                              }),
                            ),
                          },
                          { description: 'A DTO for an IActivityStep' },
                        ),
                        {
                          description:
                            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
                          readOnly: true,
                        },
                      ),
                    ),
                  },
                  { description: 'A DTO for an IActivityRun' },
                ),
                { description: 'The activity runs belonging to this JobRun', readOnly: true },
              ),
            ),
            EndDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'The UTC date and time when the job completed',
              }),
            ),
            JobID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            JobRunID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterValueSchema, {
                description: 'The parameters used for this run of the job',
                readOnly: true,
              }),
            ),
            StartDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'The UTC date and time when the job started',
              }),
            ),
            Status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Ready'),
                  Type.Literal('InProgress'),
                  Type.Literal('Succeeded'),
                  Type.Literal('Cancelled'),
                  Type.Literal('Failed'),
                ],
                { description: 'The status of this JobRun' },
              ),
            ),
          },
          { description: 'A DTO for an IJobRun' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Delete a JobRun',
      tags: ['JobRuns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobRunID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Jobs',
      tags: ['Jobs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          isIncludeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Job',
      tags: ['Jobs'],
    }),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Activities: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    JobActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    JobID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ParameterMappings: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                        description:
                          'The mapping of values from a source to be used for the activity parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  },
                  { description: 'A DTO for an IJobActivity' },
                ),
                { description: 'The activities which are performed for the job', readOnly: true },
              ),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            JobID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.Optional(Type.String({ description: 'The name of the job' })),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterSchema, {
                description: 'The parameters for the job',
                readOnly: true,
              }),
            ),
          },
          { description: 'A DTO for an IJob' },
        ),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOJobSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Job by ID',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isIncludeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Job',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOJobSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Activities: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    JobActivityID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    JobID: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ParameterMappings: Type.Optional(
                      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
                        description:
                          'The mapping of values from a source to be used for the activity parameters',
                        readOnly: true,
                      }),
                    ),
                    RunOrder: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  },
                  { description: 'A DTO for an IJobActivity' },
                ),
                { description: 'The activities which are performed for the job', readOnly: true },
              ),
            ),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            JobID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Name: Type.Optional(Type.String({ description: 'The name of the job' })),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterSchema, {
                description: 'The parameters for the job',
                readOnly: true,
              }),
            ),
          },
          { description: 'A DTO for an IJob' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Mark the delete flag for the Job',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOStepSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOStepSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get Steps',
      tags: ['Steps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Create a Step',
      tags: ['Steps'],
    }),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ConfigRequired: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Description: Type.Optional(
              Type.String({ description: 'A description of the step to be presented to a user' }),
            ),
            ImplementationID: Type.String({
              description:
                'The implementation ID used to lookup the step implementation when it is executed',
            }),
            Name: Type.String({ description: 'The name of the step' }),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterSchema, {
                description: 'The parameters for this step',
                readOnly: true,
              }),
            ),
            StepID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'Step' },
        ),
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
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOStepSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BuildSystemSharedDTOStepSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) },
          },
          description: 'API Error Response',
        },
      },
      summary: 'Get a Step by ID',
      tags: ['Steps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stepID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isIncludeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(APIModelsApiErrorSchema)) } },
          description: 'API Error Response',
        },
      },
      summary: 'Update a Step',
      tags: ['Steps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stepID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BuildSystemSharedDTOStepSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ConfigRequired: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Deleted: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Description: Type.Optional(
              Type.String({ description: 'A description of the step to be presented to a user' }),
            ),
            ImplementationID: Type.String({
              description:
                'The implementation ID used to lookup the step implementation when it is executed',
            }),
            Name: Type.String({ description: 'The name of the step' }),
            Parameters: Type.Optional(
              Type.Array(BuildSystemSharedDTOParameterSchema, {
                description: 'The parameters for this step',
                readOnly: true,
              }),
            ),
            StepID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'Step' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
