import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AGCOPowerServicesModelsECUSchema = type({
  'ActivationCode?': type('string').describe(
    'The code used to activate the ECU. May not be modified. Returned only on activation.',
  ),
  'DamagedDescription?': type('string')
    .and(/^[a-zA-Z0-9]{0,4096}$/)
    .describe('A description why the ECU cannot be deactivated.'),
  EngineSerialNumber: type('string')
    .and(/(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/)
    .describe('The serial number of the ECU’s engine'),
  'ReplacesECUSerialNumber?': type('string')
    .and(/^0?\d{23}$/)
    .describe(
      'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
    ),
  SerialNumber: type('string')
    .and(/^0?\d{23}$/)
    .describe('The serial number of the ECU'),
  State: type("'Active' | 'Inactive' | 'Damaged'").describe('The state of the ECU'),
})
  .describe('An AGCO Power ECU')
  .configure({ ref: 'AGCOPowerServices.Models.ECU' })

export type AGCOPowerServicesModelsECU = typeof AGCOPowerServicesModelsECUSchema.infer

export const AGCOPowerServicesModelsProductionDataSchema = type({
  DataType: type('string').describe(
    "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
  ),
  DataValues: type('string').describe('Raw values of the calibration data'),
})
  .describe('Production data for an AGCO Power engine.')
  .configure({ ref: 'AGCOPowerServices.Models.ProductionData' })

export type AGCOPowerServicesModelsProductionData =
  typeof AGCOPowerServicesModelsProductionDataSchema.infer

export const AGCOPowerServicesModelsUserStatusSchema = type({
  DealerCode: type('string').describe('The dealer code of the voucher'),
  'State?': type("'Active' | 'Inactive' | 'None'").describe('The state of the voucher'),
  VoucherCode: type('string').describe('The voucher code'),
})
  .describe('Status of a voucher in the AGCO Power system')
  .configure({ ref: 'AGCOPowerServices.Models.UserStatus' })

export type AGCOPowerServicesModelsUserStatus = typeof AGCOPowerServicesModelsUserStatusSchema.infer

export const AuthorizationCodesSharedModelsDataFieldSchema = type({
  'DigitsPrecision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
  ),
  'MaxExponent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
  ),
  'MaxValue?': type('number').describe(
    "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
  ),
  'MinExponent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
  ),
  'MinValue?': type('number').describe(
    "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
  ),
  Name: type('string').describe('The name of the field.'),
  'ScaleFactor?': type('number').describe(
    "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
  ),
  'Signed?': type('boolean').describe(
    "Indicates whether this value is signed. Required only by the 'Float' data type.",
  ),
  Type: type("'Boolean' | 'Decimal' | 'Float' | 'VariableLengthByteArray'").describe(
    'The type of this data field.',
  ),
}).configure({ ref: 'AuthorizationCodes.Shared.Models.DataField' })

export type AuthorizationCodesSharedModelsDataField =
  typeof AuthorizationCodesSharedModelsDataFieldSchema.infer

export const AuthorizationCodesSharedModelsValidationFieldSchema = type({
  Name: type('string').describe('The name of the field.'),
  Type: type(
    "'Boolean' | 'Float' | 'Int' | 'StringCaseInsensitive' | 'StringCaseSensitive'",
  ).describe('The type for this validation field.'),
}).configure({ ref: 'AuthorizationCodes.Shared.Models.ValidationField' })

export type AuthorizationCodesSharedModelsValidationField =
  typeof AuthorizationCodesSharedModelsValidationFieldSchema.infer

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = type({
  'AuthorizationID?': type('string').describe('The value used for securing codes generated.'),
  'CreatedByUserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user that created this definition. Read only.',
  ),
  'CreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when this definition was created. Read only.'),
  'DataFields?': type(AuthorizationCodesSharedModelsDataFieldSchema)
    .array()
    .describe(
      'The defined fields to include in authorization codes generated from this definition. May not be updated.',
    ),
  'DeletedByUserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user that deleted this definition. Read only.',
  ),
  'DeletedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when this definition was deleted. Read only.'),
  'Description?': type('string').describe('A description of this definition. May not be updated.'),
  'DurationAccuracy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
  ),
  'DurationAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
  ),
  'DurationUnits?': type("'Weeks' | 'Days' | 'Hours' | 'Minutes'").describe(
    "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
  ),
  'HashLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
  ),
  'ID?': type('string').describe('The ID of the authorization code definition. Read only.'),
  'IsDeleted?': type('boolean').describe(
    'Indicates whether this definition is enabled. True if generating codes is disabled.',
  ),
  Name: type('string').describe(
    'The name of the authorization code definition. May not be updated.',
  ),
  'RandomLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
  ),
  'ValidationFields?': type(AuthorizationCodesSharedModelsValidationFieldSchema)
    .array()
    .describe(
      'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
    ),
})
  .describe('Represents the model used to define how a type of authorization code is generated.')
  .configure({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition' })

export type AuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  typeof AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema.infer

export const APIPagedResponseMetadataSchema = type({
  Limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entities this paged response is limited to.',
  ),
  Offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entities prior to this page of items.',
  ),
  TotalCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of entities matching the request.',
  ),
})
  .describe('Metadata for the paged response')
  .configure({ ref: 'API.PagedResponseMetadata' })

export type APIPagedResponseMetadata = typeof APIPagedResponseMetadataSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  type({
    'Entities?': type(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema).array(),
    'Metadata?': APIPagedResponseMetadataSchema,
  }).configure({
    ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition_',
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema.infer

export const AuthorizationCodesSharedModelsParameterSchema = type({
  Name: type('string').describe('The name of the parameter. May not be updated.'),
  Value: type('string').describe('The value of the parameter. May not be updated.'),
})
  .describe('A parameter used to create an authorization code.')
  .configure({ ref: 'AuthorizationCodes.Shared.Models.Parameter' })

export type AuthorizationCodesSharedModelsParameter =
  typeof AuthorizationCodesSharedModelsParameterSchema.infer

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = type({
  'Code?': type('string').describe('The code to enter to unlock a feature. Read only.'),
  'CreatedByUserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user that created this authorization code. Read only.',
  ),
  'CreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when this code was created. Read only.'),
  'DataParameters?': type(AuthorizationCodesSharedModelsParameterSchema)
    .array()
    .describe(
      'The parameters and values contained as data in this authorization code. May not be updated.',
    ),
  'DefinitionID?': type('string').describe(
    'The id of the definition for this authorization code. May not be updated.',
  ),
  'DeletedByUserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user that deleted this authorization code. Read only.',
  ),
  'DeletedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when this authorization code was deleted. Read only.'),
  'EffectiveDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date at which this code should begin being valid. Optional. Set on create only.'),
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier for the authorization code. Read only.',
  ),
  'IsDeleted?': type('boolean').describe('Indicates whether this code is deleted.'),
  'ValidationParameters?': type(AuthorizationCodesSharedModelsParameterSchema)
    .array()
    .describe(
      'The parameters and values used to validate this authorization code. May not be updated.',
    ),
})
  .describe(
    'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
  )
  .configure({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCode' })

export type AuthorizationCodesSharedModelsAuthorizationCode =
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = type({
  'Entities?': type(AuthorizationCodesSharedModelsAuthorizationCodeSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCode_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema.infer

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = type({
  AuthorizationCodeID: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('AuthorizationCode ID that the contact information ties into.'),
  'Code?': type('string').describe('The authorization code. Read Only.'),
  Contact: type('string').describe(
    'Name of contact requesting an authorization code. Minimum length of 3 characters.',
  ),
  'CreatedBy?': type('string').describe('The name of the user that created this code. Read Only.'),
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
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of authorizationContactInformation',
  ),
  'Notes?': type('string').describe('Optional notes used for internal use.'),
  Phone: type('string').describe('Phone number of contact.'),
}).configure({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationContactInformation' })

export type AuthorizationCodesSharedModelsAuthorizationContactInformation =
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  type({
    'Entities?': type(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema).array(),
    'Metadata?': APIPagedResponseMetadataSchema,
  }).configure({
    ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationContactInformation_',
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema.infer

export const AuthorizationCodesSharedModelsCategorySchema = type({
  'Description?': type('string').describe('A description of the Category.'),
  'ID?': type('string').describe('The ID of the Category.'),
  'Name?': type('string').describe('The Name of the Category.'),
})
  .describe('A category for Authorization Code Definitions')
  .configure({ ref: 'AuthorizationCodes.Shared.Models.Category' })

export type AuthorizationCodesSharedModelsCategory =
  typeof AuthorizationCodesSharedModelsCategorySchema.infer

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = type({
  'Email?': 'string',
  'Name?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Username?': 'string',
}).configure({ ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeUser' })

export type AuthorizationCodesSharedModelsAuthorizationCodeUser =
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema.infer

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = type({
  'Categories?': type(AuthorizationCodesSharedModelsCategorySchema).array(),
  'User?': AuthorizationCodesSharedModelsAuthorizationCodeUserSchema,
}).configure({ ref: 'AuthorizationCodes.Shared.Models.CategoryUserReport' })

export type AuthorizationCodesSharedModelsCategoryUserReport =
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = type({
  'Entities?': type(AuthorizationCodesSharedModelsCategoryUserReportSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.CategoryUserReport_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = type({
  'Entities?': type(AuthorizationCodesSharedModelsCategorySchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.Category_' })

export type APIIPagedResponseAuthorizationCodesSharedModelsCategory =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema.infer

export const GlobalResourcesSharedModelsFileDownloadSchema = type({
  CRC: type('string').describe(
    'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
  ),
  ContentType: type('string').describe('The type of file; sent as the content-type header.'),
  Description: type('string').describe('The description of the file.'),
  'Id?': type('string').describe('The Id of the file.'),
  IsPublic: type('boolean').describe(
    'Indicates whether this file is available to the public for download.',
  ),
  Name: type('string').describe('The name of the file when downloaded.'),
  Path: type('string').describe('The Path of the file.'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
    ),
  State: type("'Created' | 'Available' | 'Removed'").describe(
    "Indicates the state of this file. Must be 'Created' when created.",
  ),
})
  .describe('A language used for string translations.')
  .configure({ ref: 'GlobalResources.Shared.Models.FileDownload' })

export type GlobalResourcesSharedModelsFileDownload =
  typeof GlobalResourcesSharedModelsFileDownloadSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsFileDownloadSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.FileDownload_' })

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload =
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema.infer

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = type({
  'Id?': type('string').describe('The Id of the GlobalImage Categories.'),
  Name: type('string').describe('The name of the globalImage Catetory.'),
})
  .describe('An image category from the Global Image library.')
  .configure({ ref: 'GlobalResources.Shared.Models.GlobalImageCategory' })

export type GlobalResourcesSharedModelsGlobalImageCategory =
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = type({
  'Entities?': type(GlobalResourcesSharedModelsGlobalImageCategorySchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImageCategory_' })

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory =
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema.infer

export const GlobalResourcesSharedModelsGlobalImageSchema = type({
  CRC: type('string').describe('The Hash of the file (SHA256, HEX-encoded).'),
  'Categories?': type(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .array()
    .describe('The category of the file.'),
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of the file.'),
  Description: type('string').describe('The description of the file.'),
  Height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the file.',
  ),
  'Id?': type('string').describe('The Id of the GlobalImage Metadata.'),
  Name: type('string').describe('The name of the file when downloaded.'),
  'Publisher?': type('string').describe('The Publisher of the file.'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
    ),
  State: type("'Created' | 'Available' | 'Removed'").describe(
    "Indicates the state of this file. Must be 'Created' when created. Read Only.",
  ),
  ThumbnailCRC: type('string').describe('The Hash of the thumbnail file (SHA256, HEX-encoded).'),
  'ThumbnailSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
    ),
  Width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the file.',
  ),
})
  .describe('An image from the Global Image library.')
  .configure({ ref: 'GlobalResources.Shared.Models.GlobalImage' })

export type GlobalResourcesSharedModelsGlobalImage =
  typeof GlobalResourcesSharedModelsGlobalImageSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsGlobalImageSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImage_' })

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImage =
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema.infer

export const GlobalResourcesSharedModelsLanguageSchema = type({
  Description: type('string').describe(
    'The description of the language (e.g. “English – United States”).',
  ),
  'IsDeleted?': type('boolean').describe(
    'Indicates whether the API supports the language. Must be false when created. Read Only.',
  ),
  LocaleId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Locale Id of the language.',
  ),
})
  .describe('A language used for string translations.')
  .configure({ ref: 'GlobalResources.Shared.Models.Language' })

export type GlobalResourcesSharedModelsLanguage =
  typeof GlobalResourcesSharedModelsLanguageSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsLanguageSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.Language_' })

export type APIIPagedResponseGlobalResourcesSharedModelsLanguage =
  typeof APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema.infer

export const GlobalResourcesSharedModelsStringTranslationSchema = type({
  'AuthorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the user to last edit thie translation',
  ),
  'LanguageId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the language of the translation',
  ),
  'State?': type(
    "'Original' | 'Requested' | 'Processing' | 'Processed' | 'Validated' | 'Invalidated' | 'RequestPending' | 'CreatePending'",
  ).describe('The state of the translation'),
  'StringId?': type('string').describe('The id of the string that is translated'),
  StringValue: type('string').describe('The translated string'),
  'Timestamp?': type('string').describe(
    'A value indicating the last modification of this translation. Read Only.',
  ),
})
  .describe('A translation of a string in a specific language')
  .configure({ ref: 'GlobalResources.Shared.Models.StringTranslation' })

export type GlobalResourcesSharedModelsStringTranslation =
  typeof GlobalResourcesSharedModelsStringTranslationSchema.infer

export const GlobalResourcesSharedModelsStringDefinitionSchema = type({
  DescriptionForTranslator: type('string').describe(
    'The description of the string to be translated.',
  ),
  'DoNotTranslate?': type('boolean').describe(
    'True if the string should not be translated. False by default.',
  ),
  'Id?': type('string').describe('The identifier for the string. Read Only.'),
  'ParameterCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of parameters expected for the string.',
  ),
  'Timestamp?': type('string').describe(
    'A value indicating the last modification of this string. Read Only.',
  ),
  'Translations?': type(GlobalResourcesSharedModelsStringTranslationSchema)
    .array()
    .describe('Translations for the string.'),
})
  .describe('The definition of a string to be translated')
  .configure({ ref: 'GlobalResources.Shared.Models.StringDefinition' })

export type GlobalResourcesSharedModelsStringDefinition =
  typeof GlobalResourcesSharedModelsStringDefinitionSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsStringDefinitionSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringDefinition_' })

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition =
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsStringTranslationSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringTranslation_' })

export type APIIPagedResponseGlobalResourcesSharedModelsStringTranslation =
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema.infer

export const GlobalResourcesSharedModelsTranslationRequestSchema = type({
  'ApprovalUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user from which approval for the request is required',
  ),
  CCEmailAddresses: type('string[]').describe(
    'Additional email addresses to CC on emails pertaining to the request',
  ),
  ChargeToAccount: type('string').describe('The account to charge for the request'),
  Deadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
  ),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the request',
  ),
  LocaleIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Locale IDs to which these strings are requested to be translated'),
  Notes: type('string').describe('Additional notes or comments about the request'),
  'QuestionsUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user to which to address questions regarding the request',
  ),
  State: type("'NotSubmitted' | 'Submitted' | 'Cancelled' | 'Completed'").describe(
    'The state of the request',
  ),
  'SubmittedBy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the User that submitted the request',
  ),
  'TranslatorEmail?': type('string').describe('The email address for the translator'),
  'TranslatorName?': type('string').describe('The name of the translator'),
})
  .describe('A request to translate specified strings into specified locales')
  .configure({ ref: 'GlobalResources.Shared.Models.TranslationRequest' })

export type GlobalResourcesSharedModelsTranslationRequest =
  typeof GlobalResourcesSharedModelsTranslationRequestSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationRequestSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationRequest_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest =
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema.infer

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = type({
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of this attribute.',
  ),
  Name: type('string')
    .and(/[a-zA-Z0-9]+/)
    .describe('The name of this Attribute.'),
  'TranslationSetID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the translation set to which this attribute belongs.'),
  'Value?': type('string').describe('The value of this Attribute'),
})
  .describe('An attribute of a')
  .configure({ ref: 'GlobalResources.Shared.Models.TranslationSetAttribute' })

export type GlobalResourcesSharedModelsTranslationSetAttribute =
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetAttribute_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute =
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema.infer

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = type({
  'DescriptionForTranslator?': type('string').describe(
    'A description of the string to translate. This should contain context and parameter count.',
  ),
  'LanguageID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the language from which to translate the string',
  ),
  'StringID?': type('string').describe('The ID of the string to translate'),
  'StringValue?': type('string').describe('The string to translate'),
})
  .describe('Information needed to translate a string in a translation set')
  .configure({ ref: 'GlobalResources.Shared.Models.TranslationSetSourceString' })

export type GlobalResourcesSharedModelsTranslationSetSourceString =
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetSourceStringSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({
  ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetSourceString_',
})

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString =
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema.infer

export const GlobalResourcesSharedModelsTranslationSetStringSchema = type({
  LanguageID: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the language into which to translate the string',
  ),
  StringID: type('string').describe('The Id of the string translation that has been requested'),
  'StringValue?': type('string').describe('The string value returned from the translator'),
  TranslationSetId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the TranslationSet',
  ),
})
  .describe(
    'The resulting translation in a translation set.  is the  to which the string will be translated.',
  )
  .configure({ ref: 'GlobalResources.Shared.Models.TranslationSetString' })

export type GlobalResourcesSharedModelsTranslationSetString =
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetStringSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetString_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString =
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema.infer

export const GlobalResourcesSharedModelsTranslationSetSchema = type({
  'Attributes?': type(GlobalResourcesSharedModelsTranslationSetAttributeSchema)
    .array()
    .describe('Attributes of the Translation Set'),
  FileIDs: type('string[]').describe(
    'IDs for files related to this translation set. For example, the original and processed files',
  ),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the TranslationSet.',
  ),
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
  'TranslationRequestID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Read Only. The Id of the TranslationRequest which generated this translation set.'),
})
  .describe('A set of strings submitted for translation')
  .configure({ ref: 'GlobalResources.Shared.Models.TranslationSet' })

export type GlobalResourcesSharedModelsTranslationSet =
  typeof GlobalResourcesSharedModelsTranslationSetSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSet_' })

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet =
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema.infer

export const OASSupportSharedModelsTranslationKeySchema = type({
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier for the translationKey. Read Only.',
  ),
  KeyName: type('string').describe('The key name of the item. One example is tkODX_HWIKM14R01'),
  StringID: type('string').describe('Foreign key to StringDefinitionID'),
})
  .describe(
    'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
  )
  .configure({ ref: 'OASSupport.Shared.Models.TranslationKey' })

export type OASSupportSharedModelsTranslationKey =
  typeof OASSupportSharedModelsTranslationKeySchema.infer

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = type({
  'Entities?': type(OASSupportSharedModelsTranslationKeySchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
}).configure({ ref: 'API.IPagedResponse_OASSupport.Shared.Models.TranslationKey_' })

export type APIIPagedResponseOASSupportSharedModelsTranslationKey =
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema.infer

export const APIModelsApiErrorSchema = type({
  'DeveloperMessage?': 'string',
  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MoreInfo?': 'string',
  'UserMessage?': 'string',
}).configure({ ref: 'API.Models.ApiError' })

export type APIModelsApiError = typeof APIModelsApiErrorSchema.infer

export const APIModelsAuthenticatedUserSchema = type({
  'Email?': type('string').describe("The user's email address"),
  'MACId?': type('string').describe('The MAC identifier to use for API access'),
  'MACToken?': type('string').describe('The MAC token to use for API access'),
  'Name?': type('string').describe("The user's name"),
  'Token?': type('string').describe('The token to use for API access'),
  'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user ID',
  ),
  'Username?': type('string').describe('The username used for authentication'),
}).configure({ ref: 'API.Models.AuthenticatedUser' })

export type APIModelsAuthenticatedUser = typeof APIModelsAuthenticatedUserSchema.infer

export const APIModelsCredentialsSchema = type({
  'BearerAction?': type("'None' | 'Reset' | 'Disable'").describe(
    'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
  ),
  'MACAction?': type("'None' | 'Reset' | 'Disable'").describe(
    'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
  ),
  password: type('string').describe('A secret word or phrase that must be used to gain admission'),
  username: type('string').describe('A unique ID a user needs to login with'),
}).configure({ ref: 'API.Models.Credentials' })

export type APIModelsCredentials = typeof APIModelsCredentialsSchema.infer

export const APIModelsLogSchema = type({
  'ID?': 'string',
  'Message?': 'string',
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'API.Models.Log' })

export type APIModelsLog = typeof APIModelsLogSchema.infer

export const APIModelsNotificationSchema = type({
  'CC_Addresses?': 'string[]',
  IsBodyHtml: 'boolean',
  MessageBody: 'string',
  Subject: 'string',
  To_Addresses: 'string[]',
}).configure({ ref: 'API.Models.Notification' })

export type APIModelsNotification = typeof APIModelsNotificationSchema.infer

export const APIModelsPasswordResetSchema = type({
  NewPassword: type('string').describe('The new password'),
  Token: type('string').describe('The password reset token'),
}).configure({ ref: 'API.Models.PasswordReset' })

export type APIModelsPasswordReset = typeof APIModelsPasswordResetSchema.infer

export const APIModelsPasswordResetRequestSchema = type({
  ParameterName: type('string').describe(
    'The query string parameter name to use for supplying the password reset token',
  ),
  Url: type('string').describe('The URL to direct the user to reset the password.'),
  Username: type('string').describe('The username to reset the password for'),
}).configure({ ref: 'API.Models.PasswordResetRequest' })

export type APIModelsPasswordResetRequest = typeof APIModelsPasswordResetRequestSchema.infer

export const APIModelsPermissionSchema = type({
  'DataDescription?': type('string').describe(
    'Description of data to be provided with Role Authorization',
  ),
  DataRequired: type("'Yes' | 'No' | 'Optional'").describe(
    'Indicates if data is required or optional',
  ),
  'Description?': 'string',
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier of the permission.',
  ),
  Name: type('string').describe('The name of the permission.'),
}).configure({ ref: 'API.Models.Permission' })

export type APIModelsPermission = typeof APIModelsPermissionSchema.infer

export const APIModelsRoleSchema = type({
  Description: type('string').describe('Role description'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The role's identifier.",
  ),
  Name: type('string')
    .and(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
    .describe('The name of the role. Must be alpha-numeric strings separated by a period (.).'),
})
  .describe('Defines an API Role')
  .configure({ ref: 'API.Models.Role' })

export type APIModelsRole = typeof APIModelsRoleSchema.infer

export const APIModelsRolePermissionChangeSchema = type({
  Action: type("'Grant' | 'Revoke'").describe('The action to take.'),
  Permission: type('string').describe('The name of the permission to grant or revoke.'),
})
  .describe('Change to the Permissions that a Role is given.')
  .configure({ ref: 'API.Models.RolePermissionChange' })

export type APIModelsRolePermissionChange = typeof APIModelsRolePermissionChangeSchema.infer

export const APIModelsRoleUserChangeSchema = type({
  Action: type("'Grant' | 'Revoke'").describe('The action to take with the user'),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of the User',
  ),
}).configure({ ref: 'API.Models.RoleUserChange' })

export type APIModelsRoleUserChange = typeof APIModelsRoleUserChangeSchema.infer

export const APIModelsTokenOptionsSchema = type({
  'BearerAction?': type("'None' | 'Reset' | 'Disable'").describe(
    'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
  ),
  'MACAction?': type("'None' | 'Reset' | 'Disable'").describe(
    'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
  ),
}).configure({ ref: 'API.Models.TokenOptions' })

export type APIModelsTokenOptions = typeof APIModelsTokenOptionsSchema.infer

export const APIModelsUserSchema = type({
  'ChangePassword?': type('string').describe(
    "Never Returned.  When changing a user's password, this field must contain the new password.",
  ),
  'Email?': type('string').describe("The user's email address"),
  'Name?': type('string').describe("The user's name"),
  'Password?': type('string').describe(
    "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
  ),
  'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user ID',
  ),
  'Username?': type('string').describe('The username used for authentication'),
}).configure({ ref: 'API.Models.User' })

export type APIModelsUser = typeof APIModelsUserSchema.infer

export const APIModelsUserEffectivePermissionSchema = type({
  'PermissionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PermissionName?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'API.Models.UserEffectivePermission' })

export type APIModelsUserEffectivePermission = typeof APIModelsUserEffectivePermissionSchema.infer

export const APIModelsUserRoleChangeSchema = type({
  Action: type("'Grant' | 'Revoke'").describe('The action to take with the role'),
  Name: type('string').describe('The name of the role'),
}).configure({ ref: 'API.Models.UserRoleChange' })

export type APIModelsUserRoleChange = typeof APIModelsUserRoleChangeSchema.infer

export const APIPagedResponseAPIModelsLogSchema = type({
  Entities: type(APIModelsLogSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_API.Models.Log_' })

export type APIPagedResponseAPIModelsLog = typeof APIPagedResponseAPIModelsLogSchema.infer

export const APIPagedResponseAPIModelsPermissionSchema = type({
  Entities: type(APIModelsPermissionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_API.Models.Permission_' })

export type APIPagedResponseAPIModelsPermission =
  typeof APIPagedResponseAPIModelsPermissionSchema.infer

export const APIPagedResponseAPIModelsRoleSchema = type({
  Entities: type(APIModelsRoleSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_API.Models.Role_' })

export type APIPagedResponseAPIModelsRole = typeof APIPagedResponseAPIModelsRoleSchema.infer

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = type({
  Entities: type(APIModelsUserEffectivePermissionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_API.Models.UserEffectivePermission_' })

export type APIPagedResponseAPIModelsUserEffectivePermission =
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema.infer

export const APIPagedResponseAPIModelsUserSchema = type({
  Entities: type(APIModelsUserSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_API.Models.User_' })

export type APIPagedResponseAPIModelsUser = typeof APIPagedResponseAPIModelsUserSchema.infer

export const BuildSystemSharedDTOParameterValueSchema = type({
  'Direction?': type("'Input' | 'Output'").describe('The parameter direction (Input or Output)'),
  'Name?': type('string').describe('The name of the parameter this value is for'),
  'Value?': type('string').describe('The parameter value in string representation'),
})
  .describe('A DTO for an IParameterValue')
  .configure({ ref: 'BuildSystem.Shared.DTO.ParameterValue' })

export type BuildSystemSharedDTOParameterValue =
  typeof BuildSystemSharedDTOParameterValueSchema.infer

export const BuildSystemSharedDTOActivityRunStatusSchema = type({
  'CurrentStep?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The activity step currently executing, indicated by numeric order',
  ),
  'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
    'The status of the ActivityRun',
  ),
  'StepProgress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percent progress from the currently executing step.  This value shall be null if progress is not available',
  ),
  'StepStatus?': type('string').describe('The status text from the currently executing step'),
})
  .describe('A DTO for an IActivityRunStatus')
  .configure({ ref: 'BuildSystem.Shared.DTO.ActivityRunStatus' })

export type BuildSystemSharedDTOActivityRunStatus =
  typeof BuildSystemSharedDTOActivityRunStatusSchema.infer

export const BuildSystemSharedDTOParameterMappingSchema = type({
  'Name?': type('string').describe('The name of the parameter this mapping applies to'),
  'Source?': type('string').describe(
    'The source of the value.  The meaning of this value is determined by the source type.  When the source type is “Constant” then source is the value formatted as a string.  When the source type is “Variable” then the source is the name of the variable',
  ),
  'SourceType?': type("'Constant' | 'Variable'").describe(
    'The source type used for supplying the parameter',
  ),
})
  .describe('A DTO for an IParameterMapping')
  .configure({ ref: 'BuildSystem.Shared.DTO.ParameterMapping' })

export type BuildSystemSharedDTOParameterMapping =
  typeof BuildSystemSharedDTOParameterMappingSchema.infer

export const BuildSystemSharedDTOActivityStepSchema = type({
  'ActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the activity this activity step belongs to',
  ),
  'ActivityStepID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of this activity step',
  ),
  'ImplementationID?': type('string').describe(
    'The implementation id which is used to look up the step implementation',
  ),
  'ParameterMappings?': type(BuildSystemSharedDTOParameterMappingSchema)
    .array()
    .describe('The mapping of values from a source to be used for the step parameters'),
  'RunOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order of this activity step relative to other activity steps',
  ),
  'StepID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the step',
  ),
  'StepName?': type('string').describe('The name of the step'),
  'UseConfig?': type('string').describe(
    'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
  ),
})
  .describe('A DTO for an IActivityStep')
  .configure({ ref: 'BuildSystem.Shared.DTO.ActivityStep' })

export type BuildSystemSharedDTOActivityStep = typeof BuildSystemSharedDTOActivityStepSchema.infer

export const BuildSystemSharedDTOActivityRunSchema = type({
  'ActivityRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier for the ActivityRun',
  ),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read Only. The UTC date and time when the activity completed'),
  'JobActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Read Only. The ID of the Job Activity that defines this activity run',
  ),
  'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Read Only. The ID of the JobRun under which this ActivityRun is executing',
  ),
  'Parameters?': type(BuildSystemSharedDTOParameterValueSchema)
    .array()
    .describe(
      'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
    ),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read Only. The UTC date and time when the activity started'),
  Status: BuildSystemSharedDTOActivityRunStatusSchema,
  'Steps?': type(BuildSystemSharedDTOActivityStepSchema)
    .array()
    .describe(
      'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
    ),
})
  .describe('A DTO for an IActivityRun')
  .configure({ ref: 'BuildSystem.Shared.DTO.ActivityRun' })

export type BuildSystemSharedDTOActivityRun = typeof BuildSystemSharedDTOActivityRunSchema.infer

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = type({
  Entities: type(BuildSystemSharedDTOActivityRunSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.ActivityRun_' })

export type APIPagedResponseBuildSystemSharedDTOActivityRun =
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema.infer

export const BuildSystemSharedDTOParameterSchema = type({
  'Direction?': type("'Input' | 'Output'").describe('The parameter direction (Input or Output)'),
  'Name?': type('string').describe('The name of the parameter'),
  'Type?': type("'String' | 'Boolean' | 'Integer' | 'Float' | 'StringDictionary'").describe(
    'The data type of the parameter',
  ),
})
  .describe('A DTO for an IParameter')
  .configure({ ref: 'BuildSystem.Shared.DTO.Parameter' })

export type BuildSystemSharedDTOParameter = typeof BuildSystemSharedDTOParameterSchema.infer

export const BuildSystemSharedDTOActivitySchema = type({
  'ActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the activity',
  ),
  'Deleted?': type('boolean').describe(''),
  'Name?': type('string').describe('The name of the activity'),
  'Parameters?': type(BuildSystemSharedDTOParameterSchema)
    .array()
    .describe('The parameters for this activity'),
  'Steps?': type(BuildSystemSharedDTOActivityStepSchema)
    .array()
    .describe('The steps which are performed for this activity'),
})
  .describe('A DTO for an IActivity')
  .configure({ ref: 'BuildSystem.Shared.DTO.Activity' })

export type BuildSystemSharedDTOActivity = typeof BuildSystemSharedDTOActivitySchema.infer

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = type({
  Entities: type(BuildSystemSharedDTOActivitySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Activity_' })

export type APIPagedResponseBuildSystemSharedDTOActivity =
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema.infer

export const BuildSystemSharedDTOAgentStatusSchema = type({
  'LastStatusUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ReadOnly. The UTC date and time of the last status update'),
  Online: type('boolean').describe('Indicates if the agent is online'),
})
  .describe('A DTO for an IAgentStatus')
  .configure({ ref: 'BuildSystem.Shared.DTO.AgentStatus' })

export type BuildSystemSharedDTOAgentStatus = typeof BuildSystemSharedDTOAgentStatusSchema.infer

export const BuildSystemSharedDTOStepConfigurationSchema = type({
  'Configurations?': type('string[]').describe(
    'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
  ),
  StepImplementationID: type('string').describe(
    'The Implementation ID of the step this configuration is for',
  ),
})
  .describe('Step Configuration')
  .configure({ ref: 'BuildSystem.Shared.DTO.StepConfiguration' })

export type BuildSystemSharedDTOStepConfiguration =
  typeof BuildSystemSharedDTOStepConfigurationSchema.infer

export const BuildSystemSharedDTOAgentSchema = type({
  'AgentID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the Agent',
  ),
  KeepAliveInterval: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The 'Heartbeat Interval' used by the Build Agent.",
  ),
  MachineName: type('string').describe('The machine name of the computer the agent is running on'),
  Status: BuildSystemSharedDTOAgentStatusSchema,
  'StepConfigurations?': type(BuildSystemSharedDTOStepConfigurationSchema)
    .array()
    .describe("The agent's step configurations"),
  UserID: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The UserID of the Agent',
  ),
})
  .describe('A DTO for an IAgent')
  .configure({ ref: 'BuildSystem.Shared.DTO.Agent' })

export type BuildSystemSharedDTOAgent = typeof BuildSystemSharedDTOAgentSchema.infer

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = type({
  Entities: type(BuildSystemSharedDTOAgentSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Agent_' })

export type APIPagedResponseBuildSystemSharedDTOAgent =
  typeof APIPagedResponseBuildSystemSharedDTOAgentSchema.infer

export const BuildSystemSharedDTOJobRunSchema = type({
  'ActivityRuns?': type(BuildSystemSharedDTOActivityRunSchema)
    .array()
    .describe('The activity runs belonging to this JobRun'),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when the job completed'),
  'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the job that defines the run',
  ),
  'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of this JobRun',
  ),
  'Parameters?': type(BuildSystemSharedDTOParameterValueSchema)
    .array()
    .describe('The parameters used for this run of the job'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when the job started'),
  'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
    'The status of this JobRun',
  ),
})
  .describe('A DTO for an IJobRun')
  .configure({ ref: 'BuildSystem.Shared.DTO.JobRun' })

export type BuildSystemSharedDTOJobRun = typeof BuildSystemSharedDTOJobRunSchema.infer

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = type({
  Entities: type(BuildSystemSharedDTOJobRunSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.JobRun_' })

export type APIPagedResponseBuildSystemSharedDTOJobRun =
  typeof APIPagedResponseBuildSystemSharedDTOJobRunSchema.infer

export const BuildSystemSharedDTOJobActivitySchema = type({
  'ActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the activity to be run as part of the job',
  ),
  'JobActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of this job activity',
  ),
  'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the job this job activity belongs to',
  ),
  'ParameterMappings?': type(BuildSystemSharedDTOParameterMappingSchema)
    .array()
    .describe('The mapping of values from a source to be used for the activity parameters'),
  'RunOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order of this job activity relative to others in the job',
  ),
})
  .describe('A DTO for an IJobActivity')
  .configure({ ref: 'BuildSystem.Shared.DTO.JobActivity' })

export type BuildSystemSharedDTOJobActivity = typeof BuildSystemSharedDTOJobActivitySchema.infer

export const BuildSystemSharedDTOJobSchema = type({
  'Activities?': type(BuildSystemSharedDTOJobActivitySchema)
    .array()
    .describe('The activities which are performed for the job'),
  'Deleted?': type('boolean').describe('Indicates if the job has been deleted.'),
  'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the job',
  ),
  'Name?': type('string').describe('The name of the job'),
  'Parameters?': type(BuildSystemSharedDTOParameterSchema)
    .array()
    .describe('The parameters for the job'),
})
  .describe('A DTO for an IJob')
  .configure({ ref: 'BuildSystem.Shared.DTO.Job' })

export type BuildSystemSharedDTOJob = typeof BuildSystemSharedDTOJobSchema.infer

export const APIPagedResponseBuildSystemSharedDTOJobSchema = type({
  Entities: type(BuildSystemSharedDTOJobSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Job_' })

export type APIPagedResponseBuildSystemSharedDTOJob =
  typeof APIPagedResponseBuildSystemSharedDTOJobSchema.infer

export const BuildSystemSharedDTOStepSchema = type({
  ConfigRequired: type('boolean').describe(
    'Indicates if the step requires configuration values to be provided by the build agent',
  ),
  'Deleted?': type('boolean').describe('Read Only.  Indicates if the record is deleted.'),
  'Description?': type('string').describe('A description of the step to be presented to a user'),
  ImplementationID: type('string').describe(
    'The implementation ID used to lookup the step implementation when it is executed',
  ),
  Name: type('string').describe('The name of the step'),
  'Parameters?': type(BuildSystemSharedDTOParameterSchema)
    .array()
    .describe('The parameters for this step'),
  'StepID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the step',
  ),
})
  .describe('Step')
  .configure({ ref: 'BuildSystem.Shared.DTO.Step' })

export type BuildSystemSharedDTOStep = typeof BuildSystemSharedDTOStepSchema.infer

export const APIPagedResponseBuildSystemSharedDTOStepSchema = type({
  Entities: type(BuildSystemSharedDTOStepSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Step_' })

export type APIPagedResponseBuildSystemSharedDTOStep =
  typeof APIPagedResponseBuildSystemSharedDTOStepSchema.infer

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema = type({
  'ContentDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the content definition to which this attribute belongs.'),
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of this attribute.',
  ),
  Name: type('string')
    .and(/[a-zA-Z0-9]+/)
    .describe('The name of this Attribute.'),
  'Value?': type('string').describe('The value of this Attribute'),
})
  .describe('An attribute of a definition of the content for submission')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .describe('A response containing a page of results and metadata concerning the results')
    .configure({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema.infer

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = type({
  'Attributes?': type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
    .array()
    .describe('Attributes of this ContentDefinition'),
  'ContentDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of this content definition.'),
  Description: type('string').describe(
    'The description used on the package type in the AGCO Update System',
  ),
  'Name?': type('string').describe(
    'The name of this content. Name must be valid for Attribute on PackageType.',
  ),
  'PackageTypeID?': type('string').describe(
    'Read Only. The ID of the package type used for this content.',
  ),
  'TypeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of content.',
  ),
})
  .describe('The definition of the content for submission')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinition' })

export type ContentSubmissionSharedBusinessEntitiesContentDefinition =
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = type({
  Entities: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({
    ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinition_',
  })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema.infer

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = type({
  'ContentDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('ContentDefinitionID'),
  'ContentReleaseID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('ContentReleaseID'),
  'Deleted?': type('boolean').describe('deleted flag'),
  'PublisherUserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'PublisherUser ID',
  ),
  'ReleaseID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'rele4ase Id',
  ),
  'TestReportUrl?': type('string').describe(
    'The URL at which test reports for this content can be found',
  ),
  'UpdatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Updated Date'),
  'Version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'version',
  ),
})
  .describe('ContentReleaseVersion class')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion' })

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion =
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .describe('A response containing a page of results and metadata concerning the results')
    .configure({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema.infer

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema = type({
  'ContentSubmissionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the content submission to which this attribute belongs.'),
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of this attribute.',
  ),
  Name: type('string')
    .and(/[a-zA-Z0-9]+/)
    .describe('The name of this Attribute.'),
  'Value?': type('string').describe('The value of this Attribute'),
})
  .describe('The definition of the content for submission')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .describe('A response containing a page of results and metadata concerning the results')
    .configure({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema.infer

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = type({
  'Attributes?': type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
    .array()
    .describe('Attributes of this ContentSubmission'),
  'BuildID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
  ),
  'ContentDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the Content Definition.'),
  'ContentSubmissionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of this Content Submission.'),
  'Definition?': ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ReadOnly. The ID of the JobRun which will build the content package.',
  ),
  'PackageID?': type('string').describe('The ID of package generated by this content submission.'),
  'ReleaseNotes?': type('string').describe('Release Notes for this ContentSubmission'),
  'Repository?': type('string').describe(
    'The SVN repository used as the source of this content submission',
  ),
  'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The SVN revision used as the source of this content submission.',
  ),
  'SubmissionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read Only. The UTC date and time the content submission was made.'),
  'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Read Only. The ID of the user who submitted the content',
  ),
  'Version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
  ),
})
  .describe('A content submission')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmission' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmission =
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = type({
  Entities: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({
    ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmission_',
  })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema.infer

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = type({
  'BuildDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Build Date'),
  'BundleIDs?': type('string[]').describe('IDs of AUC Bundles associated with this Release.'),
  'ReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Release Date'),
  'ReleaseID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Release ID',
  ),
  'ReleaseNumber?': type('string').describe('Release Number'),
  'Visible?': type('boolean').describe('Visible'),
})
  .describe('Release class')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.Release' })

export type ContentSubmissionSharedBusinessEntitiesRelease =
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = type({
  Entities: type(ContentSubmissionSharedBusinessEntitiesReleaseSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.Release_' })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema.infer

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = type({
  'ContentDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the ContentDefinition.'),
  'UserContentDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Read Only. The ID of the User to ContentDefinition relationship.'),
  'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user.',
  ),
})
  .describe('Relationship indicating that a User can manage submissions for the Content')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.UserContentDefinition' })

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition =
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  })
    .describe('A response containing a page of results and metadata concerning the results')
    .configure({
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.UserContentDefinition_',
    })

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition =
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema.infer

export const DealerDBModelsDealerSchema = type({
  'BillingAddress?': 'string',
  'BillingAddress2?': 'string',
  'BillingAddress3?': 'string',
  'BillingAddress4?': 'string',
  'BillingCity?': 'string',
  'BillingCountry?': 'string',
  'BillingCountryCode?': 'string',
  'BillingState?': 'string',
  'BillingZip?': 'string',
  'Brands?': 'string[]',
  'DealerCode?': 'string',
  'DealerName?': 'string',
  'DealerStatus?': 'string',
  'DealerStatusUpdateDate?': 'string',
  'Filler?': 'string',
  'IsValid?': 'boolean',
  'LanguagePreference?': 'string',
  'Region1?': 'string',
  'Region2?': 'string',
  'RegionMapping?': 'string',
  'RoleBrand?': 'string',
  'ShippingAddress2?': 'string',
  'ShippingAddress3?': 'string',
  'ShippingAddress4?': 'string',
  'ShippingCity?': 'string',
  'ShippingCountry?': 'string',
  'ShippingState?': 'string',
  'ShippingStreet?': 'string',
  'ShippingZip?': 'string',
  'Telephone?': 'string',
  'VATCode?': 'string',
}).configure({ ref: 'DealerDB.Models.Dealer' })

export type DealerDBModelsDealer = typeof DealerDBModelsDealerSchema.infer

export const APIPagedResponseDealerDBModelsDealerSchema = type({
  Entities: type(DealerDBModelsDealerSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_DealerDB.Models.Dealer_' })

export type APIPagedResponseDealerDBModelsDealer =
  typeof APIPagedResponseDealerDBModelsDealerSchema.infer

export const DealerDBModelsDealersPerCountrySchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Country?': 'string',
}).configure({ ref: 'DealerDB.Models.DealersPerCountry' })

export type DealerDBModelsDealersPerCountry = typeof DealerDBModelsDealersPerCountrySchema.infer

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = type({
  Entities: type(DealerDBModelsDealersPerCountrySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_DealerDB.Models.DealersPerCountry_' })

export type APIPagedResponseDealerDBModelsDealersPerCountry =
  typeof APIPagedResponseDealerDBModelsDealersPerCountrySchema.infer

export const DealerDBModelsLicenseSchema = type({
  'Active?': type('boolean').describe('True if license is active.'),
  'CreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the license was created.'),
  'DeactivatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the license was deactivated.'),
  'LicenseActivationType?': type("'EDT' | 'EDTLite'").describe(
    'The type of license (e.g. EDT, EDT Lite)',
  ),
  'LicenseID?': type('string').describe('The LicenseID'),
  'LicenseVersion?': type('string').describe('The version of the license.'),
  'RefreshDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the license was refreshed.'),
  'SystemInfo?': type('string').describe('Information about the system which is licensed.'),
  'UpdatedLicenseVersion?': type('string').describe(
    'The updated version of the license.  A value in this field indicates that the update has not been confirmed.',
  ),
  'VoucherCode?': type('string').describe('The voucher code that generated the license.'),
}).configure({ ref: 'DealerDB.Models.License' })

export type DealerDBModelsLicense = typeof DealerDBModelsLicenseSchema.infer

export const APIPagedResponseDealerDBModelsLicenseSchema = type({
  Entities: type(DealerDBModelsLicenseSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_DealerDB.Models.License_' })

export type APIPagedResponseDealerDBModelsLicense =
  typeof APIPagedResponseDealerDBModelsLicenseSchema.infer

export const DealerDBModelsVoucherHistorySchema = type({
  'ChangedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'CreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-Only. The date the voucher was created.'),
  'DealerCode?': type('string').describe(
    'The dealer code the voucher is assigned to.  Required for commercial vouchers.',
  ),
  'Deleted?': type('boolean').describe('Read-Only. True if voucher has been deleted.'),
  'Email?': type('string').describe('The email address. Required for Internal Vouchers'),
  'ExpirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration date of the voucher. Required for Temporary Vouchers.'),
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the voucher history item',
  ),
  'LicenseTo?': type('string').describe('Required for Internal Vouchers'),
  'ModifiedBy?': type('string').describe(
    'Read-Only. The user that made the last modification to the voucher.',
  ),
  'OrderNumber?': type('string').describe(
    'The order number of a commercial license. Required for Commercial Vouchers. Not supported for other Vouchers.',
  ),
  'Punched?': type('boolean').describe(
    'True if voucher has aleady been used.  False if the voucher has not been used.',
  ),
  'PunchedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-Only. The date the voucher was punched.'),
  'Purpose?': type('string').describe('Required for Internal Vouchers'),
  'Type?': type("'Commercial' | 'Internal' | 'Temporary' | 'RightToRepair'").describe(
    'The type of voucher.',
  ),
  'VoucherCode?': type('string').describe('The voucher code.'),
}).configure({ ref: 'DealerDB.Models.VoucherHistory' })

export type DealerDBModelsVoucherHistory = typeof DealerDBModelsVoucherHistorySchema.infer

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = type({
  Entities: type(DealerDBModelsVoucherHistorySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_DealerDB.Models.VoucherHistory_' })

export type APIPagedResponseDealerDBModelsVoucherHistory =
  typeof APIPagedResponseDealerDBModelsVoucherHistorySchema.infer

export const DealerDBModelsVoucherSchema = type({
  'CreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-Only. The date the voucher was created.'),
  'DealerCode?': type('string').describe(
    'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
  ),
  'Deleted?': type('boolean').describe('Read-Only. True if voucher has been deleted.'),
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
  'Punched?': type('boolean').describe(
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
})
  .describe('A voucher for EDT activation')
  .configure({ ref: 'DealerDB.Models.Voucher' })

export type DealerDBModelsVoucher = typeof DealerDBModelsVoucherSchema.infer

export const APIPagedResponseDealerDBModelsVoucherSchema = type({
  Entities: type(DealerDBModelsVoucherSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_DealerDB.Models.Voucher_' })

export type APIPagedResponseDealerDBModelsVoucher =
  typeof APIPagedResponseDealerDBModelsVoucherSchema.infer

export const UpdateSystemModelsPackageTypeSchema = type({
  'Attribute?': type('string').describe(
    'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
  ),
  'Category?': type('string').describe(
    'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
  ),
  Description: type('string').describe('The description of the package type'),
  'Icon?': type('string').describe('Optional.  The icon to use for the PackageType, in base 64'),
  'InventoryFrequency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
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
  'MaxDeltaPackages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of "chained" delta packages to use when updating the client'),
  'PackageTypeID?': type('string').describe('Read Only. The package type id.'),
}).configure({ ref: 'UpdateSystem.Models.PackageType' })

export type UpdateSystemModelsPackageType = typeof UpdateSystemModelsPackageTypeSchema.infer

export const UpdateSystemModelsAvailableSubscriptionSchema = type({
  'PackageType?': UpdateSystemModelsPackageTypeSchema,
  'SubscriptionType?': type("'Required' | 'IncludeByDefault' | 'ExcludeByDefault'").describe(
    'The type of subscription supported.',
  ),
}).configure({ ref: 'UpdateSystem.Models.AvailableSubscription' })

export type UpdateSystemModelsAvailableSubscription =
  typeof UpdateSystemModelsAvailableSubscriptionSchema.infer

export const UpdateSystemModelsUpdateGroupSchema = type({
  Description: type('string').describe('The description of the update group'),
  'ID?': 'string',
  'InventoryFrequency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
  ),
  'InventoryPackage?': type('string').describe('The Package ID of the package used for inventory'),
  'LocalizedDescription?': type('string').describe(
    'Optional. The StringID used to localize the description of the update group',
  ),
  'LocalizedName?': type('string').describe(
    'Optional. The StringID used to localize the name of the update group',
  ),
  Priority: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  ).describe(
    'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
  ),
  'ReportField?': type('string').describe(
    'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
  ),
  UpdateType: type('string').describe('The update type name'),
  'ValidatingField?': type('string').describe(
    'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
  ),
  'ValueToValidate?': type('string').describe('The value to validate the ValidationField against.'),
  'Version?': type('string').describe(
    'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
  ),
}).configure({ ref: 'UpdateSystem.Models.UpdateGroup' })

export type UpdateSystemModelsUpdateGroup = typeof UpdateSystemModelsUpdateGroupSchema.infer

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = type({
  'AvailableSubscriptions?': type(UpdateSystemModelsAvailableSubscriptionSchema)
    .array()
    .describe('The available subscriptions for this update group.'),
  'UpdateGroup?': UpdateSystemModelsUpdateGroupSchema,
}).configure({ ref: 'UpdateSystem.Models.AvailableUpdateGroupSubscription' })

export type UpdateSystemModelsAvailableUpdateGroupSubscription =
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema.infer

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = type({
  Entities: type(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.AvailableUpdateGroupSubscription_' })

export type APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription =
  typeof APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema.infer

export const UpdateSystemModelsBundleSchema = type({
  'Active?': type('boolean').describe(
    'Default Value: false. During the creation of the Bundle, this field must be false.',
  ),
  'BundleID?': type('string').describe('Read-Only.'),
  BundleNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The bundle number',
  ),
  Description: type('string').describe('The Bundle description.'),
  UpdateGroupID: type('string').describe('The update group this bundle belongs to.'),
}).configure({ ref: 'UpdateSystem.Models.Bundle' })

export type UpdateSystemModelsBundle = typeof UpdateSystemModelsBundleSchema.infer

export const APIPagedResponseUpdateSystemModelsBundleSchema = type({
  Entities: type(UpdateSystemModelsBundleSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.Bundle_' })

export type APIPagedResponseUpdateSystemModelsBundle =
  typeof APIPagedResponseUpdateSystemModelsBundleSchema.infer

export const UpdateSystemModelsClientStatusSchema = type({
  'ClientID?': type('string').describe('The Client ID'),
  'LastCheckin?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The time of the client's last check-in"),
  'MinutesElapsed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of minutes that have passed since the last check-in',
  ),
  'ReportResult?': type('string').describe(
    "The result for the client included in the UpdateGroup's report",
  ),
  'ReportResultIsValid?': type('boolean').describe(
    'True if the result for the client matches what is expected for the UpdateGroup',
  ),
  'ReportValue?': type('string').describe(
    "The value for the client included in the UpdateGroup's report",
  ),
  'Tag?': type('string').describe('A descriptive name for the client'),
}).configure({ ref: 'UpdateSystem.Models.ClientStatus' })

export type UpdateSystemModelsClientStatus = typeof UpdateSystemModelsClientStatusSchema.infer

export const UpdateSystemModelsPagedClientStatusMetadataSchema = type({
  Limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entities this paged response is limited to.',
  ),
  Offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entities prior to this page of items.',
  ),
  ReportResultExpected: type('string').describe(
    'The label for data contained in ClientStatus.ReportResults',
  ),
  ReportResultLabel: type('string').describe(
    'The label for data contained in ClientStatus.ReportResults',
  ),
  ReportValueLabel: type('string').describe(
    'The label for data contained in ClientStatus.ReportValue',
  ),
  TotalCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of entities matching the request.',
  ),
}).configure({ ref: 'UpdateSystem.Models.PagedClientStatusMetadata' })

export type UpdateSystemModelsPagedClientStatusMetadata =
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema.infer

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  type({
    Entities: type(UpdateSystemModelsClientStatusSchema).array(),
    Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
  })
    .describe('A response containing a page of results and metadata concerning the results')
    .configure({
      ref: 'API.PagedResponse_UpdateSystem.Models.ClientStatus_UpdateSystem.Models.PagedClientStatusMetadata_',
    })

export type APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata =
  typeof APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema.infer

export const UpdateSystemModelsClientSchema = type({
  'ClientID?': type('string').describe('Read Only. The id of the client'),
  'LastCheckin?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Read Only. The time of the client's last checkin with the server."),
  'Tag?': type('string').describe(
    'A description of the client that can be used for easy reference',
  ),
}).configure({ ref: 'UpdateSystem.Models.Client' })

export type UpdateSystemModelsClient = typeof UpdateSystemModelsClientSchema.infer

export const APIPagedResponseUpdateSystemModelsClientSchema = type({
  Entities: type(UpdateSystemModelsClientSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.Client_' })

export type APIPagedResponseUpdateSystemModelsClient =
  typeof APIPagedResponseUpdateSystemModelsClientSchema.infer

export const UpdateSystemModelsPackageStatusSchema = type({
  'ClientID?': type('string').describe('The id of the client'),
  'ClientKey?': type('string').describe("The client's tag"),
  'DownloadTime?': type('string').describe('The amount of time spent downloading'),
  'Downloaded?': type('string').describe('The number of bytes downloaded'),
  'InstallCompleted?': type('string').describe('The time the package completed'),
  'InstallResult?': type('string').describe('The package result'),
  'InstallStarted?': type('string').describe('The time the package was started'),
  'InstallTime?': type('string').describe('The amount of time required to run the package'),
  'Percentage?': type('string').describe('The download completion percentage'),
  'Size?': type('string').describe('The total size of the package'),
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the status was last updated'),
}).configure({ ref: 'UpdateSystem.Models.PackageStatus' })

export type UpdateSystemModelsPackageStatus = typeof UpdateSystemModelsPackageStatusSchema.infer

export const UpdateSystemModelsPackageStatusSummarySchema = type({
  'AverageDownloadTime?': type('string').describe(
    'The average time required to complete the download',
  ),
  'AverageInstallTime?': type('string').describe(
    'The average time required to complete the install',
  ),
  'Downloaded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of clients that have completed the download'),
  'Error?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The result of the install',
  ),
  'Installed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of clients that have completed the install'),
  'Package?': type('string').describe('The name of the package'),
  'PackageID?': type('string').describe('The ID of the package'),
  'PackageStatusItems?': type(UpdateSystemModelsPackageStatusSchema)
    .array()
    .describe('The individual package status items'),
}).configure({ ref: 'UpdateSystem.Models.PackageStatusSummary' })

export type UpdateSystemModelsPackageStatusSummary =
  typeof UpdateSystemModelsPackageStatusSummarySchema.infer

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = type({
  Entities: type(UpdateSystemModelsPackageStatusSummarySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageStatusSummary_' })

export type APIPagedResponseUpdateSystemModelsPackageStatusSummary =
  typeof APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema.infer

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = type({
  BundleID: type('string').describe('The bundle to include the package in.'),
  PackageTypeID: type('string').describe('The package type id of the package to include'),
  PackageVersion: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The package version of the package to include',
  ),
  Priority: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  ).describe(
    'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
  ),
  'SubscriptionType?': type("'Required' | 'IncludeByDefault' | 'ExcludeByDefault'").describe(
    'Optional. The type of subscription supported.  The default subscription type is Required.',
  ),
}).configure({ ref: 'UpdateSystem.Models.PackageTypeIDtoBundle' })

export type UpdateSystemModelsPackageTypeIDtoBundle =
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema.infer

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = type({
  Entities: type(UpdateSystemModelsPackageTypeIDtoBundleSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageTypeIDtoBundle_' })

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle =
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema.infer

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = type({
  Entities: type(UpdateSystemModelsPackageTypeSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.PackageType_' })

export type APIPagedResponseUpdateSystemModelsPackageType =
  typeof APIPagedResponseUpdateSystemModelsPackageTypeSchema.infer

export const UpdateSystemModelsPackageSchema = type({
  'Autorun?': type('boolean').describe(
    'Value is true if package should run automatically. Default value is false.',
  ),
  CRC: type('string').describe('The CRC used to validate the download.'),
  Description: type('string').describe('The package description'),
  'LocalizedName?': type('string').describe(
    'Optional. The StringID used to localize the name of the Package',
  ),
  'Notes?': type('string').describe('Notes about the package'),
  'PackageID?': type('string').describe('Read Only. The package ID'),
  PackageTypeID: type('string').describe('The id of the package type this package belongs to.'),
  'PreviousVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
  ),
  ReleaseDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the package was released'),
  'Released?': type('boolean').describe(
    'True if the package is released.  Default value is False.',
  ),
  'RemoveOnSuccess?': type('boolean').describe(
    'True to remove the package after successful execution.  Default value is False.',
  ),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
    ),
  'Switches?': type('string').describe(
    'The command line arguments for the package.  Default value is an empty string.',
  ),
  Url: type('string').describe('The Url to download the package from.'),
  Version: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('The version.'),
}).configure({ ref: 'UpdateSystem.Models.Package' })

export type UpdateSystemModelsPackage = typeof UpdateSystemModelsPackageSchema.infer

export const APIPagedResponseUpdateSystemModelsPackageSchema = type({
  Entities: type(UpdateSystemModelsPackageSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.Package_' })

export type APIPagedResponseUpdateSystemModelsPackage =
  typeof APIPagedResponseUpdateSystemModelsPackageSchema.infer

export const UpdateSystemModelsPriorityPackageSchema = type({
  'Autorun?': type('boolean').describe(
    'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
  ),
  'CRC?': type('string').describe('Read Only. From the package specified by package ID.'),
  ClientID: type('string').describe('The ID of the client to receive the priority package'),
  'Description?': type('string').describe('Read Only. From the package specified by package ID.'),
  'Notes?': type('string').describe('Read Only. From the package specified by package ID.'),
  PackageID: type('string').describe('The ID of the package to push as a priority package.'),
  'PackageTypeID?': type('string').describe('Read Only. From the package specified by package ID.'),
  'PreviousVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Read Only. From the package specified by package ID.',
  ),
  'PriorityPackageID?': type('string').describe('Read Only. The ID of the priority package.'),
  'ReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Read Only. From the package specified by package ID.\r\n            The date the package was released',
  ),
  'Released?': type('boolean').describe('Read Only. From the package specified by package ID.'),
  'RemoveOnSuccess?': type('boolean').describe(
    'Read Only. From the package specified by package ID.',
  ),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read Only. From the package specified by package ID.'),
  'Switches?': type('string').describe(
    'The command line arguments for the priority package.  Default value is an empty string.',
  ),
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read Only. The timestamp of the priority package.'),
  'Url?': type('string').describe('Read Only. From the package specified by package ID.'),
  'Version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Read Only. From the package specified by package ID.',
  ),
}).configure({ ref: 'UpdateSystem.Models.PriorityPackage' })

export type UpdateSystemModelsPriorityPackage = typeof UpdateSystemModelsPriorityPackageSchema.infer

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = type({
  Entities: type(UpdateSystemModelsPriorityPackageSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.PriorityPackage_' })

export type APIPagedResponseUpdateSystemModelsPriorityPackage =
  typeof APIPagedResponseUpdateSystemModelsPriorityPackageSchema.infer

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = type({
  'Active?': type('boolean').describe('The subscription status.  The status is active by default.'),
  ClientID: type('string').describe('Read Only after creation. The client id of the subscriber.'),
  'LastCheckin?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ReadOnly. The timestamp of the last checkin.'),
  'RelationshipID?': type('string').describe(
    'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
  ),
  UpdateGroupID: type('string').describe(
    'Read Only after creation. The update group to subscribe to.',
  ),
}).configure({ ref: 'UpdateSystem.Models.UpdateGroupClientRelationship' })

export type UpdateSystemModelsUpdateGroupClientRelationship =
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema.infer

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = type({
  Entities: type(UpdateSystemModelsUpdateGroupClientRelationshipSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupClientRelationship_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship =
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema.infer

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = type({
  ClientID: type('string').describe('The ClientID.'),
  Include: type('boolean').describe('True to receive content of type indicated by PackageTypeID.'),
  PackageTypeID: type('string').describe('The PackageType to set subscription status for'),
  UpdateGroupID: type('string').describe('The Update Group this subscription is relevant for.'),
  'UpdateGroupSubscriptionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
  ),
}).configure({ ref: 'UpdateSystem.Models.UpdateGroupSubscription' })

export type UpdateSystemModelsUpdateGroupSubscription =
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema.infer

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = type({
  Entities: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupSubscription_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription =
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema.infer

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = type({
  Entities: type(UpdateSystemModelsUpdateGroupSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
})
  .describe('A response containing a page of results and metadata concerning the results')
  .configure({ ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroup_' })

export type APIPagedResponseUpdateSystemModelsUpdateGroup =
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema.infer

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = type({
  'ExpirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'IsValid?': 'boolean',
}).configure({ ref: 'AuthorizationCodes.Shared.Models.CodeValidationModel' })

export type AuthorizationCodesSharedModelsCodeValidationModel =
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema.infer

export const BuildSystemSharedInterfacesIParameterValueSchema = type({
  'Direction?': type("'Input' | 'Output'").describe(
    'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
  ),
  'Name?': type('string').describe('Gets or sets the name of the parameter.'),
  'Value?': type('string').describe('Gets or sets the value of the parameter.'),
})
  .describe('Declares members that must be implemented by parameter value objects.')
  .configure({ ref: 'BuildSystem.Shared.Interfaces.IParameterValue' })

export type BuildSystemSharedInterfacesIParameterValue =
  typeof BuildSystemSharedInterfacesIParameterValueSchema.infer

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = type({
  'CurrentStep?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the number of the step the activity is currently running.',
  ),
  'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
    'Gets or sets the status of the activity run.',
  ),
  'StepProgress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets a measurement of the current progress of the current step.',
  ),
  'StepStatus?': type('string').describe(
    'Gets or sets a description of the current status of the currently \r\n            running step.',
  ),
})
  .describe(
    'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
  )
  .configure({ ref: 'BuildSystem.Shared.Interfaces.IActivityRunStatus' })

export type BuildSystemSharedInterfacesIActivityRunStatus =
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema.infer

export const BuildSystemSharedInterfacesIParameterMappingSchema = type({
  'Name?': type('string').describe('name'),
  'Source?': type('string').describe('Source'),
  'SourceType?': type("'Constant' | 'Variable'").describe('SourceType'),
})
  .describe('IParameterMapping')
  .configure({ ref: 'BuildSystem.Shared.Interfaces.IParameterMapping' })

export type BuildSystemSharedInterfacesIParameterMapping =
  typeof BuildSystemSharedInterfacesIParameterMappingSchema.infer

export const BuildSystemSharedInterfacesIActivityStepSchema = type({
  'ActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ActivityID',
  ),
  'ActivityStepID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ActivityStepID',
  ),
  'ImplementationID?': type('string').describe('Implementation ID'),
  'ParameterMappings?': type(BuildSystemSharedInterfacesIParameterMappingSchema)
    .array()
    .describe('ParameterMappings'),
  'RunOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'run order',
  ),
  'StepID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'step id',
  ),
  'StepName?': type('string').describe('steo name'),
  'UseConfig?': type('string').describe('UseConfig'),
})
  .describe('IActivityStep')
  .configure({ ref: 'BuildSystem.Shared.Interfaces.IActivityStep' })

export type BuildSystemSharedInterfacesIActivityStep =
  typeof BuildSystemSharedInterfacesIActivityStepSchema.infer

export const BuildSystemSharedInterfacesIActivityRunSchema = type({
  'ActivityRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ActivityRunID',
  ),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('EndDate'),
  'JobActivityID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'JobActivityID',
  ),
  'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'JobRunID',
  ),
  'Parameters?': type(BuildSystemSharedInterfacesIParameterValueSchema)
    .array()
    .describe('Parameters'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('StartDate'),
  'Status?': BuildSystemSharedInterfacesIActivityRunStatusSchema,
  'Steps?': type(BuildSystemSharedInterfacesIActivityStepSchema).array().describe('Steps'),
})
  .describe('IActivityRun')
  .configure({ ref: 'BuildSystem.Shared.Interfaces.IActivityRun' })

export type BuildSystemSharedInterfacesIActivityRun =
  typeof BuildSystemSharedInterfacesIActivityRunSchema.infer

export const BuildSystemSharedInterfacesIJobRunSchema = type({
  'ActivityRuns?': type(BuildSystemSharedInterfacesIActivityRunSchema)
    .array()
    .describe('ActivityRuns'),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('end date'),
  'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('job id'),
  'JobRunID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'JobRunID',
  ),
  'Parameters?': type(BuildSystemSharedInterfacesIParameterValueSchema)
    .array()
    .describe('Parameters'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start Date'),
  'Status?': type("'Ready' | 'InProgress' | 'Succeeded' | 'Cancelled' | 'Failed'").describe(
    'status',
  ),
})
  .describe('interface of JobRun')
  .configure({ ref: 'BuildSystem.Shared.Interfaces.IJobRun' })

export type BuildSystemSharedInterfacesIJobRun =
  typeof BuildSystemSharedInterfacesIJobRunSchema.infer

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = type({
  'AttributeTemplate?': type('string').describe(
    'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
  ),
  'BuildDefinitionID?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
  ),
  'CategoryTemplate?': type('string').describe(
    'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
  ),
  Description: type('string').describe('A description for the Content Submission Type'),
  'Enabled?': type('boolean').describe(
    'Indicates whether this submission type is available to be used',
  ),
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the Content Submission Type',
  ),
  'InventoryPackageID?': type('string').describe(
    'The ID of the Inventory Package from which to read the version of the package installed.',
  ),
  'JobID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
  ),
  Name: type('string').describe('The Name of the Content Submission Type'),
  'ReleaseNotesDescription?': type('string').describe(
    'A description of how release notes for this Content Submission Type are used',
  ),
})
  .describe('A type of content available for submission')
  .configure({ ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionType' })

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType =
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema.infer

export const DealerDBModelsEDTLiteRegistrationSchema = type({
  'DealerCode?': type('string').describe('The dealer code with which the EDT Lite was created.'),
  ExpirationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which the content of the EDT Lite expires.'),
  InstanceID: type('string').describe('The identifier for the EDT Lite.'),
  VoucherCode: type('string').describe('The voucher code with which the EDT Lite was created.'),
})
  .describe('Registration for an EDT Lite')
  .configure({ ref: 'DealerDB.Models.EDTLiteRegistration' })

export type DealerDBModelsEDTLiteRegistration = typeof DealerDBModelsEDTLiteRegistrationSchema.infer

export const DealerDBModelsLicenseActivationSchema = type({
  'Key?': type('string').describe(
    'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
  ),
  'LicenseData?': type('string').describe('The license data in base64 format.'),
}).configure({ ref: 'DealerDB.Models.LicenseActivation' })

export type DealerDBModelsLicenseActivation = typeof DealerDBModelsLicenseActivationSchema.infer

export const DealerDBModelsLicenseActivationConfirmSchema = type({
  LicenseVersion: type('string').describe('The license version to confirm'),
}).configure({ ref: 'DealerDB.Models.LicenseActivationConfirm' })

export type DealerDBModelsLicenseActivationConfirm =
  typeof DealerDBModelsLicenseActivationConfirmSchema.infer

export const DealerDBModelsLicenseActivationCreateSchema = type({
  DealerCode: type('string').describe('The Dealer Code of the dealer activating the license'),
  'LicenseActivationType?': type("'EDT' | 'EDTLite'").describe(
    'The type of license to create (e.g. EDT, EDT Lite)',
  ),
  PostalCode: type('string').describe("The dealer's postal code (zip code)"),
  SystemInfo: type('string').describe('Information about  the system being activated'),
  VoucherCode: type('string').describe('The Voucher Code to use for activation'),
}).configure({ ref: 'DealerDB.Models.LicenseActivationCreate' })

export type DealerDBModelsLicenseActivationCreate =
  typeof DealerDBModelsLicenseActivationCreateSchema.infer

export const DealerDBModelsLicenseActivationUpdateSchema = type({
  LicenseVersion: type('string').describe('The license version to update'),
  'SystemInfo?': type('string').describe('Information about  the system being activated'),
}).configure({ ref: 'DealerDB.Models.LicenseActivationUpdate' })

export type DealerDBModelsLicenseActivationUpdate =
  typeof DealerDBModelsLicenseActivationUpdateSchema.infer

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = type({
  'LanguageIDs?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The IDs of languages for which translaions in this translation set have been requested',
    ),
  'StringCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count of unique string definitions contained in this translation set',
  ),
})
  .describe('Statistics for a translation set')
  .configure({ ref: 'GlobalResources.Shared.Models.TranslationSetStatistics' })

export type GlobalResourcesSharedModelsTranslationSetStatistics =
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema.infer

export const SystemObjectSchema = type({}).configure({ ref: 'System.Object' })

export type SystemObject = typeof SystemObjectSchema.infer

export const UpdateSystemModelsAttributeValueSchema = type({
  Key: type('string').describe('The attribute name'),
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read Only. The timestamp.'),
  'Value?': type('string').describe('The value'),
}).configure({ ref: 'UpdateSystem.Models.AttributeValue' })

export type UpdateSystemModelsAttributeValue = typeof UpdateSystemModelsAttributeValueSchema.infer

export const UpdateSystemModelsCategorySchema = type({
  'Values?': type(UpdateSystemModelsAttributeValueSchema).array(),
  category: type('string').describe('The category name'),
}).configure({ ref: 'UpdateSystem.Models.Category' })

export type UpdateSystemModelsCategory = typeof UpdateSystemModelsCategorySchema.infer

export const UpdateSystemModelsCheckinResultSchema = type({
  'Packages?': type(UpdateSystemModelsPackageSchema)
    .array()
    .describe('The packages for the client to run.'),
  'RemovePackages?': type('string[]').describe('The package ids for the client to remove.'),
}).configure({ ref: 'UpdateSystem.Models.CheckinResult' })

export type UpdateSystemModelsCheckinResult = typeof UpdateSystemModelsCheckinResultSchema.infer

export const UpdateSystemModelsPackageReportSchema = type({
  'Categories?': type(UpdateSystemModelsCategorySchema)
    .array()
    .describe("The package report's categories."),
  'PackageDescription?': type('string').describe('Read Only. The package description'),
  'PackageID?': type('string').describe('The PackageID.'),
}).configure({ ref: 'UpdateSystem.Models.PackageReport' })

export type UpdateSystemModelsPackageReport = typeof UpdateSystemModelsPackageReportSchema.infer

export const UpdateSystemModelsClientInfoSchema = type({
  'ClientID?': type('string').describe('The id of the client'),
  'Package?': type(UpdateSystemModelsPackageReportSchema).array().describe('The packages'),
}).configure({ ref: 'UpdateSystem.Models.ClientInfo' })

export type UpdateSystemModelsClientInfo = typeof UpdateSystemModelsClientInfoSchema.infer

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = type({
  'BundleNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ClientCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReleaseName?': 'string',
}).configure({ ref: 'UpdateSystem.Models.UpdateMetricsData.ActiveVersionByClientRecord' })

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord =
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema.infer

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = type({
  'ClientCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'State?': 'string',
}).configure({ ref: 'UpdateSystem.Models.UpdateMetricsData.CurrentStateByClientRecord' })

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord =
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema.infer

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = type({
  'ClientCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorCode?': 'string',
  'LongDescription?': 'string',
  'ShortDescription?': 'string',
}).configure({ ref: 'UpdateSystem.Models.UpdateMetricsData.PackageErrorsRecord' })

export type UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord =
  typeof UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema.infer

export const UpdateSystemModelsUpdateMetricsDataSchema = type({
  'ActiveVersion?': type('string').describe('Active version (bundle number) of update type.'),
  'ActiveVersionByClient?': type(
    UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema,
  )
    .array()
    .describe('Generic collection that is of type ActiveVersionByClientRecord'),
  'CurrentStateByClient?': type(UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema)
    .array()
    .describe('Generic collection that is of type CurrentStateByClientRecord'),
  'CutOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date that has been configured to only show the most recent clients with a cut off date. (Ex. year from current date)',
  ),
  'DataRefreshed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Data was refreshed at this time.'),
  'FilteredClientCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Sum of clients represented\r\n            Filtered by updateType and lastCheckedInDate',
  ),
  'PackageErrors?': type(UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema)
    .array()
    .describe('Generic collection that is of type PackageErrorsRecord'),
  'TotalClientCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total clients we have ever serviced'),
})
  .describe('Model that retrieves the data for UpdateMetrics')
  .configure({ ref: 'UpdateSystem.Models.UpdateMetricsData' })

export type UpdateSystemModelsUpdateMetricsData =
  typeof UpdateSystemModelsUpdateMetricsDataSchema.infer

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
        type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
      ),
    },
    'application/xml': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
      ),
    },
    'text/json': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
      ),
    },
    'text/xml': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
      ),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
      ),
    },
    'application/xml': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
      ),
    },
    'text/json': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
      ),
    },
    'text/xml': {
      schema: resolver(
        type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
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
      schema: resolver(type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    },
    'application/xml': {
      schema: resolver(type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    },
    'text/json': {
      schema: resolver(type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
    },
    'text/xml': {
      schema: resolver(type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()),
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
      schema: resolver(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    },
    'application/xml': {
      schema: resolver(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    },
    'text/json': {
      schema: resolver(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()),
    },
    'text/xml': { schema: resolver(type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()) },
  },
  required: true,
}
