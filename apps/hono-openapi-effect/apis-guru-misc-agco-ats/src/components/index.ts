import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AGCOPowerServicesModelsECUSchema = Schema.Struct({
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
})
  .annotate({ description: 'An AGCO Power ECU' })
  .annotate({ identifier: 'AGCOPowerServices.Models.ECU' })

export type AGCOPowerServicesModelsECU = Schema.Schema.Type<typeof AGCOPowerServicesModelsECUSchema>

export const AGCOPowerServicesModelsProductionDataSchema = Schema.Struct({
  DataType: Schema.String.annotate({
    description:
      "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
  }),
  DataValues: Schema.String.annotate({ description: 'Raw values of the calibration data' }),
})
  .annotate({ description: 'Production data for an AGCO Power engine.' })
  .annotate({ identifier: 'AGCOPowerServices.Models.ProductionData' })

export type AGCOPowerServicesModelsProductionData = Schema.Schema.Type<
  typeof AGCOPowerServicesModelsProductionDataSchema
>

export const AGCOPowerServicesModelsUserStatusSchema = Schema.Struct({
  DealerCode: Schema.String.annotate({ description: 'The dealer code of the voucher' }),
  State: Schema.optionalKey(
    Schema.Literals(['Active', 'Inactive', 'None']).annotate({
      description: 'The state of the voucher',
    }),
  ),
  VoucherCode: Schema.String.annotate({ description: 'The voucher code' }),
})
  .annotate({ description: 'Status of a voucher in the AGCO Power system' })
  .annotate({ identifier: 'AGCOPowerServices.Models.UserStatus' })

export type AGCOPowerServicesModelsUserStatus = Schema.Schema.Type<
  typeof AGCOPowerServicesModelsUserStatusSchema
>

export const AuthorizationCodesSharedModelsDataFieldSchema = Schema.Struct({
  DigitsPrecision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
    }),
  ),
  MaxExponent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
    }),
  ),
  MaxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
    }),
  ),
  MinExponent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
    }),
  ),
  MinValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
    }),
  ),
  Name: Schema.String.annotate({ description: 'The name of the field.' }),
  ScaleFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
    }),
  ),
  Signed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether this value is signed. Required only by the 'Float' data type.",
    }),
  ),
  Type: Schema.Literals(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray']).annotate({
    description: 'The type of this data field.',
  }),
}).annotate({ identifier: 'AuthorizationCodes.Shared.Models.DataField' })

export type AuthorizationCodesSharedModelsDataField = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsDataFieldSchema
>

export const AuthorizationCodesSharedModelsValidationFieldSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: 'The name of the field.' }),
  Type: Schema.Literals([
    'Boolean',
    'Float',
    'Int',
    'StringCaseInsensitive',
    'StringCaseSensitive',
  ]).annotate({ description: 'The type for this validation field.' }),
}).annotate({ identifier: 'AuthorizationCodes.Shared.Models.ValidationField' })

export type AuthorizationCodesSharedModelsValidationField = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsValidationFieldSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = Schema.Struct({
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
    ).annotate({ description: 'A timestamp of when this definition was created. Read only.' }),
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
    ).annotate({ description: 'A timestamp of when this definition was deleted. Read only.' }),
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
})
  .annotate({
    description:
      'Represents the model used to define how a type of authorization code is generated.',
  })
  .annotate({ identifier: 'AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition' })

export type AuthorizationCodesSharedModelsAuthorizationCodeDefinition = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const APIPagedResponseMetadataSchema = Schema.Struct({
  Limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of entities this paged response is limited to.',
    readOnly: true,
  }),
  Offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of entities prior to this page of items.',
    readOnly: true,
  }),
  TotalCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of entities matching the request.',
    readOnly: true,
  }),
})
  .annotate({ description: 'Metadata for the paged response' })
  .annotate({ identifier: 'API.PagedResponseMetadata' })

export type APIPagedResponseMetadata = Schema.Schema.Type<typeof APIPagedResponseMetadataSchema>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  Schema.Struct({
    Entities: Schema.optionalKey(
      Schema.Array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  }).annotate({
    identifier: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition_',
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  Schema.Schema.Type<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
  >

export const AuthorizationCodesSharedModelsParameterSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: 'The name of the parameter. May not be updated.' }),
  Value: Schema.String.annotate({ description: 'The value of the parameter. May not be updated.' }),
})
  .annotate({ description: 'A parameter used to create an authorization code.' })
  .annotate({ identifier: 'AuthorizationCodes.Shared.Models.Parameter' })

export type AuthorizationCodesSharedModelsParameter = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsParameterSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The code to enter to unlock a feature. Read only.' }),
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
      description: 'The id of the definition for this authorization code. May not be updated.',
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
})
  .annotate({
    description:
      'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
  })
  .annotate({ identifier: 'AuthorizationCodes.Shared.Models.AuthorizationCode' })

export type AuthorizationCodesSharedModelsAuthorizationCode = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = Schema.Struct(
  {
    Entities: Schema.optionalKey(
      Schema.Array(AuthorizationCodesSharedModelsAuthorizationCodeSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  },
).annotate({ identifier: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCode_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode = Schema.Schema.Type<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = Schema.Struct({
  AuthorizationCodeID: Schema.Number.check(Schema.isInt32()).annotate({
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
    description: 'Dealer code that relates to the dealership. Minimum length of 3 characters.',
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
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of authorizationContactInformation',
    }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional notes used for internal use.' }),
  ),
  Phone: Schema.String.annotate({ description: 'Phone number of contact.' }),
}).annotate({ identifier: 'AuthorizationCodes.Shared.Models.AuthorizationContactInformation' })

export type AuthorizationCodesSharedModelsAuthorizationContactInformation = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  Schema.Struct({
    Entities: Schema.optionalKey(
      Schema.Array(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  }).annotate({
    identifier:
      'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationContactInformation_',
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation =
  Schema.Schema.Type<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema
  >

export const AuthorizationCodesSharedModelsCategorySchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the Category.' }),
  ),
  ID: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the Category.' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Category.' })),
})
  .annotate({ description: 'A category for Authorization Code Definitions' })
  .annotate({ identifier: 'AuthorizationCodes.Shared.Models.Category' })

export type AuthorizationCodesSharedModelsCategory = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsCategorySchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = Schema.Struct({
  Email: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuthorizationCodes.Shared.Models.AuthorizationCodeUser' })

export type AuthorizationCodesSharedModelsAuthorizationCodeUser = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema
>

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = Schema.Struct({
  Categories: Schema.optionalKey(Schema.Array(AuthorizationCodesSharedModelsCategorySchema)),
  User: Schema.optionalKey(AuthorizationCodesSharedModelsAuthorizationCodeUserSchema),
}).annotate({ identifier: 'AuthorizationCodes.Shared.Models.CategoryUserReport' })

export type AuthorizationCodesSharedModelsCategoryUserReport = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema =
  Schema.Struct({
    Entities: Schema.optionalKey(
      Schema.Array(AuthorizationCodesSharedModelsCategoryUserReportSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  }).annotate({
    identifier: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.CategoryUserReport_',
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport = Schema.Schema.Type<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(AuthorizationCodesSharedModelsCategorySchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.Category_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategory = Schema.Schema.Type<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema
>

export const GlobalResourcesSharedModelsFileDownloadSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
  ),
  State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
    description: "Indicates the state of this file. Must be 'Created' when created.",
  }),
})
  .annotate({ description: 'A language used for string translations.' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.FileDownload' })

export type GlobalResourcesSharedModelsFileDownload = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsFileDownloadSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsFileDownloadSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.FileDownload_' })

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema
>

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the GlobalImage Categories.' }),
  ),
  Name: Schema.String.annotate({ description: 'The name of the globalImage Catetory.' }),
})
  .annotate({ description: 'An image category from the Global Image library.' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.GlobalImageCategory' })

export type GlobalResourcesSharedModelsGlobalImageCategory = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImageCategory_' })

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const GlobalResourcesSharedModelsGlobalImageSchema = Schema.Struct({
  CRC: Schema.String.annotate({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
  ),
  State: Schema.Literals(['Created', 'Available', 'Removed']).annotate({
    description: "Indicates the state of this file. Must be 'Created' when created. Read Only.",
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
  ),
  Width: Schema.Number.check(Schema.isInt32()).annotate({ description: 'The width of the file.' }),
})
  .annotate({ description: 'An image from the Global Image library.' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.GlobalImage' })

export type GlobalResourcesSharedModelsGlobalImage = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsGlobalImageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsGlobalImageSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImage_' })

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImage = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema
>

export const GlobalResourcesSharedModelsLanguageSchema = Schema.Struct({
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
})
  .annotate({ description: 'A language used for string translations.' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.Language' })

export type GlobalResourcesSharedModelsLanguage = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsLanguageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsLanguageSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.Language_' })

export type APIIPagedResponseGlobalResourcesSharedModelsLanguage = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema
>

export const GlobalResourcesSharedModelsStringTranslationSchema = Schema.Struct({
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
      description: 'A value indicating the last modification of this translation. Read Only.',
    }),
  ),
})
  .annotate({ description: 'A translation of a string in a specific language' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.StringTranslation' })

export type GlobalResourcesSharedModelsStringTranslation = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsStringDefinitionSchema = Schema.Struct({
  DescriptionForTranslator: Schema.String.annotate({
    description: 'The description of the string to be translated.',
  }),
  DoNotTranslate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the string should not be translated. False by default.',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier for the string. Read Only.' }),
  ),
  ParameterCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of parameters expected for the string.',
    }),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A value indicating the last modification of this string. Read Only.',
    }),
  ),
  Translations: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsStringTranslationSchema).annotate({
      description: 'Translations for the string.',
    }),
  ),
})
  .annotate({ description: 'The definition of a string to be translated' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.StringDefinition' })

export type GlobalResourcesSharedModelsStringDefinition = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.StringDefinition_' })

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsStringTranslationSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.StringTranslation_' })

export type APIIPagedResponseGlobalResourcesSharedModelsStringTranslation = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsTranslationRequestSchema = Schema.Struct({
  ApprovalUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user from which approval for the request is required',
    }),
  ),
  CCEmailAddresses: Schema.Array(Schema.String).annotate({
    description: 'Additional email addresses to CC on emails pertaining to the request',
  }),
  ChargeToAccount: Schema.String.annotate({ description: 'The account to charge for the request' }),
  Deadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
  }),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the request' }),
  ),
  LocaleIds: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
    description: 'Locale IDs to which these strings are requested to be translated',
  }),
  Notes: Schema.String.annotate({ description: 'Additional notes or comments about the request' }),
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
})
  .annotate({ description: 'A request to translate specified strings into specified locales' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.TranslationRequest' })

export type GlobalResourcesSharedModelsTranslationRequest = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationRequestSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsTranslationRequestSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationRequest_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema
>

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = Schema.Struct({
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of this attribute.' }),
  ),
  Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
    description: 'The name of this Attribute.',
  }),
  TranslationSetID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the translation set to which this attribute belongs.',
    }),
  ),
  Value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of this Attribute' })),
})
  .annotate({ description: 'An attribute of a' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.TranslationSetAttribute' })

export type GlobalResourcesSharedModelsTranslationSetAttribute = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema =
  Schema.Struct({
    Entities: Schema.optionalKey(
      Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  }).annotate({
    identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetAttribute_',
  })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute =
  Schema.Schema.Type<
    typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema
  >

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = Schema.Struct({
  DescriptionForTranslator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the string to translate. This should contain context and parameter count.',
    }),
  ),
  LanguageID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the language from which to translate the string',
    }),
  ),
  StringID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the string to translate' }),
  ),
  StringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string to translate' }),
  ),
})
  .annotate({ description: 'Information needed to translate a string in a translation set' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.TranslationSetSourceString' })

export type GlobalResourcesSharedModelsTranslationSetSourceString = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema =
  Schema.Struct({
    Entities: Schema.optionalKey(
      Schema.Array(GlobalResourcesSharedModelsTranslationSetSourceStringSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  }).annotate({
    identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetSourceString_',
  })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString =
  Schema.Schema.Type<
    typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema
  >

export const GlobalResourcesSharedModelsTranslationSetStringSchema = Schema.Struct({
  LanguageID: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the language into which to translate the string',
  }),
  StringID: Schema.String.annotate({
    description: 'The Id of the string translation that has been requested',
  }),
  StringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string value returned from the translator' }),
  ),
  TranslationSetId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The id of the TranslationSet',
  }),
})
  .annotate({
    description:
      'The resulting translation in a translation set.  is the  to which the string will be translated.',
  })
  .annotate({ identifier: 'GlobalResources.Shared.Models.TranslationSetString' })

export type GlobalResourcesSharedModelsTranslationSetString = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = Schema.Struct(
  {
    Entities: Schema.optionalKey(
      Schema.Array(GlobalResourcesSharedModelsTranslationSetStringSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  },
).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetString_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetSchema = Schema.Struct({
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
  Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes on the TranslationSet' })),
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
})
  .annotate({ description: 'A set of strings submitted for translation' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.TranslationSet' })

export type GlobalResourcesSharedModelsTranslationSet = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsTranslationSetSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSet_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema
>

export const OASSupportSharedModelsTranslationKeySchema = Schema.Struct({
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The identifier for the translationKey. Read Only.',
    }),
  ),
  KeyName: Schema.String.annotate({
    description: 'The key name of the item. One example is tkODX_HWIKM14R01',
  }),
  StringID: Schema.String.annotate({ description: 'Foreign key to StringDefinitionID' }),
})
  .annotate({
    description:
      'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
  })
  .annotate({ identifier: 'OASSupport.Shared.Models.TranslationKey' })

export type OASSupportSharedModelsTranslationKey = Schema.Schema.Type<
  typeof OASSupportSharedModelsTranslationKeySchema
>

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(OASSupportSharedModelsTranslationKeySchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
}).annotate({ identifier: 'API.IPagedResponse_OASSupport.Shared.Models.TranslationKey_' })

export type APIIPagedResponseOASSupportSharedModelsTranslationKey = Schema.Schema.Type<
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema
>

export const APIModelsApiErrorSchema = Schema.Struct({
  DeveloperMessage: Schema.optionalKey(Schema.String),
  ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MoreInfo: Schema.optionalKey(Schema.String),
  UserMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'API.Models.ApiError' })

export type APIModelsApiError = Schema.Schema.Type<typeof APIModelsApiErrorSchema>

export const APIModelsAuthenticatedUserSchema = Schema.Struct({
  Email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email address" })),
  MACId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MAC identifier to use for API access' }),
  ),
  MACToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MAC token to use for API access' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: "The user's name" })),
  Token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token to use for API access' }),
  ),
  UserID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The user ID' }),
  ),
  Username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username used for authentication' }),
  ),
}).annotate({ identifier: 'API.Models.AuthenticatedUser' })

export type APIModelsAuthenticatedUser = Schema.Schema.Type<typeof APIModelsAuthenticatedUserSchema>

export const APIModelsCredentialsSchema = Schema.Struct({
  BearerAction: Schema.optionalKey(
    Schema.Literals(['None', 'Reset', 'Disable']).annotate({
      description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
    }),
  ),
  MACAction: Schema.optionalKey(
    Schema.Literals(['None', 'Reset', 'Disable']).annotate({
      description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
    }),
  ),
  password: Schema.String.annotate({
    description: 'A secret word or phrase that must be used to gain admission',
  }),
  username: Schema.String.annotate({ description: 'A unique ID a user needs to login with' }),
}).annotate({ identifier: 'API.Models.Credentials' })

export type APIModelsCredentials = Schema.Schema.Type<typeof APIModelsCredentialsSchema>

export const APIModelsLogSchema = Schema.Struct({
  ID: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
  TimeStamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'API.Models.Log' })

export type APIModelsLog = Schema.Schema.Type<typeof APIModelsLogSchema>

export const APIModelsNotificationSchema = Schema.Struct({
  CC_Addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  IsBodyHtml: Schema.Boolean,
  MessageBody: Schema.String,
  Subject: Schema.String,
  To_Addresses: Schema.Array(Schema.String),
}).annotate({ identifier: 'API.Models.Notification' })

export type APIModelsNotification = Schema.Schema.Type<typeof APIModelsNotificationSchema>

export const APIModelsPasswordResetSchema = Schema.Struct({
  NewPassword: Schema.String.annotate({ description: 'The new password' }),
  Token: Schema.String.annotate({ description: 'The password reset token' }),
}).annotate({ identifier: 'API.Models.PasswordReset' })

export type APIModelsPasswordReset = Schema.Schema.Type<typeof APIModelsPasswordResetSchema>

export const APIModelsPasswordResetRequestSchema = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description: 'The query string parameter name to use for supplying the password reset token',
  }),
  Url: Schema.String.annotate({ description: 'The URL to direct the user to reset the password.' }),
  Username: Schema.String.annotate({ description: 'The username to reset the password for' }),
}).annotate({ identifier: 'API.Models.PasswordResetRequest' })

export type APIModelsPasswordResetRequest = Schema.Schema.Type<
  typeof APIModelsPasswordResetRequestSchema
>

export const APIModelsPermissionSchema = Schema.Struct({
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
}).annotate({ identifier: 'API.Models.Permission' })

export type APIModelsPermission = Schema.Schema.Type<typeof APIModelsPermissionSchema>

export const APIModelsRoleSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'Role description' }),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: "The role's identifier." }),
  ),
  Name: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)).annotate({
    description: 'The name of the role. Must be alpha-numeric strings separated by a period (.).',
  }),
})
  .annotate({ description: 'Defines an API Role' })
  .annotate({ identifier: 'API.Models.Role' })

export type APIModelsRole = Schema.Schema.Type<typeof APIModelsRoleSchema>

export const APIModelsRolePermissionChangeSchema = Schema.Struct({
  Action: Schema.Literals(['Grant', 'Revoke']).annotate({ description: 'The action to take.' }),
  Permission: Schema.String.annotate({
    description: 'The name of the permission to grant or revoke.',
  }),
})
  .annotate({ description: 'Change to the Permissions that a Role is given.' })
  .annotate({ identifier: 'API.Models.RolePermissionChange' })

export type APIModelsRolePermissionChange = Schema.Schema.Type<
  typeof APIModelsRolePermissionChangeSchema
>

export const APIModelsRoleUserChangeSchema = Schema.Struct({
  Action: Schema.Literals(['Grant', 'Revoke']).annotate({
    description: 'The action to take with the user',
  }),
  Id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'The Id of the User' }),
}).annotate({ identifier: 'API.Models.RoleUserChange' })

export type APIModelsRoleUserChange = Schema.Schema.Type<typeof APIModelsRoleUserChangeSchema>

export const APIModelsTokenOptionsSchema = Schema.Struct({
  BearerAction: Schema.optionalKey(
    Schema.Literals(['None', 'Reset', 'Disable']).annotate({
      description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
    }),
  ),
  MACAction: Schema.optionalKey(
    Schema.Literals(['None', 'Reset', 'Disable']).annotate({
      description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
    }),
  ),
}).annotate({ identifier: 'API.Models.TokenOptions' })

export type APIModelsTokenOptions = Schema.Schema.Type<typeof APIModelsTokenOptionsSchema>

export const APIModelsUserSchema = Schema.Struct({
  ChangePassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Never Returned.  When changing a user's password, this field must contain the new password.",
    }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email address" })),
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
}).annotate({ identifier: 'API.Models.User' })

export type APIModelsUser = Schema.Schema.Type<typeof APIModelsUserSchema>

export const APIModelsUserEffectivePermissionSchema = Schema.Struct({
  PermissionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PermissionName: Schema.optionalKey(Schema.String),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'API.Models.UserEffectivePermission' })

export type APIModelsUserEffectivePermission = Schema.Schema.Type<
  typeof APIModelsUserEffectivePermissionSchema
>

export const APIModelsUserRoleChangeSchema = Schema.Struct({
  Action: Schema.Literals(['Grant', 'Revoke']).annotate({
    description: 'The action to take with the role',
  }),
  Name: Schema.String.annotate({ description: 'The name of the role' }),
}).annotate({ identifier: 'API.Models.UserRoleChange' })

export type APIModelsUserRoleChange = Schema.Schema.Type<typeof APIModelsUserRoleChangeSchema>

export const APIPagedResponseAPIModelsLogSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsLogSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_API.Models.Log_' })

export type APIPagedResponseAPIModelsLog = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsLogSchema
>

export const APIPagedResponseAPIModelsPermissionSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsPermissionSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_API.Models.Permission_' })

export type APIPagedResponseAPIModelsPermission = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsPermissionSchema
>

export const APIPagedResponseAPIModelsRoleSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsRoleSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_API.Models.Role_' })

export type APIPagedResponseAPIModelsRole = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsRoleSchema
>

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsUserEffectivePermissionSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_API.Models.UserEffectivePermission_' })

export type APIPagedResponseAPIModelsUserEffectivePermission = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema
>

export const APIPagedResponseAPIModelsUserSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsUserSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_API.Models.User_' })

export type APIPagedResponseAPIModelsUser = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsUserSchema
>

export const BuildSystemSharedDTOParameterValueSchema = Schema.Struct({
  Direction: Schema.optionalKey(
    Schema.Literals(['Input', 'Output']).annotate({
      description: 'The parameter direction (Input or Output)',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the parameter this value is for' }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The parameter value in string representation' }),
  ),
})
  .annotate({ description: 'A DTO for an IParameterValue' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.ParameterValue' })

export type BuildSystemSharedDTOParameterValue = Schema.Schema.Type<
  typeof BuildSystemSharedDTOParameterValueSchema
>

export const BuildSystemSharedDTOActivityRunStatusSchema = Schema.Struct({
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
    Schema.String.annotate({ description: 'The status text from the currently executing step' }),
  ),
})
  .annotate({ description: 'A DTO for an IActivityRunStatus' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.ActivityRunStatus' })

export type BuildSystemSharedDTOActivityRunStatus = Schema.Schema.Type<
  typeof BuildSystemSharedDTOActivityRunStatusSchema
>

export const BuildSystemSharedDTOParameterMappingSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the parameter this mapping applies to' }),
  ),
  Source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source of the value.  The meaning of this value is determined by the source type.  When the source type is “Constant” then source is the value formatted as a string.  When the source type is “Variable” then the source is the name of the variable',
    }),
  ),
  SourceType: Schema.optionalKey(
    Schema.Literals(['Constant', 'Variable']).annotate({
      description: 'The source type used for supplying the parameter',
    }),
  ),
})
  .annotate({ description: 'A DTO for an IParameterMapping' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.ParameterMapping' })

export type BuildSystemSharedDTOParameterMapping = Schema.Schema.Type<
  typeof BuildSystemSharedDTOParameterMappingSchema
>

export const BuildSystemSharedDTOActivityStepSchema = Schema.Struct({
  ActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the activity this activity step belongs to',
    }),
  ),
  ActivityStepID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of this activity step' }),
  ),
  ImplementationID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The implementation id which is used to look up the step implementation',
    }),
  ),
  ParameterMappings: Schema.optionalKey(
    Schema.Array(BuildSystemSharedDTOParameterMappingSchema).annotate({
      description: 'The mapping of values from a source to be used for the step parameters',
      readOnly: true,
    }),
  ),
  RunOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The order of this activity step relative to other activity steps',
    }),
  ),
  StepID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of the step' }),
  ),
  StepName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the step' })),
  UseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
    }),
  ),
})
  .annotate({ description: 'A DTO for an IActivityStep' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.ActivityStep' })

export type BuildSystemSharedDTOActivityStep = Schema.Schema.Type<
  typeof BuildSystemSharedDTOActivityStepSchema
>

export const BuildSystemSharedDTOActivityRunSchema = Schema.Struct({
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
    ).annotate({ description: 'Read Only. The UTC date and time when the activity completed' }),
  ),
  JobActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Read Only. The ID of the Job Activity that defines this activity run',
    }),
  ),
  JobRunID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Read Only. The ID of the JobRun under which this ActivityRun is executing',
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
    ).annotate({ description: 'Read Only. The UTC date and time when the activity started' }),
  ),
  Status: BuildSystemSharedDTOActivityRunStatusSchema,
  Steps: Schema.optionalKey(
    Schema.Array(BuildSystemSharedDTOActivityStepSchema).annotate({
      description:
        'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A DTO for an IActivityRun' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.ActivityRun' })

export type BuildSystemSharedDTOActivityRun = Schema.Schema.Type<
  typeof BuildSystemSharedDTOActivityRunSchema
>

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOActivityRunSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_BuildSystem.Shared.DTO.ActivityRun_' })

export type APIPagedResponseBuildSystemSharedDTOActivityRun = Schema.Schema.Type<
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema
>

export const BuildSystemSharedDTOParameterSchema = Schema.Struct({
  Direction: Schema.optionalKey(
    Schema.Literals(['Input', 'Output']).annotate({
      description: 'The parameter direction (Input or Output)',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the parameter' })),
  Type: Schema.optionalKey(
    Schema.Literals(['String', 'Boolean', 'Integer', 'Float', 'StringDictionary']).annotate({
      description: 'The data type of the parameter',
    }),
  ),
})
  .annotate({ description: 'A DTO for an IParameter' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.Parameter' })

export type BuildSystemSharedDTOParameter = Schema.Schema.Type<
  typeof BuildSystemSharedDTOParameterSchema
>

export const BuildSystemSharedDTOActivitySchema = Schema.Struct({
  ActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the activity' }),
  ),
  Deleted: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the activity' })),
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
})
  .annotate({ description: 'A DTO for an IActivity' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.Activity' })

export type BuildSystemSharedDTOActivity = Schema.Schema.Type<
  typeof BuildSystemSharedDTOActivitySchema
>

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOActivitySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_BuildSystem.Shared.DTO.Activity_' })

export type APIPagedResponseBuildSystemSharedDTOActivity = Schema.Schema.Type<
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema
>

export const BuildSystemSharedDTOAgentStatusSchema = Schema.Struct({
  LastStatusUpdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ReadOnly. The UTC date and time of the last status update' }),
  ),
  Online: Schema.Boolean.annotate({ description: 'Indicates if the agent is online' }),
})
  .annotate({ description: 'A DTO for an IAgentStatus' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.AgentStatus' })

export type BuildSystemSharedDTOAgentStatus = Schema.Schema.Type<
  typeof BuildSystemSharedDTOAgentStatusSchema
>

export const BuildSystemSharedDTOStepConfigurationSchema = Schema.Struct({
  Configurations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
    }),
  ),
  StepImplementationID: Schema.String.annotate({
    description: 'The Implementation ID of the step this configuration is for',
  }),
})
  .annotate({ description: 'Step Configuration' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.StepConfiguration' })

export type BuildSystemSharedDTOStepConfiguration = Schema.Schema.Type<
  typeof BuildSystemSharedDTOStepConfigurationSchema
>

export const BuildSystemSharedDTOAgentSchema = Schema.Struct({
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
})
  .annotate({ description: 'A DTO for an IAgent' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.Agent' })

export type BuildSystemSharedDTOAgent = Schema.Schema.Type<typeof BuildSystemSharedDTOAgentSchema>

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOAgentSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_BuildSystem.Shared.DTO.Agent_' })

export type APIPagedResponseBuildSystemSharedDTOAgent = Schema.Schema.Type<
  typeof APIPagedResponseBuildSystemSharedDTOAgentSchema
>

export const BuildSystemSharedDTOJobRunSchema = Schema.Struct({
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
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of this JobRun' }),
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
})
  .annotate({ description: 'A DTO for an IJobRun' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.JobRun' })

export type BuildSystemSharedDTOJobRun = Schema.Schema.Type<typeof BuildSystemSharedDTOJobRunSchema>

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOJobRunSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_BuildSystem.Shared.DTO.JobRun_' })

export type APIPagedResponseBuildSystemSharedDTOJobRun = Schema.Schema.Type<
  typeof APIPagedResponseBuildSystemSharedDTOJobRunSchema
>

export const BuildSystemSharedDTOJobActivitySchema = Schema.Struct({
  ActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the activity to be run as part of the job',
    }),
  ),
  JobActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of this job activity' }),
  ),
  JobID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the job this job activity belongs to',
    }),
  ),
  ParameterMappings: Schema.optionalKey(
    Schema.Array(BuildSystemSharedDTOParameterMappingSchema).annotate({
      description: 'The mapping of values from a source to be used for the activity parameters',
      readOnly: true,
    }),
  ),
  RunOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The order of this job activity relative to others in the job',
    }),
  ),
})
  .annotate({ description: 'A DTO for an IJobActivity' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.JobActivity' })

export type BuildSystemSharedDTOJobActivity = Schema.Schema.Type<
  typeof BuildSystemSharedDTOJobActivitySchema
>

export const BuildSystemSharedDTOJobSchema = Schema.Struct({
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
})
  .annotate({ description: 'A DTO for an IJob' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.Job' })

export type BuildSystemSharedDTOJob = Schema.Schema.Type<typeof BuildSystemSharedDTOJobSchema>

export const APIPagedResponseBuildSystemSharedDTOJobSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOJobSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_BuildSystem.Shared.DTO.Job_' })

export type APIPagedResponseBuildSystemSharedDTOJob = Schema.Schema.Type<
  typeof APIPagedResponseBuildSystemSharedDTOJobSchema
>

export const BuildSystemSharedDTOStepSchema = Schema.Struct({
  ConfigRequired: Schema.Boolean.annotate({
    description:
      'Indicates if the step requires configuration values to be provided by the build agent',
  }),
  Deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Read Only.  Indicates if the record is deleted.' }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the step to be presented to a user' }),
  ),
  ImplementationID: Schema.String.annotate({
    description: 'The implementation ID used to lookup the step implementation when it is executed',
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
})
  .annotate({ description: 'Step' })
  .annotate({ identifier: 'BuildSystem.Shared.DTO.Step' })

export type BuildSystemSharedDTOStep = Schema.Schema.Type<typeof BuildSystemSharedDTOStepSchema>

export const APIPagedResponseBuildSystemSharedDTOStepSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOStepSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_BuildSystem.Shared.DTO.Step_' })

export type APIPagedResponseBuildSystemSharedDTOStep = Schema.Schema.Type<
  typeof APIPagedResponseBuildSystemSharedDTOStepSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  Schema.Struct({
    ContentDefinitionID: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The ID of the content definition to which this attribute belongs.',
      }),
    ),
    ID: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of this attribute.' }),
    ),
    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
      description: 'The name of this Attribute.',
    }),
    Value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of this Attribute' }),
    ),
  })
    .annotate({ description: 'An attribute of a definition of the content for submission' })
    .annotate({
      identifier: 'ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute',
    })

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier:
        'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  Schema.Schema.Type<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).annotate({
      description: 'Attributes of this ContentDefinition',
    }),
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
      description: 'The name of this content. Name must be valid for Attribute on PackageType.',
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
})
  .annotate({ description: 'The definition of the content for submission' })
  .annotate({ identifier: 'ContentSubmission.Shared.BusinessEntities.ContentDefinition' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinition = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema =
  Schema.Struct({
    Entities: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema).annotate(
      { readOnly: true },
    ),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinition_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition =
  Schema.Schema.Type<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = Schema.Struct({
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
})
  .annotate({ description: 'ContentReleaseVersion class' })
  .annotate({ identifier: 'ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion' })

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier:
        'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion =
  Schema.Schema.Type<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  Schema.Struct({
    ContentSubmissionID: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The ID of the content submission to which this attribute belongs.',
      }),
    ),
    ID: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of this attribute.' }),
    ),
    Name: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]+/)).annotate({
      description: 'The name of this Attribute.',
    }),
    Value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of this Attribute' }),
    ),
  })
    .annotate({ description: 'The definition of the content for submission' })
    .annotate({
      identifier: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute',
    })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier:
        'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  Schema.Schema.Type<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).annotate({
      description: 'Attributes of this ContentSubmission',
    }),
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
  Definition: Schema.optionalKey(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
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
})
  .annotate({ description: 'A content submission' })
  .annotate({ identifier: 'ContentSubmission.Shared.BusinessEntities.ContentSubmission' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmission = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema =
  Schema.Struct({
    Entities: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema).annotate(
      { readOnly: true },
    ),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmission_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission =
  Schema.Schema.Type<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = Schema.Struct({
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
  ReleaseNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Release Number' })),
  Visible: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Visible' })),
})
  .annotate({ description: 'Release class' })
  .annotate({ identifier: 'ContentSubmission.Shared.BusinessEntities.Release' })

export type ContentSubmissionSharedBusinessEntitiesRelease = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = Schema.Struct({
  Entities: Schema.Array(ContentSubmissionSharedBusinessEntitiesReleaseSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.Release_' })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease = Schema.Schema.Type<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = Schema.Struct({
  ContentDefinitionID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the ContentDefinition.',
    }),
  ),
  UserContentDefinitionID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Read Only. The ID of the User to ContentDefinition relationship.',
    }),
  ),
  UserID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the user.' }),
  ),
})
  .annotate({
    description: 'Relationship indicating that a User can manage submissions for the Content',
  })
  .annotate({ identifier: 'ContentSubmission.Shared.BusinessEntities.UserContentDefinition' })

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier:
        'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.UserContentDefinition_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition =
  Schema.Schema.Type<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
  >

export const DealerDBModelsDealerSchema = Schema.Struct({
  BillingAddress: Schema.optionalKey(Schema.String),
  BillingAddress2: Schema.optionalKey(Schema.String),
  BillingAddress3: Schema.optionalKey(Schema.String),
  BillingAddress4: Schema.optionalKey(Schema.String),
  BillingCity: Schema.optionalKey(Schema.String),
  BillingCountry: Schema.optionalKey(Schema.String),
  BillingCountryCode: Schema.optionalKey(Schema.String),
  BillingState: Schema.optionalKey(Schema.String),
  BillingZip: Schema.optionalKey(Schema.String),
  Brands: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  DealerCode: Schema.optionalKey(Schema.String),
  DealerName: Schema.optionalKey(Schema.String),
  DealerStatus: Schema.optionalKey(Schema.String),
  DealerStatusUpdateDate: Schema.optionalKey(Schema.String),
  Filler: Schema.optionalKey(Schema.String),
  IsValid: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  LanguagePreference: Schema.optionalKey(Schema.String),
  Region1: Schema.optionalKey(Schema.String),
  Region2: Schema.optionalKey(Schema.String),
  RegionMapping: Schema.optionalKey(Schema.String),
  RoleBrand: Schema.optionalKey(Schema.String),
  ShippingAddress2: Schema.optionalKey(Schema.String),
  ShippingAddress3: Schema.optionalKey(Schema.String),
  ShippingAddress4: Schema.optionalKey(Schema.String),
  ShippingCity: Schema.optionalKey(Schema.String),
  ShippingCountry: Schema.optionalKey(Schema.String),
  ShippingState: Schema.optionalKey(Schema.String),
  ShippingStreet: Schema.optionalKey(Schema.String),
  ShippingZip: Schema.optionalKey(Schema.String),
  Telephone: Schema.optionalKey(Schema.String),
  VATCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DealerDB.Models.Dealer' })

export type DealerDBModelsDealer = Schema.Schema.Type<typeof DealerDBModelsDealerSchema>

export const APIPagedResponseDealerDBModelsDealerSchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsDealerSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_DealerDB.Models.Dealer_' })

export type APIPagedResponseDealerDBModelsDealer = Schema.Schema.Type<
  typeof APIPagedResponseDealerDBModelsDealerSchema
>

export const DealerDBModelsDealersPerCountrySchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Country: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DealerDB.Models.DealersPerCountry' })

export type DealerDBModelsDealersPerCountry = Schema.Schema.Type<
  typeof DealerDBModelsDealersPerCountrySchema
>

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsDealersPerCountrySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_DealerDB.Models.DealersPerCountry_' })

export type APIPagedResponseDealerDBModelsDealersPerCountry = Schema.Schema.Type<
  typeof APIPagedResponseDealerDBModelsDealersPerCountrySchema
>

export const DealerDBModelsLicenseSchema = Schema.Struct({
  Active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if license is active.' }),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the license was created.' }),
  ),
  DeactivatedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the license was deactivated.' }),
  ),
  LicenseActivationType: Schema.optionalKey(
    Schema.Literals(['EDT', 'EDTLite']).annotate({
      description: 'The type of license (e.g. EDT, EDT Lite)',
    }),
  ),
  LicenseID: Schema.optionalKey(Schema.String.annotate({ description: 'The LicenseID' })),
  LicenseVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the license.' }),
  ),
  RefreshDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the license was refreshed.' }),
  ),
  SystemInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Information about the system which is licensed.' }),
  ),
  UpdatedLicenseVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The updated version of the license.  A value in this field indicates that the update has not been confirmed.',
    }),
  ),
  VoucherCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The voucher code that generated the license.' }),
  ),
}).annotate({ identifier: 'DealerDB.Models.License' })

export type DealerDBModelsLicense = Schema.Schema.Type<typeof DealerDBModelsLicenseSchema>

export const APIPagedResponseDealerDBModelsLicenseSchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsLicenseSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_DealerDB.Models.License_' })

export type APIPagedResponseDealerDBModelsLicense = Schema.Schema.Type<
  typeof APIPagedResponseDealerDBModelsLicenseSchema
>

export const DealerDBModelsVoucherHistorySchema = Schema.Struct({
  ChangedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Read-Only. The date the voucher was created.' }),
  ),
  DealerCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The dealer code the voucher is assigned to.  Required for commercial vouchers.',
    }),
  ),
  Deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Read-Only. True if voucher has been deleted.' }),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address. Required for Internal Vouchers' }),
  ),
  ExpirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The expiration date of the voucher. Required for Temporary Vouchers.',
    }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the voucher history item',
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
        'The order number of a commercial license. Required for Commercial Vouchers. Not supported for other Vouchers.',
    }),
  ),
  Punched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if voucher has aleady been used.  False if the voucher has not been used.',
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
    Schema.String.annotate({ description: 'Required for Internal Vouchers' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['Commercial', 'Internal', 'Temporary', 'RightToRepair']).annotate({
      description: 'The type of voucher.',
    }),
  ),
  VoucherCode: Schema.optionalKey(Schema.String.annotate({ description: 'The voucher code.' })),
}).annotate({ identifier: 'DealerDB.Models.VoucherHistory' })

export type DealerDBModelsVoucherHistory = Schema.Schema.Type<
  typeof DealerDBModelsVoucherHistorySchema
>

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsVoucherHistorySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_DealerDB.Models.VoucherHistory_' })

export type APIPagedResponseDealerDBModelsVoucherHistory = Schema.Schema.Type<
  typeof APIPagedResponseDealerDBModelsVoucherHistorySchema
>

export const DealerDBModelsVoucherSchema = Schema.Struct({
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
    Schema.Boolean.annotate({ description: 'Read-Only. True if voucher has been deleted.' }),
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
      description: 'True if voucher has aleady been used.  False if the voucher has not been used.',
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
  VoucherCode: Schema.optionalKey(Schema.String.annotate({ description: 'The voucher code.' })),
})
  .annotate({ description: 'A voucher for EDT activation' })
  .annotate({ identifier: 'DealerDB.Models.Voucher' })

export type DealerDBModelsVoucher = Schema.Schema.Type<typeof DealerDBModelsVoucherSchema>

export const APIPagedResponseDealerDBModelsVoucherSchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsVoucherSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_DealerDB.Models.Voucher_' })

export type APIPagedResponseDealerDBModelsVoucher = Schema.Schema.Type<
  typeof APIPagedResponseDealerDBModelsVoucherSchema
>

export const UpdateSystemModelsPackageTypeSchema = Schema.Struct({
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
  Description: Schema.String.annotate({ description: 'The description of the package type' }),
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
      description: 'Optional. The StringID used to localize the description of the PackageType',
    }),
  ),
  LocalizedName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The StringID used to localize the name of the PackageType',
    }),
  ),
  MaxDeltaPackages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of "chained" delta packages to use when updating the client',
    }),
  ),
  PackageTypeID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Read Only. The package type id.' }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.PackageType' })

export type UpdateSystemModelsPackageType = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsAvailableSubscriptionSchema = Schema.Struct({
  PackageType: Schema.optionalKey(UpdateSystemModelsPackageTypeSchema),
  SubscriptionType: Schema.optionalKey(
    Schema.Literals(['Required', 'IncludeByDefault', 'ExcludeByDefault']).annotate({
      description: 'The type of subscription supported.',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.AvailableSubscription' })

export type UpdateSystemModelsAvailableSubscription = Schema.Schema.Type<
  typeof UpdateSystemModelsAvailableSubscriptionSchema
>

export const UpdateSystemModelsUpdateGroupSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'The description of the update group' }),
  ID: Schema.optionalKey(Schema.String),
  InventoryFrequency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
    }),
  ),
  InventoryPackage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Package ID of the package used for inventory' }),
  ),
  LocalizedDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The StringID used to localize the description of the update group',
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
    Schema.String.annotate({ description: 'The value to validate the ValidationField against.' }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.UpdateGroup' })

export type UpdateSystemModelsUpdateGroup = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateGroupSchema
>

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = Schema.Struct({
  AvailableSubscriptions: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsAvailableSubscriptionSchema).annotate({
      description: 'The available subscriptions for this update group.',
    }),
  ),
  UpdateGroup: Schema.optionalKey(UpdateSystemModelsUpdateGroupSchema),
}).annotate({ identifier: 'UpdateSystem.Models.AvailableUpdateGroupSubscription' })

export type UpdateSystemModelsAvailableUpdateGroupSubscription = Schema.Schema.Type<
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema =
  Schema.Struct({
    Entities: Schema.Array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema).annotate({
      readOnly: true,
    }),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier: 'API.PagedResponse_UpdateSystem.Models.AvailableUpdateGroupSubscription_',
    })

export type APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const UpdateSystemModelsBundleSchema = Schema.Struct({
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
}).annotate({ identifier: 'UpdateSystem.Models.Bundle' })

export type UpdateSystemModelsBundle = Schema.Schema.Type<typeof UpdateSystemModelsBundleSchema>

export const APIPagedResponseUpdateSystemModelsBundleSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsBundleSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.Bundle_' })

export type APIPagedResponseUpdateSystemModelsBundle = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsBundleSchema
>

export const UpdateSystemModelsClientStatusSchema = Schema.Struct({
  ClientID: Schema.optionalKey(Schema.String.annotate({ description: 'The Client ID' })),
  LastCheckin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The time of the client's last check-in" }),
  ),
  MinutesElapsed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of minutes that have passed since the last check-in',
    }),
  ),
  ReportResult: Schema.optionalKey(
    Schema.String.annotate({
      description: "The result for the client included in the UpdateGroup's report",
    }),
  ),
  ReportResultIsValid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the result for the client matches what is expected for the UpdateGroup',
    }),
  ),
  ReportValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value for the client included in the UpdateGroup's report",
    }),
  ),
  Tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'A descriptive name for the client' }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.ClientStatus' })

export type UpdateSystemModelsClientStatus = Schema.Schema.Type<
  typeof UpdateSystemModelsClientStatusSchema
>

export const UpdateSystemModelsPagedClientStatusMetadataSchema = Schema.Struct({
  Limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of entities this paged response is limited to.',
    readOnly: true,
  }),
  Offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of entities prior to this page of items.',
    readOnly: true,
  }),
  ReportResultExpected: Schema.String.annotate({
    description: 'The label for data contained in ClientStatus.ReportResults',
  }),
  ReportResultLabel: Schema.String.annotate({
    description: 'The label for data contained in ClientStatus.ReportResults',
  }),
  ReportValueLabel: Schema.String.annotate({
    description: 'The label for data contained in ClientStatus.ReportValue',
  }),
  TotalCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of entities matching the request.',
    readOnly: true,
  }),
}).annotate({ identifier: 'UpdateSystem.Models.PagedClientStatusMetadata' })

export type UpdateSystemModelsPagedClientStatusMetadata = Schema.Schema.Type<
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema
>

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  Schema.Struct({
    Entities: Schema.Array(UpdateSystemModelsClientStatusSchema).annotate({ readOnly: true }),
    Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
  })
    .annotate({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .annotate({
      identifier:
        'API.PagedResponse_UpdateSystem.Models.ClientStatus_UpdateSystem.Models.PagedClientStatusMetadata_',
    })

export type APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata =
  Schema.Schema.Type<
    typeof APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema
  >

export const UpdateSystemModelsClientSchema = Schema.Struct({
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
}).annotate({ identifier: 'UpdateSystem.Models.Client' })

export type UpdateSystemModelsClient = Schema.Schema.Type<typeof UpdateSystemModelsClientSchema>

export const APIPagedResponseUpdateSystemModelsClientSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsClientSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.Client_' })

export type APIPagedResponseUpdateSystemModelsClient = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsClientSchema
>

export const UpdateSystemModelsPackageStatusSchema = Schema.Struct({
  ClientID: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the client' })),
  ClientKey: Schema.optionalKey(Schema.String.annotate({ description: "The client's tag" })),
  DownloadTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of time spent downloading' }),
  ),
  Downloaded: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of bytes downloaded' }),
  ),
  InstallCompleted: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the package completed' }),
  ),
  InstallResult: Schema.optionalKey(Schema.String.annotate({ description: 'The package result' })),
  InstallStarted: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the package was started' }),
  ),
  InstallTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of time required to run the package' }),
  ),
  Percentage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The download completion percentage' }),
  ),
  Size: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the package' }),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the status was last updated' }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.PackageStatus' })

export type UpdateSystemModelsPackageStatus = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageStatusSchema
>

export const UpdateSystemModelsPackageStatusSummarySchema = Schema.Struct({
  AverageDownloadTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The average time required to complete the download' }),
  ),
  AverageInstallTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The average time required to complete the install' }),
  ),
  Downloaded: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of clients that have completed the download' }),
  ),
  Error: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The result of the install' }),
  ),
  Installed: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of clients that have completed the install' }),
  ),
  Package: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the package' })),
  PackageID: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the package' })),
  PackageStatusItems: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsPackageStatusSchema).annotate({
      description: 'The individual package status items',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.PackageStatusSummary' })

export type UpdateSystemModelsPackageStatusSummary = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageStatusSummarySchema
>

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageStatusSummarySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.PackageStatusSummary_' })

export type APIPagedResponseUpdateSystemModelsPackageStatusSummary = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema
>

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = Schema.Struct({
  BundleID: Schema.String.annotate({ description: 'The bundle to include the package in.' }),
  PackageTypeID: Schema.String.annotate({
    description: 'The package type id of the package to include',
  }),
  PackageVersion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The package version of the package to include',
  }),
  Priority: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description:
      'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
  }),
  SubscriptionType: Schema.optionalKey(
    Schema.Literals(['Required', 'IncludeByDefault', 'ExcludeByDefault']).annotate({
      description:
        'Optional. The type of subscription supported.  The default subscription type is Required.',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.PackageTypeIDtoBundle' })

export type UpdateSystemModelsPackageTypeIDtoBundle = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageTypeIDtoBundleSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.PackageTypeIDtoBundle_' })

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageTypeSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.PackageType_' })

export type APIPagedResponseUpdateSystemModelsPackageType = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsPackageSchema = Schema.Struct({
  Autorun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Value is true if package should run automatically. Default value is false.',
    }),
  ),
  CRC: Schema.String.annotate({ description: 'The CRC used to validate the download.' }),
  Description: Schema.String.annotate({ description: 'The package description' }),
  LocalizedName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The StringID used to localize the name of the Package',
    }),
  ),
  Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes about the package' })),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
      }),
  ),
  Switches: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The command line arguments for the package.  Default value is an empty string.',
    }),
  ),
  Url: Schema.String.annotate({ description: 'The Url to download the package from.' }),
  Version: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The version.' }),
}).annotate({ identifier: 'UpdateSystem.Models.Package' })

export type UpdateSystemModelsPackage = Schema.Schema.Type<typeof UpdateSystemModelsPackageSchema>

export const APIPagedResponseUpdateSystemModelsPackageSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.Package_' })

export type APIPagedResponseUpdateSystemModelsPackage = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsPackageSchema
>

export const UpdateSystemModelsPriorityPackageSchema = Schema.Struct({
  Autorun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
    }),
  ),
  CRC: Schema.optionalKey(
    Schema.String.annotate({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  ClientID: Schema.String.annotate({
    description: 'The ID of the client to receive the priority package',
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  PackageID: Schema.String.annotate({
    description: 'The ID of the package to push as a priority package.',
  }),
  PackageTypeID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  PreviousVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Read Only. From the package specified by package ID.',
    }),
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
    Schema.Boolean.annotate({
      description: 'Read Only. From the package specified by package ID.',
    }),
  ),
  RemoveOnSuccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Read Only. From the package specified by package ID.',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Read Only. From the package specified by package ID.' }),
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
    Schema.String.annotate({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  Version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Read Only. From the package specified by package ID.',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.PriorityPackage' })

export type UpdateSystemModelsPriorityPackage = Schema.Schema.Type<
  typeof UpdateSystemModelsPriorityPackageSchema
>

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPriorityPackageSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.PriorityPackage_' })

export type APIPagedResponseUpdateSystemModelsPriorityPackage = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsPriorityPackageSchema
>

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = Schema.Struct({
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
  RelationshipID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
    }),
  ),
  UpdateGroupID: Schema.String.annotate({
    description: 'Read Only after creation. The update group to subscribe to.',
  }),
}).annotate({ identifier: 'UpdateSystem.Models.UpdateGroupClientRelationship' })

export type UpdateSystemModelsUpdateGroupClientRelationship = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsUpdateGroupClientRelationshipSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupClientRelationship_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = Schema.Struct({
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
  UpdateGroupSubscriptionID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.UpdateGroupSubscription' })

export type UpdateSystemModelsUpdateGroupSubscription = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupSubscription_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsUpdateGroupSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
})
  .annotate({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .annotate({ identifier: 'API.PagedResponse_UpdateSystem.Models.UpdateGroup_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroup = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema
>

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = Schema.Struct({
  ExpirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  IsValid: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AuthorizationCodes.Shared.Models.CodeValidationModel' })

export type AuthorizationCodesSharedModelsCodeValidationModel = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema
>

export const BuildSystemSharedInterfacesIParameterValueSchema = Schema.Struct({
  Direction: Schema.optionalKey(
    Schema.Literals(['Input', 'Output']).annotate({
      description:
        'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the name of the parameter.' }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the value of the parameter.' }),
  ),
})
  .annotate({
    description: 'Declares members that must be implemented by parameter value objects.',
  })
  .annotate({ identifier: 'BuildSystem.Shared.Interfaces.IParameterValue' })

export type BuildSystemSharedInterfacesIParameterValue = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIParameterValueSchema
>

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = Schema.Struct({
  CurrentStep: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets or sets the number of the step the activity is currently running.',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate({
      description: 'Gets or sets the status of the activity run.',
    }),
  ),
  StepProgress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets or sets a measurement of the current progress of the current step.',
    }),
  ),
  StepStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Gets or sets a description of the current status of the currently \r\n            running step.',
    }),
  ),
})
  .annotate({
    description:
      'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
  })
  .annotate({ identifier: 'BuildSystem.Shared.Interfaces.IActivityRunStatus' })

export type BuildSystemSharedInterfacesIActivityRunStatus = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema
>

export const BuildSystemSharedInterfacesIParameterMappingSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'name' })),
  Source: Schema.optionalKey(Schema.String.annotate({ description: 'Source' })),
  SourceType: Schema.optionalKey(
    Schema.Literals(['Constant', 'Variable']).annotate({ description: 'SourceType' }),
  ),
})
  .annotate({ description: 'IParameterMapping' })
  .annotate({ identifier: 'BuildSystem.Shared.Interfaces.IParameterMapping' })

export type BuildSystemSharedInterfacesIParameterMapping = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIParameterMappingSchema
>

export const BuildSystemSharedInterfacesIActivityStepSchema = Schema.Struct({
  ActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ActivityID' }),
  ),
  ActivityStepID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ActivityStepID',
      readOnly: true,
    }),
  ),
  ImplementationID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Implementation ID', readOnly: true }),
  ),
  ParameterMappings: Schema.optionalKey(
    Schema.Array(BuildSystemSharedInterfacesIParameterMappingSchema).annotate({
      description: 'ParameterMappings',
    }),
  ),
  RunOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'run order' }),
  ),
  StepID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'step id' }),
  ),
  StepName: Schema.optionalKey(
    Schema.String.annotate({ description: 'steo name', readOnly: true }),
  ),
  UseConfig: Schema.optionalKey(Schema.String.annotate({ description: 'UseConfig' })),
})
  .annotate({ description: 'IActivityStep' })
  .annotate({ identifier: 'BuildSystem.Shared.Interfaces.IActivityStep' })

export type BuildSystemSharedInterfacesIActivityStep = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIActivityStepSchema
>

export const BuildSystemSharedInterfacesIActivityRunSchema = Schema.Struct({
  ActivityRunID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ActivityRunID',
      readOnly: true,
    }),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'EndDate', readOnly: true }),
  ),
  JobActivityID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'JobActivityID',
      readOnly: true,
    }),
  ),
  JobRunID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'JobRunID', readOnly: true }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(BuildSystemSharedInterfacesIParameterValueSchema).annotate({
      description: 'Parameters',
    }),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'StartDate', readOnly: true }),
  ),
  Status: Schema.optionalKey(BuildSystemSharedInterfacesIActivityRunStatusSchema),
  Steps: Schema.optionalKey(
    Schema.Array(BuildSystemSharedInterfacesIActivityStepSchema).annotate({
      description: 'Steps',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'IActivityRun' })
  .annotate({ identifier: 'BuildSystem.Shared.Interfaces.IActivityRun' })

export type BuildSystemSharedInterfacesIActivityRun = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIActivityRunSchema
>

export const BuildSystemSharedInterfacesIJobRunSchema = Schema.Struct({
  ActivityRuns: Schema.optionalKey(
    Schema.Array(BuildSystemSharedInterfacesIActivityRunSchema).annotate({
      description: 'ActivityRuns',
    }),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'end date' }),
  ),
  JobID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'job id' }),
  ),
  JobRunID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'JobRunID', readOnly: true }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(BuildSystemSharedInterfacesIParameterValueSchema).annotate({
      description: 'Parameters',
      readOnly: true,
    }),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start Date' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).annotate({
      description: 'status',
    }),
  ),
})
  .annotate({ description: 'interface of JobRun' })
  .annotate({ identifier: 'BuildSystem.Shared.Interfaces.IJobRun' })

export type BuildSystemSharedInterfacesIJobRun = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIJobRunSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = Schema.Struct({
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
      description: 'A description of how release notes for this Content Submission Type are used',
    }),
  ),
})
  .annotate({ description: 'A type of content available for submission' })
  .annotate({ identifier: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionType' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema
>

export const DealerDBModelsEDTLiteRegistrationSchema = Schema.Struct({
  DealerCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dealer code with which the EDT Lite was created.' }),
  ),
  ExpirationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date at which the content of the EDT Lite expires.' }),
  InstanceID: Schema.String.annotate({ description: 'The identifier for the EDT Lite.' }),
  VoucherCode: Schema.String.annotate({
    description: 'The voucher code with which the EDT Lite was created.',
  }),
})
  .annotate({ description: 'Registration for an EDT Lite' })
  .annotate({ identifier: 'DealerDB.Models.EDTLiteRegistration' })

export type DealerDBModelsEDTLiteRegistration = Schema.Schema.Type<
  typeof DealerDBModelsEDTLiteRegistrationSchema
>

export const DealerDBModelsLicenseActivationSchema = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
    }),
  ),
  LicenseData: Schema.optionalKey(
    Schema.String.annotate({ description: 'The license data in base64 format.' }),
  ),
}).annotate({ identifier: 'DealerDB.Models.LicenseActivation' })

export type DealerDBModelsLicenseActivation = Schema.Schema.Type<
  typeof DealerDBModelsLicenseActivationSchema
>

export const DealerDBModelsLicenseActivationConfirmSchema = Schema.Struct({
  LicenseVersion: Schema.String.annotate({ description: 'The license version to confirm' }),
}).annotate({ identifier: 'DealerDB.Models.LicenseActivationConfirm' })

export type DealerDBModelsLicenseActivationConfirm = Schema.Schema.Type<
  typeof DealerDBModelsLicenseActivationConfirmSchema
>

export const DealerDBModelsLicenseActivationCreateSchema = Schema.Struct({
  DealerCode: Schema.String.annotate({
    description: 'The Dealer Code of the dealer activating the license',
  }),
  LicenseActivationType: Schema.optionalKey(
    Schema.Literals(['EDT', 'EDTLite']).annotate({
      description: 'The type of license to create (e.g. EDT, EDT Lite)',
    }),
  ),
  PostalCode: Schema.String.annotate({ description: "The dealer's postal code (zip code)" }),
  SystemInfo: Schema.String.annotate({
    description: 'Information about  the system being activated',
  }),
  VoucherCode: Schema.String.annotate({ description: 'The Voucher Code to use for activation' }),
}).annotate({ identifier: 'DealerDB.Models.LicenseActivationCreate' })

export type DealerDBModelsLicenseActivationCreate = Schema.Schema.Type<
  typeof DealerDBModelsLicenseActivationCreateSchema
>

export const DealerDBModelsLicenseActivationUpdateSchema = Schema.Struct({
  LicenseVersion: Schema.String.annotate({ description: 'The license version to update' }),
  SystemInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Information about  the system being activated' }),
  ),
}).annotate({ identifier: 'DealerDB.Models.LicenseActivationUpdate' })

export type DealerDBModelsLicenseActivationUpdate = Schema.Schema.Type<
  typeof DealerDBModelsLicenseActivationUpdateSchema
>

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = Schema.Struct({
  LanguageIDs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The IDs of languages for which translaions in this translation set have been requested',
    }),
  ),
  StringCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The count of unique string definitions contained in this translation set',
    }),
  ),
})
  .annotate({ description: 'Statistics for a translation set' })
  .annotate({ identifier: 'GlobalResources.Shared.Models.TranslationSetStatistics' })

export type GlobalResourcesSharedModelsTranslationSetStatistics = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema
>

export const SystemObjectSchema = Schema.Struct({}).annotate({ identifier: 'System.Object' })

export type SystemObject = Schema.Schema.Type<typeof SystemObjectSchema>

export const UpdateSystemModelsAttributeValueSchema = Schema.Struct({
  Key: Schema.String.annotate({ description: 'The attribute name' }),
  TimeStamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Read Only. The timestamp.' }),
  ),
  Value: Schema.optionalKey(Schema.String.annotate({ description: 'The value' })),
}).annotate({ identifier: 'UpdateSystem.Models.AttributeValue' })

export type UpdateSystemModelsAttributeValue = Schema.Schema.Type<
  typeof UpdateSystemModelsAttributeValueSchema
>

export const UpdateSystemModelsCategorySchema = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(UpdateSystemModelsAttributeValueSchema)),
  category: Schema.String.annotate({ description: 'The category name' }),
}).annotate({ identifier: 'UpdateSystem.Models.Category' })

export type UpdateSystemModelsCategory = Schema.Schema.Type<typeof UpdateSystemModelsCategorySchema>

export const UpdateSystemModelsCheckinResultSchema = Schema.Struct({
  Packages: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsPackageSchema).annotate({
      description: 'The packages for the client to run.',
    }),
  ),
  RemovePackages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The package ids for the client to remove.',
    }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.CheckinResult' })

export type UpdateSystemModelsCheckinResult = Schema.Schema.Type<
  typeof UpdateSystemModelsCheckinResultSchema
>

export const UpdateSystemModelsPackageReportSchema = Schema.Struct({
  Categories: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsCategorySchema).annotate({
      description: "The package report's categories.",
    }),
  ),
  PackageDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Read Only. The package description' }),
  ),
  PackageID: Schema.optionalKey(Schema.String.annotate({ description: 'The PackageID.' })),
}).annotate({ identifier: 'UpdateSystem.Models.PackageReport' })

export type UpdateSystemModelsPackageReport = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageReportSchema
>

export const UpdateSystemModelsClientInfoSchema = Schema.Struct({
  ClientID: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the client' })),
  Package: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsPackageReportSchema).annotate({ description: 'The packages' }),
  ),
}).annotate({ identifier: 'UpdateSystem.Models.ClientInfo' })

export type UpdateSystemModelsClientInfo = Schema.Schema.Type<
  typeof UpdateSystemModelsClientInfoSchema
>

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = Schema.Struct({
  BundleNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ClientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReleaseName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateSystem.Models.UpdateMetricsData.ActiveVersionByClientRecord' })

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = Schema.Struct({
  ClientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  State: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateSystem.Models.UpdateMetricsData.CurrentStateByClientRecord' })

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = Schema.Struct({
  ClientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ErrorCode: Schema.optionalKey(Schema.String),
  LongDescription: Schema.optionalKey(Schema.String),
  ShortDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateSystem.Models.UpdateMetricsData.PackageErrorsRecord' })

export type UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataSchema = Schema.Struct({
  ActiveVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Active version (bundle number) of update type.' }),
  ),
  ActiveVersionByClient: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema).annotate({
      description: 'Generic collection that is of type ActiveVersionByClientRecord',
    }),
  ),
  CurrentStateByClient: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema).annotate({
      description: 'Generic collection that is of type CurrentStateByClientRecord',
    }),
  ),
  CutOffDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date that has been configured to only show the most recent clients with a cut off date. (Ex. year from current date)',
    }),
  ),
  DataRefreshed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Data was refreshed at this time.' }),
  ),
  FilteredClientCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sum of clients represented\r\n            Filtered by updateType and lastCheckedInDate',
    }),
  ),
  PackageErrors: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema).annotate({
      description: 'Generic collection that is of type PackageErrorsRecord',
    }),
  ),
  TotalClientCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total clients we have ever serviced',
    }),
  ),
})
  .annotate({ description: 'Model that retrieves the data for UpdateMetrics' })
  .annotate({ identifier: 'UpdateSystem.Models.UpdateMetricsData' })

export type UpdateSystemModelsUpdateMetricsData = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataSchema
>

export const APIModelsUserRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)),
    },
    'application/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
    'text/json': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
    'text/xml': { schema: resolver(Schema.toStandardSchemaV1(APIModelsUserSchema)) },
  },
  description: 'The user',
  required: true,
}
export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
  },
  description: 'An authorization code definition.',
  required: true,
}
export const AuthorizationCodesSharedModelsCategoryRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'application/xml': {
      schema: resolver(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'text/json': {
      schema: resolver(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'text/xml': {
      schema: resolver(Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
  },
  description: 'An authorization category.',
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
        ),
      ),
    },
    'application/x-www-form-urlencoded': {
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
  description: 'The Content Submission Type',
  required: true,
}
export const GlobalResourcesSharedModelsLanguageRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'application/xml': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'text/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'text/xml': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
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
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        ),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        ),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        ),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        ),
      ),
    },
  },
  required: true,
}
export const OASSupportSharedModelsTranslationKeyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'application/xml': {
      schema: resolver(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'text/json': {
      schema: resolver(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'text/xml': {
      schema: resolver(Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
  },
  required: true,
}
export const UpdateSystemModelsUpdateGroupSubscriptionArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
  },
  required: true,
}
