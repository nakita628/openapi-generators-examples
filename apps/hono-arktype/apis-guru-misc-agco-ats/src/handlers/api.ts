import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ serialNumber: 'string' })),
    sValidator('query', type({ EDTInstanceId: 'string' })),
    sValidator('json', AGCOPowerServicesModelsECUSchema),
    sValidator('form', AGCOPowerServicesModelsECUSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    sValidator('param', type({ serialNumber: 'string' })),
    sValidator('query', type({ EDTInstanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    sValidator('param', type({ serialNumber: 'string' })),
    sValidator('query', type({ EDTInstanceId: 'string' })),
    sValidator('json', type('string[]')),
    sValidator(
      'form',
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/ProductionData',
    sValidator('param', type({ serialNumber: 'string' })),
    sValidator('query', type({ EDTInstanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/AftermarketServices/Hello', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/AftermarketServices/UserStatuses',
    sValidator('query', type({ voucherCode: 'string', dealerCode: 'string' })),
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
      type({
        UserID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    sValidator('json', AuthorizationCodesSharedModelsCategorySchema),
    sValidator('form', AuthorizationCodesSharedModelsCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCategories/Users',
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AuthorizationCodesSharedModelsCategorySchema),
    sValidator('form', AuthorizationCodesSharedModelsCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    sValidator(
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
    sValidator('param', type({ ID: 'string', categoryID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    sValidator('param', type({ ID: 'string', categoryID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes',
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
    sValidator(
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
  .get('/api/v2/Brands', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Bundles',
    sValidator(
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
    sValidator('json', UpdateSystemModelsBundleSchema),
    sValidator(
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
  .get('/api/v2/Bundles/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Bundles/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', UpdateSystemModelsBundleSchema),
    sValidator(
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
  .delete('/api/v2/Bundles/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Clients',
    sValidator(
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
    sValidator('param', type({ ClientID: 'string' })),
    sValidator(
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
    sValidator('param', type({ ClientID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports',
    sValidator('param', type({ ClientID: 'string' })),
    sValidator('json', UpdateSystemModelsPackageReportSchema),
    sValidator(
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
    sValidator('param', type({ ClientID: 'string' })),
    sValidator('json', type(UpdateSystemModelsPackageReportSchema).array()),
    sValidator(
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
  .get('/api/v2/Clients/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Clients/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', UpdateSystemModelsClientSchema),
    sValidator('form', UpdateSystemModelsClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ID/AvailableUpdateGroupSubscriptions',
    sValidator('param', type({ ID: 'string' })),
    sValidator(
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
    sValidator('param', type({ ID: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', type({ 'includeAttributes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', type({ 'includeAttributes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ DealerCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Files',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    sValidator(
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
  .get('/api/v2/Files/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Files/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    sValidator(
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
  .delete('/api/v2/Files/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/Files/:ID/FileContents', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/api/v2/Files/:ID/FileContents', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/GlobalImageCategories',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    sValidator('form', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/GlobalImageCategories/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/GlobalImages',
    sValidator(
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
    sValidator(
      'query',
      type({
        'overridePublisherOrDate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    sValidator(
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
  .get('/api/v2/GlobalImages/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/GlobalImages/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator(
      'query',
      type({
        'overridePublisherOrDate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    sValidator(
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
  .delete('/api/v2/GlobalImages/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/GlobalImages/:ID/ImageContents',
    sValidator('param', type({ ID: 'string' })),
    sValidator(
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
    sValidator('param', type({ ID: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsLanguageSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsLanguageSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', DealerDBModelsLicenseActivationUpdateSchema),
    sValidator('form', DealerDBModelsLicenseActivationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/LicenseActivations/:ID/Confirm',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', DealerDBModelsLicenseActivationConfirmSchema),
    sValidator('form', DealerDBModelsLicenseActivationConfirmSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Licenses',
    sValidator(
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
  .get('/api/v2/Licenses/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Logs',
    sValidator(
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
  .post('/api/v2/Logs', sValidator('query', type({ Message: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/Logs/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/Notifications',
    sValidator('json', APIModelsNotificationSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeSchema),
    sValidator(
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
  .get('/api/v2/PackageTypes/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/PackageTypes/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', UpdateSystemModelsPackageTypeSchema),
    sValidator(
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
  .delete('/api/v2/PackageTypes/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/PackageTypes/:id/Users/:userID',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    sValidator(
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
    sValidator('query', type({ BundleID: 'string', PackageTypeID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Packages',
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageSchema),
    sValidator(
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
  .get('/api/v2/Packages/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Packages/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', UpdateSystemModelsPackageSchema),
    sValidator(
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
  .delete('/api/v2/Packages/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Permissions',
    sValidator(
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
    sValidator('json', APIModelsPermissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsPermissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPriorityPackageSchema),
    sValidator(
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
  .get('/api/v2/PriorityPackages/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/PriorityPackages/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Releases',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/api/v2/Reporting/ClientInfo', sValidator('query', type({ ClientID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Reporting/CurrentPackagesInUpdateGroup',
    sValidator(
      'query',
      type({ ID: 'string', 'SubscriptionTypeFilter?': "'RequiredOnly' | 'Default' | 'All'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/Reporting/GetClient', sValidator('query', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Reporting/GetSubscriptions',
    sValidator(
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
    sValidator('query', type({ PackageID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/RegisteredClients',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsRoleSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsRoleSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', type(APIModelsRolePermissionChangeSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', type(APIModelsRoleUserChangeSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator('json', type(GlobalResourcesSharedModelsStringDefinitionSchema).array()),
    sValidator(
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
    sValidator('json', type(GlobalResourcesSharedModelsStringDefinitionSchema).array()),
    sValidator(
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
    sValidator('param', type({ ID: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('json', type(GlobalResourcesSharedModelsStringTranslationSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsStringTranslationSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', OASSupportSharedModelsTranslationKeySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', OASSupportSharedModelsTranslationKeySchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      type({
        'doResendRequest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', type('string[]')),
    sValidator(
      'form',
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSetAttributes/Batch',
    sValidator('json', type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', type({ 'includeAttributes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSets/:ID',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationSetSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', type(GlobalResourcesSharedModelsTranslationSetStringSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    sValidator(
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
    sValidator('param', type({ RelationshipID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    sValidator('param', type({ RelationshipID: 'string' })),
    sValidator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    sValidator(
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
    sValidator('json', type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    sValidator(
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
    sValidator('json', type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSchema),
    sValidator(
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
  .get('/api/v2/UpdateGroups/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/UpdateGroups/:ID',
    sValidator('param', type({ ID: 'string' })),
    sValidator('json', UpdateSystemModelsUpdateGroupSchema),
    sValidator(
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
  .delete('/api/v2/UpdateGroups/:ID', sValidator('param', type({ ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/UpdateGroups/:ID/Bundles',
    sValidator('param', type({ ID: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
  .get('/api/v2/Users/Current', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Users/Current',
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', type(APIModelsUserRoleChangeSchema).array()),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', DealerDBModelsVoucherSchema),
    sValidator(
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
    sValidator('param', type({ VoucherCode: 'string' })),
    sValidator('query', type({ 'Deleted?': "'NotDeleted' | 'Deleted' | 'All'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Vouchers/:VoucherCode',
    sValidator('param', type({ VoucherCode: 'string' })),
    sValidator('json', DealerDBModelsVoucherSchema),
    sValidator(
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
    sValidator('param', type({ VoucherCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode/VoucherHistory',
    sValidator('param', type({ VoucherCode: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivitySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivitySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivityRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivityRunStatusSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentSchema),
    sValidator(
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
  .get('/api/v2/agents/Current', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/agents/Current/ActivityRun', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/agents/:agentID',
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivityRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentStatusSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOStepSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOStepSchema),
    sValidator(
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
