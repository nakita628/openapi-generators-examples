import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ serialNumber: z.string() })),
    sValidator('query', z.object({ EDTInstanceId: z.string() })),
    sValidator('json', AGCOPowerServicesModelsECUSchema),
    sValidator('form', AGCOPowerServicesModelsECUSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    sValidator('param', z.object({ serialNumber: z.string() })),
    sValidator('query', z.object({ EDTInstanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    sValidator('param', z.object({ serialNumber: z.string() })),
    sValidator('query', z.object({ EDTInstanceId: z.string() })),
    sValidator('json', z.array(z.string())),
    sValidator(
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
    sValidator('param', z.object({ serialNumber: z.string() })),
    sValidator('query', z.object({ EDTInstanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/AftermarketServices/Hello', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/AftermarketServices/UserStatuses',
    sValidator('query', z.object({ voucherCode: z.string(), dealerCode: z.string() })),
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
      z.object({
        UserID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
    sValidator('json', AuthorizationCodesSharedModelsCategorySchema),
    sValidator('form', AuthorizationCodesSharedModelsCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCategories/Users',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AuthorizationCodesSharedModelsCategorySchema),
    sValidator('form', AuthorizationCodesSharedModelsCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    sValidator(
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
    sValidator('param', z.object({ ID: z.string(), categoryID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    sValidator('param', z.object({ ID: z.string(), categoryID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/AuthorizationCodes',
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationCodeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
    sValidator(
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
  .get('/api/v2/Brands', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Bundles',
    sValidator(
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
    sValidator('json', UpdateSystemModelsBundleSchema),
    sValidator(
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
  .get('/api/v2/Bundles/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Bundles/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', UpdateSystemModelsBundleSchema),
    sValidator(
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
  .delete('/api/v2/Bundles/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Clients',
    sValidator(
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
    sValidator('param', z.object({ ClientID: z.string() })),
    sValidator('query', z.object({ Expired: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ClientID/PackageReports',
    sValidator('param', z.object({ ClientID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports',
    sValidator('param', z.object({ ClientID: z.string() })),
    sValidator('json', UpdateSystemModelsPackageReportSchema),
    sValidator(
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
    sValidator('param', z.object({ ClientID: z.string() })),
    sValidator('json', z.array(UpdateSystemModelsPackageReportSchema)),
    sValidator(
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
  .get('/api/v2/Clients/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Clients/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', UpdateSystemModelsClientSchema),
    sValidator('form', UpdateSystemModelsClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Clients/:ID/AvailableUpdateGroupSubscriptions',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ ID: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentDefinitionAttributeID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ includeAttributes: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    sValidator(
      'param',
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentDefinitionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ContentReleaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentSubmissionAttributeID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ enabled: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ContentSubmissionTypes',
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ includeAttributes: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    sValidator(
      'param',
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        contentSubmissionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ includeActivityRunDetails: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/DealerByCountry',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ DealerCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Files',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    sValidator(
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
  .get('/api/v2/Files/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Files/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', GlobalResourcesSharedModelsFileDownloadSchema),
    sValidator(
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
  .delete('/api/v2/Files/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Files/:ID/FileContents',
    sValidator('param', z.object({ ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Files/:ID/FileContents',
    sValidator('param', z.object({ ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImageCategories',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    sValidator('form', GlobalResourcesSharedModelsGlobalImageCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImageCategories/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/GlobalImages',
    sValidator(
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
    sValidator('query', z.object({ overridePublisherOrDate: z.stringbool().exactOptional() })),
    sValidator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    sValidator(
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
  .get('/api/v2/GlobalImages/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/GlobalImages/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('query', z.object({ overridePublisherOrDate: z.stringbool().exactOptional() })),
    sValidator('json', GlobalResourcesSharedModelsGlobalImageSchema),
    sValidator(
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
  .delete('/api/v2/GlobalImages/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/GlobalImages/:ID/ImageContents',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('query', z.object({ isFullImage: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/GlobalImages/:ID/ImageContents',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('query', z.object({ isFullImage: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Languages',
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsLanguageSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        LocaleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsLanguageSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', DealerDBModelsLicenseActivationUpdateSchema),
    sValidator('form', DealerDBModelsLicenseActivationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/LicenseActivations/:ID/Confirm',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', DealerDBModelsLicenseActivationConfirmSchema),
    sValidator('form', DealerDBModelsLicenseActivationConfirmSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Licenses',
    sValidator(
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
  .get('/api/v2/Licenses/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Logs',
    sValidator(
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
  .post('/api/v2/Logs', sValidator('query', z.object({ Message: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/Logs/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/Notifications',
    sValidator('json', APIModelsNotificationSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeSchema),
    sValidator(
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
  .get('/api/v2/PackageTypes/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/PackageTypes/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', UpdateSystemModelsPackageTypeSchema),
    sValidator(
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
  .delete('/api/v2/PackageTypes/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/PackageTypes/:id/Users/:userID',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageTypeIDtoBundleSchema),
    sValidator(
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
    sValidator('query', z.object({ BundleID: z.string(), PackageTypeID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Packages',
    sValidator(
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
    sValidator('json', UpdateSystemModelsPackageSchema),
    sValidator(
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
  .get('/api/v2/Packages/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Packages/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', UpdateSystemModelsPackageSchema),
    sValidator(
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
  .delete('/api/v2/Packages/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Permissions',
    sValidator(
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
    sValidator('json', APIModelsPermissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', APIModelsPermissionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsPriorityPackageSchema),
    sValidator(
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
  .get('/api/v2/PriorityPackages/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/PriorityPackages/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Releases',
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        releaseId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ContentSubmissionSharedBusinessEntitiesReleaseSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ ClientID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/CurrentPackagesInUpdateGroup',
    sValidator(
      'query',
      z.object({
        ID: z.string(),
        SubscriptionTypeFilter: z.enum(['RequiredOnly', 'Default', 'All']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/Reporting/GetClient', sValidator('query', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/Reporting/GetSubscriptions',
    sValidator(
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
    sValidator('query', z.object({ PackageID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Reporting/RegisteredClients',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsRoleSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', APIModelsRoleSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(APIModelsRolePermissionChangeSchema)),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(APIModelsRoleUserChangeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator('json', z.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    sValidator(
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
    sValidator('json', z.array(GlobalResourcesSharedModelsStringDefinitionSchema)),
    sValidator(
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
    sValidator('param', z.object({ ID: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', z.array(GlobalResourcesSharedModelsStringTranslationSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        stringId: z.string(),
        languageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsStringTranslationSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', OASSupportSharedModelsTranslationKeySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', OASSupportSharedModelsTranslationKeySchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        Id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ doResendRequest: z.stringbool().exactOptional() })),
    sValidator('json', GlobalResourcesSharedModelsTranslationRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        Id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(z.string())),
    sValidator(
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
    sValidator('json', z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ includeAttributes: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/TranslationSets/:ID',
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsTranslationSetSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(GlobalResourcesSharedModelsTranslationSetStringSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({ ClientID: z.string(), UpdateGroupID: z.string(), Active: z.stringbool() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/UpdateGroupClientRelationships',
    sValidator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    sValidator(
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
    sValidator('param', z.object({ RelationshipID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    sValidator('param', z.object({ RelationshipID: z.string() })),
    sValidator('json', UpdateSystemModelsUpdateGroupClientRelationshipSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    sValidator(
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
    sValidator('json', z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    sValidator(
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
    sValidator('json', z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        UpdateGroupSubscriptionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', UpdateSystemModelsUpdateGroupSubscriptionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UpdateSystemModelsUpdateGroupSchema),
    sValidator(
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
  .get('/api/v2/UpdateGroups/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/UpdateGroups/:ID',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator('json', UpdateSystemModelsUpdateGroupSchema),
    sValidator(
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
  .delete('/api/v2/UpdateGroups/:ID', sValidator('param', z.object({ ID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/UpdateGroups/:ID/Bundles',
    sValidator('param', z.object({ ID: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
  .get('/api/v2/Users/Current', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/Users/Current',
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', APIModelsUserSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(APIModelsUserRoleChangeSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', DealerDBModelsVoucherSchema),
    sValidator(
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
    sValidator('param', z.object({ VoucherCode: z.string() })),
    sValidator(
      'query',
      z.object({ Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/Vouchers/:VoucherCode',
    sValidator('param', z.object({ VoucherCode: z.string() })),
    sValidator('json', DealerDBModelsVoucherSchema),
    sValidator(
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
    sValidator('param', z.object({ VoucherCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode/VoucherHistory',
    sValidator('param', z.object({ VoucherCode: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOActivitySchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        activityID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ isIncludeDeleted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/activities/:activityID',
    sValidator(
      'param',
      z.object({
        activityID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOActivitySchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        activityRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOActivityRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        activityRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOActivityRunStatusSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOAgentSchema),
    sValidator(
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
  .get('/api/v2/agents/Current', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/agents/Current/ActivityRun', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/agents/:agentID',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOAgentSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOActivityRunSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        agentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOAgentStatusSchema),
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobRunSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        jobRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ includeActivityRunDetails: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/jobRuns/:jobRunID',
    sValidator(
      'param',
      z.object({
        jobRunID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOJobRunSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOJobSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        jobID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ isIncludeDeleted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/jobs/:jobID',
    sValidator(
      'param',
      z.object({
        jobID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOJobSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', BuildSystemSharedDTOStepSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        stepID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ isIncludeDeleted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/steps/:stepID',
    sValidator(
      'param',
      z.object({
        stepID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', BuildSystemSharedDTOStepSchema),
    sValidator(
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
