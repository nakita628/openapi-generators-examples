import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AGCOPowerServicesModelsECUSchema,
  AGCOPowerServicesModelsUserStatusSchema,
  APIModelsCredentialsSchema,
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
  AuthorizationCodesSharedModelsAuthorizationCodeSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  AuthorizationCodesSharedModelsCategorySchema,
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
  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ContentSubmissionSharedBusinessEntitiesReleaseSchema,
  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  DealerDBModelsEDTLiteRegistrationSchema,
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
  GlobalResourcesSharedModelsTranslationSetStringSchema,
  OASSupportSharedModelsTranslationKeySchema,
  UpdateSystemModelsAttributeValueSchema,
  UpdateSystemModelsBundleSchema,
  UpdateSystemModelsClientSchema,
  UpdateSystemModelsPackageSchema,
  UpdateSystemModelsPackageReportSchema,
  UpdateSystemModelsPackageTypeSchema,
  UpdateSystemModelsPackageTypeIDtoBundleSchema,
  UpdateSystemModelsPriorityPackageSchema,
  UpdateSystemModelsUpdateGroupSchema,
  UpdateSystemModelsUpdateGroupClientRelationshipSchema,
  UpdateSystemModelsUpdateGroupSubscriptionSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v2/AftermarketServices/Certificates', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/AftermarketServices/ECUs/:serialNumber',
    sValidator('param', v.object({ serialNumber: v.string() })),
    sValidator('query', v.object({ EDTInstanceId: v.string() })),
    sValidator('json', AGCOPowerServicesModelsECUSchema),
    sValidator('form', AGCOPowerServicesModelsECUSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    sValidator('param', v.object({ serialNumber: v.string() })),
    sValidator('query', v.object({ EDTInstanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    sValidator('param', v.object({ serialNumber: v.string() })),
    sValidator('query', v.object({ EDTInstanceId: v.string() })),
    sValidator('json', v.array(v.string())),
    sValidator(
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
    sValidator('param', v.object({ serialNumber: v.string() })),
    sValidator('query', v.object({ EDTInstanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/AftermarketServices/Hello', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/AftermarketServices/UserStatuses',
    sValidator('query', v.object({ voucherCode: v.string(), dealerCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/UserStatuses',
    sValidator('json', AGCOPowerServicesModelsUserStatusSchema),
    sValidator('form', AGCOPowerServicesModelsUserStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthenticatedUsers/:UserID/Tokens',
    sValidator(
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
    sValidator('json', APIModelsTokenOptionsSchema),
    sValidator('form', APIModelsTokenOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Authentication',
    sValidator('json', APIModelsCredentialsSchema),
    sValidator('form', APIModelsCredentialsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/Authentication/IsAlive', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/Authentication/RequestPasswordReset',
    sValidator('json', APIModelsPasswordResetRequestSchema),
    sValidator('form', APIModelsPasswordResetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/Authentication/ResetPasword',
    sValidator('json', APIModelsPasswordResetSchema),
    sValidator('form', APIModelsPasswordResetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCategories',
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsCategorySchema),
    sValidator('form', AuthorizationCodesSharedModelsCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCategories/Users',
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AuthorizationCodesSharedModelsCategorySchema),
    sValidator('form', AuthorizationCodesSharedModelsCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    sValidator(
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
    sValidator('param', v.object({ ID: v.string(), categoryID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    sValidator('param', v.object({ ID: v.string(), categoryID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes',
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
    sValidator(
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
  .get('/api/v2/Brands', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Bundles',
    sValidator(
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
    sValidator('json', UpdateSystemModelsBundleSchema),
    sValidator(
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
  .get('/api/v2/Bundles/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Bundles/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', UpdateSystemModelsBundleSchema),
    sValidator(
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
  .delete('/api/v2/Bundles/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Clients',
    sValidator(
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
    sValidator('param', v.object({ ClientID: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ ClientID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports',
    sValidator('param', v.object({ ClientID: v.string() })),
    sValidator('json', UpdateSystemModelsPackageReportSchema),
    sValidator(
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
    sValidator('param', v.object({ ClientID: v.string() })),
    sValidator('json', v.array(UpdateSystemModelsPackageReportSchema)),
    sValidator(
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
  .get('/api/v2/Clients/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Clients/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', UpdateSystemModelsClientSchema),
    sValidator('form', UpdateSystemModelsClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ID/AvailableUpdateGroupSubscriptions',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ includeAttributes: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ includeAttributes: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ DealerCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Files',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    sValidator(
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
  .get('/api/v2/Files/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Files/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    sValidator(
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
  .delete('/api/v2/Files/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Files/:ID/FileContents',
    sValidator('param', v.object({ ID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Files/:ID/FileContents',
    sValidator('param', v.object({ ID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImageCategories',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    sValidator('form', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImageCategories/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImages',
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    sValidator(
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
  .get('/api/v2/GlobalImages/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/GlobalImages/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    sValidator(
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
  .delete('/api/v2/GlobalImages/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/GlobalImages/:ID/ImageContents',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsLanguageSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsLanguageSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', DealerDBModelsLicenseActivationCreateSchema),
    sValidator('form', DealerDBModelsLicenseActivationCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/LicenseActivations/RegisterEDTLite',
    sValidator('json', DealerDBModelsEDTLiteRegistrationSchema),
    sValidator('form', DealerDBModelsEDTLiteRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/LicenseActivations/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', DealerDBModelsLicenseActivationUpdateSchema),
    sValidator('form', DealerDBModelsLicenseActivationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/LicenseActivations/:ID/Confirm',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', DealerDBModelsLicenseActivationConfirmSchema),
    sValidator('form', DealerDBModelsLicenseActivationConfirmSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Licenses',
    sValidator(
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
  .get('/api/v2/Licenses/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Logs',
    sValidator(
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
  .post('/api/v2/Logs', sValidator('query', v.object({ Message: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/Logs/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/Notifications',
    sValidator('json', APIModelsNotificationSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeSchema),
    sValidator(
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
  .get('/api/v2/PackageTypes/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/PackageTypes/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', UpdateSystemModelsPackageTypeSchema),
    sValidator(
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
  .delete('/api/v2/PackageTypes/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/PackageTypes/:id/Users/:userID',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    sValidator(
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
    sValidator('query', v.object({ BundleID: v.string(), PackageTypeID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Packages',
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageSchema),
    sValidator(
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
  .get('/api/v2/Packages/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Packages/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', UpdateSystemModelsPackageSchema),
    sValidator(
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
  .delete('/api/v2/Packages/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Permissions',
    sValidator(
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
    sValidator('json', APIModelsPermissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsPermissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPriorityPackageSchema),
    sValidator(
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
  .get('/api/v2/PriorityPackages/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/PriorityPackages/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Releases',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.object({ ClientID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/CurrentPackagesInUpdateGroup',
    sValidator(
      'query',
      v.object({
        ID: v.string(),
        SubscriptionTypeFilter: v.optional(v.picklist(['RequiredOnly', 'Default', 'All'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/Reporting/GetClient', sValidator('query', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Reporting/GetSubscriptions',
    sValidator(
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
    sValidator('query', v.object({ PackageID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/RegisteredClients',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsRoleSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsRoleSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(APIModelsRolePermissionChangeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(APIModelsRoleUserChangeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    sValidator(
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
    sValidator('json', v.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    sValidator(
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
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(GlobalResourcesSharedModelsStringTranslationSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsStringTranslationSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', OASSupportSharedModelsTranslationKeySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', OASSupportSharedModelsTranslationKeySchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(v.string())),
    sValidator(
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
    sValidator('json', v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ includeAttributes: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSets/:ID',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationSetSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(GlobalResourcesSharedModelsTranslationSetStringSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    sValidator(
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
    sValidator('param', v.object({ RelationshipID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    sValidator('param', v.object({ RelationshipID: v.string() })),
    sValidator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    sValidator(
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
    sValidator('json', v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    sValidator(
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
    sValidator('json', v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSchema),
    sValidator(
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
  .get('/api/v2/UpdateGroups/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/UpdateGroups/:ID',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator('json', UpdateSystemModelsUpdateGroupSchema),
    sValidator(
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
  .delete('/api/v2/UpdateGroups/:ID', sValidator('param', v.object({ ID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/UpdateGroups/:ID/Bundles',
    sValidator('param', v.object({ ID: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
  .get('/api/v2/Users/Current', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Users/Current',
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.array(APIModelsUserRoleChangeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', DealerDBModelsVoucherSchema),
    sValidator(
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
    sValidator('param', v.object({ VoucherCode: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ Deleted: v.picklist(['NotDeleted', 'Deleted', 'All']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Vouchers/:VoucherCode',
    sValidator('param', v.object({ VoucherCode: v.string() })),
    sValidator('json', DealerDBModelsVoucherSchema),
    sValidator(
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
    sValidator('param', v.object({ VoucherCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode/VoucherHistory',
    sValidator('param', v.object({ VoucherCode: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivitySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivitySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivityRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivityRunStatusSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentSchema),
    sValidator(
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
  .get('/api/v2/agents/Current', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/agents/Current/ActivityRun', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/agents/:agentID',
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivityRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentStatusSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOStepSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOStepSchema),
    sValidator(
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
