import { defineHandler } from 'hono/factory'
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
}).annotate({ description: 'An AGCO Power ECU' })

export type AGCOPowerServicesModelsECU = Schema.Schema.Type<typeof AGCOPowerServicesModelsECUSchema>

export const AGCOPowerServicesModelsProductionDataSchema = Schema.Struct({
  DataType: Schema.String.annotate({
    description:
      "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
  }),
  DataValues: Schema.String.annotate({ description: 'Raw values of the calibration data' }),
}).annotate({ description: 'Production data for an AGCO Power engine.' })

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
}).annotate({ description: 'Status of a voucher in the AGCO Power system' })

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
})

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
})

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
}).annotate({
  description: 'Represents the model used to define how a type of authorization code is generated.',
})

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
}).annotate({ description: 'Metadata for the paged response' })

export type APIPagedResponseMetadata = Schema.Schema.Type<typeof APIPagedResponseMetadataSchema>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  Schema.Struct({
    Entities: Schema.optionalKey(
      Schema.Array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema).annotate({
        readOnly: true,
      }),
    ),
    Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  Schema.Schema.Type<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
  >

export const AuthorizationCodesSharedModelsParameterSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: 'The name of the parameter. May not be updated.' }),
  Value: Schema.String.annotate({ description: 'The value of the parameter. May not be updated.' }),
}).annotate({ description: 'A parameter used to create an authorization code.' })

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
}).annotate({
  description:
    'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
})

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
)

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
})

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
}).annotate({ description: 'A category for Authorization Code Definitions' })

export type AuthorizationCodesSharedModelsCategory = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsCategorySchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = Schema.Struct({
  Email: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Username: Schema.optionalKey(Schema.String),
})

export type AuthorizationCodesSharedModelsAuthorizationCodeUser = Schema.Schema.Type<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema
>

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = Schema.Struct({
  Categories: Schema.optionalKey(Schema.Array(AuthorizationCodesSharedModelsCategorySchema)),
  User: Schema.optionalKey(AuthorizationCodesSharedModelsAuthorizationCodeUserSchema),
})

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
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport = Schema.Schema.Type<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(AuthorizationCodesSharedModelsCategorySchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({ description: 'A language used for string translations.' })

export type GlobalResourcesSharedModelsFileDownload = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsFileDownloadSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsFileDownloadSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema
>

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the GlobalImage Categories.' }),
  ),
  Name: Schema.String.annotate({ description: 'The name of the globalImage Catetory.' }),
}).annotate({ description: 'An image category from the Global Image library.' })

export type GlobalResourcesSharedModelsGlobalImageCategory = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({ description: 'An image from the Global Image library.' })

export type GlobalResourcesSharedModelsGlobalImage = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsGlobalImageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsGlobalImageSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({ description: 'A language used for string translations.' })

export type GlobalResourcesSharedModelsLanguage = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsLanguageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsLanguageSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({ description: 'A translation of a string in a specific language' })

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
}).annotate({ description: 'The definition of a string to be translated' })

export type GlobalResourcesSharedModelsStringDefinition = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition = Schema.Schema.Type<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsStringTranslationSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({ description: 'A request to translate specified strings into specified locales' })

export type GlobalResourcesSharedModelsTranslationRequest = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationRequestSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsTranslationRequestSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({ description: 'An attribute of a' })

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
}).annotate({ description: 'Information needed to translate a string in a translation set' })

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
}).annotate({
  description:
    'The resulting translation in a translation set.  is the  to which the string will be translated.',
})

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
)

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
}).annotate({ description: 'A set of strings submitted for translation' })

export type GlobalResourcesSharedModelsTranslationSet = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(GlobalResourcesSharedModelsTranslationSetSchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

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
}).annotate({
  description:
    'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
})

export type OASSupportSharedModelsTranslationKey = Schema.Schema.Type<
  typeof OASSupportSharedModelsTranslationKeySchema
>

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = Schema.Struct({
  Entities: Schema.optionalKey(
    Schema.Array(OASSupportSharedModelsTranslationKeySchema).annotate({ readOnly: true }),
  ),
  Metadata: Schema.optionalKey(APIPagedResponseMetadataSchema),
})

export type APIIPagedResponseOASSupportSharedModelsTranslationKey = Schema.Schema.Type<
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema
>

export const APIModelsApiErrorSchema = Schema.Struct({
  DeveloperMessage: Schema.optionalKey(Schema.String),
  ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MoreInfo: Schema.optionalKey(Schema.String),
  UserMessage: Schema.optionalKey(Schema.String),
})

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
})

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
})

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
})

export type APIModelsLog = Schema.Schema.Type<typeof APIModelsLogSchema>

export const APIModelsNotificationSchema = Schema.Struct({
  CC_Addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  IsBodyHtml: Schema.Boolean,
  MessageBody: Schema.String,
  Subject: Schema.String,
  To_Addresses: Schema.Array(Schema.String),
})

export type APIModelsNotification = Schema.Schema.Type<typeof APIModelsNotificationSchema>

export const APIModelsPasswordResetSchema = Schema.Struct({
  NewPassword: Schema.String.annotate({ description: 'The new password' }),
  Token: Schema.String.annotate({ description: 'The password reset token' }),
})

export type APIModelsPasswordReset = Schema.Schema.Type<typeof APIModelsPasswordResetSchema>

export const APIModelsPasswordResetRequestSchema = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description: 'The query string parameter name to use for supplying the password reset token',
  }),
  Url: Schema.String.annotate({ description: 'The URL to direct the user to reset the password.' }),
  Username: Schema.String.annotate({ description: 'The username to reset the password for' }),
})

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
})

export type APIModelsPermission = Schema.Schema.Type<typeof APIModelsPermissionSchema>

export const APIModelsRoleSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'Role description' }),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: "The role's identifier." }),
  ),
  Name: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)).annotate({
    description: 'The name of the role. Must be alpha-numeric strings separated by a period (.).',
  }),
}).annotate({ description: 'Defines an API Role' })

export type APIModelsRole = Schema.Schema.Type<typeof APIModelsRoleSchema>

export const APIModelsRolePermissionChangeSchema = Schema.Struct({
  Action: Schema.Literals(['Grant', 'Revoke']).annotate({ description: 'The action to take.' }),
  Permission: Schema.String.annotate({
    description: 'The name of the permission to grant or revoke.',
  }),
}).annotate({ description: 'Change to the Permissions that a Role is given.' })

export type APIModelsRolePermissionChange = Schema.Schema.Type<
  typeof APIModelsRolePermissionChangeSchema
>

export const APIModelsRoleUserChangeSchema = Schema.Struct({
  Action: Schema.Literals(['Grant', 'Revoke']).annotate({
    description: 'The action to take with the user',
  }),
  Id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'The Id of the User' }),
})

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
})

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
})

export type APIModelsUser = Schema.Schema.Type<typeof APIModelsUserSchema>

export const APIModelsUserEffectivePermissionSchema = Schema.Struct({
  PermissionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PermissionName: Schema.optionalKey(Schema.String),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type APIModelsUserEffectivePermission = Schema.Schema.Type<
  typeof APIModelsUserEffectivePermissionSchema
>

export const APIModelsUserRoleChangeSchema = Schema.Struct({
  Action: Schema.Literals(['Grant', 'Revoke']).annotate({
    description: 'The action to take with the role',
  }),
  Name: Schema.String.annotate({ description: 'The name of the role' }),
})

export type APIModelsUserRoleChange = Schema.Schema.Type<typeof APIModelsUserRoleChangeSchema>

export const APIPagedResponseAPIModelsLogSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsLogSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseAPIModelsLog = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsLogSchema
>

export const APIPagedResponseAPIModelsPermissionSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsPermissionSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseAPIModelsPermission = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsPermissionSchema
>

export const APIPagedResponseAPIModelsRoleSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsRoleSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseAPIModelsRole = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsRoleSchema
>

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsUserEffectivePermissionSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseAPIModelsUserEffectivePermission = Schema.Schema.Type<
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema
>

export const APIPagedResponseAPIModelsUserSchema = Schema.Struct({
  Entities: Schema.Array(APIModelsUserSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'A DTO for an IParameterValue' })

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
}).annotate({ description: 'A DTO for an IActivityRunStatus' })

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
}).annotate({ description: 'A DTO for an IParameterMapping' })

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
}).annotate({ description: 'A DTO for an IActivityStep' })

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
}).annotate({ description: 'A DTO for an IActivityRun' })

export type BuildSystemSharedDTOActivityRun = Schema.Schema.Type<
  typeof BuildSystemSharedDTOActivityRunSchema
>

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOActivityRunSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'A DTO for an IParameter' })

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
}).annotate({ description: 'A DTO for an IActivity' })

export type BuildSystemSharedDTOActivity = Schema.Schema.Type<
  typeof BuildSystemSharedDTOActivitySchema
>

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOActivitySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'A DTO for an IAgentStatus' })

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
}).annotate({ description: 'Step Configuration' })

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
}).annotate({ description: 'A DTO for an IAgent' })

export type BuildSystemSharedDTOAgent = Schema.Schema.Type<typeof BuildSystemSharedDTOAgentSchema>

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOAgentSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'A DTO for an IJobRun' })

export type BuildSystemSharedDTOJobRun = Schema.Schema.Type<typeof BuildSystemSharedDTOJobRunSchema>

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOJobRunSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'A DTO for an IJobActivity' })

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
}).annotate({ description: 'A DTO for an IJob' })

export type BuildSystemSharedDTOJob = Schema.Schema.Type<typeof BuildSystemSharedDTOJobSchema>

export const APIPagedResponseBuildSystemSharedDTOJobSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOJobSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'Step' })

export type BuildSystemSharedDTOStep = Schema.Schema.Type<typeof BuildSystemSharedDTOStepSchema>

export const APIPagedResponseBuildSystemSharedDTOStepSchema = Schema.Struct({
  Entities: Schema.Array(BuildSystemSharedDTOStepSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
  }).annotate({ description: 'An attribute of a definition of the content for submission' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
}).annotate({ description: 'The definition of the content for submission' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinition = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema =
  Schema.Struct({
    Entities: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema).annotate(
      { readOnly: true },
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
}).annotate({ description: 'ContentReleaseVersion class' })

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
  }).annotate({ description: 'The definition of the content for submission' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
}).annotate({ description: 'A content submission' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmission = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema =
  Schema.Struct({
    Entities: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema).annotate(
      { readOnly: true },
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
}).annotate({ description: 'Release class' })

export type ContentSubmissionSharedBusinessEntitiesRelease = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = Schema.Struct({
  Entities: Schema.Array(ContentSubmissionSharedBusinessEntitiesReleaseSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({
  description: 'Relationship indicating that a User can manage submissions for the Content',
})

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition = Schema.Schema.Type<
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  Schema.Struct({
    Entities: Schema.Array(
      ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
    ).annotate({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
})

export type DealerDBModelsDealer = Schema.Schema.Type<typeof DealerDBModelsDealerSchema>

export const APIPagedResponseDealerDBModelsDealerSchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsDealerSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseDealerDBModelsDealer = Schema.Schema.Type<
  typeof APIPagedResponseDealerDBModelsDealerSchema
>

export const DealerDBModelsDealersPerCountrySchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Country: Schema.optionalKey(Schema.String),
})

export type DealerDBModelsDealersPerCountry = Schema.Schema.Type<
  typeof DealerDBModelsDealersPerCountrySchema
>

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsDealersPerCountrySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type DealerDBModelsLicense = Schema.Schema.Type<typeof DealerDBModelsLicenseSchema>

export const APIPagedResponseDealerDBModelsLicenseSchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsLicenseSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type DealerDBModelsVoucherHistory = Schema.Schema.Type<
  typeof DealerDBModelsVoucherHistorySchema
>

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsVoucherHistorySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
}).annotate({ description: 'A voucher for EDT activation' })

export type DealerDBModelsVoucher = Schema.Schema.Type<typeof DealerDBModelsVoucherSchema>

export const APIPagedResponseDealerDBModelsVoucherSchema = Schema.Struct({
  Entities: Schema.Array(DealerDBModelsVoucherSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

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
})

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
})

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
})

export type UpdateSystemModelsAvailableUpdateGroupSubscription = Schema.Schema.Type<
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema =
  Schema.Struct({
    Entities: Schema.Array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema).annotate({
      readOnly: true,
    }),
    Metadata: APIPagedResponseMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
})

export type UpdateSystemModelsBundle = Schema.Schema.Type<typeof UpdateSystemModelsBundleSchema>

export const APIPagedResponseUpdateSystemModelsBundleSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsBundleSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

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
})

export type UpdateSystemModelsPagedClientStatusMetadata = Schema.Schema.Type<
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema
>

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  Schema.Struct({
    Entities: Schema.Array(UpdateSystemModelsClientStatusSchema).annotate({ readOnly: true }),
    Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
  }).annotate({
    description: 'A response containing a page of results and metadata concerning the results',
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
})

export type UpdateSystemModelsClient = Schema.Schema.Type<typeof UpdateSystemModelsClientSchema>

export const APIPagedResponseUpdateSystemModelsClientSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsClientSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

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
})

export type UpdateSystemModelsPackageStatusSummary = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageStatusSummarySchema
>

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageStatusSummarySchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type UpdateSystemModelsPackageTypeIDtoBundle = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageTypeIDtoBundleSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageTypeSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type UpdateSystemModelsPackage = Schema.Schema.Type<typeof UpdateSystemModelsPackageSchema>

export const APIPagedResponseUpdateSystemModelsPackageSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPackageSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type UpdateSystemModelsPriorityPackage = Schema.Schema.Type<
  typeof UpdateSystemModelsPriorityPackageSchema
>

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsPriorityPackageSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type UpdateSystemModelsUpdateGroupClientRelationship = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsUpdateGroupClientRelationshipSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

export type UpdateSystemModelsUpdateGroupSubscription = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema).annotate({
    readOnly: true,
  }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription = Schema.Schema.Type<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = Schema.Struct({
  Entities: Schema.Array(UpdateSystemModelsUpdateGroupSchema).annotate({ readOnly: true }),
  Metadata: APIPagedResponseMetadataSchema,
}).annotate({
  description: 'A response containing a page of results and metadata concerning the results',
})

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
})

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
}).annotate({
  description: 'Declares members that must be implemented by parameter value objects.',
})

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
}).annotate({
  description:
    'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
})

export type BuildSystemSharedInterfacesIActivityRunStatus = Schema.Schema.Type<
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema
>

export const BuildSystemSharedInterfacesIParameterMappingSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'name' })),
  Source: Schema.optionalKey(Schema.String.annotate({ description: 'Source' })),
  SourceType: Schema.optionalKey(
    Schema.Literals(['Constant', 'Variable']).annotate({ description: 'SourceType' }),
  ),
}).annotate({ description: 'IParameterMapping' })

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
}).annotate({ description: 'IActivityStep' })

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
}).annotate({ description: 'IActivityRun' })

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
}).annotate({ description: 'interface of JobRun' })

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
}).annotate({ description: 'A type of content available for submission' })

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
}).annotate({ description: 'Registration for an EDT Lite' })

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
})

export type DealerDBModelsLicenseActivation = Schema.Schema.Type<
  typeof DealerDBModelsLicenseActivationSchema
>

export const DealerDBModelsLicenseActivationConfirmSchema = Schema.Struct({
  LicenseVersion: Schema.String.annotate({ description: 'The license version to confirm' }),
})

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
})

export type DealerDBModelsLicenseActivationCreate = Schema.Schema.Type<
  typeof DealerDBModelsLicenseActivationCreateSchema
>

export const DealerDBModelsLicenseActivationUpdateSchema = Schema.Struct({
  LicenseVersion: Schema.String.annotate({ description: 'The license version to update' }),
  SystemInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Information about  the system being activated' }),
  ),
})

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
}).annotate({ description: 'Statistics for a translation set' })

export type GlobalResourcesSharedModelsTranslationSetStatistics = Schema.Schema.Type<
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema
>

export const SystemObjectSchema = Schema.Struct({})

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
})

export type UpdateSystemModelsAttributeValue = Schema.Schema.Type<
  typeof UpdateSystemModelsAttributeValueSchema
>

export const UpdateSystemModelsCategorySchema = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(UpdateSystemModelsAttributeValueSchema)),
  category: Schema.String.annotate({ description: 'The category name' }),
})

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
})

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
})

export type UpdateSystemModelsPackageReport = Schema.Schema.Type<
  typeof UpdateSystemModelsPackageReportSchema
>

export const UpdateSystemModelsClientInfoSchema = Schema.Struct({
  ClientID: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the client' })),
  Package: Schema.optionalKey(
    Schema.Array(UpdateSystemModelsPackageReportSchema).annotate({ description: 'The packages' }),
  ),
})

export type UpdateSystemModelsClientInfo = Schema.Schema.Type<
  typeof UpdateSystemModelsClientInfoSchema
>

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = Schema.Struct({
  BundleNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ClientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReleaseName: Schema.optionalKey(Schema.String),
})

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = Schema.Struct({
  ClientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  State: Schema.optionalKey(Schema.String),
})

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = Schema.Struct({
  ClientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ErrorCode: Schema.optionalKey(Schema.String),
  LongDescription: Schema.optionalKey(Schema.String),
  ShortDescription: Schema.optionalKey(Schema.String),
})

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
}).annotate({ description: 'Model that retrieves the data for UpdateMetrics' })

export type UpdateSystemModelsUpdateMetricsData = Schema.Schema.Type<
  typeof UpdateSystemModelsUpdateMetricsDataSchema
>

export const APIModelsUserRequestBody = {
  content: {
    'application/json': { schema: APIModelsUserSchema },
    'application/x-www-form-urlencoded': { schema: APIModelsUserSchema },
    'application/xml': { schema: APIModelsUserSchema },
    'text/json': { schema: APIModelsUserSchema },
    'text/xml': { schema: APIModelsUserSchema },
  },
  description: 'The user',
  required: true,
}
export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionRequestBody = {
  content: {
    'application/json': { schema: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema },
    'application/x-www-form-urlencoded': {
      schema: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
    },
    'application/xml': { schema: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema },
    'text/json': { schema: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema },
    'text/xml': { schema: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema },
  },
  description: 'An authorization code definition.',
  required: true,
}
export const AuthorizationCodesSharedModelsCategoryRequestBody = {
  content: {
    'application/json': { schema: AuthorizationCodesSharedModelsCategorySchema },
    'application/x-www-form-urlencoded': { schema: AuthorizationCodesSharedModelsCategorySchema },
    'application/xml': { schema: AuthorizationCodesSharedModelsCategorySchema },
    'text/json': { schema: AuthorizationCodesSharedModelsCategorySchema },
    'text/xml': { schema: AuthorizationCodesSharedModelsCategorySchema },
  },
  description: 'An authorization category.',
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'application/xml': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'text/json': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'text/xml': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'application/xml': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'text/json': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'text/xml': {
      schema: Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeRequestBody = {
  content: {
    'application/json': {
      schema: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
    },
    'application/x-www-form-urlencoded': {
      schema: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
    },
    'application/xml': {
      schema: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
    },
    'text/json': { schema: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema },
    'text/xml': { schema: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema },
  },
  description: 'The Content Submission Type',
  required: true,
}
export const GlobalResourcesSharedModelsLanguageRequestBody = {
  content: {
    'application/json': { schema: GlobalResourcesSharedModelsLanguageSchema },
    'application/x-www-form-urlencoded': { schema: GlobalResourcesSharedModelsLanguageSchema },
    'application/xml': { schema: GlobalResourcesSharedModelsLanguageSchema },
    'text/json': { schema: GlobalResourcesSharedModelsLanguageSchema },
    'text/xml': { schema: GlobalResourcesSharedModelsLanguageSchema },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationRequestRequestBody = {
  content: {
    'application/json': { schema: GlobalResourcesSharedModelsTranslationRequestSchema },
    'application/x-www-form-urlencoded': {
      schema: GlobalResourcesSharedModelsTranslationRequestSchema,
    },
    'application/xml': { schema: GlobalResourcesSharedModelsTranslationRequestSchema },
    'text/json': { schema: GlobalResourcesSharedModelsTranslationRequestSchema },
    'text/xml': { schema: GlobalResourcesSharedModelsTranslationRequestSchema },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeRequestBody = {
  content: {
    'application/json': { schema: GlobalResourcesSharedModelsTranslationSetAttributeSchema },
    'application/x-www-form-urlencoded': {
      schema: GlobalResourcesSharedModelsTranslationSetAttributeSchema,
    },
    'application/xml': { schema: GlobalResourcesSharedModelsTranslationSetAttributeSchema },
    'text/json': { schema: GlobalResourcesSharedModelsTranslationSetAttributeSchema },
    'text/xml': { schema: GlobalResourcesSharedModelsTranslationSetAttributeSchema },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'application/xml': {
      schema: Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'text/json': { schema: Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema) },
    'text/xml': { schema: Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema) },
  },
  required: true,
}
export const OASSupportSharedModelsTranslationKeyRequestBody = {
  content: {
    'application/json': { schema: OASSupportSharedModelsTranslationKeySchema },
    'application/x-www-form-urlencoded': { schema: OASSupportSharedModelsTranslationKeySchema },
    'application/xml': { schema: OASSupportSharedModelsTranslationKeySchema },
    'text/json': { schema: OASSupportSharedModelsTranslationKeySchema },
    'text/xml': { schema: OASSupportSharedModelsTranslationKeySchema },
  },
  required: true,
}
export const UpdateSystemModelsUpdateGroupSubscriptionArrayRequestBody = {
  content: {
    'application/json': { schema: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
    'application/x-www-form-urlencoded': {
      schema: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema),
    },
    'application/xml': { schema: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
    'text/json': { schema: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
    'text/xml': { schema: Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
  },
  required: true,
}

export const getApiV2AftermarketServicesCertificatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const putApiV2AftermarketServicesECUsSerialNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String })),
  form: Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema),
  json: Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema),
  response: Schema.toStandardSchemaV1(AGCOPowerServicesModelsECUSchema),
})

export const getApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiV2AftermarketServicesEnginesSerialNumberProductionDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serialNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ EDTInstanceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AGCOPowerServicesModelsProductionDataSchema)),
})

export const getApiV2AftermarketServicesHelloHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiV2AftermarketServicesUserStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ voucherCode: Schema.String, dealerCode: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema),
})

export const putApiV2AftermarketServicesUserStatusesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema),
  json: Schema.toStandardSchemaV1(AGCOPowerServicesModelsUserStatusSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const putApiV2AuthenticatedUsersUserIDTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(APIModelsTokenOptionsSchema),
  json: Schema.toStandardSchemaV1(APIModelsTokenOptionsSchema),
})

export const postApiV2AuthenticationHandler = defineHandler({
  form: Schema.toStandardSchemaV1(APIModelsCredentialsSchema),
  json: Schema.toStandardSchemaV1(APIModelsCredentialsSchema),
  response: Schema.toStandardSchemaV1(APIModelsAuthenticatedUserSchema),
})

export const getApiV2AuthenticationIsAliveHandler = defineHandler({})

export const postApiV2AuthenticationRequestPasswordResetHandler = defineHandler({
  form: Schema.toStandardSchemaV1(APIModelsPasswordResetRequestSchema),
  json: Schema.toStandardSchemaV1(APIModelsPasswordResetRequestSchema),
})

export const postApiV2AuthenticationResetPaswordHandler = defineHandler({
  form: Schema.toStandardSchemaV1(APIModelsPasswordResetSchema),
  json: Schema.toStandardSchemaV1(APIModelsPasswordResetSchema),
})

export const getApiV2AuthorizationCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
  ),
})

export const postApiV2AuthorizationCategoriesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema),
  json: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2AuthorizationCategoriesUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
  ),
})

export const putApiV2AuthorizationCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema),
  json: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema),
})

export const deleteApiV2AuthorizationCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV2AuthorizationCategoriesIdUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const deleteApiV2AuthorizationCategoriesIdUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2AuthorizationCodeDefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  ),
})

export const postApiV2AuthorizationCodeDefinitionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          .annotate({ description: 'The ID of the user that created this definition. Read only.' }),
      ),
      CreatedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'A timestamp of when this definition was created. Read only.' }),
      ),
      DataFields: Schema.optionalKey(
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
          .annotate({ description: 'The ID of the user that deleted this definition. Read only.' }),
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String, categoryID: Schema.String })),
})

export const deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String, categoryID: Schema.String })),
})

export const getApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  ),
})

export const putApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
          .annotate({ description: 'The ID of the user that created this definition. Read only.' }),
      ),
      CreatedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'A timestamp of when this definition was created. Read only.' }),
      ),
      DataFields: Schema.optionalKey(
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
          .annotate({ description: 'The ID of the user that deleted this definition. Read only.' }),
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
})

export const deleteApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV2AuthorizationCodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
  ),
})

export const postApiV2AuthorizationCodesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
          description: 'The id of the definition for this authorization code. May not be updated.',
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2AuthorizationCodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
})

export const putApiV2AuthorizationCodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
          description: 'The id of the definition for this authorization code. May not be updated.',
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
})

export const deleteApiV2AuthorizationCodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2AuthorizationCodesIdContactInformationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  ),
})

export const getApiV2AuthorizationCodesIdValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(AuthorizationCodesSharedModelsCodeValidationModelSchema),
})

export const getApiV2AuthorizationContactInformationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  ),
})

export const postApiV2AuthorizationContactInformationHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
        .annotate({ description: 'AuthorizationCode ID that the contact information ties into.' }),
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  json: Schema.toStandardSchemaV1(
    AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2BrandsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV2BundlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
})

export const postApiV2BundlesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2BundlesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema),
})

export const putApiV2BundlesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsBundleSchema),
})

export const deleteApiV2BundlesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const getApiV2ClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsClientSchema),
})

export const getApiV2ClientsClientIDCachedFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV2ClientsClientIDPackageReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
})

export const putApiV2ClientsClientIDPackageReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Categories: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageReportSchema),
})

export const putApiV2ClientsClientIDPackageReportsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageReportSchema)),
})

export const getApiV2ClientsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema),
})

export const putApiV2ClientsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema),
  json: Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema),
})

export const getApiV2ClientsIDAvailableUpdateGroupSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
  ),
})

export const getApiV2ClientsIDUpdateGroupSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
  ),
})

export const putApiV2ContentDefinitionAttributesBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          }).annotate({
            description: 'An attribute of a definition of the content for submission',
          }),
        ),
      ),
    ),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
  ),
})

export const putApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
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
    form: Schema.toStandardSchemaV1(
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
    json: Schema.toStandardSchemaV1(
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    ),
  },
)

export const deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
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
  })

export const getApiV2ContentDefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ),
})

export const postApiV2ContentDefinitionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Attributes: Schema.optionalKey(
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
          description: 'The name of this content. Name must be valid for Attribute on PackageType.',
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
  json: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ includeAttributes: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ),
})

export const putApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Attributes: Schema.optionalKey(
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
          description: 'The name of this content. Name must be valid for Attribute on PackageType.',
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
  json: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
})

export const deleteApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2ContentDefinitionsContentDefinitionIDAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ),
})

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
          }).annotate({
            description: 'An attribute of a definition of the content for submission',
          }),
        ),
      ),
    ),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
  ),
})

export const getApiV2ContentReleasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ),
})

export const postApiV2ContentReleasesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ),
})

export const putApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ),
})

export const deleteApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const putApiV2ContentSubmissionAttributesBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
    ),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
  ),
})

export const putApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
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
    form: Schema.toStandardSchemaV1(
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
    json: Schema.toStandardSchemaV1(
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    ),
  },
)

export const deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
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
  })

export const getApiV2ContentSubmissionTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
  ),
})

export const postApiV2ContentSubmissionTypesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ),
})

export const putApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ),
})

export const deleteApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2ContentSubmissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ),
})

export const postApiV2ContentSubmissionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Attributes: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ includeAttributes: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ),
})

export const putApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Attributes: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
})

export const deleteApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2ContentSubmissionsContentSubmissionIDAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ),
})

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
    ),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
  ),
})

export const getApiV2ContentSubmissionsContentSubmissionIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedInterfacesIJobRunSchema),
})

export const getApiV2DealerByCountryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealersPerCountrySchema),
})

export const getApiV2DealersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsDealerSchema),
})

export const getApiV2DealersDealerCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DealerCode: Schema.String })),
  response: Schema.toStandardSchemaV1(DealerDBModelsDealerSchema),
})

export const getApiV2FilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
  ),
})

export const postApiV2FilesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2FilesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
})

export const putApiV2FilesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsFileDownloadSchema),
})

export const deleteApiV2FilesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const getApiV2FilesIDFileContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const putApiV2FilesIDFileContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getApiV2GlobalImageCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
  ),
})

export const postApiV2GlobalImageCategoriesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2GlobalImageCategoriesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageCategorySchema),
})

export const getApiV2GlobalImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
  ),
})

export const postApiV2GlobalImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      CRC: Schema.String.annotate({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
      Categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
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
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2GlobalImagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
})

export const putApiV2GlobalImagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      CRC: Schema.String.annotate({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
      Categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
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
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsGlobalImageSchema),
})

export const deleteApiV2GlobalImagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const getApiV2GlobalImagesIDImageContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const putApiV2GlobalImagesIDImageContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getApiV2LanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema),
})

export const postApiV2LanguagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2LanguagesLocaleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
})

export const putApiV2LanguagesLocaleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema),
})

export const deleteApiV2LanguagesLocaleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const postApiV2LicenseActivationsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema),
  json: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationCreateSchema),
  response: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema),
})

export const postApiV2LicenseActivationsRegisterEDTLiteHandler = defineHandler({
  form: Schema.toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema),
  json: Schema.toStandardSchemaV1(DealerDBModelsEDTLiteRegistrationSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const putApiV2LicenseActivationsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationUpdateSchema),
  json: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationUpdateSchema),
  response: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationSchema),
})

export const putApiV2LicenseActivationsIDConfirmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationConfirmSchema),
  json: Schema.toStandardSchemaV1(DealerDBModelsLicenseActivationConfirmSchema),
})

export const getApiV2LicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsLicenseSchema),
})

export const getApiV2LicensesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(DealerDBModelsLicenseSchema),
})

export const getApiV2LogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsLogSchema),
})

export const postApiV2LogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ Message: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2LogsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(APIModelsLogSchema),
})

export const postApiV2NotificationsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      CC_Addresses: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(APIModelsNotificationSchema),
})

export const getApiV2PackageTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageTypeSchema),
})

export const postApiV2PackageTypesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      Description: Schema.String.annotate({ description: 'The description of the package type' }),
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
          description: 'Optional. The StringID used to localize the description of the PackageType',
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2PackageTypesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema),
})

export const putApiV2PackageTypesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
      Description: Schema.String.annotate({ description: 'The description of the package type' }),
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
          description: 'Optional. The StringID used to localize the description of the PackageType',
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeSchema),
})

export const deleteApiV2PackageTypesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const postApiV2PackageTypesIdUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const deleteApiV2PackageTypesIdUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2PackageTypetoBundlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
  ),
})

export const putApiV2PackageTypetoBundlesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      BundleID: Schema.String.annotate({ description: 'The bundle to include the package in.' }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema),
})

export const postApiV2PackageTypetoBundlesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      BundleID: Schema.String.annotate({ description: 'The bundle to include the package in.' }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageTypeIDtoBundleSchema),
})

export const deleteApiV2PackageTypetoBundlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ BundleID: Schema.String, PackageTypeID: Schema.String }),
  ),
})

export const getApiV2PackagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageSchema),
})

export const postApiV2PackagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes about the package' })),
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
          .annotate({ description: 'True if the package is released.  Default value is False.' }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2PackagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema),
})

export const putApiV2PackagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
      Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes about the package' })),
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
          .annotate({ description: 'True if the package is released.  Default value is False.' }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPackageSchema),
})

export const deleteApiV2PackagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const getApiV2PermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema),
})

export const postApiV2PermissionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(APIModelsPermissionSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2PermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIModelsPermissionSchema),
})

export const putApiV2PermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(APIModelsPermissionSchema),
})

export const deleteApiV2PermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2PriorityPackagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPriorityPackageSchema),
})

export const postApiV2PriorityPackagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2PriorityPackagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsPriorityPackageSchema),
})

export const deleteApiV2PriorityPackagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const getApiV2ReleasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
  ),
})

export const postApiV2ReleasesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      ReleaseNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Release Number' })),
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
  json: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2ReleasesReleaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
})

export const postApiV2ReleasesReleaseIdBundleBundleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const deleteApiV2ReleasesReleaseIdBundleBundleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const putApiV2ReleasesReleaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      ReleaseNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Release Number' })),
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
  json: Schema.toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
})

export const getApiV2ReportingBundleStatusSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema),
})

export const getApiV2ReportingBundlesInUpdateGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
})

export const getApiV2ReportingClientInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ClientID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsClientInfoSchema),
})

export const getApiV2ReportingCurrentPackagesInUpdateGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String,
      SubscriptionTypeFilter: Schema.optionalKey(
        Schema.Literals(['RequiredOnly', 'Default', 'All']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsPackageSchema)),
})

export const getApiV2ReportingGetClientHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsClientSchema),
})

export const getApiV2ReportingGetSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
  ),
})

export const getApiV2ReportingPackageStatusSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ PackageID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsPackageStatusSummarySchema),
})

export const getApiV2ReportingRegisteredClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
  ),
})

export const getApiV2ReportingUpdateGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
})

export const getApiV2ReportingUpdateMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateMetricsDataSchema),
})

export const getApiV2RolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema),
})

export const postApiV2RolesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      Name: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)).annotate({
        description:
          'The name of the role. Must be alpha-numeric strings separated by a period (.).',
      }),
    }).annotate({ description: 'Defines an API Role' }),
  ),
  json: Schema.toStandardSchemaV1(APIModelsRoleSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2RolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIModelsRoleSchema),
})

export const putApiV2RolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
      Name: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)).annotate({
        description:
          'The name of the role. Must be alpha-numeric strings separated by a period (.).',
      }),
    }).annotate({ description: 'Defines an API Role' }),
  ),
  json: Schema.toStandardSchemaV1(APIModelsRoleSchema),
})

export const deleteApiV2RolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2RolesIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsPermissionSchema),
})

export const putApiV2RolesIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(APIModelsRolePermissionChangeSchema)),
})

export const getApiV2RolesIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema),
})

export const putApiV2RolesIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(APIModelsRoleUserChangeSchema)),
})

export const getApiV2StringDefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
  ),
})

export const putApiV2StringDefinitionsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
              Schema.String.annotate({ description: 'The identifier for the string. Read Only.' }),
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
                description: 'A value indicating the last modification of this string. Read Only.',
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
  json: Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
})

export const postApiV2StringDefinitionsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
              Schema.String.annotate({ description: 'The identifier for the string. Read Only.' }),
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
                description: 'A value indicating the last modification of this string. Read Only.',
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
  json: Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringDefinitionSchema)),
})

export const getApiV2StringDefinitionsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringDefinitionSchema),
})

export const getApiV2StringTranslationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
  ),
})

export const putApiV2StringTranslationsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
    ),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(GlobalResourcesSharedModelsStringTranslationSchema)),
})

export const getApiV2StringTranslationsStringIdLanguageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
})

export const putApiV2StringTranslationsStringIdLanguageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
          description: 'A value indicating the last modification of this translation. Read Only.',
        }),
      ),
    }).annotate({ description: 'A translation of a string in a specific language' }),
  ),
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsStringTranslationSchema),
})

export const getApiV2TranslationKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema),
})

export const postApiV2TranslationKeysHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2TranslationKeysIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
})

export const putApiV2TranslationKeysIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema),
})

export const getApiV2TranslationRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
  ),
})

export const postApiV2TranslationRequestsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
            description: 'The ID of the user to which to address questions regarding the request',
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
    }).annotate({ description: 'A request to translate specified strings into specified locales' }),
  ),
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2TranslationRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
})

export const putApiV2TranslationRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
            description: 'The ID of the user to which to address questions regarding the request',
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
    }).annotate({ description: 'A request to translate specified strings into specified locales' }),
  ),
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema),
})

export const putApiV2TranslationRequestsIdStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putApiV2TranslationSetAttributesBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
  ),
})

export const putApiV2TranslationSetAttributesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
})

export const deleteApiV2TranslationSetAttributesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2TranslationSetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
  ),
})

export const getApiV2TranslationSetsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ includeAttributes: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema),
})

export const putApiV2TranslationSetsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Attributes: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetSchema),
})

export const getApiV2TranslationSetsIDAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
  ),
})

export const postApiV2TranslationSetsIDAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postApiV2TranslationSetsIDAttributesBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
  ),
})

export const getApiV2TranslationSetsIDSourceStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
  ),
})

export const getApiV2TranslationSetsIDStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetStatisticsSchema),
})

export const getApiV2TranslationSetsIDStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
  ),
})

export const putApiV2TranslationSetsIDStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Array(GlobalResourcesSharedModelsTranslationSetStringSchema),
  ),
})

export const getApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
  ),
})

export const putApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const postApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          .annotate({ description: 'The subscription status.  The status is active by default.' }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2UpdateGroupClientRelationshipsRelationshipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ RelationshipID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
})

export const putApiV2UpdateGroupClientRelationshipsRelationshipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ RelationshipID: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
          .annotate({ description: 'The subscription status.  The status is active by default.' }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
})

export const getApiV2UpdateGroupSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
  ),
})

export const postApiV2UpdateGroupSubscriptionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
        .annotate({ description: 'True to receive content of type indicated by PackageTypeID.' }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putApiV2UpdateGroupSubscriptionsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
})

export const postApiV2UpdateGroupSubscriptionsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
})

export const getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
})

export const putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
        .annotate({ description: 'True to receive content of type indicated by PackageTypeID.' }),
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSubscriptionSchema),
})

export const deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2UpdateGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsUpdateGroupSchema),
})

export const postApiV2UpdateGroupsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Description: Schema.String.annotate({ description: 'The description of the update group' }),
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
        Schema.String.annotate({ description: 'The Package ID of the package used for inventory' }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2UpdateGroupsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema),
})

export const putApiV2UpdateGroupsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Description: Schema.String.annotate({ description: 'The description of the update group' }),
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
        Schema.String.annotate({ description: 'The Package ID of the package used for inventory' }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  json: Schema.toStandardSchemaV1(UpdateSystemModelsUpdateGroupSchema),
})

export const deleteApiV2UpdateGroupsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
})

export const getApiV2UpdateGroupsIDBundlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ID: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseUpdateSystemModelsBundleSchema),
})

export const postApiV2UpdateGroupsIdUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const deleteApiV2UpdateGroupsIdUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2UpdateSystemHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(UpdateSystemModelsCheckinResultSchema),
})

export const getApiV2UserContentDefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  ),
})

export const postApiV2UserContentDefinitionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2UserContentDefinitionsUserContentDefinitionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  ),
})

export const deleteApiV2UserContentDefinitionsUserContentDefinitionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserSchema),
})

export const postApiV2UsersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(APIModelsUserSchema),
  response: Schema.toStandardSchemaV1(APIModelsUserSchema),
})

export const getApiV2UsersCurrentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIModelsUserSchema),
})

export const putApiV2UsersCurrentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(APIModelsUserSchema),
})

export const getApiV2UsersCurrentPermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
})

export const getApiV2UsersCurrentRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema),
})

export const getApiV2UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIModelsUserSchema),
})

export const putApiV2UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(APIModelsUserSchema),
})

export const deleteApiV2UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2UsersIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsUserEffectivePermissionSchema),
})

export const getApiV2UsersIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseAPIModelsRoleSchema),
})

export const putApiV2UsersIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Array(APIModelsUserRoleChangeSchema)),
})

export const getApiV2VoucherHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
})

export const getApiV2VouchersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherSchema),
})

export const postApiV2VouchersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      VoucherCode: Schema.optionalKey(Schema.String.annotate({ description: 'The voucher code.' })),
    }).annotate({ description: 'A voucher for EDT activation' }),
  ),
  json: Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2VouchersVoucherCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Deleted: Schema.optionalKey(Schema.Literals(['NotDeleted', 'Deleted', 'All'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema),
})

export const putApiV2VouchersVoucherCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
      VoucherCode: Schema.optionalKey(Schema.String.annotate({ description: 'The voucher code.' })),
    }).annotate({ description: 'A voucher for EDT activation' }),
  ),
  json: Schema.toStandardSchemaV1(DealerDBModelsVoucherSchema),
})

export const deleteApiV2VouchersVoucherCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String })),
})

export const getApiV2VouchersVoucherCodeVoucherHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ VoucherCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseDealerDBModelsVoucherHistorySchema),
})

export const getApiV2ActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivitySchema),
})

export const postApiV2ActivitiesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the activity' })),
      Parameters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2ActivitiesActivityIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema),
})

export const putApiV2ActivitiesActivityIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the activity' })),
      Parameters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivitySchema),
})

export const deleteApiV2ActivitiesActivityIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2ActivityRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOActivityRunSchema),
})

export const getApiV2ActivityRunsActivityRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema),
})

export const putApiV2ActivityRunsActivityRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
        ).annotate({ description: 'Read Only. The UTC date and time when the activity completed' }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        ).annotate({ description: 'Read Only. The UTC date and time when the activity started' }),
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
      Steps: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema),
})

export const getApiV2ActivityRunsActivityRunIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema),
})

export const putApiV2ActivityRunsActivityRunIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunStatusSchema),
})

export const getApiV2AgentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOAgentSchema),
})

export const postApiV2AgentsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          ).annotate({ description: 'ReadOnly. The UTC date and time of the last status update' }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2AgentsCurrentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema),
})

export const getApiV2AgentsCurrentActivityRunHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema),
})

export const getApiV2AgentsAgentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema),
})

export const putApiV2AgentsAgentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
          ).annotate({ description: 'ReadOnly. The UTC date and time of the last status update' }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentSchema),
})

export const deleteApiV2AgentsAgentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2AgentsAgentIDActivityRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema),
})

export const putApiV2AgentsAgentIDActivityRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
        ).annotate({ description: 'Read Only. The UTC date and time when the activity completed' }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        ).annotate({ description: 'Read Only. The UTC date and time when the activity started' }),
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
      Steps: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOActivityRunSchema),
})

export const putApiV2AgentsAgentIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      LastStatusUpdate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'ReadOnly. The UTC date and time of the last status update' }),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOAgentStatusSchema),
})

export const getApiV2JobRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobRunSchema),
})

export const postApiV2JobRunsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ActivityRuns: Schema.optionalKey(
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
        ).annotate({ description: 'The activity runs belonging to this JobRun', readOnly: true }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
        ).annotate({ description: 'The parameters used for this run of the job', readOnly: true }),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2JobRunsJobRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema),
})

export const putApiV2JobRunsJobRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ActivityRuns: Schema.optionalKey(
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
        ).annotate({ description: 'The activity runs belonging to this JobRun', readOnly: true }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterValueSchema)),
        ).annotate({ description: 'The parameters used for this run of the job', readOnly: true }),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOJobRunSchema),
})

export const deleteApiV2JobRunsJobRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2JobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOJobSchema),
})

export const postApiV2JobsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Activities: Schema.optionalKey(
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
                    .annotate({ description: 'The ID of the job this job activity belongs to' }),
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
                      description: 'The order of this job activity relative to others in the job',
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
        ).annotate({ description: 'The parameters for the job', readOnly: true }),
      ),
    }).annotate({ description: 'A DTO for an IJob' }),
  ),
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2JobsJobIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema),
})

export const putApiV2JobsJobIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Activities: Schema.optionalKey(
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
                    .annotate({ description: 'The ID of the job this job activity belongs to' }),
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
                      description: 'The order of this job activity relative to others in the job',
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BuildSystemSharedDTOParameterSchema)),
        ).annotate({ description: 'The parameters for the job', readOnly: true }),
      ),
    }).annotate({ description: 'A DTO for an IJob' }),
  ),
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOJobSchema),
})

export const deleteApiV2JobsJobIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getApiV2StepsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(APIPagedResponseBuildSystemSharedDTOStepSchema),
})

export const postApiV2StepsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV2StepsStepIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema),
})

export const putApiV2StepsStepIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(BuildSystemSharedDTOStepSchema),
})
