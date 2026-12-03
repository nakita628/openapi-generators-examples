import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AGCOPowerServicesModelsECUSchema = v.pipe(
  v.object({
    ActivationCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The code used to activate the ECU. May not be modified. Returned only on activation.',
        ),
      ),
    ),
    DamagedDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{0,4096}$/)),
        v.description('A description why the ECU cannot be deactivated.'),
      ),
    ),
    EngineSerialNumber: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/,
        ),
      ),
      v.description('The serial number of the ECU’s engine'),
    ),
    ReplacesECUSerialNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^0?\d{23}$/)),
        v.description(
          'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
        ),
      ),
    ),
    SerialNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^0?\d{23}$/)),
      v.description('The serial number of the ECU'),
    ),
    State: v.pipe(
      v.picklist(['Active', 'Inactive', 'Damaged']),
      v.description('The state of the ECU'),
    ),
  }),
  v.description('An AGCO Power ECU'),
)

export type AGCOPowerServicesModelsECU = v.InferOutput<typeof AGCOPowerServicesModelsECUSchema>

export const AGCOPowerServicesModelsProductionDataSchema = v.pipe(
  v.object({
    DataType: v.pipe(
      v.string(),
      v.description(
        "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
      ),
    ),
    DataValues: v.pipe(v.string(), v.description('Raw values of the calibration data')),
  }),
  v.description('Production data for an AGCO Power engine.'),
)

export type AGCOPowerServicesModelsProductionData = v.InferOutput<
  typeof AGCOPowerServicesModelsProductionDataSchema
>

export const AGCOPowerServicesModelsUserStatusSchema = v.pipe(
  v.object({
    DealerCode: v.pipe(v.string(), v.description('The dealer code of the voucher')),
    State: v.optional(
      v.pipe(v.picklist(['Active', 'Inactive', 'None']), v.description('The state of the voucher')),
    ),
    VoucherCode: v.pipe(v.string(), v.description('The voucher code')),
  }),
  v.description('Status of a voucher in the AGCO Power system'),
)

export type AGCOPowerServicesModelsUserStatus = v.InferOutput<
  typeof AGCOPowerServicesModelsUserStatusSchema
>

export const AuthorizationCodesSharedModelsDataFieldSchema = v.object({
  DigitsPrecision: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
      ),
    ),
  ),
  MaxExponent: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
      ),
    ),
  ),
  MaxValue: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
      ),
    ),
  ),
  MinExponent: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
      ),
    ),
  ),
  MinValue: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
      ),
    ),
  ),
  Name: v.pipe(v.string(), v.description('The name of the field.')),
  ScaleFactor: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
      ),
    ),
  ),
  Signed: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether this value is signed. Required only by the 'Float' data type.",
      ),
    ),
  ),
  Type: v.pipe(
    v.picklist(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray']),
    v.description('The type of this data field.'),
  ),
})

export type AuthorizationCodesSharedModelsDataField = v.InferOutput<
  typeof AuthorizationCodesSharedModelsDataFieldSchema
>

export const AuthorizationCodesSharedModelsValidationFieldSchema = v.object({
  Name: v.pipe(v.string(), v.description('The name of the field.')),
  Type: v.pipe(
    v.picklist(['Boolean', 'Float', 'Int', 'StringCaseInsensitive', 'StringCaseSensitive']),
    v.description('The type for this validation field.'),
  ),
})

export type AuthorizationCodesSharedModelsValidationField = v.InferOutput<
  typeof AuthorizationCodesSharedModelsValidationFieldSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = v.pipe(
  v.object({
    AuthorizationID: v.optional(
      v.pipe(v.string(), v.description('The value used for securing codes generated.')),
    ),
    CreatedByUserID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.array(AuthorizationCodesSharedModelsDataFieldSchema),
        v.description(
          'The defined fields to include in authorization codes generated from this definition. May not be updated.',
        ),
      ),
    ),
    DeletedByUserID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      v.pipe(v.string(), v.description('A description of this definition. May not be updated.')),
    ),
    DurationAccuracy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
        ),
      ),
    ),
    DurationAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
        ),
      ),
    ),
    ID: v.optional(
      v.pipe(v.string(), v.description('The ID of the authorization code definition. Read only.')),
    ),
    IsDeleted: v.optional(
      v.pipe(
        v.boolean(),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
        ),
      ),
    ),
    ValidationFields: v.optional(
      v.pipe(
        v.array(AuthorizationCodesSharedModelsValidationFieldSchema),
        v.description(
          'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
        ),
      ),
    ),
  }),
  v.description(
    'Represents the model used to define how a type of authorization code is generated.',
  ),
)

export type AuthorizationCodesSharedModelsAuthorizationCodeDefinition = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const APIPagedResponseMetadataSchema = v.pipe(
  v.object({
    Limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of entities this paged response is limited to.'),
      v.metadata({ readOnly: true }),
    ),
    Offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of entities prior to this page of items.'),
      v.metadata({ readOnly: true }),
    ),
    TotalCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of entities matching the request.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Metadata for the paged response'),
)

export type APIPagedResponseMetadata = v.InferOutput<typeof APIPagedResponseMetadataSchema>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  )

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  v.InferOutput<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
  >

export const AuthorizationCodesSharedModelsParameterSchema = v.pipe(
  v.object({
    Name: v.pipe(v.string(), v.description('The name of the parameter. May not be updated.')),
    Value: v.pipe(v.string(), v.description('The value of the parameter. May not be updated.')),
  }),
  v.description('A parameter used to create an authorization code.'),
)

export type AuthorizationCodesSharedModelsParameter = v.InferOutput<
  typeof AuthorizationCodesSharedModelsParameterSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.pipe(v.string(), v.description('The code to enter to unlock a feature. Read only.')),
      CreatedByUserID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.array(AuthorizationCodesSharedModelsParameterSchema),
        v.description(
          'The parameters and values contained as data in this authorization code. May not be updated.',
        ),
      ),
      DefinitionID: v.pipe(
        v.string(),
        v.description('The id of the definition for this authorization code. May not be updated.'),
      ),
      DeletedByUserID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The identifier for the authorization code. Read only.'),
      ),
      IsDeleted: v.pipe(v.boolean(), v.description('Indicates whether this code is deleted.')),
      ValidationParameters: v.pipe(
        v.array(AuthorizationCodesSharedModelsParameterSchema),
        v.description(
          'The parameters and values used to validate this authorization code. May not be updated.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
  ),
)

export type AuthorizationCodesSharedModelsAuthorizationCode = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode = v.InferOutput<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = v.object({
  AuthorizationCodeID: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    v.pipe(v.string(), v.description('The name of the user that created this code. Read Only.')),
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
    v.description('Dealer code that relates to the dealership. Minimum length of 3 characters.'),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID of authorizationContactInformation'),
    ),
  ),
  Notes: v.optional(v.pipe(v.string(), v.description('Optional notes used for internal use.'))),
  Phone: v.pipe(v.string(), v.description('Phone number of contact.')),
})

export type AuthorizationCodesSharedModelsAuthorizationContactInformation = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  )

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation =
  v.InferOutput<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema
  >

export const AuthorizationCodesSharedModelsCategorySchema = v.pipe(
  v.partial(
    v.object({
      Description: v.pipe(v.string(), v.description('A description of the Category.')),
      ID: v.pipe(v.string(), v.description('The ID of the Category.')),
      Name: v.pipe(v.string(), v.description('The Name of the Category.')),
    }),
  ),
  v.description('A category for Authorization Code Definitions'),
)

export type AuthorizationCodesSharedModelsCategory = v.InferOutput<
  typeof AuthorizationCodesSharedModelsCategorySchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = v.partial(
  v.object({
    Email: v.string(),
    Name: v.string(),
    UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Username: v.string(),
  }),
)

export type AuthorizationCodesSharedModelsAuthorizationCodeUser = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema
>

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = v.partial(
  v.object({
    Categories: v.array(AuthorizationCodesSharedModelsCategorySchema),
    User: AuthorizationCodesSharedModelsAuthorizationCodeUserSchema,
  }),
)

export type AuthorizationCodesSharedModelsCategoryUserReport = v.InferOutput<
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(AuthorizationCodesSharedModelsCategoryUserReportSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport = v.InferOutput<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(AuthorizationCodesSharedModelsCategorySchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseAuthorizationCodesSharedModelsCategory = v.InferOutput<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema
>

export const GlobalResourcesSharedModelsFileDownloadSchema = v.pipe(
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
      v.boolean(),
      v.description('Indicates whether this file is available to the public for download.'),
    ),
    Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
    Path: v.pipe(v.string(), v.description('The Path of the file.')),
    Size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
)

export type GlobalResourcesSharedModelsFileDownload = v.InferOutput<
  typeof GlobalResourcesSharedModelsFileDownloadSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsFileDownloadSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema
>

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = v.pipe(
  v.object({
    Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Categories.'))),
    Name: v.pipe(v.string(), v.description('The name of the globalImage Catetory.')),
  }),
  v.description('An image category from the Global Image library.'),
)

export type GlobalResourcesSharedModelsGlobalImageCategory = v.InferOutput<
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const GlobalResourcesSharedModelsGlobalImageSchema = v.pipe(
  v.object({
    CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
    Categories: v.optional(
      v.pipe(
        v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the file.'),
    ),
    Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Metadata.'))),
    Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
    Publisher: v.optional(v.pipe(v.string(), v.description('The Publisher of the file.'))),
    Size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
      v.description("Indicates the state of this file. Must be 'Created' when created. Read Only."),
    ),
    ThumbnailCRC: v.pipe(
      v.string(),
      v.description('The Hash of the thumbnail file (SHA256, HEX-encoded).'),
    ),
    ThumbnailSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the file.'),
    ),
  }),
  v.description('An image from the Global Image library.'),
)

export type GlobalResourcesSharedModelsGlobalImage = v.InferOutput<
  typeof GlobalResourcesSharedModelsGlobalImageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsGlobalImageSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImage = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema
>

export const GlobalResourcesSharedModelsLanguageSchema = v.pipe(
  v.object({
    Description: v.pipe(
      v.string(),
      v.description('The description of the language (e.g. “English – United States”).'),
    ),
    IsDeleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the API supports the language. Must be false when created. Read Only.',
        ),
      ),
    ),
    LocaleId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Locale Id of the language.'),
    ),
  }),
  v.description('A language used for string translations.'),
)

export type GlobalResourcesSharedModelsLanguage = v.InferOutput<
  typeof GlobalResourcesSharedModelsLanguageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsLanguageSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsLanguage = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema
>

export const GlobalResourcesSharedModelsStringTranslationSchema = v.pipe(
  v.object({
    AuthorId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the user to last edit thie translation'),
      ),
    ),
    LanguageId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.description('A value indicating the last modification of this translation. Read Only.'),
      ),
    ),
  }),
  v.description('A translation of a string in a specific language'),
)

export type GlobalResourcesSharedModelsStringTranslation = v.InferOutput<
  typeof GlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsStringDefinitionSchema = v.pipe(
  v.object({
    DescriptionForTranslator: v.pipe(
      v.string(),
      v.description('The description of the string to be translated.'),
    ),
    DoNotTranslate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if the string should not be translated. False by default.'),
      ),
    ),
    Id: v.optional(v.pipe(v.string(), v.description('The identifier for the string. Read Only.'))),
    ParameterCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of parameters expected for the string.'),
      ),
    ),
    Timestamp: v.optional(
      v.pipe(
        v.string(),
        v.description('A value indicating the last modification of this string. Read Only.'),
      ),
    ),
    Translations: v.optional(
      v.pipe(
        v.array(GlobalResourcesSharedModelsStringTranslationSchema),
        v.description('Translations for the string.'),
      ),
    ),
  }),
  v.description('The definition of a string to be translated'),
)

export type GlobalResourcesSharedModelsStringDefinition = v.InferOutput<
  typeof GlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsStringDefinitionSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsStringTranslationSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsStringTranslation = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsTranslationRequestSchema = v.pipe(
  v.object({
    ApprovalUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user from which approval for the request is required'),
      ),
    ),
    CCEmailAddresses: v.pipe(
      v.array(v.string()),
      v.description('Additional email addresses to CC on emails pertaining to the request'),
    ),
    ChargeToAccount: v.pipe(v.string(), v.description('The account to charge for the request')),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the request'),
      ),
    ),
    LocaleIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Locale IDs to which these strings are requested to be translated'),
    ),
    Notes: v.pipe(v.string(), v.description('Additional notes or comments about the request')),
    QuestionsUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user to which to address questions regarding the request'),
      ),
    ),
    State: v.pipe(
      v.picklist(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']),
      v.description('The state of the request'),
    ),
    SubmittedBy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the User that submitted the request'),
      ),
    ),
    TranslatorEmail: v.optional(
      v.pipe(v.string(), v.description('The email address for the translator')),
    ),
    TranslatorName: v.optional(v.pipe(v.string(), v.description('The name of the translator'))),
  }),
  v.description('A request to translate specified strings into specified locales'),
)

export type GlobalResourcesSharedModelsTranslationRequest = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationRequestSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsTranslationRequestSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema
>

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = v.pipe(
  v.object({
    ID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of this attribute.'),
      ),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
      v.description('The name of this Attribute.'),
    ),
    TranslationSetID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the translation set to which this attribute belongs.'),
      ),
    ),
    Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
  }),
  v.description('An attribute of a'),
)

export type GlobalResourcesSharedModelsTranslationSetAttribute = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = v.pipe(
  v.partial(
    v.object({
      DescriptionForTranslator: v.pipe(
        v.string(),
        v.description(
          'A description of the string to translate. This should contain context and parameter count.',
        ),
      ),
      LanguageID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the language from which to translate the string'),
      ),
      StringID: v.pipe(v.string(), v.description('The ID of the string to translate')),
      StringValue: v.pipe(v.string(), v.description('The string to translate')),
    }),
  ),
  v.description('Information needed to translate a string in a translation set'),
)

export type GlobalResourcesSharedModelsTranslationSetSourceString = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema =
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationSetSourceStringSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  )

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetStringSchema = v.pipe(
  v.object({
    LanguageID: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the TranslationSet'),
    ),
  }),
  v.description(
    'The resulting translation in a translation set.  is the  to which the string will be translated.',
  ),
)

export type GlobalResourcesSharedModelsTranslationSetString = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsTranslationSetStringSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetSchema = v.pipe(
  v.object({
    Attributes: v.optional(
      v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        v.description('Attributes of the Translation Set'),
      ),
    ),
    FileIDs: v.pipe(
      v.array(v.string()),
      v.description(
        'IDs for files related to this translation set. For example, the original and processed files',
      ),
    ),
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Read Only. The Id of the TranslationRequest which generated this translation set.',
        ),
      ),
    ),
  }),
  v.description('A set of strings submitted for translation'),
)

export type GlobalResourcesSharedModelsTranslationSet = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(GlobalResourcesSharedModelsTranslationSetSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema
>

export const OASSupportSharedModelsTranslationKeySchema = v.pipe(
  v.object({
    ID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type OASSupportSharedModelsTranslationKey = v.InferOutput<
  typeof OASSupportSharedModelsTranslationKeySchema
>

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = v.partial(
  v.object({
    Entities: v.pipe(
      v.array(OASSupportSharedModelsTranslationKeySchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
)

export type APIIPagedResponseOASSupportSharedModelsTranslationKey = v.InferOutput<
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema
>

export const APIModelsApiErrorSchema = v.partial(
  v.object({
    DeveloperMessage: v.string(),
    ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    MoreInfo: v.string(),
    UserMessage: v.string(),
  }),
)

export type APIModelsApiError = v.InferOutput<typeof APIModelsApiErrorSchema>

export const APIModelsAuthenticatedUserSchema = v.partial(
  v.object({
    Email: v.pipe(v.string(), v.description("The user's email address")),
    MACId: v.pipe(v.string(), v.description('The MAC identifier to use for API access')),
    MACToken: v.pipe(v.string(), v.description('The MAC token to use for API access')),
    Name: v.pipe(v.string(), v.description("The user's name")),
    Token: v.pipe(v.string(), v.description('The token to use for API access')),
    UserID: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The user ID'),
    ),
    Username: v.pipe(v.string(), v.description('The username used for authentication')),
  }),
)

export type APIModelsAuthenticatedUser = v.InferOutput<typeof APIModelsAuthenticatedUserSchema>

export const APIModelsCredentialsSchema = v.object({
  BearerAction: v.optional(
    v.pipe(
      v.picklist(['None', 'Reset', 'Disable']),
      v.description('The action to perform on the bearer token. Optional. Defaults to ‘None’.'),
    ),
  ),
  MACAction: v.optional(
    v.pipe(
      v.picklist(['None', 'Reset', 'Disable']),
      v.description('The action to perform on the MAC token. Optional. Defaults to ‘None’.'),
    ),
  ),
  password: v.pipe(
    v.string(),
    v.description('A secret word or phrase that must be used to gain admission'),
  ),
  username: v.pipe(v.string(), v.description('A unique ID a user needs to login with')),
})

export type APIModelsCredentials = v.InferOutput<typeof APIModelsCredentialsSchema>

export const APIModelsLogSchema = v.partial(
  v.object({
    ID: v.string(),
    Message: v.string(),
    TimeStamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type APIModelsLog = v.InferOutput<typeof APIModelsLogSchema>

export const APIModelsNotificationSchema = v.object({
  CC_Addresses: v.optional(v.array(v.string())),
  IsBodyHtml: v.boolean(),
  MessageBody: v.string(),
  Subject: v.string(),
  To_Addresses: v.array(v.string()),
})

export type APIModelsNotification = v.InferOutput<typeof APIModelsNotificationSchema>

export const APIModelsPasswordResetSchema = v.object({
  NewPassword: v.pipe(v.string(), v.description('The new password')),
  Token: v.pipe(v.string(), v.description('The password reset token')),
})

export type APIModelsPasswordReset = v.InferOutput<typeof APIModelsPasswordResetSchema>

export const APIModelsPasswordResetRequestSchema = v.object({
  ParameterName: v.pipe(
    v.string(),
    v.description('The query string parameter name to use for supplying the password reset token'),
  ),
  Url: v.pipe(v.string(), v.description('The URL to direct the user to reset the password.')),
  Username: v.pipe(v.string(), v.description('The username to reset the password for')),
})

export type APIModelsPasswordResetRequest = v.InferOutput<
  typeof APIModelsPasswordResetRequestSchema
>

export const APIModelsPermissionSchema = v.object({
  DataDescription: v.optional(
    v.pipe(v.string(), v.description('Description of data to be provided with Role Authorization')),
  ),
  DataRequired: v.pipe(
    v.picklist(['Yes', 'No', 'Optional']),
    v.description('Indicates if data is required or optional'),
  ),
  Description: v.optional(v.string()),
  Id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The identifier of the permission.'),
    ),
  ),
  Name: v.pipe(v.string(), v.description('The name of the permission.')),
})

export type APIModelsPermission = v.InferOutput<typeof APIModelsPermissionSchema>

export const APIModelsRoleSchema = v.pipe(
  v.object({
    Description: v.pipe(v.string(), v.description('Role description')),
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type APIModelsRole = v.InferOutput<typeof APIModelsRoleSchema>

export const APIModelsRolePermissionChangeSchema = v.pipe(
  v.object({
    Action: v.pipe(v.picklist(['Grant', 'Revoke']), v.description('The action to take.')),
    Permission: v.pipe(v.string(), v.description('The name of the permission to grant or revoke.')),
  }),
  v.description('Change to the Permissions that a Role is given.'),
)

export type APIModelsRolePermissionChange = v.InferOutput<
  typeof APIModelsRolePermissionChangeSchema
>

export const APIModelsRoleUserChangeSchema = v.object({
  Action: v.pipe(
    v.picklist(['Grant', 'Revoke']),
    v.description('The action to take with the user'),
  ),
  Id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Id of the User'),
  ),
})

export type APIModelsRoleUserChange = v.InferOutput<typeof APIModelsRoleUserChangeSchema>

export const APIModelsTokenOptionsSchema = v.partial(
  v.object({
    BearerAction: v.pipe(
      v.picklist(['None', 'Reset', 'Disable']),
      v.description('The action to perform on the bearer token. Optional. Defaults to ‘None’.'),
    ),
    MACAction: v.pipe(
      v.picklist(['None', 'Reset', 'Disable']),
      v.description('The action to perform on the MAC token. Optional. Defaults to ‘None’.'),
    ),
  }),
)

export type APIModelsTokenOptions = v.InferOutput<typeof APIModelsTokenOptionsSchema>

export const APIModelsUserSchema = v.partial(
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The user ID'),
    ),
    Username: v.pipe(v.string(), v.description('The username used for authentication')),
  }),
)

export type APIModelsUser = v.InferOutput<typeof APIModelsUserSchema>

export const APIModelsUserEffectivePermissionSchema = v.partial(
  v.object({
    PermissionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PermissionName: v.string(),
    UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type APIModelsUserEffectivePermission = v.InferOutput<
  typeof APIModelsUserEffectivePermissionSchema
>

export const APIModelsUserRoleChangeSchema = v.object({
  Action: v.pipe(
    v.picklist(['Grant', 'Revoke']),
    v.description('The action to take with the role'),
  ),
  Name: v.pipe(v.string(), v.description('The name of the role')),
})

export type APIModelsUserRoleChange = v.InferOutput<typeof APIModelsUserRoleChangeSchema>

export const APIPagedResponseAPIModelsLogSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(APIModelsLogSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseAPIModelsLog = v.InferOutput<typeof APIPagedResponseAPIModelsLogSchema>

export const APIPagedResponseAPIModelsPermissionSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(APIModelsPermissionSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseAPIModelsPermission = v.InferOutput<
  typeof APIPagedResponseAPIModelsPermissionSchema
>

export const APIPagedResponseAPIModelsRoleSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(APIModelsRoleSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseAPIModelsRole = v.InferOutput<
  typeof APIPagedResponseAPIModelsRoleSchema
>

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(APIModelsUserEffectivePermissionSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseAPIModelsUserEffectivePermission = v.InferOutput<
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema
>

export const APIPagedResponseAPIModelsUserSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(APIModelsUserSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseAPIModelsUser = v.InferOutput<
  typeof APIPagedResponseAPIModelsUserSchema
>

export const BuildSystemSharedDTOParameterValueSchema = v.pipe(
  v.partial(
    v.object({
      Direction: v.pipe(
        v.picklist(['Input', 'Output']),
        v.description('The parameter direction (Input or Output)'),
      ),
      Name: v.pipe(v.string(), v.description('The name of the parameter this value is for')),
      Value: v.pipe(v.string(), v.description('The parameter value in string representation')),
    }),
  ),
  v.description('A DTO for an IParameterValue'),
)

export type BuildSystemSharedDTOParameterValue = v.InferOutput<
  typeof BuildSystemSharedDTOParameterValueSchema
>

export const BuildSystemSharedDTOActivityRunStatusSchema = v.pipe(
  v.partial(
    v.object({
      CurrentStep: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The activity step currently executing, indicated by numeric order'),
      ),
      Status: v.pipe(
        v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
        v.description('The status of the ActivityRun'),
      ),
      StepProgress: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type BuildSystemSharedDTOActivityRunStatus = v.InferOutput<
  typeof BuildSystemSharedDTOActivityRunStatusSchema
>

export const BuildSystemSharedDTOParameterMappingSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('The name of the parameter this mapping applies to')),
      Source: v.pipe(
        v.string(),
        v.description(
          'The source of the value.  The meaning of this value is determined by the source type.  When the source type is “Constant” then source is the value formatted as a string.  When the source type is “Variable” then the source is the name of the variable',
        ),
      ),
      SourceType: v.pipe(
        v.picklist(['Constant', 'Variable']),
        v.description('The source type used for supplying the parameter'),
      ),
    }),
  ),
  v.description('A DTO for an IParameterMapping'),
)

export type BuildSystemSharedDTOParameterMapping = v.InferOutput<
  typeof BuildSystemSharedDTOParameterMappingSchema
>

export const BuildSystemSharedDTOActivityStepSchema = v.pipe(
  v.partial(
    v.object({
      ActivityID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the activity this activity step belongs to'),
      ),
      ActivityStepID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of this activity step'),
      ),
      ImplementationID: v.pipe(
        v.string(),
        v.description('The implementation id which is used to look up the step implementation'),
      ),
      ParameterMappings: v.pipe(
        v.array(BuildSystemSharedDTOParameterMappingSchema),
        v.description('The mapping of values from a source to be used for the step parameters'),
        v.metadata({ readOnly: true }),
      ),
      RunOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The order of this activity step relative to other activity steps'),
      ),
      StepID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type BuildSystemSharedDTOActivityStep = v.InferOutput<
  typeof BuildSystemSharedDTOActivityStepSchema
>

export const BuildSystemSharedDTOActivityRunSchema = v.pipe(
  v.object({
    ActivityRunID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Read Only. The ID of the Job Activity that defines this activity run'),
      ),
    ),
    JobRunID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Read Only. The ID of the JobRun under which this ActivityRun is executing'),
      ),
    ),
    Parameters: v.optional(
      v.pipe(
        v.array(BuildSystemSharedDTOParameterValueSchema),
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
    Status: BuildSystemSharedDTOActivityRunStatusSchema,
    Steps: v.optional(
      v.pipe(
        v.array(BuildSystemSharedDTOActivityStepSchema),
        v.description(
          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('A DTO for an IActivityRun'),
)

export type BuildSystemSharedDTOActivityRun = v.InferOutput<
  typeof BuildSystemSharedDTOActivityRunSchema
>

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(BuildSystemSharedDTOActivityRunSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseBuildSystemSharedDTOActivityRun = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema
>

export const BuildSystemSharedDTOParameterSchema = v.pipe(
  v.partial(
    v.object({
      Direction: v.pipe(
        v.picklist(['Input', 'Output']),
        v.description('The parameter direction (Input or Output)'),
      ),
      Name: v.pipe(v.string(), v.description('The name of the parameter')),
      Type: v.pipe(
        v.picklist(['String', 'Boolean', 'Integer', 'Float', 'StringDictionary']),
        v.description('The data type of the parameter'),
      ),
    }),
  ),
  v.description('A DTO for an IParameter'),
)

export type BuildSystemSharedDTOParameter = v.InferOutput<
  typeof BuildSystemSharedDTOParameterSchema
>

export const BuildSystemSharedDTOActivitySchema = v.pipe(
  v.partial(
    v.object({
      ActivityID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the activity'),
      ),
      Deleted: v.pipe(v.boolean(), v.description('')),
      Name: v.pipe(v.string(), v.description('The name of the activity')),
      Parameters: v.pipe(
        v.array(BuildSystemSharedDTOParameterSchema),
        v.description('The parameters for this activity'),
        v.metadata({ readOnly: true }),
      ),
      Steps: v.pipe(
        v.array(BuildSystemSharedDTOActivityStepSchema),
        v.description('The steps which are performed for this activity'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A DTO for an IActivity'),
)

export type BuildSystemSharedDTOActivity = v.InferOutput<typeof BuildSystemSharedDTOActivitySchema>

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(BuildSystemSharedDTOActivitySchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseBuildSystemSharedDTOActivity = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema
>

export const BuildSystemSharedDTOAgentStatusSchema = v.pipe(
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
    Online: v.pipe(v.boolean(), v.description('Indicates if the agent is online')),
  }),
  v.description('A DTO for an IAgentStatus'),
)

export type BuildSystemSharedDTOAgentStatus = v.InferOutput<
  typeof BuildSystemSharedDTOAgentStatusSchema
>

export const BuildSystemSharedDTOStepConfigurationSchema = v.pipe(
  v.object({
    Configurations: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
        ),
      ),
    ),
    StepImplementationID: v.pipe(
      v.string(),
      v.description('The Implementation ID of the step this configuration is for'),
    ),
  }),
  v.description('Step Configuration'),
)

export type BuildSystemSharedDTOStepConfiguration = v.InferOutput<
  typeof BuildSystemSharedDTOStepConfigurationSchema
>

export const BuildSystemSharedDTOAgentSchema = v.pipe(
  v.object({
    AgentID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the Agent'),
      ),
    ),
    KeepAliveInterval: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("The 'Heartbeat Interval' used by the Build Agent."),
    ),
    MachineName: v.pipe(
      v.string(),
      v.description('The machine name of the computer the agent is running on'),
    ),
    Status: BuildSystemSharedDTOAgentStatusSchema,
    StepConfigurations: v.optional(
      v.pipe(
        v.array(BuildSystemSharedDTOStepConfigurationSchema),
        v.description("The agent's step configurations"),
        v.metadata({ readOnly: true }),
      ),
    ),
    UserID: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The UserID of the Agent'),
    ),
  }),
  v.description('A DTO for an IAgent'),
)

export type BuildSystemSharedDTOAgent = v.InferOutput<typeof BuildSystemSharedDTOAgentSchema>

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(BuildSystemSharedDTOAgentSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseBuildSystemSharedDTOAgent = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOAgentSchema
>

export const BuildSystemSharedDTOJobRunSchema = v.pipe(
  v.partial(
    v.object({
      ActivityRuns: v.pipe(
        v.array(BuildSystemSharedDTOActivityRunSchema),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the job that defines the run'),
      ),
      JobRunID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of this JobRun'),
      ),
      Parameters: v.pipe(
        v.array(BuildSystemSharedDTOParameterValueSchema),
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
)

export type BuildSystemSharedDTOJobRun = v.InferOutput<typeof BuildSystemSharedDTOJobRunSchema>

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(BuildSystemSharedDTOJobRunSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseBuildSystemSharedDTOJobRun = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOJobRunSchema
>

export const BuildSystemSharedDTOJobActivitySchema = v.pipe(
  v.partial(
    v.object({
      ActivityID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the activity to be run as part of the job'),
      ),
      JobActivityID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of this job activity'),
      ),
      JobID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the job this job activity belongs to'),
      ),
      ParameterMappings: v.pipe(
        v.array(BuildSystemSharedDTOParameterMappingSchema),
        v.description('The mapping of values from a source to be used for the activity parameters'),
        v.metadata({ readOnly: true }),
      ),
      RunOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The order of this job activity relative to others in the job'),
      ),
    }),
  ),
  v.description('A DTO for an IJobActivity'),
)

export type BuildSystemSharedDTOJobActivity = v.InferOutput<
  typeof BuildSystemSharedDTOJobActivitySchema
>

export const BuildSystemSharedDTOJobSchema = v.pipe(
  v.partial(
    v.object({
      Activities: v.pipe(
        v.array(BuildSystemSharedDTOJobActivitySchema),
        v.description('The activities which are performed for the job'),
        v.metadata({ readOnly: true }),
      ),
      Deleted: v.pipe(v.boolean(), v.description('Indicates if the job has been deleted.')),
      JobID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the job'),
      ),
      Name: v.pipe(v.string(), v.description('The name of the job')),
      Parameters: v.pipe(
        v.array(BuildSystemSharedDTOParameterSchema),
        v.description('The parameters for the job'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A DTO for an IJob'),
)

export type BuildSystemSharedDTOJob = v.InferOutput<typeof BuildSystemSharedDTOJobSchema>

export const APIPagedResponseBuildSystemSharedDTOJobSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(BuildSystemSharedDTOJobSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseBuildSystemSharedDTOJob = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOJobSchema
>

export const BuildSystemSharedDTOStepSchema = v.pipe(
  v.object({
    ConfigRequired: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the step requires configuration values to be provided by the build agent',
      ),
    ),
    Deleted: v.optional(
      v.pipe(v.boolean(), v.description('Read Only.  Indicates if the record is deleted.')),
    ),
    Description: v.optional(
      v.pipe(v.string(), v.description('A description of the step to be presented to a user')),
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
        v.array(BuildSystemSharedDTOParameterSchema),
        v.description('The parameters for this step'),
        v.metadata({ readOnly: true }),
      ),
    ),
    StepID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the step'),
      ),
    ),
  }),
  v.description('Step'),
)

export type BuildSystemSharedDTOStep = v.InferOutput<typeof BuildSystemSharedDTOStepSchema>

export const APIPagedResponseBuildSystemSharedDTOStepSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(BuildSystemSharedDTOStepSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseBuildSystemSharedDTOStep = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOStepSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema = v.pipe(
  v.object({
    ContentDefinitionID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the content definition to which this attribute belongs.'),
      ),
    ),
    ID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = v.pipe(
  v.object({
    Attributes: v.optional(
      v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        v.description('Attributes of this ContentDefinition'),
      ),
    ),
    ContentDefinitionID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.description('The name of this content. Name must be valid for Attribute on PackageType.'),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The type of content.'),
      ),
    ),
  }),
  v.description('The definition of the content for submission'),
)

export type ContentSubmissionSharedBusinessEntitiesContentDefinition = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = v.pipe(
  v.partial(
    v.object({
      ContentDefinitionID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ContentDefinitionID'),
      ),
      ContentReleaseID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ContentReleaseID'),
      ),
      Deleted: v.pipe(v.boolean(), v.description('deleted flag')),
      PublisherUserID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('PublisherUser ID'),
      ),
      ReleaseID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('version'),
      ),
    }),
  ),
  v.description('ContentReleaseVersion class'),
)

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema = v.pipe(
  v.object({
    ContentSubmissionID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the content submission to which this attribute belongs.'),
      ),
    ),
    ID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        v.description('Attributes of this ContentSubmission'),
      ),
      BuildID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
        ),
      ),
      ContentDefinitionID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the Content Definition.'),
      ),
      ContentSubmissionID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of this Content Submission.'),
      ),
      Definition: ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
      JobRunID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ReadOnly. The ID of the JobRun which will build the content package.'),
      ),
      PackageID: v.pipe(
        v.string(),
        v.description('The ID of package generated by this content submission.'),
      ),
      ReleaseNotes: v.pipe(v.string(), v.description('Release Notes for this ContentSubmission')),
      Repository: v.pipe(
        v.string(),
        v.description('The SVN repository used as the source of this content submission'),
      ),
      Revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Read Only. The ID of the user who submitted the content'),
      ),
      Version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
        ),
      ),
    }),
  ),
  v.description('A content submission'),
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmission = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = v.pipe(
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
        v.array(v.string()),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Release ID'),
      ),
      ReleaseNumber: v.pipe(v.string(), v.description('Release Number')),
      Visible: v.pipe(v.boolean(), v.description('Visible')),
    }),
  ),
  v.description('Release class'),
)

export type ContentSubmissionSharedBusinessEntitiesRelease = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease = v.InferOutput<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      ContentDefinitionID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the ContentDefinition.'),
      ),
      UserContentDefinitionID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Read Only. The ID of the User to ContentDefinition relationship.'),
      ),
      UserID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user.'),
      ),
    }),
  ),
  v.description('Relationship indicating that a User can manage submissions for the Content'),
)

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
  >

export const DealerDBModelsDealerSchema = v.partial(
  v.object({
    BillingAddress: v.string(),
    BillingAddress2: v.string(),
    BillingAddress3: v.string(),
    BillingAddress4: v.string(),
    BillingCity: v.string(),
    BillingCountry: v.string(),
    BillingCountryCode: v.string(),
    BillingState: v.string(),
    BillingZip: v.string(),
    Brands: v.pipe(v.array(v.string()), v.metadata({ readOnly: true })),
    DealerCode: v.string(),
    DealerName: v.string(),
    DealerStatus: v.string(),
    DealerStatusUpdateDate: v.string(),
    Filler: v.string(),
    IsValid: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    LanguagePreference: v.string(),
    Region1: v.string(),
    Region2: v.string(),
    RegionMapping: v.string(),
    RoleBrand: v.string(),
    ShippingAddress2: v.string(),
    ShippingAddress3: v.string(),
    ShippingAddress4: v.string(),
    ShippingCity: v.string(),
    ShippingCountry: v.string(),
    ShippingState: v.string(),
    ShippingStreet: v.string(),
    ShippingZip: v.string(),
    Telephone: v.string(),
    VATCode: v.string(),
  }),
)

export type DealerDBModelsDealer = v.InferOutput<typeof DealerDBModelsDealerSchema>

export const APIPagedResponseDealerDBModelsDealerSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(DealerDBModelsDealerSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseDealerDBModelsDealer = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsDealerSchema
>

export const DealerDBModelsDealersPerCountrySchema = v.partial(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Country: v.string(),
  }),
)

export type DealerDBModelsDealersPerCountry = v.InferOutput<
  typeof DealerDBModelsDealersPerCountrySchema
>

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(DealerDBModelsDealersPerCountrySchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseDealerDBModelsDealersPerCountry = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsDealersPerCountrySchema
>

export const DealerDBModelsLicenseSchema = v.partial(
  v.object({
    Active: v.pipe(v.boolean(), v.description('True if license is active.')),
    CreatedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the license was created.'),
    ),
    DeactivatedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the license was deactivated.'),
    ),
    LicenseActivationType: v.pipe(
      v.picklist(['EDT', 'EDTLite']),
      v.description('The type of license (e.g. EDT, EDT Lite)'),
    ),
    LicenseID: v.pipe(v.string(), v.description('The LicenseID')),
    LicenseVersion: v.pipe(v.string(), v.description('The version of the license.')),
    RefreshDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the license was refreshed.'),
    ),
    SystemInfo: v.pipe(
      v.string(),
      v.description('Information about the system which is licensed.'),
    ),
    UpdatedLicenseVersion: v.pipe(
      v.string(),
      v.description(
        'The updated version of the license.  A value in this field indicates that the update has not been confirmed.',
      ),
    ),
    VoucherCode: v.pipe(v.string(), v.description('The voucher code that generated the license.')),
  }),
)

export type DealerDBModelsLicense = v.InferOutput<typeof DealerDBModelsLicenseSchema>

export const APIPagedResponseDealerDBModelsLicenseSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(DealerDBModelsLicenseSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseDealerDBModelsLicense = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsLicenseSchema
>

export const DealerDBModelsVoucherHistorySchema = v.partial(
  v.object({
    ChangedDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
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
        'The dealer code the voucher is assigned to.  Required for commercial vouchers.',
      ),
    ),
    Deleted: v.pipe(v.boolean(), v.description('Read-Only. True if voucher has been deleted.')),
    Email: v.pipe(v.string(), v.description('The email address. Required for Internal Vouchers')),
    ExpirationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiration date of the voucher. Required for Temporary Vouchers.'),
    ),
    ID: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the voucher history item'),
    ),
    LicenseTo: v.pipe(v.string(), v.description('Required for Internal Vouchers')),
    ModifiedBy: v.pipe(
      v.string(),
      v.description('Read-Only. The user that made the last modification to the voucher.'),
    ),
    OrderNumber: v.pipe(
      v.string(),
      v.description(
        'The order number of a commercial license. Required for Commercial Vouchers. Not supported for other Vouchers.',
      ),
    ),
    Punched: v.pipe(
      v.boolean(),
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
    Purpose: v.pipe(v.string(), v.description('Required for Internal Vouchers')),
    Type: v.pipe(
      v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
      v.description('The type of voucher.'),
    ),
    VoucherCode: v.pipe(v.string(), v.description('The voucher code.')),
  }),
)

export type DealerDBModelsVoucherHistory = v.InferOutput<typeof DealerDBModelsVoucherHistorySchema>

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(DealerDBModelsVoucherHistorySchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseDealerDBModelsVoucherHistory = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsVoucherHistorySchema
>

export const DealerDBModelsVoucherSchema = v.pipe(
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
      Deleted: v.pipe(v.boolean(), v.description('Read-Only. True if voucher has been deleted.')),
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
        v.boolean(),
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
)

export type DealerDBModelsVoucher = v.InferOutput<typeof DealerDBModelsVoucherSchema>

export const APIPagedResponseDealerDBModelsVoucherSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(DealerDBModelsVoucherSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseDealerDBModelsVoucher = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsVoucherSchema
>

export const UpdateSystemModelsPackageTypeSchema = v.object({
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
    v.pipe(v.string(), v.description('Optional.  The icon to use for the PackageType, in base 64')),
  ),
  InventoryFrequency: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      v.description('Optional. The StringID used to localize the description of the PackageType'),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum number of "chained" delta packages to use when updating the client',
      ),
    ),
  ),
  PackageTypeID: v.optional(v.pipe(v.string(), v.description('Read Only. The package type id.'))),
})

export type UpdateSystemModelsPackageType = v.InferOutput<
  typeof UpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsAvailableSubscriptionSchema = v.partial(
  v.object({
    PackageType: UpdateSystemModelsPackageTypeSchema,
    SubscriptionType: v.pipe(
      v.picklist(['Required', 'IncludeByDefault', 'ExcludeByDefault']),
      v.description('The type of subscription supported.'),
    ),
  }),
)

export type UpdateSystemModelsAvailableSubscription = v.InferOutput<
  typeof UpdateSystemModelsAvailableSubscriptionSchema
>

export const UpdateSystemModelsUpdateGroupSchema = v.object({
  Description: v.pipe(v.string(), v.description('The description of the update group')),
  ID: v.optional(v.string()),
  InventoryFrequency: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      v.description('Optional. The StringID used to localize the description of the update group'),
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
      v.number(),
      v.integer(),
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
})

export type UpdateSystemModelsUpdateGroup = v.InferOutput<
  typeof UpdateSystemModelsUpdateGroupSchema
>

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = v.partial(
  v.object({
    AvailableSubscriptions: v.pipe(
      v.array(UpdateSystemModelsAvailableSubscriptionSchema),
      v.description('The available subscriptions for this update group.'),
    ),
    UpdateGroup: UpdateSystemModelsUpdateGroupSchema,
  }),
)

export type UpdateSystemModelsAvailableUpdateGroupSubscription = v.InferOutput<
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const UpdateSystemModelsBundleSchema = v.object({
  Active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Default Value: false. During the creation of the Bundle, this field must be false.',
      ),
    ),
  ),
  BundleID: v.optional(v.pipe(v.string(), v.description('Read-Only.'))),
  BundleNumber: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The bundle number'),
  ),
  Description: v.pipe(v.string(), v.description('The Bundle description.')),
  UpdateGroupID: v.pipe(v.string(), v.description('The update group this bundle belongs to.')),
})

export type UpdateSystemModelsBundle = v.InferOutput<typeof UpdateSystemModelsBundleSchema>

export const APIPagedResponseUpdateSystemModelsBundleSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(UpdateSystemModelsBundleSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsBundle = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsBundleSchema
>

export const UpdateSystemModelsClientStatusSchema = v.partial(
  v.object({
    ClientID: v.pipe(v.string(), v.description('The Client ID')),
    LastCheckin: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The time of the client's last check-in"),
    ),
    MinutesElapsed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of minutes that have passed since the last check-in'),
    ),
    ReportResult: v.pipe(
      v.string(),
      v.description("The result for the client included in the UpdateGroup's report"),
    ),
    ReportResultIsValid: v.pipe(
      v.boolean(),
      v.description(
        'True if the result for the client matches what is expected for the UpdateGroup',
      ),
    ),
    ReportValue: v.pipe(
      v.string(),
      v.description("The value for the client included in the UpdateGroup's report"),
    ),
    Tag: v.pipe(v.string(), v.description('A descriptive name for the client')),
  }),
)

export type UpdateSystemModelsClientStatus = v.InferOutput<
  typeof UpdateSystemModelsClientStatusSchema
>

export const UpdateSystemModelsPagedClientStatusMetadataSchema = v.object({
  Limit: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of entities this paged response is limited to.'),
    v.metadata({ readOnly: true }),
  ),
  Offset: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of entities prior to this page of items.'),
    v.metadata({ readOnly: true }),
  ),
  ReportResultExpected: v.pipe(
    v.string(),
    v.description('The label for data contained in ClientStatus.ReportResults'),
  ),
  ReportResultLabel: v.pipe(
    v.string(),
    v.description('The label for data contained in ClientStatus.ReportResults'),
  ),
  ReportValueLabel: v.pipe(
    v.string(),
    v.description('The label for data contained in ClientStatus.ReportValue'),
  ),
  TotalCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The total number of entities matching the request.'),
    v.metadata({ readOnly: true }),
  ),
})

export type UpdateSystemModelsPagedClientStatusMetadata = v.InferOutput<
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema
>

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsClientStatusSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  )

export type APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata =
  v.InferOutput<
    typeof APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema
  >

export const UpdateSystemModelsClientSchema = v.partial(
  v.object({
    ClientID: v.pipe(v.string(), v.description('Read Only. The id of the client')),
    LastCheckin: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Read Only. The time of the client's last checkin with the server."),
    ),
    Tag: v.pipe(
      v.string(),
      v.description('A description of the client that can be used for easy reference'),
    ),
  }),
)

export type UpdateSystemModelsClient = v.InferOutput<typeof UpdateSystemModelsClientSchema>

export const APIPagedResponseUpdateSystemModelsClientSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(UpdateSystemModelsClientSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsClient = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsClientSchema
>

export const UpdateSystemModelsPackageStatusSchema = v.partial(
  v.object({
    ClientID: v.pipe(v.string(), v.description('The id of the client')),
    ClientKey: v.pipe(v.string(), v.description("The client's tag")),
    DownloadTime: v.pipe(v.string(), v.description('The amount of time spent downloading')),
    Downloaded: v.pipe(v.string(), v.description('The number of bytes downloaded')),
    InstallCompleted: v.pipe(v.string(), v.description('The time the package completed')),
    InstallResult: v.pipe(v.string(), v.description('The package result')),
    InstallStarted: v.pipe(v.string(), v.description('The time the package was started')),
    InstallTime: v.pipe(
      v.string(),
      v.description('The amount of time required to run the package'),
    ),
    Percentage: v.pipe(v.string(), v.description('The download completion percentage')),
    Size: v.pipe(v.string(), v.description('The total size of the package')),
    Timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the status was last updated'),
    ),
  }),
)

export type UpdateSystemModelsPackageStatus = v.InferOutput<
  typeof UpdateSystemModelsPackageStatusSchema
>

export const UpdateSystemModelsPackageStatusSummarySchema = v.partial(
  v.object({
    AverageDownloadTime: v.pipe(
      v.string(),
      v.description('The average time required to complete the download'),
    ),
    AverageInstallTime: v.pipe(
      v.string(),
      v.description('The average time required to complete the install'),
    ),
    Downloaded: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of clients that have completed the download'),
    ),
    Error: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The result of the install'),
    ),
    Installed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of clients that have completed the install'),
    ),
    Package: v.pipe(v.string(), v.description('The name of the package')),
    PackageID: v.pipe(v.string(), v.description('The ID of the package')),
    PackageStatusItems: v.pipe(
      v.array(UpdateSystemModelsPackageStatusSchema),
      v.description('The individual package status items'),
    ),
  }),
)

export type UpdateSystemModelsPackageStatusSummary = v.InferOutput<
  typeof UpdateSystemModelsPackageStatusSummarySchema
>

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(UpdateSystemModelsPackageStatusSummarySchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsPackageStatusSummary = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema
>

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = v.object({
  BundleID: v.pipe(v.string(), v.description('The bundle to include the package in.')),
  PackageTypeID: v.pipe(v.string(), v.description('The package type id of the package to include')),
  PackageVersion: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The package version of the package to include'),
  ),
  Priority: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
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
})

export type UpdateSystemModelsPackageTypeIDtoBundle = v.InferOutput<
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(UpdateSystemModelsPackageTypeIDtoBundleSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(UpdateSystemModelsPackageTypeSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsPackageType = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsPackageSchema = v.object({
  Autorun: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Value is true if package should run automatically. Default value is false.'),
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
        v.number(),
        v.integer(),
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
    v.pipe(v.boolean(), v.description('True if the package is released.  Default value is False.')),
  ),
  RemoveOnSuccess: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True to remove the package after successful execution.  Default value is False.',
      ),
    ),
  ),
  Size: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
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
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('The version.'),
  ),
})

export type UpdateSystemModelsPackage = v.InferOutput<typeof UpdateSystemModelsPackageSchema>

export const APIPagedResponseUpdateSystemModelsPackageSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(UpdateSystemModelsPackageSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsPackage = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageSchema
>

export const UpdateSystemModelsPriorityPackageSchema = v.object({
  Autorun: v.optional(
    v.pipe(
      v.boolean(),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    v.pipe(v.boolean(), v.description('Read Only. From the package specified by package ID.')),
  ),
  RemoveOnSuccess: v.optional(
    v.pipe(v.boolean(), v.description('Read Only. From the package specified by package ID.')),
  ),
  Size: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Read Only. From the package specified by package ID.'),
    ),
  ),
})

export type UpdateSystemModelsPriorityPackage = v.InferOutput<
  typeof UpdateSystemModelsPriorityPackageSchema
>

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(UpdateSystemModelsPriorityPackageSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsPriorityPackage = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPriorityPackageSchema
>

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = v.object({
  Active: v.optional(
    v.pipe(
      v.boolean(),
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
})

export type UpdateSystemModelsUpdateGroupClientRelationship = v.InferOutput<
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = v.object({
  ClientID: v.pipe(v.string(), v.description('The ClientID.')),
  Include: v.pipe(
    v.boolean(),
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
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
      ),
    ),
  ),
})

export type UpdateSystemModelsUpdateGroupSubscription = v.InferOutput<
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = v.pipe(
  v.object({
    Entities: v.pipe(
      v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema),
      v.metadata({ readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = v.pipe(
  v.object({
    Entities: v.pipe(v.array(UpdateSystemModelsUpdateGroupSchema), v.metadata({ readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  }),
  v.description('A response containing a page of results and metadata concerning the results'),
)

export type APIPagedResponseUpdateSystemModelsUpdateGroup = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema
>

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = v.partial(
  v.object({
    ExpirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    IsValid: v.boolean(),
  }),
)

export type AuthorizationCodesSharedModelsCodeValidationModel = v.InferOutput<
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema
>

export const BuildSystemSharedInterfacesIParameterValueSchema = v.pipe(
  v.partial(
    v.object({
      Direction: v.pipe(
        v.picklist(['Input', 'Output']),
        v.description(
          'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
        ),
      ),
      Name: v.pipe(v.string(), v.description('Gets or sets the name of the parameter.')),
      Value: v.pipe(v.string(), v.description('Gets or sets the value of the parameter.')),
    }),
  ),
  v.description('Declares members that must be implemented by parameter value objects.'),
)

export type BuildSystemSharedInterfacesIParameterValue = v.InferOutput<
  typeof BuildSystemSharedInterfacesIParameterValueSchema
>

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = v.pipe(
  v.partial(
    v.object({
      CurrentStep: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the number of the step the activity is currently running.'),
      ),
      Status: v.pipe(
        v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
        v.description('Gets or sets the status of the activity run.'),
      ),
      StepProgress: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets a measurement of the current progress of the current step.'),
      ),
      StepStatus: v.pipe(
        v.string(),
        v.description(
          'Gets or sets a description of the current status of the currently \r\n            running step.',
        ),
      ),
    }),
  ),
  v.description(
    'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
  ),
)

export type BuildSystemSharedInterfacesIActivityRunStatus = v.InferOutput<
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema
>

export const BuildSystemSharedInterfacesIParameterMappingSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('name')),
      Source: v.pipe(v.string(), v.description('Source')),
      SourceType: v.pipe(v.picklist(['Constant', 'Variable']), v.description('SourceType')),
    }),
  ),
  v.description('IParameterMapping'),
)

export type BuildSystemSharedInterfacesIParameterMapping = v.InferOutput<
  typeof BuildSystemSharedInterfacesIParameterMappingSchema
>

export const BuildSystemSharedInterfacesIActivityStepSchema = v.pipe(
  v.partial(
    v.object({
      ActivityID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ActivityID'),
      ),
      ActivityStepID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ActivityStepID'),
        v.metadata({ readOnly: true }),
      ),
      ImplementationID: v.pipe(
        v.string(),
        v.description('Implementation ID'),
        v.metadata({ readOnly: true }),
      ),
      ParameterMappings: v.pipe(
        v.array(BuildSystemSharedInterfacesIParameterMappingSchema),
        v.description('ParameterMappings'),
      ),
      RunOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('run order'),
      ),
      StepID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('step id'),
      ),
      StepName: v.pipe(v.string(), v.description('steo name'), v.metadata({ readOnly: true })),
      UseConfig: v.pipe(v.string(), v.description('UseConfig')),
    }),
  ),
  v.description('IActivityStep'),
)

export type BuildSystemSharedInterfacesIActivityStep = v.InferOutput<
  typeof BuildSystemSharedInterfacesIActivityStepSchema
>

export const BuildSystemSharedInterfacesIActivityRunSchema = v.pipe(
  v.partial(
    v.object({
      ActivityRunID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ActivityRunID'),
        v.metadata({ readOnly: true }),
      ),
      EndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('EndDate'),
        v.metadata({ readOnly: true }),
      ),
      JobActivityID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('JobActivityID'),
        v.metadata({ readOnly: true }),
      ),
      JobRunID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('JobRunID'),
        v.metadata({ readOnly: true }),
      ),
      Parameters: v.pipe(
        v.array(BuildSystemSharedInterfacesIParameterValueSchema),
        v.description('Parameters'),
      ),
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('StartDate'),
        v.metadata({ readOnly: true }),
      ),
      Status: BuildSystemSharedInterfacesIActivityRunStatusSchema,
      Steps: v.pipe(
        v.array(BuildSystemSharedInterfacesIActivityStepSchema),
        v.description('Steps'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('IActivityRun'),
)

export type BuildSystemSharedInterfacesIActivityRun = v.InferOutput<
  typeof BuildSystemSharedInterfacesIActivityRunSchema
>

export const BuildSystemSharedInterfacesIJobRunSchema = v.pipe(
  v.partial(
    v.object({
      ActivityRuns: v.pipe(
        v.array(BuildSystemSharedInterfacesIActivityRunSchema),
        v.description('ActivityRuns'),
      ),
      EndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('end date'),
      ),
      JobID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('job id'),
      ),
      JobRunID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('JobRunID'),
        v.metadata({ readOnly: true }),
      ),
      Parameters: v.pipe(
        v.array(BuildSystemSharedInterfacesIParameterValueSchema),
        v.description('Parameters'),
        v.metadata({ readOnly: true }),
      ),
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start Date'),
      ),
      Status: v.pipe(
        v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
        v.description('status'),
      ),
    }),
  ),
  v.description('interface of JobRun'),
)

export type BuildSystemSharedInterfacesIJobRun = v.InferOutput<
  typeof BuildSystemSharedInterfacesIJobRunSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = v.pipe(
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    Description: v.pipe(v.string(), v.description('A description for the Content Submission Type')),
    Enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether this submission type is available to be used'),
      ),
    ),
    ID: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema
>

export const DealerDBModelsEDTLiteRegistrationSchema = v.pipe(
  v.object({
    DealerCode: v.optional(
      v.pipe(v.string(), v.description('The dealer code with which the EDT Lite was created.')),
    ),
    ExpirationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date at which the content of the EDT Lite expires.'),
    ),
    InstanceID: v.pipe(v.string(), v.description('The identifier for the EDT Lite.')),
    VoucherCode: v.pipe(
      v.string(),
      v.description('The voucher code with which the EDT Lite was created.'),
    ),
  }),
  v.description('Registration for an EDT Lite'),
)

export type DealerDBModelsEDTLiteRegistration = v.InferOutput<
  typeof DealerDBModelsEDTLiteRegistrationSchema
>

export const DealerDBModelsLicenseActivationSchema = v.partial(
  v.object({
    Key: v.pipe(
      v.string(),
      v.description(
        'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
      ),
    ),
    LicenseData: v.pipe(v.string(), v.description('The license data in base64 format.')),
  }),
)

export type DealerDBModelsLicenseActivation = v.InferOutput<
  typeof DealerDBModelsLicenseActivationSchema
>

export const DealerDBModelsLicenseActivationConfirmSchema = v.object({
  LicenseVersion: v.pipe(v.string(), v.description('The license version to confirm')),
})

export type DealerDBModelsLicenseActivationConfirm = v.InferOutput<
  typeof DealerDBModelsLicenseActivationConfirmSchema
>

export const DealerDBModelsLicenseActivationCreateSchema = v.object({
  DealerCode: v.pipe(
    v.string(),
    v.description('The Dealer Code of the dealer activating the license'),
  ),
  LicenseActivationType: v.optional(
    v.pipe(
      v.picklist(['EDT', 'EDTLite']),
      v.description('The type of license to create (e.g. EDT, EDT Lite)'),
    ),
  ),
  PostalCode: v.pipe(v.string(), v.description("The dealer's postal code (zip code)")),
  SystemInfo: v.pipe(v.string(), v.description('Information about  the system being activated')),
  VoucherCode: v.pipe(v.string(), v.description('The Voucher Code to use for activation')),
})

export type DealerDBModelsLicenseActivationCreate = v.InferOutput<
  typeof DealerDBModelsLicenseActivationCreateSchema
>

export const DealerDBModelsLicenseActivationUpdateSchema = v.object({
  LicenseVersion: v.pipe(v.string(), v.description('The license version to update')),
  SystemInfo: v.optional(
    v.pipe(v.string(), v.description('Information about  the system being activated')),
  ),
})

export type DealerDBModelsLicenseActivationUpdate = v.InferOutput<
  typeof DealerDBModelsLicenseActivationUpdateSchema
>

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      LanguageIDs: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'The IDs of languages for which translaions in this translation set have been requested',
        ),
      ),
      StringCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of unique string definitions contained in this translation set'),
      ),
    }),
  ),
  v.description('Statistics for a translation set'),
)

export type GlobalResourcesSharedModelsTranslationSetStatistics = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema
>

export const SystemObjectSchema = v.partial(v.object({}))

export type SystemObject = v.InferOutput<typeof SystemObjectSchema>

export const UpdateSystemModelsAttributeValueSchema = v.object({
  Key: v.pipe(v.string(), v.description('The attribute name')),
  TimeStamp: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Read Only. The timestamp.'),
    ),
  ),
  Value: v.optional(v.pipe(v.string(), v.description('The value'))),
})

export type UpdateSystemModelsAttributeValue = v.InferOutput<
  typeof UpdateSystemModelsAttributeValueSchema
>

export const UpdateSystemModelsCategorySchema = v.object({
  Values: v.optional(v.array(UpdateSystemModelsAttributeValueSchema)),
  category: v.pipe(v.string(), v.description('The category name')),
})

export type UpdateSystemModelsCategory = v.InferOutput<typeof UpdateSystemModelsCategorySchema>

export const UpdateSystemModelsCheckinResultSchema = v.partial(
  v.object({
    Packages: v.pipe(
      v.array(UpdateSystemModelsPackageSchema),
      v.description('The packages for the client to run.'),
    ),
    RemovePackages: v.pipe(
      v.array(v.string()),
      v.description('The package ids for the client to remove.'),
    ),
  }),
)

export type UpdateSystemModelsCheckinResult = v.InferOutput<
  typeof UpdateSystemModelsCheckinResultSchema
>

export const UpdateSystemModelsPackageReportSchema = v.partial(
  v.object({
    Categories: v.pipe(
      v.array(UpdateSystemModelsCategorySchema),
      v.description("The package report's categories."),
    ),
    PackageDescription: v.pipe(v.string(), v.description('Read Only. The package description')),
    PackageID: v.pipe(v.string(), v.description('The PackageID.')),
  }),
)

export type UpdateSystemModelsPackageReport = v.InferOutput<
  typeof UpdateSystemModelsPackageReportSchema
>

export const UpdateSystemModelsClientInfoSchema = v.partial(
  v.object({
    ClientID: v.pipe(v.string(), v.description('The id of the client')),
    Package: v.pipe(v.array(UpdateSystemModelsPackageReportSchema), v.description('The packages')),
  }),
)

export type UpdateSystemModelsClientInfo = v.InferOutput<typeof UpdateSystemModelsClientInfoSchema>

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = v.partial(
  v.object({
    BundleNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ClientCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ReleaseName: v.string(),
  }),
)

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = v.partial(
  v.object({
    ClientCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    State: v.string(),
  }),
)

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = v.partial(
  v.object({
    ClientCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ErrorCode: v.string(),
    LongDescription: v.string(),
    ShortDescription: v.string(),
  }),
)

export type UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataSchema = v.pipe(
  v.partial(
    v.object({
      ActiveVersion: v.pipe(
        v.string(),
        v.description('Active version (bundle number) of update type.'),
      ),
      ActiveVersionByClient: v.pipe(
        v.array(UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema),
        v.description('Generic collection that is of type ActiveVersionByClientRecord'),
      ),
      CurrentStateByClient: v.pipe(
        v.array(UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema),
        v.description('Generic collection that is of type CurrentStateByClientRecord'),
      ),
      CutOffDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date that has been configured to only show the most recent clients with a cut off date. (Ex. year from current date)',
        ),
      ),
      DataRefreshed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Data was refreshed at this time.'),
      ),
      FilteredClientCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Sum of clients represented\r\n            Filtered by updateType and lastCheckedInDate',
        ),
      ),
      PackageErrors: v.pipe(
        v.array(UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema),
        v.description('Generic collection that is of type PackageErrorsRecord'),
      ),
      TotalClientCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total clients we have ever serviced'),
      ),
    }),
  ),
  v.description('Model that retrieves the data for UpdateMetrics'),
)

export type UpdateSystemModelsUpdateMetricsData = v.InferOutput<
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
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'application/xml': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'text/json': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
    'text/xml': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'application/xml': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'text/json': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
    },
    'text/xml': {
      schema: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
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
      schema: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'application/xml': {
      schema: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'text/json': { schema: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema) },
    'text/xml': { schema: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema) },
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
    'application/json': { schema: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
    'application/x-www-form-urlencoded': {
      schema: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema),
    },
    'application/xml': { schema: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
    'text/json': { schema: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
    'text/xml': { schema: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema) },
  },
  required: true,
}

export const getApiV2AftermarketServicesCertificatesHandler = defineHandler({
  response: SystemObjectSchema,
})

export const putApiV2AftermarketServicesECUsSerialNumberHandler = defineHandler({
  param: v.object({ serialNumber: v.string() }),
  query: v.object({ EDTInstanceId: v.string() }),
  form: AGCOPowerServicesModelsECUSchema,
  json: AGCOPowerServicesModelsECUSchema,
  response: AGCOPowerServicesModelsECUSchema,
})

export const getApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler = defineHandler({
  param: v.object({ serialNumber: v.string() }),
  query: v.object({ EDTInstanceId: v.string() }),
  response: v.array(v.string()),
})

export const putApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler = defineHandler({
  param: v.object({ serialNumber: v.string() }),
  query: v.object({ EDTInstanceId: v.string() }),
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  json: v.array(v.string()),
  response: v.boolean(),
})

export const getApiV2AftermarketServicesEnginesSerialNumberProductionDataHandler = defineHandler({
  param: v.object({ serialNumber: v.string() }),
  query: v.object({ EDTInstanceId: v.string() }),
  response: v.array(AGCOPowerServicesModelsProductionDataSchema),
})

export const getApiV2AftermarketServicesHelloHandler = defineHandler({ response: v.boolean() })

export const getApiV2AftermarketServicesUserStatusesHandler = defineHandler({
  query: v.object({ voucherCode: v.string(), dealerCode: v.string() }),
  response: AGCOPowerServicesModelsUserStatusSchema,
})

export const putApiV2AftermarketServicesUserStatusesHandler = defineHandler({
  form: AGCOPowerServicesModelsUserStatusSchema,
  json: AGCOPowerServicesModelsUserStatusSchema,
  response: v.boolean(),
})

export const putApiV2AuthenticatedUsersUserIDTokensHandler = defineHandler({
  param: v.object({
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
  form: APIModelsTokenOptionsSchema,
  json: APIModelsTokenOptionsSchema,
})

export const postApiV2AuthenticationHandler = defineHandler({
  form: APIModelsCredentialsSchema,
  json: APIModelsCredentialsSchema,
  response: APIModelsAuthenticatedUserSchema,
})

export const getApiV2AuthenticationIsAliveHandler = defineHandler({})

export const postApiV2AuthenticationRequestPasswordResetHandler = defineHandler({
  form: APIModelsPasswordResetRequestSchema,
  json: APIModelsPasswordResetRequestSchema,
})

export const postApiV2AuthenticationResetPaswordHandler = defineHandler({
  form: APIModelsPasswordResetSchema,
  json: APIModelsPasswordResetSchema,
})

export const getApiV2AuthorizationCategoriesHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
})

export const postApiV2AuthorizationCategoriesHandler = defineHandler({
  form: AuthorizationCodesSharedModelsCategorySchema,
  json: AuthorizationCodesSharedModelsCategorySchema,
  response: v.string(),
})

export const getApiV2AuthorizationCategoriesUsersHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
})

export const putApiV2AuthorizationCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: AuthorizationCodesSharedModelsCategorySchema,
  json: AuthorizationCodesSharedModelsCategorySchema,
})

export const deleteApiV2AuthorizationCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV2AuthorizationCategoriesIdUsersUserIDHandler = defineHandler({
  param: v.object({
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
})

export const deleteApiV2AuthorizationCategoriesIdUsersUserIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2AuthorizationCodeDefinitionsHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
})

export const postApiV2AuthorizationCodeDefinitionsHandler = defineHandler({
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                DigitsPrecision: v.optional(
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
                      "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                    ),
                  ),
                ),
                MaxExponent: v.optional(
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
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
        v.pipe(v.string(), v.description('A description of this definition. May not be updated.')),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  response: v.string(),
})

export const postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler = defineHandler({
  param: v.object({ ID: v.string(), categoryID: v.string() }),
})

export const deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler = defineHandler({
  param: v.object({ ID: v.string(), categoryID: v.string() }),
})

export const getApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
})

export const putApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                DigitsPrecision: v.optional(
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
                      "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
                    ),
                  ),
                ),
                MaxExponent: v.optional(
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
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
        v.pipe(v.string(), v.description('A description of this definition. May not be updated.')),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
})

export const deleteApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiV2AuthorizationCodesHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
})

export const postApiV2AuthorizationCodesHandler = defineHandler({
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: AuthorizationCodesSharedModelsAuthorizationCodeSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2AuthorizationCodesIdHandler = defineHandler({
  param: v.object({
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
  response: AuthorizationCodesSharedModelsAuthorizationCodeSchema,
})

export const putApiV2AuthorizationCodesIdHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: AuthorizationCodesSharedModelsAuthorizationCodeSchema,
})

export const deleteApiV2AuthorizationCodesIdHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2AuthorizationCodesIdContactInformationHandler = defineHandler({
  param: v.object({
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
  response: AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
})

export const getApiV2AuthorizationCodesIdValidateHandler = defineHandler({
  param: v.object({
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
  response: AuthorizationCodesSharedModelsCodeValidationModelSchema,
})

export const getApiV2AuthorizationContactInformationHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
})

export const postApiV2AuthorizationContactInformationHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('The name of the user that created this code. Read Only.')),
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
      v.description('Dealer code that relates to the dealership. Minimum length of 3 characters.'),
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
    Notes: v.optional(v.pipe(v.string(), v.description('Optional notes used for internal use.'))),
    Phone: v.pipe(v.string(), v.description('Phone number of contact.')),
  }),
  json: AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2BrandsHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV2BundlesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsBundleSchema,
})

export const postApiV2BundlesHandler = defineHandler({
  form: v.object({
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
    UpdateGroupID: v.pipe(v.string(), v.description('The update group this bundle belongs to.')),
  }),
  json: UpdateSystemModelsBundleSchema,
  response: v.string(),
})

export const getApiV2BundlesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: UpdateSystemModelsBundleSchema,
})

export const putApiV2BundlesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: v.object({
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
    UpdateGroupID: v.pipe(v.string(), v.description('The update group this bundle belongs to.')),
  }),
  json: UpdateSystemModelsBundleSchema,
})

export const deleteApiV2BundlesIDHandler = defineHandler({ param: v.object({ ID: v.string() }) })

export const getApiV2ClientsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsClientSchema,
})

export const getApiV2ClientsClientIDCachedFilesHandler = defineHandler({
  param: v.object({ ClientID: v.string() }),
  query: v.object({
    Expired: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiV2ClientsClientIDPackageReportsHandler = defineHandler({
  param: v.object({ ClientID: v.string() }),
  response: v.array(UpdateSystemModelsPackageReportSchema),
})

export const putApiV2ClientsClientIDPackageReportsHandler = defineHandler({
  param: v.object({ ClientID: v.string() }),
  form: v.partial(
    v.object({
      Categories: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      PackageDescription: v.pipe(v.string(), v.description('Read Only. The package description')),
      PackageID: v.pipe(v.string(), v.description('The PackageID.')),
    }),
  ),
  json: UpdateSystemModelsPackageReportSchema,
})

export const putApiV2ClientsClientIDPackageReportsBatchHandler = defineHandler({
  param: v.object({ ClientID: v.string() }),
  form: v.pipe(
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
  json: v.array(UpdateSystemModelsPackageReportSchema),
})

export const getApiV2ClientsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: UpdateSystemModelsClientSchema,
})

export const putApiV2ClientsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: UpdateSystemModelsClientSchema,
  json: UpdateSystemModelsClientSchema,
})

export const getApiV2ClientsIDAvailableUpdateGroupSubscriptionsHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
})

export const getApiV2ClientsIDUpdateGroupSubscriptionsHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
})

export const putApiV2ContentDefinitionAttributesBatchHandler = defineHandler({
  form: v.pipe(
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
  ),
  json: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
})

export const putApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler = defineHandler(
  {
    param: v.object({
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
    form: v.pipe(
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
    json: ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  },
)

export const deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler =
  defineHandler({
    param: v.object({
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
  })

export const getApiV2ContentDefinitionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
})

export const postApiV2ContentDefinitionsHandler = defineHandler({
  form: v.pipe(
    v.object({
      Attributes: v.optional(
        v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(v.object({ includeAttributes: v.string() })),
  response: ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
})

export const putApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.object({
      Attributes: v.optional(
        v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
})

export const deleteApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2ContentDefinitionsContentDefinitionIDAttributesHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
})

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesBatchHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  ),
  json: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
})

export const getApiV2ContentReleasesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
})

export const postApiV2ContentReleasesHandler = defineHandler({
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: v.object({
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
  response: ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
})

export const putApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
})

export const deleteApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: v.object({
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
})

export const putApiV2ContentSubmissionAttributesBatchHandler = defineHandler({
  form: v.pipe(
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
  ),
  json: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
})

export const putApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler = defineHandler(
  {
    param: v.object({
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
    form: v.pipe(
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
    json: ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  },
)

export const deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler =
  defineHandler({
    param: v.object({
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
  })

export const getApiV2ContentSubmissionTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
})

export const postApiV2ContentSubmissionTypesHandler = defineHandler({
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: v.object({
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
  response: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
})

export const putApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
})

export const deleteApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2ContentSubmissionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
})

export const postApiV2ContentSubmissionsHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        Attributes: v.pipe(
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
        ReleaseNotes: v.pipe(v.string(), v.description('Release Notes for this ContentSubmission')),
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
  json: ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(v.object({ includeAttributes: v.string() })),
  response: ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
})

export const putApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.partial(
      v.object({
        Attributes: v.pipe(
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
        ReleaseNotes: v.pipe(v.string(), v.description('Release Notes for this ContentSubmission')),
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
  json: ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
})

export const deleteApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2ContentSubmissionsContentSubmissionIDAttributesHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
})

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesBatchHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  ),
  json: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
})

export const getApiV2ContentSubmissionsContentSubmissionIDStatusHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      includeActivityRunDetails: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BuildSystemSharedInterfacesIJobRunSchema,
})

export const getApiV2DealerByCountryHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseDealerDBModelsDealersPerCountrySchema,
})

export const getApiV2DealersHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseDealerDBModelsDealerSchema,
})

export const getApiV2DealersDealerCodeHandler = defineHandler({
  param: v.object({ DealerCode: v.string() }),
  response: DealerDBModelsDealerSchema,
})

export const getApiV2FilesHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
})

export const postApiV2FilesHandler = defineHandler({
  form: v.pipe(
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
  json: GlobalResourcesSharedModelsFileDownloadSchema,
  response: v.string(),
})

export const getApiV2FilesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: GlobalResourcesSharedModelsFileDownloadSchema,
})

export const putApiV2FilesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: v.pipe(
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
  json: GlobalResourcesSharedModelsFileDownloadSchema,
})

export const deleteApiV2FilesIDHandler = defineHandler({ param: v.object({ ID: v.string() }) })

export const getApiV2FilesIDFileContentsHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: SystemObjectSchema,
})

export const putApiV2FilesIDFileContentsHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: SystemObjectSchema,
})

export const getApiV2GlobalImageCategoriesHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
})

export const postApiV2GlobalImageCategoriesHandler = defineHandler({
  form: GlobalResourcesSharedModelsGlobalImageCategorySchema,
  json: GlobalResourcesSharedModelsGlobalImageCategorySchema,
  response: v.string(),
})

export const getApiV2GlobalImageCategoriesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: GlobalResourcesSharedModelsGlobalImageCategorySchema,
})

export const getApiV2GlobalImagesHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
})

export const postApiV2GlobalImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      overridePublisherOrDate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.pipe(
    v.object({
      CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
      Categories: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: GlobalResourcesSharedModelsGlobalImageSchema,
  response: v.string(),
})

export const getApiV2GlobalImagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: GlobalResourcesSharedModelsGlobalImageSchema,
})

export const putApiV2GlobalImagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.partial(
    v.object({
      overridePublisherOrDate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.pipe(
    v.object({
      CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
      Categories: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: GlobalResourcesSharedModelsGlobalImageSchema,
})

export const deleteApiV2GlobalImagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
})

export const getApiV2GlobalImagesIDImageContentsHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.partial(
    v.object({
      isFullImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SystemObjectSchema,
})

export const putApiV2GlobalImagesIDImageContentsHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.partial(
    v.object({
      isFullImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SystemObjectSchema,
})

export const getApiV2LanguagesHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
})

export const postApiV2LanguagesHandler = defineHandler({
  form: v.pipe(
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
  json: GlobalResourcesSharedModelsLanguageSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2LanguagesLocaleIDHandler = defineHandler({
  param: v.object({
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
  response: GlobalResourcesSharedModelsLanguageSchema,
})

export const putApiV2LanguagesLocaleIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: GlobalResourcesSharedModelsLanguageSchema,
})

export const deleteApiV2LanguagesLocaleIDHandler = defineHandler({
  param: v.object({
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
})

export const postApiV2LicenseActivationsHandler = defineHandler({
  form: DealerDBModelsLicenseActivationCreateSchema,
  json: DealerDBModelsLicenseActivationCreateSchema,
  response: DealerDBModelsLicenseActivationSchema,
})

export const postApiV2LicenseActivationsRegisterEDTLiteHandler = defineHandler({
  form: DealerDBModelsEDTLiteRegistrationSchema,
  json: DealerDBModelsEDTLiteRegistrationSchema,
  response: v.boolean(),
})

export const putApiV2LicenseActivationsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: DealerDBModelsLicenseActivationUpdateSchema,
  json: DealerDBModelsLicenseActivationUpdateSchema,
  response: DealerDBModelsLicenseActivationSchema,
})

export const putApiV2LicenseActivationsIDConfirmHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: DealerDBModelsLicenseActivationConfirmSchema,
  json: DealerDBModelsLicenseActivationConfirmSchema,
})

export const getApiV2LicensesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseDealerDBModelsLicenseSchema,
})

export const getApiV2LicensesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: DealerDBModelsLicenseSchema,
})

export const getApiV2LogsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseAPIModelsLogSchema,
})

export const postApiV2LogsHandler = defineHandler({
  query: v.object({ Message: v.string() }),
  response: v.string(),
})

export const getApiV2LogsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: APIModelsLogSchema,
})

export const postApiV2NotificationsHandler = defineHandler({
  form: v.object({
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
  json: APIModelsNotificationSchema,
})

export const getApiV2PackageTypesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsPackageTypeSchema,
})

export const postApiV2PackageTypesHandler = defineHandler({
  form: v.object({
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
        v.description('Optional. The StringID used to localize the description of the PackageType'),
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
    PackageTypeID: v.optional(v.pipe(v.string(), v.description('Read Only. The package type id.'))),
  }),
  json: UpdateSystemModelsPackageTypeSchema,
  response: v.string(),
})

export const getApiV2PackageTypesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: UpdateSystemModelsPackageTypeSchema,
})

export const putApiV2PackageTypesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: v.object({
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
        v.description('Optional. The StringID used to localize the description of the PackageType'),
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
    PackageTypeID: v.optional(v.pipe(v.string(), v.description('Read Only. The package type id.'))),
  }),
  json: UpdateSystemModelsPackageTypeSchema,
})

export const deleteApiV2PackageTypesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
})

export const postApiV2PackageTypesIdUsersUserIDHandler = defineHandler({
  param: v.object({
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
})

export const deleteApiV2PackageTypesIdUsersUserIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2PackageTypetoBundlesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
})

export const putApiV2PackageTypetoBundlesHandler = defineHandler({
  form: v.object({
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
  json: UpdateSystemModelsPackageTypeIDtoBundleSchema,
})

export const postApiV2PackageTypetoBundlesHandler = defineHandler({
  form: v.object({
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
  json: UpdateSystemModelsPackageTypeIDtoBundleSchema,
})

export const deleteApiV2PackageTypetoBundlesHandler = defineHandler({
  query: v.object({ BundleID: v.string(), PackageTypeID: v.string() }),
})

export const getApiV2PackagesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsPackageSchema,
})

export const postApiV2PackagesHandler = defineHandler({
  form: v.object({
    Autorun: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Value is true if package should run automatically. Default value is false.'),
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
  json: UpdateSystemModelsPackageSchema,
  response: v.string(),
})

export const getApiV2PackagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: UpdateSystemModelsPackageSchema,
})

export const putApiV2PackagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: v.object({
    Autorun: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Value is true if package should run automatically. Default value is false.'),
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
  json: UpdateSystemModelsPackageSchema,
})

export const deleteApiV2PackagesIDHandler = defineHandler({ param: v.object({ ID: v.string() }) })

export const getApiV2PermissionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseAPIModelsPermissionSchema,
})

export const postApiV2PermissionsHandler = defineHandler({
  form: v.object({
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
  json: APIModelsPermissionSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2PermissionsIdHandler = defineHandler({
  param: v.object({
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
  response: APIModelsPermissionSchema,
})

export const putApiV2PermissionsIdHandler = defineHandler({
  param: v.object({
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
  form: v.object({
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
  json: APIModelsPermissionSchema,
})

export const deleteApiV2PermissionsIdHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2PriorityPackagesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsPriorityPackageSchema,
})

export const postApiV2PriorityPackagesHandler = defineHandler({
  form: v.object({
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
  json: UpdateSystemModelsPriorityPackageSchema,
  response: v.string(),
})

export const getApiV2PriorityPackagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: UpdateSystemModelsPriorityPackageSchema,
})

export const deleteApiV2PriorityPackagesIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
})

export const getApiV2ReleasesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
})

export const postApiV2ReleasesHandler = defineHandler({
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: ContentSubmissionSharedBusinessEntitiesReleaseSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2ReleasesReleaseIdHandler = defineHandler({
  param: v.object({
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
  response: ContentSubmissionSharedBusinessEntitiesReleaseSchema,
})

export const postApiV2ReleasesReleaseIdBundleBundleIdHandler = defineHandler({
  param: v.object({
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
})

export const deleteApiV2ReleasesReleaseIdBundleBundleIdHandler = defineHandler({
  param: v.object({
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
})

export const putApiV2ReleasesReleaseIdHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: ContentSubmissionSharedBusinessEntitiesReleaseSchema,
})

export const getApiV2ReportingBundleStatusSummaryHandler = defineHandler({
  query: v.object({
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
  response: APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
})

export const getApiV2ReportingBundlesInUpdateGroupHandler = defineHandler({
  query: v.object({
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
  response: APIPagedResponseUpdateSystemModelsBundleSchema,
})

export const getApiV2ReportingClientInfoHandler = defineHandler({
  query: v.object({ ClientID: v.string() }),
  response: UpdateSystemModelsClientInfoSchema,
})

export const getApiV2ReportingCurrentPackagesInUpdateGroupHandler = defineHandler({
  query: v.object({
    ID: v.string(),
    SubscriptionTypeFilter: v.optional(v.picklist(['RequiredOnly', 'Default', 'All'])),
  }),
  response: v.array(UpdateSystemModelsPackageSchema),
})

export const getApiV2ReportingGetClientHandler = defineHandler({
  query: v.object({ ID: v.string() }),
  response: UpdateSystemModelsClientSchema,
})

export const getApiV2ReportingGetSubscriptionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
})

export const getApiV2ReportingPackageStatusSummaryHandler = defineHandler({
  query: v.object({ PackageID: v.string() }),
  response: UpdateSystemModelsPackageStatusSummarySchema,
})

export const getApiV2ReportingRegisteredClientsHandler = defineHandler({
  query: v.partial(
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
  response:
    APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
})

export const getApiV2ReportingUpdateGroupsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsUpdateGroupSchema,
})

export const getApiV2ReportingUpdateMetricsHandler = defineHandler({
  query: v.object({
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
  response: UpdateSystemModelsUpdateMetricsDataSchema,
})

export const getApiV2RolesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseAPIModelsRoleSchema,
})

export const postApiV2RolesHandler = defineHandler({
  form: v.pipe(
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
  json: APIModelsRoleSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2RolesIdHandler = defineHandler({
  param: v.object({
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
  response: APIModelsRoleSchema,
})

export const putApiV2RolesIdHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: APIModelsRoleSchema,
})

export const deleteApiV2RolesIdHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2RolesIdPermissionsHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIPagedResponseAPIModelsPermissionSchema,
})

export const putApiV2RolesIdPermissionsHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(APIModelsRolePermissionChangeSchema),
  ),
  json: v.array(APIModelsRolePermissionChangeSchema),
})

export const getApiV2RolesIdUsersHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIPagedResponseAPIModelsUserSchema,
})

export const putApiV2RolesIdUsersHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: v.array(APIModelsRoleUserChangeSchema),
})

export const getApiV2StringDefinitionsHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
})

export const putApiV2StringDefinitionsBatchHandler = defineHandler({
  form: v.pipe(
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
              v.description('A value indicating the last modification of this string. Read Only.'),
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
  json: v.array(GlobalResourcesSharedModelsStringDefinitionSchema),
})

export const postApiV2StringDefinitionsBatchHandler = defineHandler({
  form: v.pipe(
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
              v.description('A value indicating the last modification of this string. Read Only.'),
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
  json: v.array(GlobalResourcesSharedModelsStringDefinitionSchema),
})

export const getApiV2StringDefinitionsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.partial(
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
  response: GlobalResourcesSharedModelsStringDefinitionSchema,
})

export const getApiV2StringTranslationsHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
})

export const putApiV2StringTranslationsBatchHandler = defineHandler({
  form: v.pipe(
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
  json: v.array(GlobalResourcesSharedModelsStringTranslationSchema),
})

export const getApiV2StringTranslationsStringIdLanguageIdHandler = defineHandler({
  param: v.object({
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
  response: GlobalResourcesSharedModelsStringTranslationSchema,
})

export const putApiV2StringTranslationsStringIdLanguageIdHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
          v.description('A value indicating the last modification of this translation. Read Only.'),
        ),
      ),
    }),
    v.description('A translation of a string in a specific language'),
  ),
  json: GlobalResourcesSharedModelsStringTranslationSchema,
})

export const getApiV2TranslationKeysHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
})

export const postApiV2TranslationKeysHandler = defineHandler({
  form: v.pipe(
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
  json: OASSupportSharedModelsTranslationKeySchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2TranslationKeysIDHandler = defineHandler({
  param: v.object({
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
  response: OASSupportSharedModelsTranslationKeySchema,
})

export const putApiV2TranslationKeysIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: OASSupportSharedModelsTranslationKeySchema,
})

export const getApiV2TranslationRequestsHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
})

export const postApiV2TranslationRequestsHandler = defineHandler({
  form: v.pipe(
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('Additional email addresses to CC on emails pertaining to the request'),
      ),
      ChargeToAccount: v.pipe(v.string(), v.description('The account to charge for the request')),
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      Notes: v.pipe(v.string(), v.description('Additional notes or comments about the request')),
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
          v.description('The ID of the user to which to address questions regarding the request'),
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
      TranslatorName: v.optional(v.pipe(v.string(), v.description('The name of the translator'))),
    }),
    v.description('A request to translate specified strings into specified locales'),
  ),
  json: GlobalResourcesSharedModelsTranslationRequestSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2TranslationRequestsIdHandler = defineHandler({
  param: v.object({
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
  response: GlobalResourcesSharedModelsTranslationRequestSchema,
})

export const putApiV2TranslationRequestsIdHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      doResendRequest: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.pipe(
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('Additional email addresses to CC on emails pertaining to the request'),
      ),
      ChargeToAccount: v.pipe(v.string(), v.description('The account to charge for the request')),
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      Notes: v.pipe(v.string(), v.description('Additional notes or comments about the request')),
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
          v.description('The ID of the user to which to address questions regarding the request'),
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
      TranslatorName: v.optional(v.pipe(v.string(), v.description('The name of the translator'))),
    }),
    v.description('A request to translate specified strings into specified locales'),
  ),
  json: GlobalResourcesSharedModelsTranslationRequestSchema,
})

export const putApiV2TranslationRequestsIdStringsHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  json: v.array(v.string()),
})

export const putApiV2TranslationSetAttributesBatchHandler = defineHandler({
  form: v.pipe(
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
  json: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
})

export const putApiV2TranslationSetAttributesIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: GlobalResourcesSharedModelsTranslationSetAttributeSchema,
})

export const deleteApiV2TranslationSetAttributesIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2TranslationSetsHandler = defineHandler({
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
})

export const getApiV2TranslationSetsIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(v.object({ includeAttributes: v.string() })),
  response: GlobalResourcesSharedModelsTranslationSetSchema,
})

export const putApiV2TranslationSetsIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.object({
      Attributes: v.optional(
        v.pipe(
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: GlobalResourcesSharedModelsTranslationSetSchema,
})

export const getApiV2TranslationSetsIDAttributesHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
})

export const postApiV2TranslationSetsIDAttributesHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiV2TranslationSetsIDAttributesBatchHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
})

export const getApiV2TranslationSetsIDSourceStringsHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
})

export const getApiV2TranslationSetsIDStatisticsHandler = defineHandler({
  param: v.object({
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
  response: GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
})

export const getApiV2TranslationSetsIDStringsHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
})

export const putApiV2TranslationSetsIDStringsHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: v.array(GlobalResourcesSharedModelsTranslationSetStringSchema),
})

export const getApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
})

export const putApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  query: v.object({
    ClientID: v.string(),
    UpdateGroupID: v.string(),
    Active: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const postApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  form: v.object({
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
  json: UpdateSystemModelsUpdateGroupClientRelationshipSchema,
  response: v.string(),
})

export const getApiV2UpdateGroupClientRelationshipsRelationshipIDHandler = defineHandler({
  param: v.object({ RelationshipID: v.string() }),
  response: UpdateSystemModelsUpdateGroupClientRelationshipSchema,
})

export const putApiV2UpdateGroupClientRelationshipsRelationshipIDHandler = defineHandler({
  param: v.object({ RelationshipID: v.string() }),
  form: v.object({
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
  json: UpdateSystemModelsUpdateGroupClientRelationshipSchema,
})

export const getApiV2UpdateGroupSubscriptionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
})

export const postApiV2UpdateGroupSubscriptionsHandler = defineHandler({
  form: v.object({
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
  json: UpdateSystemModelsUpdateGroupSubscriptionSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const putApiV2UpdateGroupSubscriptionsBatchHandler = defineHandler({
  form: v.pipe(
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
  json: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema),
})

export const postApiV2UpdateGroupSubscriptionsBatchHandler = defineHandler({
  form: v.pipe(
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
  json: v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema),
})

export const getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: v.object({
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
  response: UpdateSystemModelsUpdateGroupSubscriptionSchema,
})

export const putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: v.object({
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
  form: v.object({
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
  json: UpdateSystemModelsUpdateGroupSubscriptionSchema,
})

export const deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2UpdateGroupsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseUpdateSystemModelsUpdateGroupSchema,
})

export const postApiV2UpdateGroupsHandler = defineHandler({
  form: v.object({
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
  json: UpdateSystemModelsUpdateGroupSchema,
  response: v.string(),
})

export const getApiV2UpdateGroupsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  response: UpdateSystemModelsUpdateGroupSchema,
})

export const putApiV2UpdateGroupsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  form: v.object({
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
  json: UpdateSystemModelsUpdateGroupSchema,
})

export const deleteApiV2UpdateGroupsIDHandler = defineHandler({
  param: v.object({ ID: v.string() }),
})

export const getApiV2UpdateGroupsIDBundlesHandler = defineHandler({
  param: v.object({ ID: v.string() }),
  query: v.object({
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
  response: APIPagedResponseUpdateSystemModelsBundleSchema,
})

export const postApiV2UpdateGroupsIdUsersUserIDHandler = defineHandler({
  param: v.object({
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
})

export const deleteApiV2UpdateGroupsIdUsersUserIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2UpdateSystemHandler = defineHandler({
  query: v.object({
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
  response: UpdateSystemModelsCheckinResultSchema,
})

export const getApiV2UserContentDefinitionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
})

export const postApiV2UserContentDefinitionsHandler = defineHandler({
  form: v.pipe(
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
  json: ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2UserContentDefinitionsUserContentDefinitionIDHandler = defineHandler({
  param: v.object({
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
  response: ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
})

export const deleteApiV2UserContentDefinitionsUserContentDefinitionIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2UsersHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseAPIModelsUserSchema,
})

export const postApiV2UsersHandler = defineHandler({
  form: v.partial(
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
  json: APIModelsUserSchema,
  response: APIModelsUserSchema,
})

export const getApiV2UsersCurrentHandler = defineHandler({ response: APIModelsUserSchema })

export const putApiV2UsersCurrentHandler = defineHandler({
  form: v.partial(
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
  json: APIModelsUserSchema,
})

export const getApiV2UsersCurrentPermissionsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseAPIModelsUserEffectivePermissionSchema,
})

export const getApiV2UsersCurrentRolesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseAPIModelsRoleSchema,
})

export const getApiV2UsersIdHandler = defineHandler({
  param: v.object({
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
  response: APIModelsUserSchema,
})

export const putApiV2UsersIdHandler = defineHandler({
  param: v.object({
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
  form: v.partial(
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
  json: APIModelsUserSchema,
})

export const deleteApiV2UsersIdHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2UsersIdPermissionsHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIPagedResponseAPIModelsUserEffectivePermissionSchema,
})

export const getApiV2UsersIdRolesHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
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
  response: APIPagedResponseAPIModelsRoleSchema,
})

export const putApiV2UsersIdRolesHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(APIModelsUserRoleChangeSchema),
  ),
  json: v.array(APIModelsUserRoleChangeSchema),
})

export const getApiV2VoucherHistoryHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseDealerDBModelsVoucherHistorySchema,
})

export const getApiV2VouchersHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseDealerDBModelsVoucherSchema,
})

export const postApiV2VouchersHandler = defineHandler({
  form: v.pipe(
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
  json: DealerDBModelsVoucherSchema,
  response: v.string(),
})

export const getApiV2VouchersVoucherCodeHandler = defineHandler({
  param: v.object({ VoucherCode: v.string() }),
  query: v.partial(v.object({ Deleted: v.picklist(['NotDeleted', 'Deleted', 'All']) })),
  response: DealerDBModelsVoucherSchema,
})

export const putApiV2VouchersVoucherCodeHandler = defineHandler({
  param: v.object({ VoucherCode: v.string() }),
  form: v.pipe(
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
  json: DealerDBModelsVoucherSchema,
})

export const deleteApiV2VouchersVoucherCodeHandler = defineHandler({
  param: v.object({ VoucherCode: v.string() }),
})

export const getApiV2VouchersVoucherCodeVoucherHistoryHandler = defineHandler({
  param: v.object({ VoucherCode: v.string() }),
  query: v.partial(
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
  response: APIPagedResponseDealerDBModelsVoucherHistorySchema,
})

export const getApiV2ActivitiesHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseBuildSystemSharedDTOActivitySchema,
})

export const postApiV2ActivitiesHandler = defineHandler({
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BuildSystemSharedDTOParameterSchema),
          ),
          v.description('The parameters for this activity'),
          v.metadata({ readOnly: true }),
        ),
        Steps: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                      v.description('The id of the activity this activity step belongs to'),
                    ),
                    ActivityStepID: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  json: BuildSystemSharedDTOActivitySchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2ActivitiesActivityIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      isIncludeDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BuildSystemSharedDTOActivitySchema,
})

export const putApiV2ActivitiesActivityIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BuildSystemSharedDTOParameterSchema),
          ),
          v.description('The parameters for this activity'),
          v.metadata({ readOnly: true }),
        ),
        Steps: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                      v.description('The id of the activity this activity step belongs to'),
                    ),
                    ActivityStepID: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  json: BuildSystemSharedDTOActivitySchema,
})

export const deleteApiV2ActivitiesActivityIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2ActivityRunsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseBuildSystemSharedDTOActivityRunSchema,
})

export const getApiV2ActivityRunsActivityRunIDHandler = defineHandler({
  param: v.object({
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
  response: BuildSystemSharedDTOActivityRunSchema,
})

export const putApiV2ActivityRunsActivityRunIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      Steps: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                      v.description('The id of the activity this activity step belongs to'),
                    ),
                    ActivityStepID: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  json: BuildSystemSharedDTOActivityRunSchema,
})

export const getApiV2ActivityRunsActivityRunIDStatusHandler = defineHandler({
  param: v.object({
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
  response: BuildSystemSharedDTOActivityRunStatusSchema,
})

export const putApiV2ActivityRunsActivityRunIDStatusHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: BuildSystemSharedDTOActivityRunStatusSchema,
})

export const getApiV2AgentsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseBuildSystemSharedDTOAgentSchema,
})

export const postApiV2AgentsHandler = defineHandler({
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
                    v.description('The Implementation ID of the step this configuration is for'),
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
  json: BuildSystemSharedDTOAgentSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2AgentsCurrentHandler = defineHandler({
  response: BuildSystemSharedDTOAgentSchema,
})

export const getApiV2AgentsCurrentActivityRunHandler = defineHandler({
  response: BuildSystemSharedDTOActivityRunSchema,
})

export const getApiV2AgentsAgentIDHandler = defineHandler({
  param: v.object({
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
  response: BuildSystemSharedDTOAgentSchema,
})

export const putApiV2AgentsAgentIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
                    v.description('The Implementation ID of the step this configuration is for'),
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
  json: BuildSystemSharedDTOAgentSchema,
})

export const deleteApiV2AgentsAgentIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2AgentsAgentIDActivityRunHandler = defineHandler({
  param: v.object({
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
  response: BuildSystemSharedDTOActivityRunSchema,
})

export const putApiV2AgentsAgentIDActivityRunHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      Steps: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                      v.description('The id of the activity this activity step belongs to'),
                    ),
                    ActivityStepID: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  json: BuildSystemSharedDTOActivityRunSchema,
})

export const putApiV2AgentsAgentIDStatusHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
  json: BuildSystemSharedDTOAgentStatusSchema,
})

export const getApiV2JobRunsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseBuildSystemSharedDTOJobRunSchema,
})

export const postApiV2JobRunsHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        ActivityRuns: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                          v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: BuildSystemSharedDTOJobRunSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2JobRunsJobRunIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      includeActivityRunDetails: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BuildSystemSharedDTOJobRunSchema,
})

export const putApiV2JobRunsJobRunIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.partial(
      v.object({
        ActivityRuns: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                          v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: BuildSystemSharedDTOJobRunSchema,
})

export const deleteApiV2JobRunsJobRunIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2JobsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseBuildSystemSharedDTOJobSchema,
})

export const postApiV2JobsHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        Activities: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                      v.description('The ID of the activity to be run as part of the job'),
                    ),
                    JobActivityID: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The order of this job activity relative to others in the job'),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BuildSystemSharedDTOParameterSchema),
          ),
          v.description('The parameters for the job'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A DTO for an IJob'),
  ),
  json: BuildSystemSharedDTOJobSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2JobsJobIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      isIncludeDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BuildSystemSharedDTOJobSchema,
})

export const putApiV2JobsJobIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
    v.partial(
      v.object({
        Activities: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
                      v.description('The ID of the activity to be run as part of the job'),
                    ),
                    JobActivityID: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The order of this job activity relative to others in the job'),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BuildSystemSharedDTOParameterSchema),
          ),
          v.description('The parameters for the job'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A DTO for an IJob'),
  ),
  json: BuildSystemSharedDTOJobSchema,
})

export const deleteApiV2JobsJobIDHandler = defineHandler({
  param: v.object({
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
})

export const getApiV2StepsHandler = defineHandler({
  query: v.partial(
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
  response: APIPagedResponseBuildSystemSharedDTOStepSchema,
})

export const postApiV2StepsHandler = defineHandler({
  form: v.pipe(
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
        v.pipe(v.string(), v.description('A description of the step to be presented to a user')),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: BuildSystemSharedDTOStepSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV2StepsStepIDHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      isIncludeDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BuildSystemSharedDTOStepSchema,
})

export const putApiV2StepsStepIDHandler = defineHandler({
  param: v.object({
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
  form: v.pipe(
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
        v.pipe(v.string(), v.description('A description of the step to be presented to a user')),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: BuildSystemSharedDTOStepSchema,
})
