import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AGCOPowerServicesModelsECUSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AGCOPowerServices.Models.ECU' }),
)

export type AGCOPowerServicesModelsECU = v.InferOutput<typeof AGCOPowerServicesModelsECUSchema>

export const AGCOPowerServicesModelsProductionDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AGCOPowerServices.Models.ProductionData' }),
)

export type AGCOPowerServicesModelsProductionData = v.InferOutput<
  typeof AGCOPowerServicesModelsProductionDataSchema
>

export const AGCOPowerServicesModelsUserStatusSchema = v.pipe(
  v.pipe(
    v.object({
      DealerCode: v.pipe(v.string(), v.description('The dealer code of the voucher')),
      State: v.optional(
        v.pipe(
          v.picklist(['Active', 'Inactive', 'None']),
          v.description('The state of the voucher'),
        ),
      ),
      VoucherCode: v.pipe(v.string(), v.description('The voucher code')),
    }),
    v.description('Status of a voucher in the AGCO Power system'),
  ),
  v.metadata({ ref: 'AGCOPowerServices.Models.UserStatus' }),
)

export type AGCOPowerServicesModelsUserStatus = v.InferOutput<
  typeof AGCOPowerServicesModelsUserStatusSchema
>

export const AuthorizationCodesSharedModelsDataFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.DataField' }),
)

export type AuthorizationCodesSharedModelsDataField = v.InferOutput<
  typeof AuthorizationCodesSharedModelsDataFieldSchema
>

export const AuthorizationCodesSharedModelsValidationFieldSchema = v.pipe(
  v.object({
    Name: v.pipe(v.string(), v.description('The name of the field.')),
    Type: v.pipe(
      v.picklist(['Boolean', 'Float', 'Int', 'StringCaseInsensitive', 'StringCaseSensitive']),
      v.description('The type for this validation field.'),
    ),
  }),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.ValidationField' }),
)

export type AuthorizationCodesSharedModelsValidationField = v.InferOutput<
  typeof AuthorizationCodesSharedModelsValidationFieldSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.string(),
          v.description('The ID of the authorization code definition. Read only.'),
        ),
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
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition' }),
)

export type AuthorizationCodesSharedModelsAuthorizationCodeDefinition = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const APIPagedResponseMetadataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'API.PagedResponseMetadata' }),
)

export type APIPagedResponseMetadata = v.InferOutput<typeof APIPagedResponseMetadataSchema>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  v.pipe(
    v.partial(
      v.object({
        Entities: v.pipe(
          v.array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
    ),
    v.metadata({
      ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition_',
    }),
  )

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  v.InferOutput<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
  >

export const AuthorizationCodesSharedModelsParameterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.pipe(v.string(), v.description('The name of the parameter. May not be updated.')),
      Value: v.pipe(v.string(), v.description('The value of the parameter. May not be updated.')),
    }),
    v.description('A parameter used to create an authorization code.'),
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.Parameter' }),
)

export type AuthorizationCodesSharedModelsParameter = v.InferOutput<
  typeof AuthorizationCodesSharedModelsParameterSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.pipe(
          v.string(),
          v.description('The code to enter to unlock a feature. Read only.'),
        ),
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
          v.description(
            'The id of the definition for this authorization code. May not be updated.',
          ),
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
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCode' }),
)

export type AuthorizationCodesSharedModelsAuthorizationCode = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(AuthorizationCodesSharedModelsAuthorizationCodeSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCode_' }),
)

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode = v.InferOutput<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationContactInformation' }),
)

export type AuthorizationCodesSharedModelsAuthorizationContactInformation = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  v.pipe(
    v.partial(
      v.object({
        Entities: v.pipe(
          v.array(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
    ),
    v.metadata({
      ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationContactInformation_',
    }),
  )

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation =
  v.InferOutput<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema
  >

export const AuthorizationCodesSharedModelsCategorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.pipe(v.string(), v.description('A description of the Category.')),
        ID: v.pipe(v.string(), v.description('The ID of the Category.')),
        Name: v.pipe(v.string(), v.description('The Name of the Category.')),
      }),
    ),
    v.description('A category for Authorization Code Definitions'),
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.Category' }),
)

export type AuthorizationCodesSharedModelsCategory = v.InferOutput<
  typeof AuthorizationCodesSharedModelsCategorySchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = v.pipe(
  v.partial(
    v.object({
      Email: v.string(),
      Name: v.string(),
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Username: v.string(),
    }),
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeUser' }),
)

export type AuthorizationCodesSharedModelsAuthorizationCodeUser = v.InferOutput<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema
>

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = v.pipe(
  v.partial(
    v.object({
      Categories: v.array(AuthorizationCodesSharedModelsCategorySchema),
      User: AuthorizationCodesSharedModelsAuthorizationCodeUserSchema,
    }),
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.CategoryUserReport' }),
)

export type AuthorizationCodesSharedModelsCategoryUserReport = v.InferOutput<
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(AuthorizationCodesSharedModelsCategoryUserReportSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.CategoryUserReport_' }),
)

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport = v.InferOutput<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(AuthorizationCodesSharedModelsCategorySchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.Category_' }),
)

export type APIIPagedResponseAuthorizationCodesSharedModelsCategory = v.InferOutput<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema
>

export const GlobalResourcesSharedModelsFileDownloadSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.FileDownload' }),
)

export type GlobalResourcesSharedModelsFileDownload = v.InferOutput<
  typeof GlobalResourcesSharedModelsFileDownloadSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsFileDownloadSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.FileDownload_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema
>

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Categories.'))),
      Name: v.pipe(v.string(), v.description('The name of the globalImage Catetory.')),
    }),
    v.description('An image category from the Global Image library.'),
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.GlobalImageCategory' }),
)

export type GlobalResourcesSharedModelsGlobalImageCategory = v.InferOutput<
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImageCategory_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const GlobalResourcesSharedModelsGlobalImageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.GlobalImage' }),
)

export type GlobalResourcesSharedModelsGlobalImage = v.InferOutput<
  typeof GlobalResourcesSharedModelsGlobalImageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsGlobalImageSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImage_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImage = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema
>

export const GlobalResourcesSharedModelsLanguageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.Language' }),
)

export type GlobalResourcesSharedModelsLanguage = v.InferOutput<
  typeof GlobalResourcesSharedModelsLanguageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsLanguageSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.Language_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsLanguage = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema
>

export const GlobalResourcesSharedModelsStringTranslationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.StringTranslation' }),
)

export type GlobalResourcesSharedModelsStringTranslation = v.InferOutput<
  typeof GlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsStringDefinitionSchema = v.pipe(
  v.pipe(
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
      Id: v.optional(
        v.pipe(v.string(), v.description('The identifier for the string. Read Only.')),
      ),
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.StringDefinition' }),
)

export type GlobalResourcesSharedModelsStringDefinition = v.InferOutput<
  typeof GlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsStringDefinitionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringDefinition_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsStringTranslationSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringTranslation_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsStringTranslation = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsTranslationRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.TranslationRequest' }),
)

export type GlobalResourcesSharedModelsTranslationRequest = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationRequestSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationRequestSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationRequest_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema
>

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.TranslationSetAttribute' }),
)

export type GlobalResourcesSharedModelsTranslationSetAttribute = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetAttribute_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.TranslationSetSourceString' }),
)

export type GlobalResourcesSharedModelsTranslationSetSourceString = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationSetSourceStringSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({
    ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetSourceString_',
  }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetStringSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.TranslationSetString' }),
)

export type GlobalResourcesSharedModelsTranslationSetString = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationSetStringSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetString_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.TranslationSet' }),
)

export type GlobalResourcesSharedModelsTranslationSet = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(GlobalResourcesSharedModelsTranslationSetSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSet_' }),
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet = v.InferOutput<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema
>

export const OASSupportSharedModelsTranslationKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OASSupport.Shared.Models.TranslationKey' }),
)

export type OASSupportSharedModelsTranslationKey = v.InferOutput<
  typeof OASSupportSharedModelsTranslationKeySchema
>

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = v.pipe(
  v.partial(
    v.object({
      Entities: v.pipe(
        v.array(OASSupportSharedModelsTranslationKeySchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'API.IPagedResponse_OASSupport.Shared.Models.TranslationKey_' }),
)

export type APIIPagedResponseOASSupportSharedModelsTranslationKey = v.InferOutput<
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema
>

export const APIModelsApiErrorSchema = v.pipe(
  v.partial(
    v.object({
      DeveloperMessage: v.string(),
      ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      MoreInfo: v.string(),
      UserMessage: v.string(),
    }),
  ),
  v.metadata({ ref: 'API.Models.ApiError' }),
)

export type APIModelsApiError = v.InferOutput<typeof APIModelsApiErrorSchema>

export const APIModelsAuthenticatedUserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'API.Models.AuthenticatedUser' }),
)

export type APIModelsAuthenticatedUser = v.InferOutput<typeof APIModelsAuthenticatedUserSchema>

export const APIModelsCredentialsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'API.Models.Credentials' }),
)

export type APIModelsCredentials = v.InferOutput<typeof APIModelsCredentialsSchema>

export const APIModelsLogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'API.Models.Log' }),
)

export type APIModelsLog = v.InferOutput<typeof APIModelsLogSchema>

export const APIModelsNotificationSchema = v.pipe(
  v.object({
    CC_Addresses: v.optional(v.array(v.string())),
    IsBodyHtml: v.boolean(),
    MessageBody: v.string(),
    Subject: v.string(),
    To_Addresses: v.array(v.string()),
  }),
  v.metadata({ ref: 'API.Models.Notification' }),
)

export type APIModelsNotification = v.InferOutput<typeof APIModelsNotificationSchema>

export const APIModelsPasswordResetSchema = v.pipe(
  v.object({
    NewPassword: v.pipe(v.string(), v.description('The new password')),
    Token: v.pipe(v.string(), v.description('The password reset token')),
  }),
  v.metadata({ ref: 'API.Models.PasswordReset' }),
)

export type APIModelsPasswordReset = v.InferOutput<typeof APIModelsPasswordResetSchema>

export const APIModelsPasswordResetRequestSchema = v.pipe(
  v.object({
    ParameterName: v.pipe(
      v.string(),
      v.description(
        'The query string parameter name to use for supplying the password reset token',
      ),
    ),
    Url: v.pipe(v.string(), v.description('The URL to direct the user to reset the password.')),
    Username: v.pipe(v.string(), v.description('The username to reset the password for')),
  }),
  v.metadata({ ref: 'API.Models.PasswordResetRequest' }),
)

export type APIModelsPasswordResetRequest = v.InferOutput<
  typeof APIModelsPasswordResetRequestSchema
>

export const APIModelsPermissionSchema = v.pipe(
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The identifier of the permission.'),
      ),
    ),
    Name: v.pipe(v.string(), v.description('The name of the permission.')),
  }),
  v.metadata({ ref: 'API.Models.Permission' }),
)

export type APIModelsPermission = v.InferOutput<typeof APIModelsPermissionSchema>

export const APIModelsRoleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'API.Models.Role' }),
)

export type APIModelsRole = v.InferOutput<typeof APIModelsRoleSchema>

export const APIModelsRolePermissionChangeSchema = v.pipe(
  v.pipe(
    v.object({
      Action: v.pipe(v.picklist(['Grant', 'Revoke']), v.description('The action to take.')),
      Permission: v.pipe(
        v.string(),
        v.description('The name of the permission to grant or revoke.'),
      ),
    }),
    v.description('Change to the Permissions that a Role is given.'),
  ),
  v.metadata({ ref: 'API.Models.RolePermissionChange' }),
)

export type APIModelsRolePermissionChange = v.InferOutput<
  typeof APIModelsRolePermissionChangeSchema
>

export const APIModelsRoleUserChangeSchema = v.pipe(
  v.object({
    Action: v.pipe(
      v.picklist(['Grant', 'Revoke']),
      v.description('The action to take with the user'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Id of the User'),
    ),
  }),
  v.metadata({ ref: 'API.Models.RoleUserChange' }),
)

export type APIModelsRoleUserChange = v.InferOutput<typeof APIModelsRoleUserChangeSchema>

export const APIModelsTokenOptionsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'API.Models.TokenOptions' }),
)

export type APIModelsTokenOptions = v.InferOutput<typeof APIModelsTokenOptionsSchema>

export const APIModelsUserSchema = v.pipe(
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The user ID'),
      ),
      Username: v.pipe(v.string(), v.description('The username used for authentication')),
    }),
  ),
  v.metadata({ ref: 'API.Models.User' }),
)

export type APIModelsUser = v.InferOutput<typeof APIModelsUserSchema>

export const APIModelsUserEffectivePermissionSchema = v.pipe(
  v.partial(
    v.object({
      PermissionId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PermissionName: v.string(),
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'API.Models.UserEffectivePermission' }),
)

export type APIModelsUserEffectivePermission = v.InferOutput<
  typeof APIModelsUserEffectivePermissionSchema
>

export const APIModelsUserRoleChangeSchema = v.pipe(
  v.object({
    Action: v.pipe(
      v.picklist(['Grant', 'Revoke']),
      v.description('The action to take with the role'),
    ),
    Name: v.pipe(v.string(), v.description('The name of the role')),
  }),
  v.metadata({ ref: 'API.Models.UserRoleChange' }),
)

export type APIModelsUserRoleChange = v.InferOutput<typeof APIModelsUserRoleChangeSchema>

export const APIPagedResponseAPIModelsLogSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(APIModelsLogSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_API.Models.Log_' }),
)

export type APIPagedResponseAPIModelsLog = v.InferOutput<typeof APIPagedResponseAPIModelsLogSchema>

export const APIPagedResponseAPIModelsPermissionSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(APIModelsPermissionSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_API.Models.Permission_' }),
)

export type APIPagedResponseAPIModelsPermission = v.InferOutput<
  typeof APIPagedResponseAPIModelsPermissionSchema
>

export const APIPagedResponseAPIModelsRoleSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(APIModelsRoleSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_API.Models.Role_' }),
)

export type APIPagedResponseAPIModelsRole = v.InferOutput<
  typeof APIPagedResponseAPIModelsRoleSchema
>

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(APIModelsUserEffectivePermissionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_API.Models.UserEffectivePermission_' }),
)

export type APIPagedResponseAPIModelsUserEffectivePermission = v.InferOutput<
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema
>

export const APIPagedResponseAPIModelsUserSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(APIModelsUserSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_API.Models.User_' }),
)

export type APIPagedResponseAPIModelsUser = v.InferOutput<
  typeof APIPagedResponseAPIModelsUserSchema
>

export const BuildSystemSharedDTOParameterValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.ParameterValue' }),
)

export type BuildSystemSharedDTOParameterValue = v.InferOutput<
  typeof BuildSystemSharedDTOParameterValueSchema
>

export const BuildSystemSharedDTOActivityRunStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.ActivityRunStatus' }),
)

export type BuildSystemSharedDTOActivityRunStatus = v.InferOutput<
  typeof BuildSystemSharedDTOActivityRunStatusSchema
>

export const BuildSystemSharedDTOParameterMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.pipe(
          v.string(),
          v.description('The name of the parameter this mapping applies to'),
        ),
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.ParameterMapping' }),
)

export type BuildSystemSharedDTOParameterMapping = v.InferOutput<
  typeof BuildSystemSharedDTOParameterMappingSchema
>

export const BuildSystemSharedDTOActivityStepSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.ActivityStep' }),
)

export type BuildSystemSharedDTOActivityStep = v.InferOutput<
  typeof BuildSystemSharedDTOActivityStepSchema
>

export const BuildSystemSharedDTOActivityRunSchema = v.pipe(
  v.pipe(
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
          v.description(
            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
          ),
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.ActivityRun' }),
)

export type BuildSystemSharedDTOActivityRun = v.InferOutput<
  typeof BuildSystemSharedDTOActivityRunSchema
>

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(BuildSystemSharedDTOActivityRunSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.ActivityRun_' }),
)

export type APIPagedResponseBuildSystemSharedDTOActivityRun = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema
>

export const BuildSystemSharedDTOParameterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.Parameter' }),
)

export type BuildSystemSharedDTOParameter = v.InferOutput<
  typeof BuildSystemSharedDTOParameterSchema
>

export const BuildSystemSharedDTOActivitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.Activity' }),
)

export type BuildSystemSharedDTOActivity = v.InferOutput<typeof BuildSystemSharedDTOActivitySchema>

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(BuildSystemSharedDTOActivitySchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Activity_' }),
)

export type APIPagedResponseBuildSystemSharedDTOActivity = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema
>

export const BuildSystemSharedDTOAgentStatusSchema = v.pipe(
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
      Online: v.pipe(v.boolean(), v.description('Indicates if the agent is online')),
    }),
    v.description('A DTO for an IAgentStatus'),
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.AgentStatus' }),
)

export type BuildSystemSharedDTOAgentStatus = v.InferOutput<
  typeof BuildSystemSharedDTOAgentStatusSchema
>

export const BuildSystemSharedDTOStepConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.StepConfiguration' }),
)

export type BuildSystemSharedDTOStepConfiguration = v.InferOutput<
  typeof BuildSystemSharedDTOStepConfigurationSchema
>

export const BuildSystemSharedDTOAgentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.Agent' }),
)

export type BuildSystemSharedDTOAgent = v.InferOutput<typeof BuildSystemSharedDTOAgentSchema>

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(BuildSystemSharedDTOAgentSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Agent_' }),
)

export type APIPagedResponseBuildSystemSharedDTOAgent = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOAgentSchema
>

export const BuildSystemSharedDTOJobRunSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.JobRun' }),
)

export type BuildSystemSharedDTOJobRun = v.InferOutput<typeof BuildSystemSharedDTOJobRunSchema>

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(BuildSystemSharedDTOJobRunSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.JobRun_' }),
)

export type APIPagedResponseBuildSystemSharedDTOJobRun = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOJobRunSchema
>

export const BuildSystemSharedDTOJobActivitySchema = v.pipe(
  v.pipe(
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
          v.description(
            'The mapping of values from a source to be used for the activity parameters',
          ),
          v.metadata({ readOnly: true }),
        ),
        RunOrder: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The order of this job activity relative to others in the job'),
        ),
      }),
    ),
    v.description('A DTO for an IJobActivity'),
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.JobActivity' }),
)

export type BuildSystemSharedDTOJobActivity = v.InferOutput<
  typeof BuildSystemSharedDTOJobActivitySchema
>

export const BuildSystemSharedDTOJobSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.Job' }),
)

export type BuildSystemSharedDTOJob = v.InferOutput<typeof BuildSystemSharedDTOJobSchema>

export const APIPagedResponseBuildSystemSharedDTOJobSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(BuildSystemSharedDTOJobSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Job_' }),
)

export type APIPagedResponseBuildSystemSharedDTOJob = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOJobSchema
>

export const BuildSystemSharedDTOStepSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.DTO.Step' }),
)

export type BuildSystemSharedDTOStep = v.InferOutput<typeof BuildSystemSharedDTOStepSchema>

export const APIPagedResponseBuildSystemSharedDTOStepSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(BuildSystemSharedDTOStepSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Step_' }),
)

export type APIPagedResponseBuildSystemSharedDTOStep = v.InferOutput<
  typeof APIPagedResponseBuildSystemSharedDTOStepSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute' }),
)

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute_',
    }),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = v.pipe(
  v.pipe(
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The type of content.'),
        ),
      ),
    }),
    v.description('The definition of the content for submission'),
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinition' }),
)

export type ContentSubmissionSharedBusinessEntitiesContentDefinition = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinition_',
    }),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion' }),
)

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion_',
    }),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute' }),
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute_',
    }),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmission' }),
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmission = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmission_',
    }),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
  >

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.Release' }),
)

export type ContentSubmissionSharedBusinessEntitiesRelease = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(ContentSubmissionSharedBusinessEntitiesReleaseSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.Release_' }),
)

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease = v.InferOutput<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.UserContentDefinition' }),
)

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: APIPagedResponseMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.UserContentDefinition_',
    }),
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition =
  v.InferOutput<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
  >

export const DealerDBModelsDealerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DealerDB.Models.Dealer' }),
)

export type DealerDBModelsDealer = v.InferOutput<typeof DealerDBModelsDealerSchema>

export const APIPagedResponseDealerDBModelsDealerSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(DealerDBModelsDealerSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_DealerDB.Models.Dealer_' }),
)

export type APIPagedResponseDealerDBModelsDealer = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsDealerSchema
>

export const DealerDBModelsDealersPerCountrySchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Country: v.string(),
    }),
  ),
  v.metadata({ ref: 'DealerDB.Models.DealersPerCountry' }),
)

export type DealerDBModelsDealersPerCountry = v.InferOutput<
  typeof DealerDBModelsDealersPerCountrySchema
>

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(DealerDBModelsDealersPerCountrySchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_DealerDB.Models.DealersPerCountry_' }),
)

export type APIPagedResponseDealerDBModelsDealersPerCountry = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsDealersPerCountrySchema
>

export const DealerDBModelsLicenseSchema = v.pipe(
  v.partial(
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
      VoucherCode: v.pipe(
        v.string(),
        v.description('The voucher code that generated the license.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DealerDB.Models.License' }),
)

export type DealerDBModelsLicense = v.InferOutput<typeof DealerDBModelsLicenseSchema>

export const APIPagedResponseDealerDBModelsLicenseSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(DealerDBModelsLicenseSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_DealerDB.Models.License_' }),
)

export type APIPagedResponseDealerDBModelsLicense = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsLicenseSchema
>

export const DealerDBModelsVoucherHistorySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DealerDB.Models.VoucherHistory' }),
)

export type DealerDBModelsVoucherHistory = v.InferOutput<typeof DealerDBModelsVoucherHistorySchema>

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(DealerDBModelsVoucherHistorySchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_DealerDB.Models.VoucherHistory_' }),
)

export type APIPagedResponseDealerDBModelsVoucherHistory = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsVoucherHistorySchema
>

export const DealerDBModelsVoucherSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'DealerDB.Models.Voucher' }),
)

export type DealerDBModelsVoucher = v.InferOutput<typeof DealerDBModelsVoucherSchema>

export const APIPagedResponseDealerDBModelsVoucherSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(DealerDBModelsVoucherSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_DealerDB.Models.Voucher_' }),
)

export type APIPagedResponseDealerDBModelsVoucher = v.InferOutput<
  typeof APIPagedResponseDealerDBModelsVoucherSchema
>

export const UpdateSystemModelsPackageTypeSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.PackageType' }),
)

export type UpdateSystemModelsPackageType = v.InferOutput<
  typeof UpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsAvailableSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      PackageType: UpdateSystemModelsPackageTypeSchema,
      SubscriptionType: v.pipe(
        v.picklist(['Required', 'IncludeByDefault', 'ExcludeByDefault']),
        v.description('The type of subscription supported.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.AvailableSubscription' }),
)

export type UpdateSystemModelsAvailableSubscription = v.InferOutput<
  typeof UpdateSystemModelsAvailableSubscriptionSchema
>

export const UpdateSystemModelsUpdateGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateGroup' }),
)

export type UpdateSystemModelsUpdateGroup = v.InferOutput<
  typeof UpdateSystemModelsUpdateGroupSchema
>

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailableSubscriptions: v.pipe(
        v.array(UpdateSystemModelsAvailableSubscriptionSchema),
        v.description('The available subscriptions for this update group.'),
      ),
      UpdateGroup: UpdateSystemModelsUpdateGroupSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.AvailableUpdateGroupSubscription' }),
)

export type UpdateSystemModelsAvailableUpdateGroupSubscription = v.InferOutput<
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.AvailableUpdateGroupSubscription_' }),
)

export type APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const UpdateSystemModelsBundleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.Bundle' }),
)

export type UpdateSystemModelsBundle = v.InferOutput<typeof UpdateSystemModelsBundleSchema>

export const APIPagedResponseUpdateSystemModelsBundleSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(UpdateSystemModelsBundleSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.Bundle_' }),
)

export type APIPagedResponseUpdateSystemModelsBundle = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsBundleSchema
>

export const UpdateSystemModelsClientStatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSystem.Models.ClientStatus' }),
)

export type UpdateSystemModelsClientStatus = v.InferOutput<
  typeof UpdateSystemModelsClientStatusSchema
>

export const UpdateSystemModelsPagedClientStatusMetadataSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.PagedClientStatusMetadata' }),
)

export type UpdateSystemModelsPagedClientStatusMetadata = v.InferOutput<
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema
>

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  v.pipe(
    v.pipe(
      v.object({
        Entities: v.pipe(
          v.array(UpdateSystemModelsClientStatusSchema),
          v.metadata({ readOnly: true }),
        ),
        Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
      }),
      v.description('A response containing a page of results and metadata concerning the results'),
    ),
    v.metadata({
      ref: 'API.PagedResponse_UpdateSystem.Models.ClientStatus_UpdateSystem.Models.PagedClientStatusMetadata_',
    }),
  )

export type APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata =
  v.InferOutput<
    typeof APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema
  >

export const UpdateSystemModelsClientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSystem.Models.Client' }),
)

export type UpdateSystemModelsClient = v.InferOutput<typeof UpdateSystemModelsClientSchema>

export const APIPagedResponseUpdateSystemModelsClientSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(UpdateSystemModelsClientSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.Client_' }),
)

export type APIPagedResponseUpdateSystemModelsClient = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsClientSchema
>

export const UpdateSystemModelsPackageStatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSystem.Models.PackageStatus' }),
)

export type UpdateSystemModelsPackageStatus = v.InferOutput<
  typeof UpdateSystemModelsPackageStatusSchema
>

export const UpdateSystemModelsPackageStatusSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSystem.Models.PackageStatusSummary' }),
)

export type UpdateSystemModelsPackageStatusSummary = v.InferOutput<
  typeof UpdateSystemModelsPackageStatusSummarySchema
>

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsPackageStatusSummarySchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageStatusSummary_' }),
)

export type APIPagedResponseUpdateSystemModelsPackageStatusSummary = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema
>

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = v.pipe(
  v.object({
    BundleID: v.pipe(v.string(), v.description('The bundle to include the package in.')),
    PackageTypeID: v.pipe(
      v.string(),
      v.description('The package type id of the package to include'),
    ),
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.PackageTypeIDtoBundle' }),
)

export type UpdateSystemModelsPackageTypeIDtoBundle = v.InferOutput<
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsPackageTypeIDtoBundleSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageTypeIDtoBundle_' }),
)

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsPackageTypeSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageType_' }),
)

export type APIPagedResponseUpdateSystemModelsPackageType = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsPackageSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('True if the package is released.  Default value is False.'),
      ),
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.Package' }),
)

export type UpdateSystemModelsPackage = v.InferOutput<typeof UpdateSystemModelsPackageSchema>

export const APIPagedResponseUpdateSystemModelsPackageSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(v.array(UpdateSystemModelsPackageSchema), v.metadata({ readOnly: true })),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.Package_' }),
)

export type APIPagedResponseUpdateSystemModelsPackage = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPackageSchema
>

export const UpdateSystemModelsPriorityPackageSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.PriorityPackage' }),
)

export type UpdateSystemModelsPriorityPackage = v.InferOutput<
  typeof UpdateSystemModelsPriorityPackageSchema
>

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsPriorityPackageSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.PriorityPackage_' }),
)

export type APIPagedResponseUpdateSystemModelsPriorityPackage = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsPriorityPackageSchema
>

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateGroupClientRelationship' }),
)

export type UpdateSystemModelsUpdateGroupClientRelationship = v.InferOutput<
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsUpdateGroupClientRelationshipSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupClientRelationship_' }),
)

export type APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateGroupSubscription' }),
)

export type UpdateSystemModelsUpdateGroupSubscription = v.InferOutput<
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupSubscription_' }),
)

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = v.pipe(
  v.pipe(
    v.object({
      Entities: v.pipe(
        v.array(UpdateSystemModelsUpdateGroupSchema),
        v.metadata({ readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    }),
    v.description('A response containing a page of results and metadata concerning the results'),
  ),
  v.metadata({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroup_' }),
)

export type APIPagedResponseUpdateSystemModelsUpdateGroup = v.InferOutput<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema
>

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = v.pipe(
  v.partial(
    v.object({
      ExpirationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      IsValid: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'AuthorizationCodes.Shared.Models.CodeValidationModel' }),
)

export type AuthorizationCodesSharedModelsCodeValidationModel = v.InferOutput<
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema
>

export const BuildSystemSharedInterfacesIParameterValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.Interfaces.IParameterValue' }),
)

export type BuildSystemSharedInterfacesIParameterValue = v.InferOutput<
  typeof BuildSystemSharedInterfacesIParameterValueSchema
>

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.Interfaces.IActivityRunStatus' }),
)

export type BuildSystemSharedInterfacesIActivityRunStatus = v.InferOutput<
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema
>

export const BuildSystemSharedInterfacesIParameterMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.pipe(v.string(), v.description('name')),
        Source: v.pipe(v.string(), v.description('Source')),
        SourceType: v.pipe(v.picklist(['Constant', 'Variable']), v.description('SourceType')),
      }),
    ),
    v.description('IParameterMapping'),
  ),
  v.metadata({ ref: 'BuildSystem.Shared.Interfaces.IParameterMapping' }),
)

export type BuildSystemSharedInterfacesIParameterMapping = v.InferOutput<
  typeof BuildSystemSharedInterfacesIParameterMappingSchema
>

export const BuildSystemSharedInterfacesIActivityStepSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.Interfaces.IActivityStep' }),
)

export type BuildSystemSharedInterfacesIActivityStep = v.InferOutput<
  typeof BuildSystemSharedInterfacesIActivityStepSchema
>

export const BuildSystemSharedInterfacesIActivityRunSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.Interfaces.IActivityRun' }),
)

export type BuildSystemSharedInterfacesIActivityRun = v.InferOutput<
  typeof BuildSystemSharedInterfacesIActivityRunSchema
>

export const BuildSystemSharedInterfacesIJobRunSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildSystem.Shared.Interfaces.IJobRun' }),
)

export type BuildSystemSharedInterfacesIJobRun = v.InferOutput<
  typeof BuildSystemSharedInterfacesIJobRunSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = v.pipe(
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
      Description: v.pipe(
        v.string(),
        v.description('A description for the Content Submission Type'),
      ),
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
  ),
  v.metadata({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionType' }),
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType = v.InferOutput<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema
>

export const DealerDBModelsEDTLiteRegistrationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DealerDB.Models.EDTLiteRegistration' }),
)

export type DealerDBModelsEDTLiteRegistration = v.InferOutput<
  typeof DealerDBModelsEDTLiteRegistrationSchema
>

export const DealerDBModelsLicenseActivationSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.pipe(
        v.string(),
        v.description(
          'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
        ),
      ),
      LicenseData: v.pipe(v.string(), v.description('The license data in base64 format.')),
    }),
  ),
  v.metadata({ ref: 'DealerDB.Models.LicenseActivation' }),
)

export type DealerDBModelsLicenseActivation = v.InferOutput<
  typeof DealerDBModelsLicenseActivationSchema
>

export const DealerDBModelsLicenseActivationConfirmSchema = v.pipe(
  v.object({ LicenseVersion: v.pipe(v.string(), v.description('The license version to confirm')) }),
  v.metadata({ ref: 'DealerDB.Models.LicenseActivationConfirm' }),
)

export type DealerDBModelsLicenseActivationConfirm = v.InferOutput<
  typeof DealerDBModelsLicenseActivationConfirmSchema
>

export const DealerDBModelsLicenseActivationCreateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DealerDB.Models.LicenseActivationCreate' }),
)

export type DealerDBModelsLicenseActivationCreate = v.InferOutput<
  typeof DealerDBModelsLicenseActivationCreateSchema
>

export const DealerDBModelsLicenseActivationUpdateSchema = v.pipe(
  v.object({
    LicenseVersion: v.pipe(v.string(), v.description('The license version to update')),
    SystemInfo: v.optional(
      v.pipe(v.string(), v.description('Information about  the system being activated')),
    ),
  }),
  v.metadata({ ref: 'DealerDB.Models.LicenseActivationUpdate' }),
)

export type DealerDBModelsLicenseActivationUpdate = v.InferOutput<
  typeof DealerDBModelsLicenseActivationUpdateSchema
>

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalResources.Shared.Models.TranslationSetStatistics' }),
)

export type GlobalResourcesSharedModelsTranslationSetStatistics = v.InferOutput<
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema
>

export const SystemObjectSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'System.Object' }),
)

export type SystemObject = v.InferOutput<typeof SystemObjectSchema>

export const UpdateSystemModelsAttributeValueSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystem.Models.AttributeValue' }),
)

export type UpdateSystemModelsAttributeValue = v.InferOutput<
  typeof UpdateSystemModelsAttributeValueSchema
>

export const UpdateSystemModelsCategorySchema = v.pipe(
  v.object({
    Values: v.optional(v.array(UpdateSystemModelsAttributeValueSchema)),
    category: v.pipe(v.string(), v.description('The category name')),
  }),
  v.metadata({ ref: 'UpdateSystem.Models.Category' }),
)

export type UpdateSystemModelsCategory = v.InferOutput<typeof UpdateSystemModelsCategorySchema>

export const UpdateSystemModelsCheckinResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSystem.Models.CheckinResult' }),
)

export type UpdateSystemModelsCheckinResult = v.InferOutput<
  typeof UpdateSystemModelsCheckinResultSchema
>

export const UpdateSystemModelsPackageReportSchema = v.pipe(
  v.partial(
    v.object({
      Categories: v.pipe(
        v.array(UpdateSystemModelsCategorySchema),
        v.description("The package report's categories."),
      ),
      PackageDescription: v.pipe(v.string(), v.description('Read Only. The package description')),
      PackageID: v.pipe(v.string(), v.description('The PackageID.')),
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.PackageReport' }),
)

export type UpdateSystemModelsPackageReport = v.InferOutput<
  typeof UpdateSystemModelsPackageReportSchema
>

export const UpdateSystemModelsClientInfoSchema = v.pipe(
  v.partial(
    v.object({
      ClientID: v.pipe(v.string(), v.description('The id of the client')),
      Package: v.pipe(
        v.array(UpdateSystemModelsPackageReportSchema),
        v.description('The packages'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.ClientInfo' }),
)

export type UpdateSystemModelsClientInfo = v.InferOutput<typeof UpdateSystemModelsClientInfoSchema>

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = v.pipe(
  v.partial(
    v.object({
      BundleNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ClientCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ReleaseName: v.string(),
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateMetricsData.ActiveVersionByClientRecord' }),
)

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = v.pipe(
  v.partial(
    v.object({
      ClientCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      State: v.string(),
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateMetricsData.CurrentStateByClientRecord' }),
)

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = v.pipe(
  v.partial(
    v.object({
      ClientCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ErrorCode: v.string(),
      LongDescription: v.string(),
      ShortDescription: v.string(),
    }),
  ),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateMetricsData.PackageErrorsRecord' }),
)

export type UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateSystem.Models.UpdateMetricsData' }),
)

export type UpdateSystemModelsUpdateMetricsData = v.InferOutput<
  typeof UpdateSystemModelsUpdateMetricsDataSchema
>

export const APIModelsUserRequestBody = {
  content: {
    'application/json': { schema: resolver(APIModelsUserSchema) },
    'application/x-www-form-urlencoded': { schema: resolver(APIModelsUserSchema) },
    'application/xml': { schema: resolver(APIModelsUserSchema) },
    'text/json': { schema: resolver(APIModelsUserSchema) },
    'text/xml': { schema: resolver(APIModelsUserSchema) },
  },
  description: 'The user',
  required: true,
}
export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
    },
    'application/x-www-form-urlencoded': {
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
  description: 'An authorization code definition.',
  required: true,
}
export const AuthorizationCodesSharedModelsCategoryRequestBody = {
  content: {
    'application/json': { schema: resolver(AuthorizationCodesSharedModelsCategorySchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(AuthorizationCodesSharedModelsCategorySchema),
    },
    'application/xml': { schema: resolver(AuthorizationCodesSharedModelsCategorySchema) },
    'text/json': { schema: resolver(AuthorizationCodesSharedModelsCategorySchema) },
    'text/xml': { schema: resolver(AuthorizationCodesSharedModelsCategorySchema) },
  },
  description: 'An authorization category.',
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
    },
    'application/x-www-form-urlencoded': {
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
  description: 'The Content Submission Type',
  required: true,
}
export const GlobalResourcesSharedModelsLanguageRequestBody = {
  content: {
    'application/json': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(GlobalResourcesSharedModelsLanguageSchema),
    },
    'application/xml': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
    'text/json': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
    'text/xml': { schema: resolver(GlobalResourcesSharedModelsLanguageSchema) },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema),
    },
    'application/xml': { schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema) },
    'text/json': { schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema) },
    'text/xml': { schema: resolver(GlobalResourcesSharedModelsTranslationRequestSchema) },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'application/xml': {
      schema: resolver(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
    },
    'text/json': { schema: resolver(GlobalResourcesSharedModelsTranslationSetAttributeSchema) },
    'text/xml': { schema: resolver(GlobalResourcesSharedModelsTranslationSetAttributeSchema) },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'application/xml': {
      schema: resolver(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'text/json': {
      schema: resolver(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'text/xml': {
      schema: resolver(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
  },
  required: true,
}
export const OASSupportSharedModelsTranslationKeyRequestBody = {
  content: {
    'application/json': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(OASSupportSharedModelsTranslationKeySchema),
    },
    'application/xml': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
    'text/json': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
    'text/xml': { schema: resolver(OASSupportSharedModelsTranslationKeySchema) },
  },
  required: true,
}
export const UpdateSystemModelsUpdateGroupSubscriptionArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    },
    'application/xml': {
      schema: resolver(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    },
    'text/json': { schema: resolver(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)) },
    'text/xml': { schema: resolver(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)) },
  },
  required: true,
}
