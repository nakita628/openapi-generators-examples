import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AGCOPowerServicesModelsECUSchema = z
  .object({
    ActivationCode: z
      .string()
      .meta({
        description:
          'The code used to activate the ECU. May not be modified. Returned only on activation.',
      })
      .exactOptional(),
    DamagedDescription: z
      .string()
      .regex(/^[a-zA-Z0-9]{0,4096}$/)
      .meta({ description: 'A description why the ECU cannot be deactivated.' })
      .exactOptional(),
    EngineSerialNumber: z
      .string()
      .regex(
        /(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/,
      )
      .meta({ description: 'The serial number of the ECU’s engine' }),
    ReplacesECUSerialNumber: z
      .string()
      .regex(/^0?\d{23}$/)
      .meta({
        description:
          'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
      })
      .exactOptional(),
    SerialNumber: z
      .string()
      .regex(/^0?\d{23}$/)
      .meta({ description: 'The serial number of the ECU' }),
    State: z.enum(['Active', 'Inactive', 'Damaged']).meta({ description: 'The state of the ECU' }),
  })
  .meta({ description: 'An AGCO Power ECU' })
  .meta({ ref: 'AGCOPowerServices.Models.ECU' })

export type AGCOPowerServicesModelsECU = z.infer<typeof AGCOPowerServicesModelsECUSchema>

export const AGCOPowerServicesModelsProductionDataSchema = z
  .object({
    DataType: z
      .string()
      .meta({
        description:
          "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
      }),
    DataValues: z.string().meta({ description: 'Raw values of the calibration data' }),
  })
  .meta({ description: 'Production data for an AGCO Power engine.' })
  .meta({ ref: 'AGCOPowerServices.Models.ProductionData' })

export type AGCOPowerServicesModelsProductionData = z.infer<
  typeof AGCOPowerServicesModelsProductionDataSchema
>

export const AGCOPowerServicesModelsUserStatusSchema = z
  .object({
    DealerCode: z.string().meta({ description: 'The dealer code of the voucher' }),
    State: z
      .enum(['Active', 'Inactive', 'None'])
      .meta({ description: 'The state of the voucher' })
      .exactOptional(),
    VoucherCode: z.string().meta({ description: 'The voucher code' }),
  })
  .meta({ description: 'Status of a voucher in the AGCO Power system' })
  .meta({ ref: 'AGCOPowerServices.Models.UserStatus' })

export type AGCOPowerServicesModelsUserStatus = z.infer<
  typeof AGCOPowerServicesModelsUserStatusSchema
>

export const AuthorizationCodesSharedModelsDataFieldSchema = z
  .object({
    DigitsPrecision: z
      .int32()
      .meta({
        description:
          "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
      })
      .exactOptional(),
    MaxExponent: z
      .int32()
      .meta({
        description:
          "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
      })
      .exactOptional(),
    MaxValue: z
      .number()
      .meta({
        description:
          "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
      })
      .exactOptional(),
    MinExponent: z
      .int32()
      .meta({
        description:
          "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
      })
      .exactOptional(),
    MinValue: z
      .number()
      .meta({
        description:
          "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'The name of the field.' }),
    ScaleFactor: z
      .number()
      .meta({
        description:
          "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
      })
      .exactOptional(),
    Signed: z
      .boolean()
      .meta({
        description:
          "Indicates whether this value is signed. Required only by the 'Float' data type.",
      })
      .exactOptional(),
    Type: z
      .enum(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray'])
      .meta({ description: 'The type of this data field.' }),
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.DataField' })

export type AuthorizationCodesSharedModelsDataField = z.infer<
  typeof AuthorizationCodesSharedModelsDataFieldSchema
>

export const AuthorizationCodesSharedModelsValidationFieldSchema = z
  .object({
    Name: z.string().meta({ description: 'The name of the field.' }),
    Type: z
      .enum(['Boolean', 'Float', 'Int', 'StringCaseInsensitive', 'StringCaseSensitive'])
      .meta({ description: 'The type for this validation field.' }),
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.ValidationField' })

export type AuthorizationCodesSharedModelsValidationField = z.infer<
  typeof AuthorizationCodesSharedModelsValidationFieldSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = z
  .object({
    AuthorizationID: z
      .string()
      .meta({ description: 'The value used for securing codes generated.' })
      .exactOptional(),
    CreatedByUserID: z
      .int32()
      .meta({ description: 'The ID of the user that created this definition. Read only.' })
      .exactOptional(),
    CreatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp of when this definition was created. Read only.' })
      .exactOptional(),
    DataFields: z
      .array(AuthorizationCodesSharedModelsDataFieldSchema)
      .meta({
        description:
          'The defined fields to include in authorization codes generated from this definition. May not be updated.',
      })
      .exactOptional(),
    DeletedByUserID: z
      .int32()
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
      .int32()
      .meta({
        description:
          'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
      })
      .exactOptional(),
    DurationAmount: z
      .int32()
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
      .int32()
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
      .boolean()
      .meta({
        description:
          'Indicates whether this definition is enabled. True if generating codes is disabled.',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'The name of the authorization code definition. May not be updated.' }),
    RandomLength: z
      .int32()
      .meta({
        description:
          'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
      })
      .exactOptional(),
    ValidationFields: z
      .array(AuthorizationCodesSharedModelsValidationFieldSchema)
      .meta({
        description:
          'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the model used to define how a type of authorization code is generated.',
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition' })

export type AuthorizationCodesSharedModelsAuthorizationCodeDefinition = z.infer<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const APIPagedResponseMetadataSchema = z
  .object({
    Limit: z
      .int32()
      .meta({
        description: 'The number of entities this paged response is limited to.',
        readOnly: true,
      }),
    Offset: z
      .int32()
      .meta({ description: 'The number of entities prior to this page of items.', readOnly: true }),
    TotalCount: z
      .int32()
      .meta({ description: 'The total number of entities matching the request.', readOnly: true }),
  })
  .meta({ description: 'Metadata for the paged response' })
  .meta({ ref: 'API.PagedResponseMetadata' })

export type APIPagedResponseMetadata = z.infer<typeof APIPagedResponseMetadataSchema>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = z
  .object({
    Entities: z
      .array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition = z.infer<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const AuthorizationCodesSharedModelsParameterSchema = z
  .object({
    Name: z.string().meta({ description: 'The name of the parameter. May not be updated.' }),
    Value: z.string().meta({ description: 'The value of the parameter. May not be updated.' }),
  })
  .meta({ description: 'A parameter used to create an authorization code.' })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.Parameter' })

export type AuthorizationCodesSharedModelsParameter = z.infer<
  typeof AuthorizationCodesSharedModelsParameterSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = z
  .object({
    Code: z
      .string()
      .meta({ description: 'The code to enter to unlock a feature. Read only.' })
      .exactOptional(),
    CreatedByUserID: z
      .int32()
      .meta({ description: 'The ID of the user that created this authorization code. Read only.' })
      .exactOptional(),
    CreatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp of when this code was created. Read only.' })
      .exactOptional(),
    DataParameters: z
      .array(AuthorizationCodesSharedModelsParameterSchema)
      .meta({
        description:
          'The parameters and values contained as data in this authorization code. May not be updated.',
      })
      .exactOptional(),
    DefinitionID: z
      .string()
      .meta({
        description: 'The id of the definition for this authorization code. May not be updated.',
      })
      .exactOptional(),
    DeletedByUserID: z
      .int32()
      .meta({ description: 'The ID of the user that deleted this authorization code. Read only.' })
      .exactOptional(),
    DeletedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp of when this authorization code was deleted. Read only.' })
      .exactOptional(),
    EffectiveDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A date at which this code should begin being valid. Optional. Set on create only.',
      })
      .exactOptional(),
    ID: z
      .int32()
      .meta({ description: 'The identifier for the authorization code. Read only.' })
      .exactOptional(),
    IsDeleted: z
      .boolean()
      .meta({ description: 'Indicates whether this code is deleted.' })
      .exactOptional(),
    ValidationParameters: z
      .array(AuthorizationCodesSharedModelsParameterSchema)
      .meta({
        description:
          'The parameters and values used to validate this authorization code. May not be updated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCode' })

export type AuthorizationCodesSharedModelsAuthorizationCode = z.infer<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = z
  .object({
    Entities: z
      .array(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCode_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode = z.infer<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = z
  .object({
    AuthorizationCodeID: z
      .int32()
      .meta({ description: 'AuthorizationCode ID that the contact information ties into.' }),
    Code: z.string().meta({ description: 'The authorization code. Read Only.' }).exactOptional(),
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
        description: 'Dealer code that relates to the dealership. Minimum length of 3 characters.',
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
    ID: z.int32().meta({ description: 'ID of authorizationContactInformation' }).exactOptional(),
    Notes: z
      .string()
      .meta({ description: 'Optional notes used for internal use.' })
      .exactOptional(),
    Phone: z.string().meta({ description: 'Phone number of contact.' }),
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationContactInformation' })

export type AuthorizationCodesSharedModelsAuthorizationContactInformation = z.infer<
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  z
    .object({
      Entities: z
        .array(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
        .meta({ readOnly: true })
        .exactOptional(),
      Metadata: APIPagedResponseMetadataSchema.exactOptional(),
    })
    .meta({
      ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationContactInformation_',
    })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation =
  z.infer<
    typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema
  >

export const AuthorizationCodesSharedModelsCategorySchema = z
  .object({
    Description: z.string().meta({ description: 'A description of the Category.' }).exactOptional(),
    ID: z.string().meta({ description: 'The ID of the Category.' }).exactOptional(),
    Name: z.string().meta({ description: 'The Name of the Category.' }).exactOptional(),
  })
  .meta({ description: 'A category for Authorization Code Definitions' })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.Category' })

export type AuthorizationCodesSharedModelsCategory = z.infer<
  typeof AuthorizationCodesSharedModelsCategorySchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = z
  .object({
    Email: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    UserID: z.int32().exactOptional(),
    Username: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeUser' })

export type AuthorizationCodesSharedModelsAuthorizationCodeUser = z.infer<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema
>

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = z
  .object({
    Categories: z.array(AuthorizationCodesSharedModelsCategorySchema).exactOptional(),
    User: AuthorizationCodesSharedModelsAuthorizationCodeUserSchema.exactOptional(),
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.CategoryUserReport' })

export type AuthorizationCodesSharedModelsCategoryUserReport = z.infer<
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = z
  .object({
    Entities: z
      .array(AuthorizationCodesSharedModelsCategoryUserReportSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.CategoryUserReport_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport = z.infer<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = z
  .object({
    Entities: z
      .array(AuthorizationCodesSharedModelsCategorySchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.Category_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategory = z.infer<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema
>

export const GlobalResourcesSharedModelsFileDownloadSchema = z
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
      .boolean()
      .meta({
        description: 'Indicates whether this file is available to the public for download.',
      }),
    Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
    Path: z.string().meta({ description: 'The Path of the file.' }),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      })
      .exactOptional(),
    State: z
      .enum(['Created', 'Available', 'Removed'])
      .meta({ description: "Indicates the state of this file. Must be 'Created' when created." }),
  })
  .meta({ description: 'A language used for string translations.' })
  .meta({ ref: 'GlobalResources.Shared.Models.FileDownload' })

export type GlobalResourcesSharedModelsFileDownload = z.infer<
  typeof GlobalResourcesSharedModelsFileDownloadSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsFileDownloadSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.FileDownload_' })

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema
>

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = z
  .object({
    Id: z.string().meta({ description: 'The Id of the GlobalImage Categories.' }).exactOptional(),
    Name: z.string().meta({ description: 'The name of the globalImage Catetory.' }),
  })
  .meta({ description: 'An image category from the Global Image library.' })
  .meta({ ref: 'GlobalResources.Shared.Models.GlobalImageCategory' })

export type GlobalResourcesSharedModelsGlobalImageCategory = z.infer<
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsGlobalImageCategorySchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImageCategory_' })

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const GlobalResourcesSharedModelsGlobalImageSchema = z
  .object({
    CRC: z.string().meta({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
    Categories: z
      .array(GlobalResourcesSharedModelsGlobalImageCategorySchema)
      .meta({ description: 'The category of the file.' })
      .exactOptional(),
    Date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date of the file.' })
      .exactOptional(),
    Description: z.string().meta({ description: 'The description of the file.' }),
    Height: z.int32().meta({ description: 'The height of the file.' }),
    Id: z.string().meta({ description: 'The Id of the GlobalImage Metadata.' }).exactOptional(),
    Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
    Publisher: z.string().meta({ description: 'The Publisher of the file.' }).exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      })
      .exactOptional(),
    State: z
      .enum(['Created', 'Available', 'Removed'])
      .meta({
        description: "Indicates the state of this file. Must be 'Created' when created. Read Only.",
      }),
    ThumbnailCRC: z
      .string()
      .meta({ description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).' }),
    ThumbnailSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      })
      .exactOptional(),
    Width: z.int32().meta({ description: 'The width of the file.' }),
  })
  .meta({ description: 'An image from the Global Image library.' })
  .meta({ ref: 'GlobalResources.Shared.Models.GlobalImage' })

export type GlobalResourcesSharedModelsGlobalImage = z.infer<
  typeof GlobalResourcesSharedModelsGlobalImageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsGlobalImageSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImage_' })

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImage = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema
>

export const GlobalResourcesSharedModelsLanguageSchema = z
  .object({
    Description: z
      .string()
      .meta({ description: 'The description of the language (e.g. “English – United States”).' }),
    IsDeleted: z
      .boolean()
      .meta({
        description:
          'Indicates whether the API supports the language. Must be false when created. Read Only.',
      })
      .exactOptional(),
    LocaleId: z.int32().meta({ description: 'The Locale Id of the language.' }),
  })
  .meta({ description: 'A language used for string translations.' })
  .meta({ ref: 'GlobalResources.Shared.Models.Language' })

export type GlobalResourcesSharedModelsLanguage = z.infer<
  typeof GlobalResourcesSharedModelsLanguageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsLanguageSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.Language_' })

export type APIIPagedResponseGlobalResourcesSharedModelsLanguage = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema
>

export const GlobalResourcesSharedModelsStringTranslationSchema = z
  .object({
    AuthorId: z
      .int32()
      .meta({ description: 'The id of the user to last edit thie translation' })
      .exactOptional(),
    LanguageId: z
      .int32()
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
        description: 'A value indicating the last modification of this translation. Read Only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A translation of a string in a specific language' })
  .meta({ ref: 'GlobalResources.Shared.Models.StringTranslation' })

export type GlobalResourcesSharedModelsStringTranslation = z.infer<
  typeof GlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsStringDefinitionSchema = z
  .object({
    DescriptionForTranslator: z
      .string()
      .meta({ description: 'The description of the string to be translated.' }),
    DoNotTranslate: z
      .boolean()
      .meta({ description: 'True if the string should not be translated. False by default.' })
      .exactOptional(),
    Id: z
      .string()
      .meta({ description: 'The identifier for the string. Read Only.' })
      .exactOptional(),
    ParameterCount: z
      .int32()
      .meta({ description: 'The number of parameters expected for the string.' })
      .exactOptional(),
    Timestamp: z
      .string()
      .meta({ description: 'A value indicating the last modification of this string. Read Only.' })
      .exactOptional(),
    Translations: z
      .array(GlobalResourcesSharedModelsStringTranslationSchema)
      .meta({ description: 'Translations for the string.' })
      .exactOptional(),
  })
  .meta({ description: 'The definition of a string to be translated' })
  .meta({ ref: 'GlobalResources.Shared.Models.StringDefinition' })

export type GlobalResourcesSharedModelsStringDefinition = z.infer<
  typeof GlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsStringDefinitionSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringDefinition_' })

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsStringTranslationSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringTranslation_' })

export type APIIPagedResponseGlobalResourcesSharedModelsStringTranslation = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsTranslationRequestSchema = z
  .object({
    ApprovalUserId: z
      .int32()
      .meta({ description: 'The ID of the user from which approval for the request is required' })
      .exactOptional(),
    CCEmailAddresses: z
      .array(z.string())
      .meta({
        description: 'Additional email addresses to CC on emails pertaining to the request',
      }),
    ChargeToAccount: z.string().meta({ description: 'The account to charge for the request' }),
    Deadline: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
      }),
    Id: z.int32().meta({ description: 'The ID of the request' }).exactOptional(),
    LocaleIds: z
      .array(z.int32())
      .meta({ description: 'Locale IDs to which these strings are requested to be translated' }),
    Notes: z.string().meta({ description: 'Additional notes or comments about the request' }),
    QuestionsUserId: z
      .int32()
      .meta({
        description: 'The ID of the user to which to address questions regarding the request',
      })
      .exactOptional(),
    State: z
      .enum(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed'])
      .meta({ description: 'The state of the request' }),
    SubmittedBy: z
      .int32()
      .meta({ description: 'The ID of the User that submitted the request' })
      .exactOptional(),
    TranslatorEmail: z
      .string()
      .meta({ description: 'The email address for the translator' })
      .exactOptional(),
    TranslatorName: z.string().meta({ description: 'The name of the translator' }).exactOptional(),
  })
  .meta({ description: 'A request to translate specified strings into specified locales' })
  .meta({ ref: 'GlobalResources.Shared.Models.TranslationRequest' })

export type GlobalResourcesSharedModelsTranslationRequest = z.infer<
  typeof GlobalResourcesSharedModelsTranslationRequestSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsTranslationRequestSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationRequest_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema
>

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = z
  .object({
    ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
    Name: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .meta({ description: 'The name of this Attribute.' }),
    TranslationSetID: z
      .int32()
      .meta({ description: 'The ID of the translation set to which this attribute belongs.' })
      .exactOptional(),
    Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
  })
  .meta({ description: 'An attribute of a' })
  .meta({ ref: 'GlobalResources.Shared.Models.TranslationSetAttribute' })

export type GlobalResourcesSharedModelsTranslationSetAttribute = z.infer<
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetAttribute_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = z
  .object({
    DescriptionForTranslator: z
      .string()
      .meta({
        description:
          'A description of the string to translate. This should contain context and parameter count.',
      })
      .exactOptional(),
    LanguageID: z
      .int32()
      .meta({ description: 'The ID of the language from which to translate the string' })
      .exactOptional(),
    StringID: z.string().meta({ description: 'The ID of the string to translate' }).exactOptional(),
    StringValue: z.string().meta({ description: 'The string to translate' }).exactOptional(),
  })
  .meta({ description: 'Information needed to translate a string in a translation set' })
  .meta({ ref: 'GlobalResources.Shared.Models.TranslationSetSourceString' })

export type GlobalResourcesSharedModelsTranslationSetSourceString = z.infer<
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsTranslationSetSourceStringSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetSourceString_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetStringSchema = z
  .object({
    LanguageID: z
      .int32()
      .meta({ description: 'The ID of the language into which to translate the string' }),
    StringID: z
      .string()
      .meta({ description: 'The Id of the string translation that has been requested' }),
    StringValue: z
      .string()
      .meta({ description: 'The string value returned from the translator' })
      .exactOptional(),
    TranslationSetId: z.int32().meta({ description: 'The id of the TranslationSet' }),
  })
  .meta({
    description:
      'The resulting translation in a translation set.  is the  to which the string will be translated.',
  })
  .meta({ ref: 'GlobalResources.Shared.Models.TranslationSetString' })

export type GlobalResourcesSharedModelsTranslationSetString = z.infer<
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsTranslationSetStringSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetString_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetSchema = z
  .object({
    Attributes: z
      .array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)
      .meta({ description: 'Attributes of the Translation Set' })
      .exactOptional(),
    FileIDs: z
      .array(z.string())
      .meta({
        description:
          'IDs for files related to this translation set. For example, the original and processed files',
      }),
    Id: z.int32().meta({ description: 'The id of the TranslationSet.' }).exactOptional(),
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
      .int32()
      .meta({
        description:
          'Read Only. The Id of the TranslationRequest which generated this translation set.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A set of strings submitted for translation' })
  .meta({ ref: 'GlobalResources.Shared.Models.TranslationSet' })

export type GlobalResourcesSharedModelsTranslationSet = z.infer<
  typeof GlobalResourcesSharedModelsTranslationSetSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = z
  .object({
    Entities: z
      .array(GlobalResourcesSharedModelsTranslationSetSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSet_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet = z.infer<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema
>

export const OASSupportSharedModelsTranslationKeySchema = z
  .object({
    ID: z
      .int32()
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
  })
  .meta({ ref: 'OASSupport.Shared.Models.TranslationKey' })

export type OASSupportSharedModelsTranslationKey = z.infer<
  typeof OASSupportSharedModelsTranslationKeySchema
>

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = z
  .object({
    Entities: z
      .array(OASSupportSharedModelsTranslationKeySchema)
      .meta({ readOnly: true })
      .exactOptional(),
    Metadata: APIPagedResponseMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'API.IPagedResponse_OASSupport.Shared.Models.TranslationKey_' })

export type APIIPagedResponseOASSupportSharedModelsTranslationKey = z.infer<
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema
>

export const APIModelsApiErrorSchema = z
  .object({
    DeveloperMessage: z.string().exactOptional(),
    ErrorCode: z.int32().exactOptional(),
    MoreInfo: z.string().exactOptional(),
    UserMessage: z.string().exactOptional(),
  })
  .meta({ ref: 'API.Models.ApiError' })

export type APIModelsApiError = z.infer<typeof APIModelsApiErrorSchema>

export const APIModelsAuthenticatedUserSchema = z
  .object({
    Email: z.string().meta({ description: "The user's email address" }).exactOptional(),
    MACId: z
      .string()
      .meta({ description: 'The MAC identifier to use for API access' })
      .exactOptional(),
    MACToken: z
      .string()
      .meta({ description: 'The MAC token to use for API access' })
      .exactOptional(),
    Name: z.string().meta({ description: "The user's name" }).exactOptional(),
    Token: z.string().meta({ description: 'The token to use for API access' }).exactOptional(),
    UserID: z.int32().meta({ description: 'The user ID' }).exactOptional(),
    Username: z
      .string()
      .meta({ description: 'The username used for authentication' })
      .exactOptional(),
  })
  .meta({ ref: 'API.Models.AuthenticatedUser' })

export type APIModelsAuthenticatedUser = z.infer<typeof APIModelsAuthenticatedUserSchema>

export const APIModelsCredentialsSchema = z
  .object({
    BearerAction: z
      .enum(['None', 'Reset', 'Disable'])
      .meta({
        description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
      })
      .exactOptional(),
    MACAction: z
      .enum(['None', 'Reset', 'Disable'])
      .meta({
        description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'A secret word or phrase that must be used to gain admission' }),
    username: z.string().meta({ description: 'A unique ID a user needs to login with' }),
  })
  .meta({ ref: 'API.Models.Credentials' })

export type APIModelsCredentials = z.infer<typeof APIModelsCredentialsSchema>

export const APIModelsLogSchema = z
  .object({
    ID: z.string().exactOptional(),
    Message: z.string().exactOptional(),
    TimeStamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'API.Models.Log' })

export type APIModelsLog = z.infer<typeof APIModelsLogSchema>

export const APIModelsNotificationSchema = z
  .object({
    CC_Addresses: z.array(z.string()).exactOptional(),
    IsBodyHtml: z.boolean(),
    MessageBody: z.string(),
    Subject: z.string(),
    To_Addresses: z.array(z.string()),
  })
  .meta({ ref: 'API.Models.Notification' })

export type APIModelsNotification = z.infer<typeof APIModelsNotificationSchema>

export const APIModelsPasswordResetSchema = z
  .object({
    NewPassword: z.string().meta({ description: 'The new password' }),
    Token: z.string().meta({ description: 'The password reset token' }),
  })
  .meta({ ref: 'API.Models.PasswordReset' })

export type APIModelsPasswordReset = z.infer<typeof APIModelsPasswordResetSchema>

export const APIModelsPasswordResetRequestSchema = z
  .object({
    ParameterName: z
      .string()
      .meta({
        description:
          'The query string parameter name to use for supplying the password reset token',
      }),
    Url: z.string().meta({ description: 'The URL to direct the user to reset the password.' }),
    Username: z.string().meta({ description: 'The username to reset the password for' }),
  })
  .meta({ ref: 'API.Models.PasswordResetRequest' })

export type APIModelsPasswordResetRequest = z.infer<typeof APIModelsPasswordResetRequestSchema>

export const APIModelsPermissionSchema = z
  .object({
    DataDescription: z
      .string()
      .meta({ description: 'Description of data to be provided with Role Authorization' })
      .exactOptional(),
    DataRequired: z
      .enum(['Yes', 'No', 'Optional'])
      .meta({ description: 'Indicates if data is required or optional' }),
    Description: z.string().exactOptional(),
    Id: z.int32().meta({ description: 'The identifier of the permission.' }).exactOptional(),
    Name: z.string().meta({ description: 'The name of the permission.' }),
  })
  .meta({ ref: 'API.Models.Permission' })

export type APIModelsPermission = z.infer<typeof APIModelsPermissionSchema>

export const APIModelsRoleSchema = z
  .object({
    Description: z.string().meta({ description: 'Role description' }),
    Id: z.int32().meta({ description: "The role's identifier." }).exactOptional(),
    Name: z
      .string()
      .regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
      .meta({
        description:
          'The name of the role. Must be alpha-numeric strings separated by a period (.).',
      }),
  })
  .meta({ description: 'Defines an API Role' })
  .meta({ ref: 'API.Models.Role' })

export type APIModelsRole = z.infer<typeof APIModelsRoleSchema>

export const APIModelsRolePermissionChangeSchema = z
  .object({
    Action: z.enum(['Grant', 'Revoke']).meta({ description: 'The action to take.' }),
    Permission: z.string().meta({ description: 'The name of the permission to grant or revoke.' }),
  })
  .meta({ description: 'Change to the Permissions that a Role is given.' })
  .meta({ ref: 'API.Models.RolePermissionChange' })

export type APIModelsRolePermissionChange = z.infer<typeof APIModelsRolePermissionChangeSchema>

export const APIModelsRoleUserChangeSchema = z
  .object({
    Action: z.enum(['Grant', 'Revoke']).meta({ description: 'The action to take with the user' }),
    Id: z.int32().meta({ description: 'The Id of the User' }),
  })
  .meta({ ref: 'API.Models.RoleUserChange' })

export type APIModelsRoleUserChange = z.infer<typeof APIModelsRoleUserChangeSchema>

export const APIModelsTokenOptionsSchema = z
  .object({
    BearerAction: z
      .enum(['None', 'Reset', 'Disable'])
      .meta({
        description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
      })
      .exactOptional(),
    MACAction: z
      .enum(['None', 'Reset', 'Disable'])
      .meta({
        description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'API.Models.TokenOptions' })

export type APIModelsTokenOptions = z.infer<typeof APIModelsTokenOptionsSchema>

export const APIModelsUserSchema = z
  .object({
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
    UserID: z.int32().meta({ description: 'The user ID' }).exactOptional(),
    Username: z
      .string()
      .meta({ description: 'The username used for authentication' })
      .exactOptional(),
  })
  .meta({ ref: 'API.Models.User' })

export type APIModelsUser = z.infer<typeof APIModelsUserSchema>

export const APIModelsUserEffectivePermissionSchema = z
  .object({
    PermissionId: z.int32().exactOptional(),
    PermissionName: z.string().exactOptional(),
    UserID: z.int32().exactOptional(),
  })
  .meta({ ref: 'API.Models.UserEffectivePermission' })

export type APIModelsUserEffectivePermission = z.infer<
  typeof APIModelsUserEffectivePermissionSchema
>

export const APIModelsUserRoleChangeSchema = z
  .object({
    Action: z.enum(['Grant', 'Revoke']).meta({ description: 'The action to take with the role' }),
    Name: z.string().meta({ description: 'The name of the role' }),
  })
  .meta({ ref: 'API.Models.UserRoleChange' })

export type APIModelsUserRoleChange = z.infer<typeof APIModelsUserRoleChangeSchema>

export const APIPagedResponseAPIModelsLogSchema = z
  .object({
    Entities: z.array(APIModelsLogSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_API.Models.Log_' })

export type APIPagedResponseAPIModelsLog = z.infer<typeof APIPagedResponseAPIModelsLogSchema>

export const APIPagedResponseAPIModelsPermissionSchema = z
  .object({
    Entities: z.array(APIModelsPermissionSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_API.Models.Permission_' })

export type APIPagedResponseAPIModelsPermission = z.infer<
  typeof APIPagedResponseAPIModelsPermissionSchema
>

export const APIPagedResponseAPIModelsRoleSchema = z
  .object({
    Entities: z.array(APIModelsRoleSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_API.Models.Role_' })

export type APIPagedResponseAPIModelsRole = z.infer<typeof APIPagedResponseAPIModelsRoleSchema>

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = z
  .object({
    Entities: z.array(APIModelsUserEffectivePermissionSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_API.Models.UserEffectivePermission_' })

export type APIPagedResponseAPIModelsUserEffectivePermission = z.infer<
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema
>

export const APIPagedResponseAPIModelsUserSchema = z
  .object({
    Entities: z.array(APIModelsUserSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_API.Models.User_' })

export type APIPagedResponseAPIModelsUser = z.infer<typeof APIPagedResponseAPIModelsUserSchema>

export const BuildSystemSharedDTOParameterValueSchema = z
  .object({
    Direction: z
      .enum(['Input', 'Output'])
      .meta({ description: 'The parameter direction (Input or Output)' })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'The name of the parameter this value is for' })
      .exactOptional(),
    Value: z
      .string()
      .meta({ description: 'The parameter value in string representation' })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IParameterValue' })
  .meta({ ref: 'BuildSystem.Shared.DTO.ParameterValue' })

export type BuildSystemSharedDTOParameterValue = z.infer<
  typeof BuildSystemSharedDTOParameterValueSchema
>

export const BuildSystemSharedDTOActivityRunStatusSchema = z
  .object({
    CurrentStep: z
      .int32()
      .meta({ description: 'The activity step currently executing, indicated by numeric order' })
      .exactOptional(),
    Status: z
      .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
      .meta({ description: 'The status of the ActivityRun' })
      .exactOptional(),
    StepProgress: z
      .int32()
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
  .meta({ description: 'A DTO for an IActivityRunStatus' })
  .meta({ ref: 'BuildSystem.Shared.DTO.ActivityRunStatus' })

export type BuildSystemSharedDTOActivityRunStatus = z.infer<
  typeof BuildSystemSharedDTOActivityRunStatusSchema
>

export const BuildSystemSharedDTOParameterMappingSchema = z
  .object({
    Name: z
      .string()
      .meta({ description: 'The name of the parameter this mapping applies to' })
      .exactOptional(),
    Source: z
      .string()
      .meta({
        description:
          'The source of the value.  The meaning of this value is determined by the source type.  When the source type is “Constant” then source is the value formatted as a string.  When the source type is “Variable” then the source is the name of the variable',
      })
      .exactOptional(),
    SourceType: z
      .enum(['Constant', 'Variable'])
      .meta({ description: 'The source type used for supplying the parameter' })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IParameterMapping' })
  .meta({ ref: 'BuildSystem.Shared.DTO.ParameterMapping' })

export type BuildSystemSharedDTOParameterMapping = z.infer<
  typeof BuildSystemSharedDTOParameterMappingSchema
>

export const BuildSystemSharedDTOActivityStepSchema = z
  .object({
    ActivityID: z
      .int32()
      .meta({ description: 'The id of the activity this activity step belongs to' })
      .exactOptional(),
    ActivityStepID: z.int32().meta({ description: 'The id of this activity step' }).exactOptional(),
    ImplementationID: z
      .string()
      .meta({
        description: 'The implementation id which is used to look up the step implementation',
      })
      .exactOptional(),
    ParameterMappings: z
      .array(BuildSystemSharedDTOParameterMappingSchema)
      .meta({
        description: 'The mapping of values from a source to be used for the step parameters',
        readOnly: true,
      })
      .exactOptional(),
    RunOrder: z
      .int32()
      .meta({ description: 'The order of this activity step relative to other activity steps' })
      .exactOptional(),
    StepID: z.int32().meta({ description: 'The id of the step' }).exactOptional(),
    StepName: z.string().meta({ description: 'The name of the step' }).exactOptional(),
    UseConfig: z
      .string()
      .meta({
        description:
          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
      })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IActivityStep' })
  .meta({ ref: 'BuildSystem.Shared.DTO.ActivityStep' })

export type BuildSystemSharedDTOActivityStep = z.infer<
  typeof BuildSystemSharedDTOActivityStepSchema
>

export const BuildSystemSharedDTOActivityRunSchema = z
  .object({
    ActivityRunID: z
      .int32()
      .meta({ description: 'The identifier for the ActivityRun' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read Only. The UTC date and time when the activity completed' })
      .exactOptional(),
    JobActivityID: z
      .int32()
      .meta({ description: 'Read Only. The ID of the Job Activity that defines this activity run' })
      .exactOptional(),
    JobRunID: z
      .int32()
      .meta({
        description: 'Read Only. The ID of the JobRun under which this ActivityRun is executing',
      })
      .exactOptional(),
    Parameters: z
      .array(BuildSystemSharedDTOParameterValueSchema)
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
    Status: BuildSystemSharedDTOActivityRunStatusSchema,
    Steps: z
      .array(BuildSystemSharedDTOActivityStepSchema)
      .meta({
        description:
          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IActivityRun' })
  .meta({ ref: 'BuildSystem.Shared.DTO.ActivityRun' })

export type BuildSystemSharedDTOActivityRun = z.infer<typeof BuildSystemSharedDTOActivityRunSchema>

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = z
  .object({
    Entities: z.array(BuildSystemSharedDTOActivityRunSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.ActivityRun_' })

export type APIPagedResponseBuildSystemSharedDTOActivityRun = z.infer<
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema
>

export const BuildSystemSharedDTOParameterSchema = z
  .object({
    Direction: z
      .enum(['Input', 'Output'])
      .meta({ description: 'The parameter direction (Input or Output)' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The name of the parameter' }).exactOptional(),
    Type: z
      .enum(['String', 'Boolean', 'Integer', 'Float', 'StringDictionary'])
      .meta({ description: 'The data type of the parameter' })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IParameter' })
  .meta({ ref: 'BuildSystem.Shared.DTO.Parameter' })

export type BuildSystemSharedDTOParameter = z.infer<typeof BuildSystemSharedDTOParameterSchema>

export const BuildSystemSharedDTOActivitySchema = z
  .object({
    ActivityID: z.int32().meta({ description: 'The ID of the activity' }).exactOptional(),
    Deleted: z.boolean().meta({ description: '' }).exactOptional(),
    Name: z.string().meta({ description: 'The name of the activity' }).exactOptional(),
    Parameters: z
      .array(BuildSystemSharedDTOParameterSchema)
      .meta({ description: 'The parameters for this activity', readOnly: true })
      .exactOptional(),
    Steps: z
      .array(BuildSystemSharedDTOActivityStepSchema)
      .meta({ description: 'The steps which are performed for this activity', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IActivity' })
  .meta({ ref: 'BuildSystem.Shared.DTO.Activity' })

export type BuildSystemSharedDTOActivity = z.infer<typeof BuildSystemSharedDTOActivitySchema>

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = z
  .object({
    Entities: z.array(BuildSystemSharedDTOActivitySchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Activity_' })

export type APIPagedResponseBuildSystemSharedDTOActivity = z.infer<
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema
>

export const BuildSystemSharedDTOAgentStatusSchema = z
  .object({
    LastStatusUpdate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ReadOnly. The UTC date and time of the last status update' })
      .exactOptional(),
    Online: z.boolean().meta({ description: 'Indicates if the agent is online' }),
  })
  .meta({ description: 'A DTO for an IAgentStatus' })
  .meta({ ref: 'BuildSystem.Shared.DTO.AgentStatus' })

export type BuildSystemSharedDTOAgentStatus = z.infer<typeof BuildSystemSharedDTOAgentStatusSchema>

export const BuildSystemSharedDTOStepConfigurationSchema = z
  .object({
    Configurations: z
      .array(z.string())
      .meta({
        description:
          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
      })
      .exactOptional(),
    StepImplementationID: z
      .string()
      .meta({ description: 'The Implementation ID of the step this configuration is for' }),
  })
  .meta({ description: 'Step Configuration' })
  .meta({ ref: 'BuildSystem.Shared.DTO.StepConfiguration' })

export type BuildSystemSharedDTOStepConfiguration = z.infer<
  typeof BuildSystemSharedDTOStepConfigurationSchema
>

export const BuildSystemSharedDTOAgentSchema = z
  .object({
    AgentID: z.int32().meta({ description: 'The id of the Agent' }).exactOptional(),
    KeepAliveInterval: z
      .int32()
      .meta({ description: "The 'Heartbeat Interval' used by the Build Agent." }),
    MachineName: z
      .string()
      .meta({ description: 'The machine name of the computer the agent is running on' }),
    Status: BuildSystemSharedDTOAgentStatusSchema,
    StepConfigurations: z
      .array(BuildSystemSharedDTOStepConfigurationSchema)
      .meta({ description: "The agent's step configurations", readOnly: true })
      .exactOptional(),
    UserID: z.int32().meta({ description: 'The UserID of the Agent' }),
  })
  .meta({ description: 'A DTO for an IAgent' })
  .meta({ ref: 'BuildSystem.Shared.DTO.Agent' })

export type BuildSystemSharedDTOAgent = z.infer<typeof BuildSystemSharedDTOAgentSchema>

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = z
  .object({
    Entities: z.array(BuildSystemSharedDTOAgentSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Agent_' })

export type APIPagedResponseBuildSystemSharedDTOAgent = z.infer<
  typeof APIPagedResponseBuildSystemSharedDTOAgentSchema
>

export const BuildSystemSharedDTOJobRunSchema = z
  .object({
    ActivityRuns: z
      .array(BuildSystemSharedDTOActivityRunSchema)
      .meta({ description: 'The activity runs belonging to this JobRun', readOnly: true })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time when the job completed' })
      .exactOptional(),
    JobID: z
      .int32()
      .meta({ description: 'The ID of the job that defines the run' })
      .exactOptional(),
    JobRunID: z.int32().meta({ description: 'The ID of this JobRun' }).exactOptional(),
    Parameters: z
      .array(BuildSystemSharedDTOParameterValueSchema)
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
  .meta({ description: 'A DTO for an IJobRun' })
  .meta({ ref: 'BuildSystem.Shared.DTO.JobRun' })

export type BuildSystemSharedDTOJobRun = z.infer<typeof BuildSystemSharedDTOJobRunSchema>

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = z
  .object({
    Entities: z.array(BuildSystemSharedDTOJobRunSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.JobRun_' })

export type APIPagedResponseBuildSystemSharedDTOJobRun = z.infer<
  typeof APIPagedResponseBuildSystemSharedDTOJobRunSchema
>

export const BuildSystemSharedDTOJobActivitySchema = z
  .object({
    ActivityID: z
      .int32()
      .meta({ description: 'The ID of the activity to be run as part of the job' })
      .exactOptional(),
    JobActivityID: z.int32().meta({ description: 'The ID of this job activity' }).exactOptional(),
    JobID: z
      .int32()
      .meta({ description: 'The ID of the job this job activity belongs to' })
      .exactOptional(),
    ParameterMappings: z
      .array(BuildSystemSharedDTOParameterMappingSchema)
      .meta({
        description: 'The mapping of values from a source to be used for the activity parameters',
        readOnly: true,
      })
      .exactOptional(),
    RunOrder: z
      .int32()
      .meta({ description: 'The order of this job activity relative to others in the job' })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IJobActivity' })
  .meta({ ref: 'BuildSystem.Shared.DTO.JobActivity' })

export type BuildSystemSharedDTOJobActivity = z.infer<typeof BuildSystemSharedDTOJobActivitySchema>

export const BuildSystemSharedDTOJobSchema = z
  .object({
    Activities: z
      .array(BuildSystemSharedDTOJobActivitySchema)
      .meta({ description: 'The activities which are performed for the job', readOnly: true })
      .exactOptional(),
    Deleted: z
      .boolean()
      .meta({ description: 'Indicates if the job has been deleted.' })
      .exactOptional(),
    JobID: z.int32().meta({ description: 'The ID of the job' }).exactOptional(),
    Name: z.string().meta({ description: 'The name of the job' }).exactOptional(),
    Parameters: z
      .array(BuildSystemSharedDTOParameterSchema)
      .meta({ description: 'The parameters for the job', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A DTO for an IJob' })
  .meta({ ref: 'BuildSystem.Shared.DTO.Job' })

export type BuildSystemSharedDTOJob = z.infer<typeof BuildSystemSharedDTOJobSchema>

export const APIPagedResponseBuildSystemSharedDTOJobSchema = z
  .object({
    Entities: z.array(BuildSystemSharedDTOJobSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Job_' })

export type APIPagedResponseBuildSystemSharedDTOJob = z.infer<
  typeof APIPagedResponseBuildSystemSharedDTOJobSchema
>

export const BuildSystemSharedDTOStepSchema = z
  .object({
    ConfigRequired: z
      .boolean()
      .meta({
        description:
          'Indicates if the step requires configuration values to be provided by the build agent',
      }),
    Deleted: z
      .boolean()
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
      .array(BuildSystemSharedDTOParameterSchema)
      .meta({ description: 'The parameters for this step', readOnly: true })
      .exactOptional(),
    StepID: z.int32().meta({ description: 'The ID of the step' }).exactOptional(),
  })
  .meta({ description: 'Step' })
  .meta({ ref: 'BuildSystem.Shared.DTO.Step' })

export type BuildSystemSharedDTOStep = z.infer<typeof BuildSystemSharedDTOStepSchema>

export const APIPagedResponseBuildSystemSharedDTOStepSchema = z
  .object({
    Entities: z.array(BuildSystemSharedDTOStepSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Step_' })

export type APIPagedResponseBuildSystemSharedDTOStep = z.infer<
  typeof APIPagedResponseBuildSystemSharedDTOStepSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema = z
  .object({
    ContentDefinitionID: z
      .int32()
      .meta({ description: 'The ID of the content definition to which this attribute belongs.' })
      .exactOptional(),
    ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
    Name: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .meta({ description: 'The name of this Attribute.' }),
    Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
  })
  .meta({ description: 'An attribute of a definition of the content for submission' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  z
    .object({
      Entities: z
        .array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
        .meta({ readOnly: true }),
      Metadata: APIPagedResponseMetadataSchema,
    })
    .meta({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .meta({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  z.infer<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = z
  .object({
    Attributes: z
      .array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
      .meta({ description: 'Attributes of this ContentDefinition' })
      .exactOptional(),
    ContentDefinitionID: z
      .int32()
      .meta({ description: 'The ID of this content definition.' })
      .exactOptional(),
    Description: z
      .string()
      .meta({ description: 'The description used on the package type in the AGCO Update System' }),
    Name: z
      .string()
      .meta({
        description: 'The name of this content. Name must be valid for Attribute on PackageType.',
      })
      .exactOptional(),
    PackageTypeID: z
      .string()
      .meta({ description: 'Read Only. The ID of the package type used for this content.' })
      .exactOptional(),
    TypeID: z.int32().meta({ description: 'The type of content.' }).exactOptional(),
  })
  .meta({ description: 'The definition of the content for submission' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinition' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinition = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = z
  .object({
    Entities: z
      .array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinition_' })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition = z.infer<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = z
  .object({
    ContentDefinitionID: z.int32().meta({ description: 'ContentDefinitionID' }).exactOptional(),
    ContentReleaseID: z.int32().meta({ description: 'ContentReleaseID' }).exactOptional(),
    Deleted: z.boolean().meta({ description: 'deleted flag' }).exactOptional(),
    PublisherUserID: z.int32().meta({ description: 'PublisherUser ID' }).exactOptional(),
    ReleaseID: z.int32().meta({ description: 'rele4ase Id' }).exactOptional(),
    TestReportUrl: z
      .string()
      .meta({ description: 'The URL at which test reports for this content can be found' })
      .exactOptional(),
    UpdatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Updated Date' })
      .exactOptional(),
    Version: z.int32().meta({ description: 'version' }).exactOptional(),
  })
  .meta({ description: 'ContentReleaseVersion class' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion' })

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = z
  .object({
    Entities: z
      .array(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({
    ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion_',
  })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion = z.infer<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema = z
  .object({
    ContentSubmissionID: z
      .int32()
      .meta({ description: 'The ID of the content submission to which this attribute belongs.' })
      .exactOptional(),
    ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
    Name: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .meta({ description: 'The name of this Attribute.' }),
    Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
  })
  .meta({ description: 'The definition of the content for submission' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  z
    .object({
      Entities: z
        .array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
        .meta({ readOnly: true }),
      Metadata: APIPagedResponseMetadataSchema,
    })
    .meta({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .meta({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  z.infer<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = z
  .object({
    Attributes: z
      .array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
      .meta({ description: 'Attributes of this ContentSubmission' })
      .exactOptional(),
    BuildID: z
      .int32()
      .meta({
        description:
          'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
      })
      .exactOptional(),
    ContentDefinitionID: z
      .int32()
      .meta({ description: 'The ID of the Content Definition.' })
      .exactOptional(),
    ContentSubmissionID: z
      .int32()
      .meta({ description: 'The ID of this Content Submission.' })
      .exactOptional(),
    Definition: ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema.exactOptional(),
    JobRunID: z
      .int32()
      .meta({ description: 'ReadOnly. The ID of the JobRun which will build the content package.' })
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
      .meta({ description: 'The SVN repository used as the source of this content submission' })
      .exactOptional(),
    Revision: z
      .int32()
      .meta({ description: 'The SVN revision used as the source of this content submission.' })
      .exactOptional(),
    SubmissionDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read Only. The UTC date and time the content submission was made.' })
      .exactOptional(),
    UserID: z
      .int32()
      .meta({ description: 'Read Only. The ID of the user who submitted the content' })
      .exactOptional(),
    Version: z
      .int32()
      .meta({
        description:
          'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A content submission' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmission' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmission = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = z
  .object({
    Entities: z
      .array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmission_' })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission = z.infer<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = z
  .object({
    BuildDate: z.iso.datetime({ offset: true }).meta({ description: 'Build Date' }).exactOptional(),
    BundleIDs: z
      .array(z.string())
      .meta({ description: 'IDs of AUC Bundles associated with this Release.' })
      .exactOptional(),
    ReleaseDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Release Date' })
      .exactOptional(),
    ReleaseID: z.int32().meta({ description: 'Release ID' }).exactOptional(),
    ReleaseNumber: z.string().meta({ description: 'Release Number' }).exactOptional(),
    Visible: z.boolean().meta({ description: 'Visible' }).exactOptional(),
  })
  .meta({ description: 'Release class' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.Release' })

export type ContentSubmissionSharedBusinessEntitiesRelease = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = z
  .object({
    Entities: z
      .array(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.Release_' })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease = z.infer<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = z
  .object({
    ContentDefinitionID: z
      .int32()
      .meta({ description: 'The ID of the ContentDefinition.' })
      .exactOptional(),
    UserContentDefinitionID: z
      .int32()
      .meta({ description: 'Read Only. The ID of the User to ContentDefinition relationship.' })
      .exactOptional(),
    UserID: z.int32().meta({ description: 'The ID of the user.' }).exactOptional(),
  })
  .meta({
    description: 'Relationship indicating that a User can manage submissions for the Content',
  })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.UserContentDefinition' })

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = z
  .object({
    Entities: z
      .array(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({
    ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.UserContentDefinition_',
  })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition = z.infer<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const DealerDBModelsDealerSchema = z
  .object({
    BillingAddress: z.string().exactOptional(),
    BillingAddress2: z.string().exactOptional(),
    BillingAddress3: z.string().exactOptional(),
    BillingAddress4: z.string().exactOptional(),
    BillingCity: z.string().exactOptional(),
    BillingCountry: z.string().exactOptional(),
    BillingCountryCode: z.string().exactOptional(),
    BillingState: z.string().exactOptional(),
    BillingZip: z.string().exactOptional(),
    Brands: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
    DealerCode: z.string().exactOptional(),
    DealerName: z.string().exactOptional(),
    DealerStatus: z.string().exactOptional(),
    DealerStatusUpdateDate: z.string().exactOptional(),
    Filler: z.string().exactOptional(),
    IsValid: z.boolean().meta({ readOnly: true }).exactOptional(),
    LanguagePreference: z.string().exactOptional(),
    Region1: z.string().exactOptional(),
    Region2: z.string().exactOptional(),
    RegionMapping: z.string().exactOptional(),
    RoleBrand: z.string().exactOptional(),
    ShippingAddress2: z.string().exactOptional(),
    ShippingAddress3: z.string().exactOptional(),
    ShippingAddress4: z.string().exactOptional(),
    ShippingCity: z.string().exactOptional(),
    ShippingCountry: z.string().exactOptional(),
    ShippingState: z.string().exactOptional(),
    ShippingStreet: z.string().exactOptional(),
    ShippingZip: z.string().exactOptional(),
    Telephone: z.string().exactOptional(),
    VATCode: z.string().exactOptional(),
  })
  .meta({ ref: 'DealerDB.Models.Dealer' })

export type DealerDBModelsDealer = z.infer<typeof DealerDBModelsDealerSchema>

export const APIPagedResponseDealerDBModelsDealerSchema = z
  .object({
    Entities: z.array(DealerDBModelsDealerSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_DealerDB.Models.Dealer_' })

export type APIPagedResponseDealerDBModelsDealer = z.infer<
  typeof APIPagedResponseDealerDBModelsDealerSchema
>

export const DealerDBModelsDealersPerCountrySchema = z
  .object({ Count: z.int32().exactOptional(), Country: z.string().exactOptional() })
  .meta({ ref: 'DealerDB.Models.DealersPerCountry' })

export type DealerDBModelsDealersPerCountry = z.infer<typeof DealerDBModelsDealersPerCountrySchema>

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = z
  .object({
    Entities: z.array(DealerDBModelsDealersPerCountrySchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_DealerDB.Models.DealersPerCountry_' })

export type APIPagedResponseDealerDBModelsDealersPerCountry = z.infer<
  typeof APIPagedResponseDealerDBModelsDealersPerCountrySchema
>

export const DealerDBModelsLicenseSchema = z
  .object({
    Active: z.boolean().meta({ description: 'True if license is active.' }).exactOptional(),
    CreatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the license was created.' })
      .exactOptional(),
    DeactivatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the license was deactivated.' })
      .exactOptional(),
    LicenseActivationType: z
      .enum(['EDT', 'EDTLite'])
      .meta({ description: 'The type of license (e.g. EDT, EDT Lite)' })
      .exactOptional(),
    LicenseID: z.string().meta({ description: 'The LicenseID' }).exactOptional(),
    LicenseVersion: z.string().meta({ description: 'The version of the license.' }).exactOptional(),
    RefreshDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the license was refreshed.' })
      .exactOptional(),
    SystemInfo: z
      .string()
      .meta({ description: 'Information about the system which is licensed.' })
      .exactOptional(),
    UpdatedLicenseVersion: z
      .string()
      .meta({
        description:
          'The updated version of the license.  A value in this field indicates that the update has not been confirmed.',
      })
      .exactOptional(),
    VoucherCode: z
      .string()
      .meta({ description: 'The voucher code that generated the license.' })
      .exactOptional(),
  })
  .meta({ ref: 'DealerDB.Models.License' })

export type DealerDBModelsLicense = z.infer<typeof DealerDBModelsLicenseSchema>

export const APIPagedResponseDealerDBModelsLicenseSchema = z
  .object({
    Entities: z.array(DealerDBModelsLicenseSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_DealerDB.Models.License_' })

export type APIPagedResponseDealerDBModelsLicense = z.infer<
  typeof APIPagedResponseDealerDBModelsLicenseSchema
>

export const DealerDBModelsVoucherHistorySchema = z
  .object({
    ChangedDate: z.iso.datetime({ offset: true }).exactOptional(),
    CreatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read-Only. The date the voucher was created.' })
      .exactOptional(),
    DealerCode: z
      .string()
      .meta({
        description:
          'The dealer code the voucher is assigned to.  Required for commercial vouchers.',
      })
      .exactOptional(),
    Deleted: z
      .boolean()
      .meta({ description: 'Read-Only. True if voucher has been deleted.' })
      .exactOptional(),
    Email: z
      .string()
      .meta({ description: 'The email address. Required for Internal Vouchers' })
      .exactOptional(),
    ExpirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiration date of the voucher. Required for Temporary Vouchers.' })
      .exactOptional(),
    ID: z.int32().meta({ description: 'The id of the voucher history item' }).exactOptional(),
    LicenseTo: z.string().meta({ description: 'Required for Internal Vouchers' }).exactOptional(),
    ModifiedBy: z
      .string()
      .meta({ description: 'Read-Only. The user that made the last modification to the voucher.' })
      .exactOptional(),
    OrderNumber: z
      .string()
      .meta({
        description:
          'The order number of a commercial license. Required for Commercial Vouchers. Not supported for other Vouchers.',
      })
      .exactOptional(),
    Punched: z
      .boolean()
      .meta({
        description:
          'True if voucher has aleady been used.  False if the voucher has not been used.',
      })
      .exactOptional(),
    PunchedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read-Only. The date the voucher was punched.' })
      .exactOptional(),
    Purpose: z.string().meta({ description: 'Required for Internal Vouchers' }).exactOptional(),
    Type: z
      .enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])
      .meta({ description: 'The type of voucher.' })
      .exactOptional(),
    VoucherCode: z.string().meta({ description: 'The voucher code.' }).exactOptional(),
  })
  .meta({ ref: 'DealerDB.Models.VoucherHistory' })

export type DealerDBModelsVoucherHistory = z.infer<typeof DealerDBModelsVoucherHistorySchema>

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = z
  .object({
    Entities: z.array(DealerDBModelsVoucherHistorySchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_DealerDB.Models.VoucherHistory_' })

export type APIPagedResponseDealerDBModelsVoucherHistory = z.infer<
  typeof APIPagedResponseDealerDBModelsVoucherHistorySchema
>

export const DealerDBModelsVoucherSchema = z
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
      .boolean()
      .meta({ description: 'Read-Only. True if voucher has been deleted.' })
      .exactOptional(),
    Email: z.string().meta({ description: 'Required for internal vouchers.' }).exactOptional(),
    ExpirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
      })
      .exactOptional(),
    LicenseTo: z.string().meta({ description: 'Required for Internal Vouchers' }).exactOptional(),
    ModifiedBy: z
      .string()
      .meta({ description: 'Read-Only. The user that made the last modification to the voucher.' })
      .exactOptional(),
    OrderNumber: z
      .string()
      .meta({
        description:
          'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
      })
      .exactOptional(),
    Punched: z
      .boolean()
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
      .meta({ description: 'Required for Internal Vouchers. Not supported for other Vouchers.' })
      .exactOptional(),
    Type: z
      .enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])
      .meta({ description: 'The type of voucher. Commercial is the default if not specified.' })
      .exactOptional(),
    VoucherCode: z.string().meta({ description: 'The voucher code.' }).exactOptional(),
  })
  .meta({ description: 'A voucher for EDT activation' })
  .meta({ ref: 'DealerDB.Models.Voucher' })

export type DealerDBModelsVoucher = z.infer<typeof DealerDBModelsVoucherSchema>

export const APIPagedResponseDealerDBModelsVoucherSchema = z
  .object({
    Entities: z.array(DealerDBModelsVoucherSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_DealerDB.Models.Voucher_' })

export type APIPagedResponseDealerDBModelsVoucher = z.infer<
  typeof APIPagedResponseDealerDBModelsVoucherSchema
>

export const UpdateSystemModelsPackageTypeSchema = z
  .object({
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
      .int32()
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
        description: 'Optional. The StringID used to localize the description of the PackageType',
      })
      .exactOptional(),
    LocalizedName: z
      .string()
      .meta({ description: 'Optional. The StringID used to localize the name of the PackageType' })
      .exactOptional(),
    MaxDeltaPackages: z
      .int32()
      .meta({
        description:
          'The maximum number of "chained" delta packages to use when updating the client',
      })
      .exactOptional(),
    PackageTypeID: z
      .string()
      .meta({ description: 'Read Only. The package type id.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.PackageType' })

export type UpdateSystemModelsPackageType = z.infer<typeof UpdateSystemModelsPackageTypeSchema>

export const UpdateSystemModelsAvailableSubscriptionSchema = z
  .object({
    PackageType: UpdateSystemModelsPackageTypeSchema.exactOptional(),
    SubscriptionType: z
      .enum(['Required', 'IncludeByDefault', 'ExcludeByDefault'])
      .meta({ description: 'The type of subscription supported.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.AvailableSubscription' })

export type UpdateSystemModelsAvailableSubscription = z.infer<
  typeof UpdateSystemModelsAvailableSubscriptionSchema
>

export const UpdateSystemModelsUpdateGroupSchema = z
  .object({
    Description: z.string().meta({ description: 'The description of the update group' }),
    ID: z.string().exactOptional(),
    InventoryFrequency: z
      .int32()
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
        description: 'Optional. The StringID used to localize the description of the update group',
      })
      .exactOptional(),
    LocalizedName: z
      .string()
      .meta({ description: 'Optional. The StringID used to localize the name of the update group' })
      .exactOptional(),
    Priority: z
      .int32()
      .min(1)
      .max(100)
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
  })
  .meta({ ref: 'UpdateSystem.Models.UpdateGroup' })

export type UpdateSystemModelsUpdateGroup = z.infer<typeof UpdateSystemModelsUpdateGroupSchema>

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = z
  .object({
    AvailableSubscriptions: z
      .array(UpdateSystemModelsAvailableSubscriptionSchema)
      .meta({ description: 'The available subscriptions for this update group.' })
      .exactOptional(),
    UpdateGroup: UpdateSystemModelsUpdateGroupSchema.exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.AvailableUpdateGroupSubscription' })

export type UpdateSystemModelsAvailableUpdateGroupSubscription = z.infer<
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = z
  .object({
    Entities: z
      .array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.AvailableUpdateGroupSubscription_' })

export type APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription = z.infer<
  typeof APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const UpdateSystemModelsBundleSchema = z
  .object({
    Active: z
      .boolean()
      .meta({
        description:
          'Default Value: false. During the creation of the Bundle, this field must be false.',
      })
      .exactOptional(),
    BundleID: z.string().meta({ description: 'Read-Only.' }).exactOptional(),
    BundleNumber: z.int32().meta({ description: 'The bundle number' }),
    Description: z.string().meta({ description: 'The Bundle description.' }),
    UpdateGroupID: z.string().meta({ description: 'The update group this bundle belongs to.' }),
  })
  .meta({ ref: 'UpdateSystem.Models.Bundle' })

export type UpdateSystemModelsBundle = z.infer<typeof UpdateSystemModelsBundleSchema>

export const APIPagedResponseUpdateSystemModelsBundleSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsBundleSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.Bundle_' })

export type APIPagedResponseUpdateSystemModelsBundle = z.infer<
  typeof APIPagedResponseUpdateSystemModelsBundleSchema
>

export const UpdateSystemModelsClientStatusSchema = z
  .object({
    ClientID: z.string().meta({ description: 'The Client ID' }).exactOptional(),
    LastCheckin: z.iso
      .datetime({ offset: true })
      .meta({ description: "The time of the client's last check-in" })
      .exactOptional(),
    MinutesElapsed: z
      .int32()
      .meta({ description: 'The number of minutes that have passed since the last check-in' })
      .exactOptional(),
    ReportResult: z
      .string()
      .meta({ description: "The result for the client included in the UpdateGroup's report" })
      .exactOptional(),
    ReportResultIsValid: z
      .boolean()
      .meta({
        description:
          'True if the result for the client matches what is expected for the UpdateGroup',
      })
      .exactOptional(),
    ReportValue: z
      .string()
      .meta({ description: "The value for the client included in the UpdateGroup's report" })
      .exactOptional(),
    Tag: z.string().meta({ description: 'A descriptive name for the client' }).exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.ClientStatus' })

export type UpdateSystemModelsClientStatus = z.infer<typeof UpdateSystemModelsClientStatusSchema>

export const UpdateSystemModelsPagedClientStatusMetadataSchema = z
  .object({
    Limit: z
      .int32()
      .meta({
        description: 'The number of entities this paged response is limited to.',
        readOnly: true,
      }),
    Offset: z
      .int32()
      .meta({ description: 'The number of entities prior to this page of items.', readOnly: true }),
    ReportResultExpected: z
      .string()
      .meta({ description: 'The label for data contained in ClientStatus.ReportResults' }),
    ReportResultLabel: z
      .string()
      .meta({ description: 'The label for data contained in ClientStatus.ReportResults' }),
    ReportValueLabel: z
      .string()
      .meta({ description: 'The label for data contained in ClientStatus.ReportValue' }),
    TotalCount: z
      .int32()
      .meta({ description: 'The total number of entities matching the request.', readOnly: true }),
  })
  .meta({ ref: 'UpdateSystem.Models.PagedClientStatusMetadata' })

export type UpdateSystemModelsPagedClientStatusMetadata = z.infer<
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema
>

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  z
    .object({
      Entities: z.array(UpdateSystemModelsClientStatusSchema).meta({ readOnly: true }),
      Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
    })
    .meta({
      description: 'A response containing a page of results and metadata concerning the results',
    })
    .meta({
      ref: 'API.PagedResponse_UpdateSystem.Models.ClientStatus_UpdateSystem.Models.PagedClientStatusMetadata_',
    })

export type APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata =
  z.infer<
    typeof APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema
  >

export const UpdateSystemModelsClientSchema = z
  .object({
    ClientID: z.string().meta({ description: 'Read Only. The id of the client' }).exactOptional(),
    LastCheckin: z.iso
      .datetime({ offset: true })
      .meta({ description: "Read Only. The time of the client's last checkin with the server." })
      .exactOptional(),
    Tag: z
      .string()
      .meta({ description: 'A description of the client that can be used for easy reference' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.Client' })

export type UpdateSystemModelsClient = z.infer<typeof UpdateSystemModelsClientSchema>

export const APIPagedResponseUpdateSystemModelsClientSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsClientSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.Client_' })

export type APIPagedResponseUpdateSystemModelsClient = z.infer<
  typeof APIPagedResponseUpdateSystemModelsClientSchema
>

export const UpdateSystemModelsPackageStatusSchema = z
  .object({
    ClientID: z.string().meta({ description: 'The id of the client' }).exactOptional(),
    ClientKey: z.string().meta({ description: "The client's tag" }).exactOptional(),
    DownloadTime: z
      .string()
      .meta({ description: 'The amount of time spent downloading' })
      .exactOptional(),
    Downloaded: z.string().meta({ description: 'The number of bytes downloaded' }).exactOptional(),
    InstallCompleted: z
      .string()
      .meta({ description: 'The time the package completed' })
      .exactOptional(),
    InstallResult: z.string().meta({ description: 'The package result' }).exactOptional(),
    InstallStarted: z
      .string()
      .meta({ description: 'The time the package was started' })
      .exactOptional(),
    InstallTime: z
      .string()
      .meta({ description: 'The amount of time required to run the package' })
      .exactOptional(),
    Percentage: z
      .string()
      .meta({ description: 'The download completion percentage' })
      .exactOptional(),
    Size: z.string().meta({ description: 'The total size of the package' }).exactOptional(),
    Timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the status was last updated' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.PackageStatus' })

export type UpdateSystemModelsPackageStatus = z.infer<typeof UpdateSystemModelsPackageStatusSchema>

export const UpdateSystemModelsPackageStatusSummarySchema = z
  .object({
    AverageDownloadTime: z
      .string()
      .meta({ description: 'The average time required to complete the download' })
      .exactOptional(),
    AverageInstallTime: z
      .string()
      .meta({ description: 'The average time required to complete the install' })
      .exactOptional(),
    Downloaded: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of clients that have completed the download' })
      .exactOptional(),
    Error: z.int32().meta({ description: 'The result of the install' }).exactOptional(),
    Installed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of clients that have completed the install' })
      .exactOptional(),
    Package: z.string().meta({ description: 'The name of the package' }).exactOptional(),
    PackageID: z.string().meta({ description: 'The ID of the package' }).exactOptional(),
    PackageStatusItems: z
      .array(UpdateSystemModelsPackageStatusSchema)
      .meta({ description: 'The individual package status items' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.PackageStatusSummary' })

export type UpdateSystemModelsPackageStatusSummary = z.infer<
  typeof UpdateSystemModelsPackageStatusSummarySchema
>

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = z
  .object({
    Entities: z.array(UpdateSystemModelsPackageStatusSummarySchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageStatusSummary_' })

export type APIPagedResponseUpdateSystemModelsPackageStatusSummary = z.infer<
  typeof APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema
>

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = z
  .object({
    BundleID: z.string().meta({ description: 'The bundle to include the package in.' }),
    PackageTypeID: z
      .string()
      .meta({ description: 'The package type id of the package to include' }),
    PackageVersion: z
      .int32()
      .meta({ description: 'The package version of the package to include' }),
    Priority: z
      .int32()
      .min(1)
      .max(100)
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
  })
  .meta({ ref: 'UpdateSystem.Models.PackageTypeIDtoBundle' })

export type UpdateSystemModelsPackageTypeIDtoBundle = z.infer<
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsPackageTypeIDtoBundleSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageTypeIDtoBundle_' })

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle = z.infer<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsPackageTypeSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageType_' })

export type APIPagedResponseUpdateSystemModelsPackageType = z.infer<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsPackageSchema = z
  .object({
    Autorun: z
      .boolean()
      .meta({
        description: 'Value is true if package should run automatically. Default value is false.',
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
      .int32()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
      })
      .exactOptional(),
    ReleaseDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the package was released' }),
    Released: z
      .boolean()
      .meta({ description: 'True if the package is released.  Default value is False.' })
      .exactOptional(),
    RemoveOnSuccess: z
      .boolean()
      .meta({
        description:
          'True to remove the package after successful execution.  Default value is False.',
      })
      .exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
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
    Version: z.int32().min(1).max(2147483647).meta({ description: 'The version.' }),
  })
  .meta({ ref: 'UpdateSystem.Models.Package' })

export type UpdateSystemModelsPackage = z.infer<typeof UpdateSystemModelsPackageSchema>

export const APIPagedResponseUpdateSystemModelsPackageSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsPackageSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.Package_' })

export type APIPagedResponseUpdateSystemModelsPackage = z.infer<
  typeof APIPagedResponseUpdateSystemModelsPackageSchema
>

export const UpdateSystemModelsPriorityPackageSchema = z
  .object({
    Autorun: z
      .boolean()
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
      .int32()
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
      .boolean()
      .meta({ description: 'Read Only. From the package specified by package ID.' })
      .exactOptional(),
    RemoveOnSuccess: z
      .boolean()
      .meta({ description: 'Read Only. From the package specified by package ID.' })
      .exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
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
      .int32()
      .meta({ description: 'Read Only. From the package specified by package ID.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.PriorityPackage' })

export type UpdateSystemModelsPriorityPackage = z.infer<
  typeof UpdateSystemModelsPriorityPackageSchema
>

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsPriorityPackageSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.PriorityPackage_' })

export type APIPagedResponseUpdateSystemModelsPriorityPackage = z.infer<
  typeof APIPagedResponseUpdateSystemModelsPriorityPackageSchema
>

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = z
  .object({
    Active: z
      .boolean()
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
  })
  .meta({ ref: 'UpdateSystem.Models.UpdateGroupClientRelationship' })

export type UpdateSystemModelsUpdateGroupClientRelationship = z.infer<
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = z
  .object({
    Entities: z
      .array(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
      .meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupClientRelationship_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship = z.infer<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = z
  .object({
    ClientID: z.string().meta({ description: 'The ClientID.' }),
    Include: z
      .boolean()
      .meta({ description: 'True to receive content of type indicated by PackageTypeID.' }),
    PackageTypeID: z
      .string()
      .meta({ description: 'The PackageType to set subscription status for' }),
    UpdateGroupID: z
      .string()
      .meta({ description: 'The Update Group this subscription is relevant for.' }),
    UpdateGroupSubscriptionID: z
      .int32()
      .meta({
        description:
          'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.UpdateGroupSubscription' })

export type UpdateSystemModelsUpdateGroupSubscription = z.infer<
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupSubscription_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription = z.infer<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = z
  .object({
    Entities: z.array(UpdateSystemModelsUpdateGroupSchema).meta({ readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  })
  .meta({
    description: 'A response containing a page of results and metadata concerning the results',
  })
  .meta({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroup_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroup = z.infer<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema
>

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = z
  .object({
    ExpirationDate: z.iso.datetime({ offset: true }).exactOptional(),
    IsValid: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthorizationCodes.Shared.Models.CodeValidationModel' })

export type AuthorizationCodesSharedModelsCodeValidationModel = z.infer<
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema
>

export const BuildSystemSharedInterfacesIParameterValueSchema = z
  .object({
    Direction: z
      .enum(['Input', 'Output'])
      .meta({
        description:
          'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Gets or sets the name of the parameter.' })
      .exactOptional(),
    Value: z
      .string()
      .meta({ description: 'Gets or sets the value of the parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Declares members that must be implemented by parameter value objects.' })
  .meta({ ref: 'BuildSystem.Shared.Interfaces.IParameterValue' })

export type BuildSystemSharedInterfacesIParameterValue = z.infer<
  typeof BuildSystemSharedInterfacesIParameterValueSchema
>

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = z
  .object({
    CurrentStep: z
      .int32()
      .meta({
        description: 'Gets or sets the number of the step the activity is currently running.',
      })
      .exactOptional(),
    Status: z
      .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
      .meta({ description: 'Gets or sets the status of the activity run.' })
      .exactOptional(),
    StepProgress: z
      .int32()
      .meta({
        description: 'Gets or sets a measurement of the current progress of the current step.',
      })
      .exactOptional(),
    StepStatus: z
      .string()
      .meta({
        description:
          'Gets or sets a description of the current status of the currently \r\n            running step.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
  })
  .meta({ ref: 'BuildSystem.Shared.Interfaces.IActivityRunStatus' })

export type BuildSystemSharedInterfacesIActivityRunStatus = z.infer<
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema
>

export const BuildSystemSharedInterfacesIParameterMappingSchema = z
  .object({
    Name: z.string().meta({ description: 'name' }).exactOptional(),
    Source: z.string().meta({ description: 'Source' }).exactOptional(),
    SourceType: z
      .enum(['Constant', 'Variable'])
      .meta({ description: 'SourceType' })
      .exactOptional(),
  })
  .meta({ description: 'IParameterMapping' })
  .meta({ ref: 'BuildSystem.Shared.Interfaces.IParameterMapping' })

export type BuildSystemSharedInterfacesIParameterMapping = z.infer<
  typeof BuildSystemSharedInterfacesIParameterMappingSchema
>

export const BuildSystemSharedInterfacesIActivityStepSchema = z
  .object({
    ActivityID: z.int32().meta({ description: 'ActivityID' }).exactOptional(),
    ActivityStepID: z
      .int32()
      .meta({ description: 'ActivityStepID', readOnly: true })
      .exactOptional(),
    ImplementationID: z
      .string()
      .meta({ description: 'Implementation ID', readOnly: true })
      .exactOptional(),
    ParameterMappings: z
      .array(BuildSystemSharedInterfacesIParameterMappingSchema)
      .meta({ description: 'ParameterMappings' })
      .exactOptional(),
    RunOrder: z.int32().meta({ description: 'run order' }).exactOptional(),
    StepID: z.int32().meta({ description: 'step id' }).exactOptional(),
    StepName: z.string().meta({ description: 'steo name', readOnly: true }).exactOptional(),
    UseConfig: z.string().meta({ description: 'UseConfig' }).exactOptional(),
  })
  .meta({ description: 'IActivityStep' })
  .meta({ ref: 'BuildSystem.Shared.Interfaces.IActivityStep' })

export type BuildSystemSharedInterfacesIActivityStep = z.infer<
  typeof BuildSystemSharedInterfacesIActivityStepSchema
>

export const BuildSystemSharedInterfacesIActivityRunSchema = z
  .object({
    ActivityRunID: z.int32().meta({ description: 'ActivityRunID', readOnly: true }).exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'EndDate', readOnly: true })
      .exactOptional(),
    JobActivityID: z.int32().meta({ description: 'JobActivityID', readOnly: true }).exactOptional(),
    JobRunID: z.int32().meta({ description: 'JobRunID', readOnly: true }).exactOptional(),
    Parameters: z
      .array(BuildSystemSharedInterfacesIParameterValueSchema)
      .meta({ description: 'Parameters' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'StartDate', readOnly: true })
      .exactOptional(),
    Status: BuildSystemSharedInterfacesIActivityRunStatusSchema.exactOptional(),
    Steps: z
      .array(BuildSystemSharedInterfacesIActivityStepSchema)
      .meta({ description: 'Steps', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'IActivityRun' })
  .meta({ ref: 'BuildSystem.Shared.Interfaces.IActivityRun' })

export type BuildSystemSharedInterfacesIActivityRun = z.infer<
  typeof BuildSystemSharedInterfacesIActivityRunSchema
>

export const BuildSystemSharedInterfacesIJobRunSchema = z
  .object({
    ActivityRuns: z
      .array(BuildSystemSharedInterfacesIActivityRunSchema)
      .meta({ description: 'ActivityRuns' })
      .exactOptional(),
    EndDate: z.iso.datetime({ offset: true }).meta({ description: 'end date' }).exactOptional(),
    JobID: z.int32().meta({ description: 'job id' }).exactOptional(),
    JobRunID: z.int32().meta({ description: 'JobRunID', readOnly: true }).exactOptional(),
    Parameters: z
      .array(BuildSystemSharedInterfacesIParameterValueSchema)
      .meta({ description: 'Parameters', readOnly: true })
      .exactOptional(),
    StartDate: z.iso.datetime({ offset: true }).meta({ description: 'Start Date' }).exactOptional(),
    Status: z
      .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
      .meta({ description: 'status' })
      .exactOptional(),
  })
  .meta({ description: 'interface of JobRun' })
  .meta({ ref: 'BuildSystem.Shared.Interfaces.IJobRun' })

export type BuildSystemSharedInterfacesIJobRun = z.infer<
  typeof BuildSystemSharedInterfacesIJobRunSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = z
  .object({
    AttributeTemplate: z
      .string()
      .meta({
        description:
          'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
      })
      .exactOptional(),
    BuildDefinitionID: z
      .int32()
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
    Description: z.string().meta({ description: 'A description for the Content Submission Type' }),
    Enabled: z
      .boolean()
      .meta({ description: 'Indicates whether this submission type is available to be used' })
      .exactOptional(),
    ID: z.int32().meta({ description: 'The ID of the Content Submission Type' }).exactOptional(),
    InventoryPackageID: z
      .string()
      .meta({
        description:
          'The ID of the Inventory Package from which to read the version of the package installed.',
      })
      .exactOptional(),
    JobID: z
      .int32()
      .meta({
        description:
          "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'The Name of the Content Submission Type' }),
    ReleaseNotesDescription: z
      .string()
      .meta({
        description: 'A description of how release notes for this Content Submission Type are used',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type of content available for submission' })
  .meta({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionType' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType = z.infer<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema
>

export const DealerDBModelsEDTLiteRegistrationSchema = z
  .object({
    DealerCode: z
      .string()
      .meta({ description: 'The dealer code with which the EDT Lite was created.' })
      .exactOptional(),
    ExpirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date at which the content of the EDT Lite expires.' }),
    InstanceID: z.string().meta({ description: 'The identifier for the EDT Lite.' }),
    VoucherCode: z
      .string()
      .meta({ description: 'The voucher code with which the EDT Lite was created.' }),
  })
  .meta({ description: 'Registration for an EDT Lite' })
  .meta({ ref: 'DealerDB.Models.EDTLiteRegistration' })

export type DealerDBModelsEDTLiteRegistration = z.infer<
  typeof DealerDBModelsEDTLiteRegistrationSchema
>

export const DealerDBModelsLicenseActivationSchema = z
  .object({
    Key: z
      .string()
      .meta({
        description:
          'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
      })
      .exactOptional(),
    LicenseData: z
      .string()
      .meta({ description: 'The license data in base64 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'DealerDB.Models.LicenseActivation' })

export type DealerDBModelsLicenseActivation = z.infer<typeof DealerDBModelsLicenseActivationSchema>

export const DealerDBModelsLicenseActivationConfirmSchema = z
  .object({ LicenseVersion: z.string().meta({ description: 'The license version to confirm' }) })
  .meta({ ref: 'DealerDB.Models.LicenseActivationConfirm' })

export type DealerDBModelsLicenseActivationConfirm = z.infer<
  typeof DealerDBModelsLicenseActivationConfirmSchema
>

export const DealerDBModelsLicenseActivationCreateSchema = z
  .object({
    DealerCode: z
      .string()
      .meta({ description: 'The Dealer Code of the dealer activating the license' }),
    LicenseActivationType: z
      .enum(['EDT', 'EDTLite'])
      .meta({ description: 'The type of license to create (e.g. EDT, EDT Lite)' })
      .exactOptional(),
    PostalCode: z.string().meta({ description: "The dealer's postal code (zip code)" }),
    SystemInfo: z.string().meta({ description: 'Information about  the system being activated' }),
    VoucherCode: z.string().meta({ description: 'The Voucher Code to use for activation' }),
  })
  .meta({ ref: 'DealerDB.Models.LicenseActivationCreate' })

export type DealerDBModelsLicenseActivationCreate = z.infer<
  typeof DealerDBModelsLicenseActivationCreateSchema
>

export const DealerDBModelsLicenseActivationUpdateSchema = z
  .object({
    LicenseVersion: z.string().meta({ description: 'The license version to update' }),
    SystemInfo: z
      .string()
      .meta({ description: 'Information about  the system being activated' })
      .exactOptional(),
  })
  .meta({ ref: 'DealerDB.Models.LicenseActivationUpdate' })

export type DealerDBModelsLicenseActivationUpdate = z.infer<
  typeof DealerDBModelsLicenseActivationUpdateSchema
>

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = z
  .object({
    LanguageIDs: z
      .array(z.int32())
      .meta({
        description:
          'The IDs of languages for which translaions in this translation set have been requested',
      })
      .exactOptional(),
    StringCount: z
      .int32()
      .meta({
        description: 'The count of unique string definitions contained in this translation set',
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a translation set' })
  .meta({ ref: 'GlobalResources.Shared.Models.TranslationSetStatistics' })

export type GlobalResourcesSharedModelsTranslationSetStatistics = z.infer<
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema
>

export const SystemObjectSchema = z.object({}).meta({ ref: 'System.Object' })

export type SystemObject = z.infer<typeof SystemObjectSchema>

export const UpdateSystemModelsAttributeValueSchema = z
  .object({
    Key: z.string().meta({ description: 'The attribute name' }),
    TimeStamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read Only. The timestamp.' })
      .exactOptional(),
    Value: z.string().meta({ description: 'The value' }).exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.AttributeValue' })

export type UpdateSystemModelsAttributeValue = z.infer<
  typeof UpdateSystemModelsAttributeValueSchema
>

export const UpdateSystemModelsCategorySchema = z
  .object({
    Values: z.array(UpdateSystemModelsAttributeValueSchema).exactOptional(),
    category: z.string().meta({ description: 'The category name' }),
  })
  .meta({ ref: 'UpdateSystem.Models.Category' })

export type UpdateSystemModelsCategory = z.infer<typeof UpdateSystemModelsCategorySchema>

export const UpdateSystemModelsCheckinResultSchema = z
  .object({
    Packages: z
      .array(UpdateSystemModelsPackageSchema)
      .meta({ description: 'The packages for the client to run.' })
      .exactOptional(),
    RemovePackages: z
      .array(z.string())
      .meta({ description: 'The package ids for the client to remove.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.CheckinResult' })

export type UpdateSystemModelsCheckinResult = z.infer<typeof UpdateSystemModelsCheckinResultSchema>

export const UpdateSystemModelsPackageReportSchema = z
  .object({
    Categories: z
      .array(UpdateSystemModelsCategorySchema)
      .meta({ description: "The package report's categories." })
      .exactOptional(),
    PackageDescription: z
      .string()
      .meta({ description: 'Read Only. The package description' })
      .exactOptional(),
    PackageID: z.string().meta({ description: 'The PackageID.' }).exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.PackageReport' })

export type UpdateSystemModelsPackageReport = z.infer<typeof UpdateSystemModelsPackageReportSchema>

export const UpdateSystemModelsClientInfoSchema = z
  .object({
    ClientID: z.string().meta({ description: 'The id of the client' }).exactOptional(),
    Package: z
      .array(UpdateSystemModelsPackageReportSchema)
      .meta({ description: 'The packages' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.ClientInfo' })

export type UpdateSystemModelsClientInfo = z.infer<typeof UpdateSystemModelsClientInfoSchema>

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = z
  .object({
    BundleNumber: z.int32().exactOptional(),
    ClientCount: z.int32().exactOptional(),
    ReleaseName: z.string().exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.UpdateMetricsData.ActiveVersionByClientRecord' })

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord = z.infer<
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = z
  .object({ ClientCount: z.int32().exactOptional(), State: z.string().exactOptional() })
  .meta({ ref: 'UpdateSystem.Models.UpdateMetricsData.CurrentStateByClientRecord' })

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord = z.infer<
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = z
  .object({
    ClientCount: z.int32().exactOptional(),
    ErrorCode: z.string().exactOptional(),
    LongDescription: z.string().exactOptional(),
    ShortDescription: z.string().exactOptional(),
  })
  .meta({ ref: 'UpdateSystem.Models.UpdateMetricsData.PackageErrorsRecord' })

export type UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord = z.infer<
  typeof UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataSchema = z
  .object({
    ActiveVersion: z
      .string()
      .meta({ description: 'Active version (bundle number) of update type.' })
      .exactOptional(),
    ActiveVersionByClient: z
      .array(UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema)
      .meta({ description: 'Generic collection that is of type ActiveVersionByClientRecord' })
      .exactOptional(),
    CurrentStateByClient: z
      .array(UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema)
      .meta({ description: 'Generic collection that is of type CurrentStateByClientRecord' })
      .exactOptional(),
    CutOffDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date that has been configured to only show the most recent clients with a cut off date. (Ex. year from current date)',
      })
      .exactOptional(),
    DataRefreshed: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Data was refreshed at this time.' })
      .exactOptional(),
    FilteredClientCount: z
      .int32()
      .meta({
        description:
          'Sum of clients represented\r\n            Filtered by updateType and lastCheckedInDate',
      })
      .exactOptional(),
    PackageErrors: z
      .array(UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema)
      .meta({ description: 'Generic collection that is of type PackageErrorsRecord' })
      .exactOptional(),
    TotalClientCount: z
      .int32()
      .meta({ description: 'Total clients we have ever serviced' })
      .exactOptional(),
  })
  .meta({ description: 'Model that retrieves the data for UpdateMetrics' })
  .meta({ ref: 'UpdateSystem.Models.UpdateMetricsData' })

export type UpdateSystemModelsUpdateMetricsData = z.infer<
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
        z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      ),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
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
      schema: resolver(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'application/xml': {
      schema: resolver(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'text/json': {
      schema: resolver(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
    },
    'text/xml': {
      schema: resolver(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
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
      schema: resolver(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    },
    'application/xml': {
      schema: resolver(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
    },
    'text/json': { schema: resolver(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)) },
    'text/xml': { schema: resolver(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema)) },
  },
  required: true,
}
