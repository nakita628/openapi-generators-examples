import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
}).describe('An AGCO Power ECU')

export type AGCOPowerServicesModelsECU = typeof AGCOPowerServicesModelsECUSchema.infer

export const AGCOPowerServicesModelsProductionDataSchema = type({
  DataType: type('string').describe(
    "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
  ),
  DataValues: type('string').describe('Raw values of the calibration data'),
}).describe('Production data for an AGCO Power engine.')

export type AGCOPowerServicesModelsProductionData =
  typeof AGCOPowerServicesModelsProductionDataSchema.infer

export const AGCOPowerServicesModelsUserStatusSchema = type({
  DealerCode: type('string').describe('The dealer code of the voucher'),
  'State?': type("'Active' | 'Inactive' | 'None'").describe('The state of the voucher'),
  VoucherCode: type('string').describe('The voucher code'),
}).describe('Status of a voucher in the AGCO Power system')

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
})

export type AuthorizationCodesSharedModelsDataField =
  typeof AuthorizationCodesSharedModelsDataFieldSchema.infer

export const AuthorizationCodesSharedModelsValidationFieldSchema = type({
  Name: type('string').describe('The name of the field.'),
  Type: type(
    "'Boolean' | 'Float' | 'Int' | 'StringCaseInsensitive' | 'StringCaseSensitive'",
  ).describe('The type for this validation field.'),
})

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
}).describe('Represents the model used to define how a type of authorization code is generated.')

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
}).describe('Metadata for the paged response')

export type APIPagedResponseMetadata = typeof APIPagedResponseMetadataSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  type({
    'Entities?': type(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema).array(),
    'Metadata?': APIPagedResponseMetadataSchema,
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema.infer

export const AuthorizationCodesSharedModelsParameterSchema = type({
  Name: type('string').describe('The name of the parameter. May not be updated.'),
  Value: type('string').describe('The value of the parameter. May not be updated.'),
}).describe('A parameter used to create an authorization code.')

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
}).describe(
  'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
)

export type AuthorizationCodesSharedModelsAuthorizationCode =
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = type({
  'Entities?': type(AuthorizationCodesSharedModelsAuthorizationCodeSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
})

export type AuthorizationCodesSharedModelsAuthorizationContactInformation =
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  type({
    'Entities?': type(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema).array(),
    'Metadata?': APIPagedResponseMetadataSchema,
  })

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema.infer

export const AuthorizationCodesSharedModelsCategorySchema = type({
  'Description?': type('string').describe('A description of the Category.'),
  'ID?': type('string').describe('The ID of the Category.'),
  'Name?': type('string').describe('The Name of the Category.'),
}).describe('A category for Authorization Code Definitions')

export type AuthorizationCodesSharedModelsCategory =
  typeof AuthorizationCodesSharedModelsCategorySchema.infer

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = type({
  'Email?': 'string',
  'Name?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Username?': 'string',
})

export type AuthorizationCodesSharedModelsAuthorizationCodeUser =
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema.infer

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = type({
  'Categories?': type(AuthorizationCodesSharedModelsCategorySchema).array(),
  'User?': AuthorizationCodesSharedModelsAuthorizationCodeUserSchema,
})

export type AuthorizationCodesSharedModelsCategoryUserReport =
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = type({
  'Entities?': type(AuthorizationCodesSharedModelsCategoryUserReportSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport =
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema.infer

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = type({
  'Entities?': type(AuthorizationCodesSharedModelsCategorySchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('A language used for string translations.')

export type GlobalResourcesSharedModelsFileDownload =
  typeof GlobalResourcesSharedModelsFileDownloadSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsFileDownloadSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload =
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema.infer

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = type({
  'Id?': type('string').describe('The Id of the GlobalImage Categories.'),
  Name: type('string').describe('The name of the globalImage Catetory.'),
}).describe('An image category from the Global Image library.')

export type GlobalResourcesSharedModelsGlobalImageCategory =
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = type({
  'Entities?': type(GlobalResourcesSharedModelsGlobalImageCategorySchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('An image from the Global Image library.')

export type GlobalResourcesSharedModelsGlobalImage =
  typeof GlobalResourcesSharedModelsGlobalImageSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsGlobalImageSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('A language used for string translations.')

export type GlobalResourcesSharedModelsLanguage =
  typeof GlobalResourcesSharedModelsLanguageSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsLanguageSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('A translation of a string in a specific language')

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
}).describe('The definition of a string to be translated')

export type GlobalResourcesSharedModelsStringDefinition =
  typeof GlobalResourcesSharedModelsStringDefinitionSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsStringDefinitionSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition =
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsStringTranslationSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('A request to translate specified strings into specified locales')

export type GlobalResourcesSharedModelsTranslationRequest =
  typeof GlobalResourcesSharedModelsTranslationRequestSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationRequestSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('An attribute of a')

export type GlobalResourcesSharedModelsTranslationSetAttribute =
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('Information needed to translate a string in a translation set')

export type GlobalResourcesSharedModelsTranslationSetSourceString =
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetSourceStringSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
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
}).describe(
  'The resulting translation in a translation set.  is the  to which the string will be translated.',
)

export type GlobalResourcesSharedModelsTranslationSetString =
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetStringSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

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
}).describe('A set of strings submitted for translation')

export type GlobalResourcesSharedModelsTranslationSet =
  typeof GlobalResourcesSharedModelsTranslationSetSchema.infer

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = type({
  'Entities?': type(GlobalResourcesSharedModelsTranslationSetSchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet =
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema.infer

export const OASSupportSharedModelsTranslationKeySchema = type({
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier for the translationKey. Read Only.',
  ),
  KeyName: type('string').describe('The key name of the item. One example is tkODX_HWIKM14R01'),
  StringID: type('string').describe('Foreign key to StringDefinitionID'),
}).describe(
  'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
)

export type OASSupportSharedModelsTranslationKey =
  typeof OASSupportSharedModelsTranslationKeySchema.infer

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = type({
  'Entities?': type(OASSupportSharedModelsTranslationKeySchema).array(),
  'Metadata?': APIPagedResponseMetadataSchema,
})

export type APIIPagedResponseOASSupportSharedModelsTranslationKey =
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema.infer

export const APIModelsApiErrorSchema = type({
  'DeveloperMessage?': 'string',
  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MoreInfo?': 'string',
  'UserMessage?': 'string',
})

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
})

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
})

export type APIModelsCredentials = typeof APIModelsCredentialsSchema.infer

export const APIModelsLogSchema = type({
  'ID?': 'string',
  'Message?': 'string',
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type APIModelsLog = typeof APIModelsLogSchema.infer

export const APIModelsNotificationSchema = type({
  'CC_Addresses?': 'string[]',
  IsBodyHtml: 'boolean',
  MessageBody: 'string',
  Subject: 'string',
  To_Addresses: 'string[]',
})

export type APIModelsNotification = typeof APIModelsNotificationSchema.infer

export const APIModelsPasswordResetSchema = type({
  NewPassword: type('string').describe('The new password'),
  Token: type('string').describe('The password reset token'),
})

export type APIModelsPasswordReset = typeof APIModelsPasswordResetSchema.infer

export const APIModelsPasswordResetRequestSchema = type({
  ParameterName: type('string').describe(
    'The query string parameter name to use for supplying the password reset token',
  ),
  Url: type('string').describe('The URL to direct the user to reset the password.'),
  Username: type('string').describe('The username to reset the password for'),
})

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
})

export type APIModelsPermission = typeof APIModelsPermissionSchema.infer

export const APIModelsRoleSchema = type({
  Description: type('string').describe('Role description'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The role's identifier.",
  ),
  Name: type('string')
    .and(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
    .describe('The name of the role. Must be alpha-numeric strings separated by a period (.).'),
}).describe('Defines an API Role')

export type APIModelsRole = typeof APIModelsRoleSchema.infer

export const APIModelsRolePermissionChangeSchema = type({
  Action: type("'Grant' | 'Revoke'").describe('The action to take.'),
  Permission: type('string').describe('The name of the permission to grant or revoke.'),
}).describe('Change to the Permissions that a Role is given.')

export type APIModelsRolePermissionChange = typeof APIModelsRolePermissionChangeSchema.infer

export const APIModelsRoleUserChangeSchema = type({
  Action: type("'Grant' | 'Revoke'").describe('The action to take with the user'),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of the User',
  ),
})

export type APIModelsRoleUserChange = typeof APIModelsRoleUserChangeSchema.infer

export const APIModelsTokenOptionsSchema = type({
  'BearerAction?': type("'None' | 'Reset' | 'Disable'").describe(
    'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
  ),
  'MACAction?': type("'None' | 'Reset' | 'Disable'").describe(
    'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
  ),
})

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
})

export type APIModelsUser = typeof APIModelsUserSchema.infer

export const APIModelsUserEffectivePermissionSchema = type({
  'PermissionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PermissionName?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type APIModelsUserEffectivePermission = typeof APIModelsUserEffectivePermissionSchema.infer

export const APIModelsUserRoleChangeSchema = type({
  Action: type("'Grant' | 'Revoke'").describe('The action to take with the role'),
  Name: type('string').describe('The name of the role'),
})

export type APIModelsUserRoleChange = typeof APIModelsUserRoleChangeSchema.infer

export const APIPagedResponseAPIModelsLogSchema = type({
  Entities: type(APIModelsLogSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseAPIModelsLog = typeof APIPagedResponseAPIModelsLogSchema.infer

export const APIPagedResponseAPIModelsPermissionSchema = type({
  Entities: type(APIModelsPermissionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseAPIModelsPermission =
  typeof APIPagedResponseAPIModelsPermissionSchema.infer

export const APIPagedResponseAPIModelsRoleSchema = type({
  Entities: type(APIModelsRoleSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseAPIModelsRole = typeof APIPagedResponseAPIModelsRoleSchema.infer

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = type({
  Entities: type(APIModelsUserEffectivePermissionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseAPIModelsUserEffectivePermission =
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema.infer

export const APIPagedResponseAPIModelsUserSchema = type({
  Entities: type(APIModelsUserSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseAPIModelsUser = typeof APIPagedResponseAPIModelsUserSchema.infer

export const BuildSystemSharedDTOParameterValueSchema = type({
  'Direction?': type("'Input' | 'Output'").describe('The parameter direction (Input or Output)'),
  'Name?': type('string').describe('The name of the parameter this value is for'),
  'Value?': type('string').describe('The parameter value in string representation'),
}).describe('A DTO for an IParameterValue')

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
}).describe('A DTO for an IActivityRunStatus')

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
}).describe('A DTO for an IParameterMapping')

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
}).describe('A DTO for an IActivityStep')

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
}).describe('A DTO for an IActivityRun')

export type BuildSystemSharedDTOActivityRun = typeof BuildSystemSharedDTOActivityRunSchema.infer

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = type({
  Entities: type(BuildSystemSharedDTOActivityRunSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseBuildSystemSharedDTOActivityRun =
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema.infer

export const BuildSystemSharedDTOParameterSchema = type({
  'Direction?': type("'Input' | 'Output'").describe('The parameter direction (Input or Output)'),
  'Name?': type('string').describe('The name of the parameter'),
  'Type?': type("'String' | 'Boolean' | 'Integer' | 'Float' | 'StringDictionary'").describe(
    'The data type of the parameter',
  ),
}).describe('A DTO for an IParameter')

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
}).describe('A DTO for an IActivity')

export type BuildSystemSharedDTOActivity = typeof BuildSystemSharedDTOActivitySchema.infer

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = type({
  Entities: type(BuildSystemSharedDTOActivitySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseBuildSystemSharedDTOActivity =
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema.infer

export const BuildSystemSharedDTOAgentStatusSchema = type({
  'LastStatusUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ReadOnly. The UTC date and time of the last status update'),
  Online: type('boolean').describe('Indicates if the agent is online'),
}).describe('A DTO for an IAgentStatus')

export type BuildSystemSharedDTOAgentStatus = typeof BuildSystemSharedDTOAgentStatusSchema.infer

export const BuildSystemSharedDTOStepConfigurationSchema = type({
  'Configurations?': type('string[]').describe(
    'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
  ),
  StepImplementationID: type('string').describe(
    'The Implementation ID of the step this configuration is for',
  ),
}).describe('Step Configuration')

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
}).describe('A DTO for an IAgent')

export type BuildSystemSharedDTOAgent = typeof BuildSystemSharedDTOAgentSchema.infer

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = type({
  Entities: type(BuildSystemSharedDTOAgentSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('A DTO for an IJobRun')

export type BuildSystemSharedDTOJobRun = typeof BuildSystemSharedDTOJobRunSchema.infer

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = type({
  Entities: type(BuildSystemSharedDTOJobRunSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('A DTO for an IJobActivity')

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
}).describe('A DTO for an IJob')

export type BuildSystemSharedDTOJob = typeof BuildSystemSharedDTOJobSchema.infer

export const APIPagedResponseBuildSystemSharedDTOJobSchema = type({
  Entities: type(BuildSystemSharedDTOJobSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('Step')

export type BuildSystemSharedDTOStep = typeof BuildSystemSharedDTOStepSchema.infer

export const APIPagedResponseBuildSystemSharedDTOStepSchema = type({
  Entities: type(BuildSystemSharedDTOStepSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('An attribute of a definition of the content for submission')

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  }).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('The definition of the content for submission')

export type ContentSubmissionSharedBusinessEntitiesContentDefinition =
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = type({
  Entities: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('ContentReleaseVersion class')

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion =
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  }).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('The definition of the content for submission')

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  }).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('A content submission')

export type ContentSubmissionSharedBusinessEntitiesContentSubmission =
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = type({
  Entities: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('Release class')

export type ContentSubmissionSharedBusinessEntitiesRelease =
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = type({
  Entities: type(ContentSubmissionSharedBusinessEntitiesReleaseSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('Relationship indicating that a User can manage submissions for the Content')

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition =
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema.infer

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  type({
    Entities: type(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema).array(),
    Metadata: APIPagedResponseMetadataSchema,
  }).describe('A response containing a page of results and metadata concerning the results')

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
})

export type DealerDBModelsDealer = typeof DealerDBModelsDealerSchema.infer

export const APIPagedResponseDealerDBModelsDealerSchema = type({
  Entities: type(DealerDBModelsDealerSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseDealerDBModelsDealer =
  typeof APIPagedResponseDealerDBModelsDealerSchema.infer

export const DealerDBModelsDealersPerCountrySchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Country?': 'string',
})

export type DealerDBModelsDealersPerCountry = typeof DealerDBModelsDealersPerCountrySchema.infer

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = type({
  Entities: type(DealerDBModelsDealersPerCountrySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type DealerDBModelsLicense = typeof DealerDBModelsLicenseSchema.infer

export const APIPagedResponseDealerDBModelsLicenseSchema = type({
  Entities: type(DealerDBModelsLicenseSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type DealerDBModelsVoucherHistory = typeof DealerDBModelsVoucherHistorySchema.infer

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = type({
  Entities: type(DealerDBModelsVoucherHistorySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
}).describe('A voucher for EDT activation')

export type DealerDBModelsVoucher = typeof DealerDBModelsVoucherSchema.infer

export const APIPagedResponseDealerDBModelsVoucherSchema = type({
  Entities: type(DealerDBModelsVoucherSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsPackageType = typeof UpdateSystemModelsPackageTypeSchema.infer

export const UpdateSystemModelsAvailableSubscriptionSchema = type({
  'PackageType?': UpdateSystemModelsPackageTypeSchema,
  'SubscriptionType?': type("'Required' | 'IncludeByDefault' | 'ExcludeByDefault'").describe(
    'The type of subscription supported.',
  ),
})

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
})

export type UpdateSystemModelsUpdateGroup = typeof UpdateSystemModelsUpdateGroupSchema.infer

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = type({
  'AvailableSubscriptions?': type(UpdateSystemModelsAvailableSubscriptionSchema)
    .array()
    .describe('The available subscriptions for this update group.'),
  'UpdateGroup?': UpdateSystemModelsUpdateGroupSchema,
})

export type UpdateSystemModelsAvailableUpdateGroupSubscription =
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema.infer

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = type({
  Entities: type(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsBundle = typeof UpdateSystemModelsBundleSchema.infer

export const APIPagedResponseUpdateSystemModelsBundleSchema = type({
  Entities: type(UpdateSystemModelsBundleSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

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
})

export type UpdateSystemModelsPagedClientStatusMetadata =
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema.infer

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  type({
    Entities: type(UpdateSystemModelsClientStatusSchema).array(),
    Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
  }).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsClient = typeof UpdateSystemModelsClientSchema.infer

export const APIPagedResponseUpdateSystemModelsClientSchema = type({
  Entities: type(UpdateSystemModelsClientSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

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
})

export type UpdateSystemModelsPackageStatusSummary =
  typeof UpdateSystemModelsPackageStatusSummarySchema.infer

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = type({
  Entities: type(UpdateSystemModelsPackageStatusSummarySchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsPackageTypeIDtoBundle =
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema.infer

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = type({
  Entities: type(UpdateSystemModelsPackageTypeIDtoBundleSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle =
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema.infer

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = type({
  Entities: type(UpdateSystemModelsPackageTypeSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsPackage = typeof UpdateSystemModelsPackageSchema.infer

export const APIPagedResponseUpdateSystemModelsPackageSchema = type({
  Entities: type(UpdateSystemModelsPackageSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsPriorityPackage = typeof UpdateSystemModelsPriorityPackageSchema.infer

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = type({
  Entities: type(UpdateSystemModelsPriorityPackageSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsUpdateGroupClientRelationship =
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema.infer

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = type({
  Entities: type(UpdateSystemModelsUpdateGroupClientRelationshipSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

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
})

export type UpdateSystemModelsUpdateGroupSubscription =
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema.infer

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = type({
  Entities: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription =
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema.infer

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = type({
  Entities: type(UpdateSystemModelsUpdateGroupSchema).array(),
  Metadata: APIPagedResponseMetadataSchema,
}).describe('A response containing a page of results and metadata concerning the results')

export type APIPagedResponseUpdateSystemModelsUpdateGroup =
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema.infer

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = type({
  'ExpirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'IsValid?': 'boolean',
})

export type AuthorizationCodesSharedModelsCodeValidationModel =
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema.infer

export const BuildSystemSharedInterfacesIParameterValueSchema = type({
  'Direction?': type("'Input' | 'Output'").describe(
    'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
  ),
  'Name?': type('string').describe('Gets or sets the name of the parameter.'),
  'Value?': type('string').describe('Gets or sets the value of the parameter.'),
}).describe('Declares members that must be implemented by parameter value objects.')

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
}).describe(
  'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
)

export type BuildSystemSharedInterfacesIActivityRunStatus =
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema.infer

export const BuildSystemSharedInterfacesIParameterMappingSchema = type({
  'Name?': type('string').describe('name'),
  'Source?': type('string').describe('Source'),
  'SourceType?': type("'Constant' | 'Variable'").describe('SourceType'),
}).describe('IParameterMapping')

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
}).describe('IActivityStep')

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
}).describe('IActivityRun')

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
}).describe('interface of JobRun')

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
}).describe('A type of content available for submission')

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType =
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema.infer

export const DealerDBModelsEDTLiteRegistrationSchema = type({
  'DealerCode?': type('string').describe('The dealer code with which the EDT Lite was created.'),
  ExpirationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which the content of the EDT Lite expires.'),
  InstanceID: type('string').describe('The identifier for the EDT Lite.'),
  VoucherCode: type('string').describe('The voucher code with which the EDT Lite was created.'),
}).describe('Registration for an EDT Lite')

export type DealerDBModelsEDTLiteRegistration = typeof DealerDBModelsEDTLiteRegistrationSchema.infer

export const DealerDBModelsLicenseActivationSchema = type({
  'Key?': type('string').describe(
    'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
  ),
  'LicenseData?': type('string').describe('The license data in base64 format.'),
})

export type DealerDBModelsLicenseActivation = typeof DealerDBModelsLicenseActivationSchema.infer

export const DealerDBModelsLicenseActivationConfirmSchema = type({
  LicenseVersion: type('string').describe('The license version to confirm'),
})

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
})

export type DealerDBModelsLicenseActivationCreate =
  typeof DealerDBModelsLicenseActivationCreateSchema.infer

export const DealerDBModelsLicenseActivationUpdateSchema = type({
  LicenseVersion: type('string').describe('The license version to update'),
  'SystemInfo?': type('string').describe('Information about  the system being activated'),
})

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
}).describe('Statistics for a translation set')

export type GlobalResourcesSharedModelsTranslationSetStatistics =
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema.infer

export const SystemObjectSchema = type({})

export type SystemObject = typeof SystemObjectSchema.infer

export const UpdateSystemModelsAttributeValueSchema = type({
  Key: type('string').describe('The attribute name'),
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read Only. The timestamp.'),
  'Value?': type('string').describe('The value'),
})

export type UpdateSystemModelsAttributeValue = typeof UpdateSystemModelsAttributeValueSchema.infer

export const UpdateSystemModelsCategorySchema = type({
  'Values?': type(UpdateSystemModelsAttributeValueSchema).array(),
  category: type('string').describe('The category name'),
})

export type UpdateSystemModelsCategory = typeof UpdateSystemModelsCategorySchema.infer

export const UpdateSystemModelsCheckinResultSchema = type({
  'Packages?': type(UpdateSystemModelsPackageSchema)
    .array()
    .describe('The packages for the client to run.'),
  'RemovePackages?': type('string[]').describe('The package ids for the client to remove.'),
})

export type UpdateSystemModelsCheckinResult = typeof UpdateSystemModelsCheckinResultSchema.infer

export const UpdateSystemModelsPackageReportSchema = type({
  'Categories?': type(UpdateSystemModelsCategorySchema)
    .array()
    .describe("The package report's categories."),
  'PackageDescription?': type('string').describe('Read Only. The package description'),
  'PackageID?': type('string').describe('The PackageID.'),
})

export type UpdateSystemModelsPackageReport = typeof UpdateSystemModelsPackageReportSchema.infer

export const UpdateSystemModelsClientInfoSchema = type({
  'ClientID?': type('string').describe('The id of the client'),
  'Package?': type(UpdateSystemModelsPackageReportSchema).array().describe('The packages'),
})

export type UpdateSystemModelsClientInfo = typeof UpdateSystemModelsClientInfoSchema.infer

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = type({
  'BundleNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ClientCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReleaseName?': 'string',
})

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord =
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema.infer

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = type({
  'ClientCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'State?': 'string',
})

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord =
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema.infer

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = type({
  'ClientCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorCode?': 'string',
  'LongDescription?': 'string',
  'ShortDescription?': 'string',
})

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
}).describe('Model that retrieves the data for UpdateMetrics')

export type UpdateSystemModelsUpdateMetricsData =
  typeof UpdateSystemModelsUpdateMetricsDataSchema.infer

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
      schema: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    },
    'application/x-www-form-urlencoded': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    },
    'application/xml': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    },
    'text/json': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    },
    'text/xml': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema).array(),
    },
  },
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    },
    'application/x-www-form-urlencoded': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    },
    'application/xml': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    },
    'text/json': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
    },
    'text/xml': {
      schema: type(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema).array(),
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
      schema: type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array(),
    },
    'application/x-www-form-urlencoded': {
      schema: type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array(),
    },
    'application/xml': {
      schema: type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array(),
    },
    'text/json': { schema: type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array() },
    'text/xml': { schema: type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array() },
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
    'application/json': { schema: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array() },
    'application/x-www-form-urlencoded': {
      schema: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array(),
    },
    'application/xml': { schema: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array() },
    'text/json': { schema: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array() },
    'text/xml': { schema: type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array() },
  },
  required: true,
}

export const getApiV2AftermarketServicesCertificatesHandler = defineHandler({
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const putApiV2AftermarketServicesECUsSerialNumberHandler = defineHandler({
  param: { '~standard': type({ serialNumber: 'string' })['~standard'] },
  query: { '~standard': type({ EDTInstanceId: 'string' })['~standard'] },
  form: { '~standard': AGCOPowerServicesModelsECUSchema['~standard'] },
  json: { '~standard': AGCOPowerServicesModelsECUSchema['~standard'] },
  response: { '~standard': AGCOPowerServicesModelsECUSchema['~standard'] },
})

export const getApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler = defineHandler({
  param: { '~standard': type({ serialNumber: 'string' })['~standard'] },
  query: { '~standard': type({ EDTInstanceId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler = defineHandler({
  param: { '~standard': type({ serialNumber: 'string' })['~standard'] },
  query: { '~standard': type({ EDTInstanceId: 'string' })['~standard'] },
  form: {
    '~standard': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiV2AftermarketServicesEnginesSerialNumberProductionDataHandler = defineHandler({
  param: { '~standard': type({ serialNumber: 'string' })['~standard'] },
  query: { '~standard': type({ EDTInstanceId: 'string' })['~standard'] },
  response: { '~standard': type(AGCOPowerServicesModelsProductionDataSchema).array()['~standard'] },
})

export const getApiV2AftermarketServicesHelloHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiV2AftermarketServicesUserStatusesHandler = defineHandler({
  query: { '~standard': type({ voucherCode: 'string', dealerCode: 'string' })['~standard'] },
  response: { '~standard': AGCOPowerServicesModelsUserStatusSchema['~standard'] },
})

export const putApiV2AftermarketServicesUserStatusesHandler = defineHandler({
  form: { '~standard': AGCOPowerServicesModelsUserStatusSchema['~standard'] },
  json: { '~standard': AGCOPowerServicesModelsUserStatusSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putApiV2AuthenticatedUsersUserIDTokensHandler = defineHandler({
  param: {
    '~standard': type({
      UserID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: { '~standard': APIModelsTokenOptionsSchema['~standard'] },
  json: { '~standard': APIModelsTokenOptionsSchema['~standard'] },
})

export const postApiV2AuthenticationHandler = defineHandler({
  form: { '~standard': APIModelsCredentialsSchema['~standard'] },
  json: { '~standard': APIModelsCredentialsSchema['~standard'] },
  response: { '~standard': APIModelsAuthenticatedUserSchema['~standard'] },
})

export const getApiV2AuthenticationIsAliveHandler = defineHandler({})

export const postApiV2AuthenticationRequestPasswordResetHandler = defineHandler({
  form: { '~standard': APIModelsPasswordResetRequestSchema['~standard'] },
  json: { '~standard': APIModelsPasswordResetRequestSchema['~standard'] },
})

export const postApiV2AuthenticationResetPaswordHandler = defineHandler({
  form: { '~standard': APIModelsPasswordResetSchema['~standard'] },
  json: { '~standard': APIModelsPasswordResetSchema['~standard'] },
})

export const getApiV2AuthorizationCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema['~standard'],
  },
})

export const postApiV2AuthorizationCategoriesHandler = defineHandler({
  form: { '~standard': AuthorizationCodesSharedModelsCategorySchema['~standard'] },
  json: { '~standard': AuthorizationCodesSharedModelsCategorySchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2AuthorizationCategoriesUsersHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema['~standard'],
  },
})

export const putApiV2AuthorizationCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: { '~standard': AuthorizationCodesSharedModelsCategorySchema['~standard'] },
  json: { '~standard': AuthorizationCodesSharedModelsCategorySchema['~standard'] },
})

export const deleteApiV2AuthorizationCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV2AuthorizationCategoriesIdUsersUserIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      userID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiV2AuthorizationCategoriesIdUsersUserIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      userID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2AuthorizationCodeDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema['~standard'],
  },
})

export const postApiV2AuthorizationCodeDefinitionsHandler = defineHandler({
  form: {
    '~standard': type({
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
    )['~standard'],
  },
  json: {
    '~standard': AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string', categoryID: 'string' })['~standard'] },
})

export const deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string', categoryID: 'string' })['~standard'] },
})

export const getApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema['~standard'],
  },
})

export const putApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    )['~standard'],
  },
  json: {
    '~standard': AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema['~standard'],
  },
})

export const deleteApiV2AuthorizationCodeDefinitionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV2AuthorizationCodesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema['~standard'],
  },
})

export const postApiV2AuthorizationCodesHandler = defineHandler({
  form: {
    '~standard': type({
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
    )['~standard'],
  },
  json: { '~standard': AuthorizationCodesSharedModelsAuthorizationCodeSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2AuthorizationCodesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AuthorizationCodesSharedModelsAuthorizationCodeSchema['~standard'] },
})

export const putApiV2AuthorizationCodesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    )['~standard'],
  },
  json: { '~standard': AuthorizationCodesSharedModelsAuthorizationCodeSchema['~standard'] },
})

export const deleteApiV2AuthorizationCodesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2AuthorizationCodesIdContactInformationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': AuthorizationCodesSharedModelsAuthorizationContactInformationSchema['~standard'],
  },
})

export const getApiV2AuthorizationCodesIdValidateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AuthorizationCodesSharedModelsCodeValidationModelSchema['~standard'] },
})

export const getApiV2AuthorizationContactInformationHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema[
        '~standard'
      ],
  },
})

export const postApiV2AuthorizationContactInformationHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': AuthorizationCodesSharedModelsAuthorizationContactInformationSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2BrandsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV2BundlesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsBundleSchema['~standard'] },
})

export const postApiV2BundlesHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsBundleSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2BundlesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsBundleSchema['~standard'] },
})

export const putApiV2BundlesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsBundleSchema['~standard'] },
})

export const deleteApiV2BundlesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const getApiV2ClientsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsClientSchema['~standard'] },
})

export const getApiV2ClientsClientIDCachedFilesHandler = defineHandler({
  param: { '~standard': type({ ClientID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      Expired: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV2ClientsClientIDPackageReportsHandler = defineHandler({
  param: { '~standard': type({ ClientID: 'string' })['~standard'] },
  response: { '~standard': type(UpdateSystemModelsPackageReportSchema).array()['~standard'] },
})

export const putApiV2ClientsClientIDPackageReportsHandler = defineHandler({
  param: { '~standard': type({ ClientID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageReportSchema['~standard'] },
})

export const putApiV2ClientsClientIDPackageReportsBatchHandler = defineHandler({
  param: { '~standard': type({ ClientID: 'string' })['~standard'] },
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: { '~standard': type(UpdateSystemModelsPackageReportSchema).array()['~standard'] },
})

export const getApiV2ClientsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsClientSchema['~standard'] },
})

export const putApiV2ClientsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: { '~standard': UpdateSystemModelsClientSchema['~standard'] },
  json: { '~standard': UpdateSystemModelsClientSchema['~standard'] },
})

export const getApiV2ClientsIDAvailableUpdateGroupSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema['~standard'],
  },
})

export const getApiV2ClientsIDUpdateGroupSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema['~standard'],
  },
})

export const putApiV2ContentDefinitionAttributesBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    ).array()['~standard'],
  },
})

export const putApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler = defineHandler(
  {
    param: {
      '~standard': type({
        contentDefinitionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    form: {
      '~standard': type({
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
      }).describe('An attribute of a definition of the content for submission')['~standard'],
    },
    json: {
      '~standard':
        ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema['~standard'],
    },
  },
)

export const deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        contentDefinitionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
  })

export const getApiV2ContentDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema['~standard'],
  },
})

export const postApiV2ContentDefinitionsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('The definition of the content for submission')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: {
    '~standard': type({
      contentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'includeAttributes?': 'string' })['~standard'] },
  response: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema['~standard'],
  },
})

export const putApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: {
    '~standard': type({
      contentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('The definition of the content for submission')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema['~standard'],
  },
})

export const deleteApiV2ContentDefinitionsContentDefinitionIDHandler = defineHandler({
  param: {
    '~standard': type({
      contentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2ContentDefinitionsContentDefinitionIDAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      contentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema[
        '~standard'
      ],
  },
})

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      contentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('An attribute of a definition of the content for submission')['~standard'],
  },
  json: {
    '~standard':
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesBatchHandler = defineHandler({
  param: {
    '~standard': type({
      contentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(
      ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
    ).array()['~standard'],
  },
})

export const getApiV2ContentReleasesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema[
        '~standard'
      ],
  },
})

export const postApiV2ContentReleasesHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('ContentReleaseVersion class')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: {
    '~standard': type({
      ContentReleaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema['~standard'],
  },
})

export const putApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: {
    '~standard': type({
      ContentReleaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('ContentReleaseVersion class')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema['~standard'],
  },
})

export const deleteApiV2ContentReleasesContentReleaseIdHandler = defineHandler({
  param: {
    '~standard': type({
      ContentReleaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiV2ContentSubmissionAttributesBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    ).array()['~standard'],
  },
})

export const putApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler = defineHandler(
  {
    param: {
      '~standard': type({
        contentSubmissionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    form: {
      '~standard': type({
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
      }).describe('The definition of the content for submission')['~standard'],
    },
    json: {
      '~standard':
        ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema['~standard'],
    },
  },
)

export const deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        contentSubmissionAttributeID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
  })

export const getApiV2ContentSubmissionTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema).array()[
      '~standard'
    ],
  },
})

export const postApiV2ContentSubmissionTypesHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A type of content available for submission')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema['~standard'],
  },
})

export const putApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A type of content available for submission')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema['~standard'],
  },
})

export const deleteApiV2ContentSubmissionTypesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2ContentSubmissionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema['~standard'],
  },
})

export const postApiV2ContentSubmissionsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A content submission')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'includeAttributes?': 'string' })['~standard'] },
  response: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema['~standard'],
  },
})

export const putApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A content submission')['~standard'],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema['~standard'],
  },
})

export const deleteApiV2ContentSubmissionsContentSubmissionIDHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2ContentSubmissionsContentSubmissionIDAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema[
        '~standard'
      ],
  },
})

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('The definition of the content for submission')['~standard'],
  },
  json: {
    '~standard':
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesBatchHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(
      ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
    ).array()['~standard'],
  },
})

export const getApiV2ContentSubmissionsContentSubmissionIDStatusHandler = defineHandler({
  param: {
    '~standard': type({
      contentSubmissionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeActivityRunDetails?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedInterfacesIJobRunSchema['~standard'] },
})

export const getApiV2DealerByCountryHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseDealerDBModelsDealersPerCountrySchema['~standard'] },
})

export const getApiV2DealersHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseDealerDBModelsDealerSchema['~standard'] },
})

export const getApiV2DealersDealerCodeHandler = defineHandler({
  param: { '~standard': type({ DealerCode: 'string' })['~standard'] },
  response: { '~standard': DealerDBModelsDealerSchema['~standard'] },
})

export const getApiV2FilesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema['~standard'],
  },
})

export const postApiV2FilesHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A language used for string translations.')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsFileDownloadSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2FilesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': GlobalResourcesSharedModelsFileDownloadSchema['~standard'] },
})

export const putApiV2FilesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    }).describe('A language used for string translations.')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsFileDownloadSchema['~standard'] },
})

export const deleteApiV2FilesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const getApiV2FilesIDFileContentsHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const putApiV2FilesIDFileContentsHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getApiV2GlobalImageCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema['~standard'],
  },
})

export const postApiV2GlobalImageCategoriesHandler = defineHandler({
  form: { '~standard': GlobalResourcesSharedModelsGlobalImageCategorySchema['~standard'] },
  json: { '~standard': GlobalResourcesSharedModelsGlobalImageCategorySchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2GlobalImageCategoriesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': GlobalResourcesSharedModelsGlobalImageCategorySchema['~standard'] },
})

export const getApiV2GlobalImagesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema['~standard'],
  },
})

export const postApiV2GlobalImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'overridePublisherOrDate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('An image from the Global Image library.')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsGlobalImageSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2GlobalImagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': GlobalResourcesSharedModelsGlobalImageSchema['~standard'] },
})

export const putApiV2GlobalImagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'overridePublisherOrDate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('An image from the Global Image library.')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsGlobalImageSchema['~standard'] },
})

export const deleteApiV2GlobalImagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const getApiV2GlobalImagesIDImageContentsHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'isFullImage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const putApiV2GlobalImagesIDImageContentsHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'isFullImage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getApiV2LanguagesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema['~standard'],
  },
})

export const postApiV2LanguagesHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A language used for string translations.')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsLanguageSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2LanguagesLocaleIDHandler = defineHandler({
  param: {
    '~standard': type({
      LocaleID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GlobalResourcesSharedModelsLanguageSchema['~standard'] },
})

export const putApiV2LanguagesLocaleIDHandler = defineHandler({
  param: {
    '~standard': type({
      LocaleID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A language used for string translations.')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsLanguageSchema['~standard'] },
})

export const deleteApiV2LanguagesLocaleIDHandler = defineHandler({
  param: {
    '~standard': type({
      LocaleID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV2LicenseActivationsHandler = defineHandler({
  form: { '~standard': DealerDBModelsLicenseActivationCreateSchema['~standard'] },
  json: { '~standard': DealerDBModelsLicenseActivationCreateSchema['~standard'] },
  response: { '~standard': DealerDBModelsLicenseActivationSchema['~standard'] },
})

export const postApiV2LicenseActivationsRegisterEDTLiteHandler = defineHandler({
  form: { '~standard': DealerDBModelsEDTLiteRegistrationSchema['~standard'] },
  json: { '~standard': DealerDBModelsEDTLiteRegistrationSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putApiV2LicenseActivationsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: { '~standard': DealerDBModelsLicenseActivationUpdateSchema['~standard'] },
  json: { '~standard': DealerDBModelsLicenseActivationUpdateSchema['~standard'] },
  response: { '~standard': DealerDBModelsLicenseActivationSchema['~standard'] },
})

export const putApiV2LicenseActivationsIDConfirmHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: { '~standard': DealerDBModelsLicenseActivationConfirmSchema['~standard'] },
  json: { '~standard': DealerDBModelsLicenseActivationConfirmSchema['~standard'] },
})

export const getApiV2LicensesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseDealerDBModelsLicenseSchema['~standard'] },
})

export const getApiV2LicensesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': DealerDBModelsLicenseSchema['~standard'] },
})

export const getApiV2LogsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsLogSchema['~standard'] },
})

export const postApiV2LogsHandler = defineHandler({
  query: { '~standard': type({ Message: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2LogsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': APIModelsLogSchema['~standard'] },
})

export const postApiV2NotificationsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': APIModelsNotificationSchema['~standard'] },
})

export const getApiV2PackageTypesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsPackageTypeSchema['~standard'] },
})

export const postApiV2PackageTypesHandler = defineHandler({
  form: {
    '~standard': type({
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
        .describe('The maximum number of "chained" delta packages to use when updating the client'),
      'PackageTypeID?': type('string').describe('Read Only. The package type id.'),
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageTypeSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2PackageTypesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsPackageTypeSchema['~standard'] },
})

export const putApiV2PackageTypesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
        .describe('The maximum number of "chained" delta packages to use when updating the client'),
      'PackageTypeID?': type('string').describe('Read Only. The package type id.'),
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageTypeSchema['~standard'] },
})

export const deleteApiV2PackageTypesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const postApiV2PackageTypesIdUsersUserIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      userID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiV2PackageTypesIdUsersUserIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      userID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2PackageTypetoBundlesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema['~standard'],
  },
})

export const putApiV2PackageTypetoBundlesHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageTypeIDtoBundleSchema['~standard'] },
})

export const postApiV2PackageTypetoBundlesHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageTypeIDtoBundleSchema['~standard'] },
})

export const deleteApiV2PackageTypetoBundlesHandler = defineHandler({
  query: { '~standard': type({ BundleID: 'string', PackageTypeID: 'string' })['~standard'] },
})

export const getApiV2PackagesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsPackageSchema['~standard'] },
})

export const postApiV2PackagesHandler = defineHandler({
  form: {
    '~standard': type({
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
      PackageTypeID: type('string').describe('The id of the package type this package belongs to.'),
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2PackagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsPackageSchema['~standard'] },
})

export const putApiV2PackagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
      PackageTypeID: type('string').describe('The id of the package type this package belongs to.'),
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPackageSchema['~standard'] },
})

export const deleteApiV2PackagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const getApiV2PermissionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsPermissionSchema['~standard'] },
})

export const postApiV2PermissionsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': APIModelsPermissionSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2PermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': APIModelsPermissionSchema['~standard'] },
})

export const putApiV2PermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': APIModelsPermissionSchema['~standard'] },
})

export const deleteApiV2PermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2PriorityPackagesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsPriorityPackageSchema['~standard'] },
})

export const postApiV2PriorityPackagesHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsPriorityPackageSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2PriorityPackagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsPriorityPackageSchema['~standard'] },
})

export const deleteApiV2PriorityPackagesIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const getApiV2ReleasesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema['~standard'],
  },
})

export const postApiV2ReleasesHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('Release class')['~standard'],
  },
  json: { '~standard': ContentSubmissionSharedBusinessEntitiesReleaseSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2ReleasesReleaseIdHandler = defineHandler({
  param: {
    '~standard': type({
      ReleaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ContentSubmissionSharedBusinessEntitiesReleaseSchema['~standard'] },
})

export const postApiV2ReleasesReleaseIdBundleBundleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ReleaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      BundleId: 'string',
    })['~standard'],
  },
})

export const deleteApiV2ReleasesReleaseIdBundleBundleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ReleaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      BundleId: 'string',
    })['~standard'],
  },
})

export const putApiV2ReleasesReleaseIdHandler = defineHandler({
  param: {
    '~standard': type({
      releaseId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('Release class')['~standard'],
  },
  json: { '~standard': ContentSubmissionSharedBusinessEntitiesReleaseSchema['~standard'] },
})

export const getApiV2ReportingBundleStatusSummaryHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema['~standard'],
  },
})

export const getApiV2ReportingBundlesInUpdateGroupHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsBundleSchema['~standard'] },
})

export const getApiV2ReportingClientInfoHandler = defineHandler({
  query: { '~standard': type({ ClientID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsClientInfoSchema['~standard'] },
})

export const getApiV2ReportingCurrentPackagesInUpdateGroupHandler = defineHandler({
  query: {
    '~standard': type({
      ID: 'string',
      'SubscriptionTypeFilter?': "'RequiredOnly' | 'Default' | 'All'",
    })['~standard'],
  },
  response: { '~standard': type(UpdateSystemModelsPackageSchema).array()['~standard'] },
})

export const getApiV2ReportingGetClientHandler = defineHandler({
  query: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsClientSchema['~standard'] },
})

export const getApiV2ReportingGetSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema['~standard'],
  },
})

export const getApiV2ReportingPackageStatusSummaryHandler = defineHandler({
  query: { '~standard': type({ PackageID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsPackageStatusSummarySchema['~standard'] },
})

export const getApiV2ReportingRegisteredClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'UpdateGroupID?': 'string',
      'ClientID?': 'string',
      'Tag?': 'string',
      'ReportResult?': 'string',
      'ReportResultIsValid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema[
        '~standard'
      ],
  },
})

export const getApiV2ReportingUpdateGroupsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsUpdateGroupSchema['~standard'] },
})

export const getApiV2ReportingUpdateMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      UpdateGroupID: 'string',
      'bundleNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UpdateSystemModelsUpdateMetricsDataSchema['~standard'] },
})

export const getApiV2RolesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsRoleSchema['~standard'] },
})

export const postApiV2RolesHandler = defineHandler({
  form: {
    '~standard': type({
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
        .describe('The name of the role. Must be alpha-numeric strings separated by a period (.).'),
    }).describe('Defines an API Role')['~standard'],
  },
  json: { '~standard': APIModelsRoleSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2RolesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': APIModelsRoleSchema['~standard'] },
})

export const putApiV2RolesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
        .describe('The name of the role. Must be alpha-numeric strings separated by a period (.).'),
    }).describe('Defines an API Role')['~standard'],
  },
  json: { '~standard': APIModelsRoleSchema['~standard'] },
})

export const deleteApiV2RolesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2RolesIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsPermissionSchema['~standard'] },
})

export const putApiV2RolesIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(APIModelsRolePermissionChangeSchema).array(),
    )['~standard'],
  },
  json: { '~standard': type(APIModelsRolePermissionChangeSchema).array()['~standard'] },
})

export const getApiV2RolesIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsUserSchema['~standard'] },
})

export const putApiV2RolesIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: { '~standard': type(APIModelsRoleUserChangeSchema).array()['~standard'] },
})

export const getApiV2StringDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'modifiedAfterTimestamp?': 'string',
      'includeTranslations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema['~standard'],
  },
})

export const putApiV2StringDefinitionsBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(GlobalResourcesSharedModelsStringDefinitionSchema).array()['~standard'],
  },
})

export const postApiV2StringDefinitionsBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(GlobalResourcesSharedModelsStringDefinitionSchema).array()['~standard'],
  },
})

export const getApiV2StringDefinitionsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeTranslations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeDeletedLanguages?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'languageIds?': 'string',
    })['~standard'],
  },
  response: { '~standard': GlobalResourcesSharedModelsStringDefinitionSchema['~standard'] },
})

export const getApiV2StringTranslationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'modifiedAfterTimestamp?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema['~standard'],
  },
})

export const putApiV2StringTranslationsBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(GlobalResourcesSharedModelsStringTranslationSchema).array()['~standard'],
  },
})

export const getApiV2StringTranslationsStringIdLanguageIdHandler = defineHandler({
  param: {
    '~standard': type({
      stringId: 'string',
      languageId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GlobalResourcesSharedModelsStringTranslationSchema['~standard'] },
})

export const putApiV2StringTranslationsStringIdLanguageIdHandler = defineHandler({
  param: {
    '~standard': type({
      stringId: 'string',
      languageId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A translation of a string in a specific language')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsStringTranslationSchema['~standard'] },
})

export const getApiV2TranslationKeysHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseOASSupportSharedModelsTranslationKeySchema['~standard'],
  },
})

export const postApiV2TranslationKeysHandler = defineHandler({
  form: {
    '~standard': type({
      'ID?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The identifier for the translationKey. Read Only.'),
      KeyName: type('string').describe('The key name of the item. One example is tkODX_HWIKM14R01'),
      StringID: type('string').describe('Foreign key to StringDefinitionID'),
    }).describe(
      'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
    )['~standard'],
  },
  json: { '~standard': OASSupportSharedModelsTranslationKeySchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2TranslationKeysIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': OASSupportSharedModelsTranslationKeySchema['~standard'] },
})

export const putApiV2TranslationKeysIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'ID?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The identifier for the translationKey. Read Only.'),
      KeyName: type('string').describe('The key name of the item. One example is tkODX_HWIKM14R01'),
      StringID: type('string').describe('Foreign key to StringDefinitionID'),
    }).describe(
      'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
    )['~standard'],
  },
  json: { '~standard': OASSupportSharedModelsTranslationKeySchema['~standard'] },
})

export const getApiV2TranslationRequestsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema['~standard'],
  },
})

export const postApiV2TranslationRequestsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A request to translate specified strings into specified locales')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsTranslationRequestSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2TranslationRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GlobalResourcesSharedModelsTranslationRequestSchema['~standard'] },
})

export const putApiV2TranslationRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'doResendRequest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A request to translate specified strings into specified locales')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsTranslationRequestSchema['~standard'] },
})

export const putApiV2TranslationRequestsIdStringsHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const putApiV2TranslationSetAttributesBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()[
      '~standard'
    ],
  },
})

export const putApiV2TranslationSetAttributesIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('An attribute of a')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsTranslationSetAttributeSchema['~standard'] },
})

export const deleteApiV2TranslationSetAttributesIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2TranslationSetsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema['~standard'],
  },
})

export const getApiV2TranslationSetsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'includeAttributes?': 'string' })['~standard'] },
  response: { '~standard': GlobalResourcesSharedModelsTranslationSetSchema['~standard'] },
})

export const putApiV2TranslationSetsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A set of strings submitted for translation')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsTranslationSetSchema['~standard'] },
})

export const getApiV2TranslationSetsIDAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema['~standard'],
  },
})

export const postApiV2TranslationSetsIDAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('An attribute of a')['~standard'],
  },
  json: { '~standard': GlobalResourcesSharedModelsTranslationSetAttributeSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postApiV2TranslationSetsIDAttributesBatchHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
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
    )['~standard'],
  },
  json: {
    '~standard': type(GlobalResourcesSharedModelsTranslationSetAttributeSchema).array()[
      '~standard'
    ],
  },
})

export const getApiV2TranslationSetsIDSourceStringsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema['~standard'],
  },
})

export const getApiV2TranslationSetsIDStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GlobalResourcesSharedModelsTranslationSetStatisticsSchema['~standard'] },
})

export const getApiV2TranslationSetsIDStringsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema['~standard'],
  },
})

export const putApiV2TranslationSetsIDStringsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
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
          'StringValue?': type('string').describe('The string value returned from the translator'),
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
    )['~standard'],
  },
  json: {
    '~standard': type(GlobalResourcesSharedModelsTranslationSetStringSchema).array()['~standard'],
  },
})

export const getApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema['~standard'],
  },
})

export const putApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  query: {
    '~standard': type({
      ClientID: 'string',
      UpdateGroupID: 'string',
      Active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiV2UpdateGroupClientRelationshipsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsUpdateGroupClientRelationshipSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2UpdateGroupClientRelationshipsRelationshipIDHandler = defineHandler({
  param: { '~standard': type({ RelationshipID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsUpdateGroupClientRelationshipSchema['~standard'] },
})

export const putApiV2UpdateGroupClientRelationshipsRelationshipIDHandler = defineHandler({
  param: { '~standard': type({ RelationshipID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsUpdateGroupClientRelationshipSchema['~standard'] },
})

export const getApiV2UpdateGroupSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema['~standard'],
  },
})

export const postApiV2UpdateGroupSubscriptionsHandler = defineHandler({
  form: {
    '~standard': type({
      ClientID: type('string').describe('The ClientID.'),
      Include: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True to receive content of type indicated by PackageTypeID.'),
      PackageTypeID: type('string').describe('The PackageType to set subscription status for'),
      UpdateGroupID: type('string').describe('The Update Group this subscription is relevant for.'),
      'UpdateGroupSubscriptionID?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsUpdateGroupSubscriptionSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putApiV2UpdateGroupSubscriptionsBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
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
      ).array(),
    )['~standard'],
  },
  json: { '~standard': type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()['~standard'] },
})

export const postApiV2UpdateGroupSubscriptionsBatchHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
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
      ).array(),
    )['~standard'],
  },
  json: { '~standard': type(UpdateSystemModelsUpdateGroupSubscriptionSchema).array()['~standard'] },
})

export const getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: {
    '~standard': type({
      UpdateGroupSubscriptionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UpdateSystemModelsUpdateGroupSubscriptionSchema['~standard'] },
})

export const putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: {
    '~standard': type({
      UpdateGroupSubscriptionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      ClientID: type('string').describe('The ClientID.'),
      Include: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True to receive content of type indicated by PackageTypeID.'),
      PackageTypeID: type('string').describe('The PackageType to set subscription status for'),
      UpdateGroupID: type('string').describe('The Update Group this subscription is relevant for.'),
      'UpdateGroupSubscriptionID?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsUpdateGroupSubscriptionSchema['~standard'] },
})

export const deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler = defineHandler({
  param: {
    '~standard': type({
      UpdateGroupSubscriptionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2UpdateGroupsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsUpdateGroupSchema['~standard'] },
})

export const postApiV2UpdateGroupsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsUpdateGroupSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2UpdateGroupsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  response: { '~standard': UpdateSystemModelsUpdateGroupSchema['~standard'] },
})

export const putApiV2UpdateGroupsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': UpdateSystemModelsUpdateGroupSchema['~standard'] },
})

export const deleteApiV2UpdateGroupsIDHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
})

export const getApiV2UpdateGroupsIDBundlesHandler = defineHandler({
  param: { '~standard': type({ ID: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseUpdateSystemModelsBundleSchema['~standard'] },
})

export const postApiV2UpdateGroupsIdUsersUserIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      userID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiV2UpdateGroupsIdUsersUserIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      userID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2UpdateSystemHandler = defineHandler({
  query: {
    '~standard': type({
      ClientID: 'string',
      Preview: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RunAllInventories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSystemModelsCheckinResultSchema['~standard'] },
})

export const getApiV2UserContentDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema[
        '~standard'
      ],
  },
})

export const postApiV2UserContentDefinitionsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('Relationship indicating that a User can manage submissions for the Content')[
      '~standard'
    ],
  },
  json: {
    '~standard': ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2UserContentDefinitionsUserContentDefinitionIDHandler = defineHandler({
  param: {
    '~standard': type({
      userContentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema['~standard'],
  },
})

export const deleteApiV2UserContentDefinitionsUserContentDefinitionIDHandler = defineHandler({
  param: {
    '~standard': type({
      userContentDefinitionID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2UsersHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsUserSchema['~standard'] },
})

export const postApiV2UsersHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': APIModelsUserSchema['~standard'] },
  response: { '~standard': APIModelsUserSchema['~standard'] },
})

export const getApiV2UsersCurrentHandler = defineHandler({
  response: { '~standard': APIModelsUserSchema['~standard'] },
})

export const putApiV2UsersCurrentHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': APIModelsUserSchema['~standard'] },
})

export const getApiV2UsersCurrentPermissionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsUserEffectivePermissionSchema['~standard'] },
})

export const getApiV2UsersCurrentRolesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsRoleSchema['~standard'] },
})

export const getApiV2UsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': APIModelsUserSchema['~standard'] },
})

export const putApiV2UsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': APIModelsUserSchema['~standard'] },
})

export const deleteApiV2UsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2UsersIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsUserEffectivePermissionSchema['~standard'] },
})

export const getApiV2UsersIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseAPIModelsRoleSchema['~standard'] },
})

export const putApiV2UsersIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(APIModelsUserRoleChangeSchema).array(),
    )['~standard'],
  },
  json: { '~standard': type(APIModelsUserRoleChangeSchema).array()['~standard'] },
})

export const getApiV2VoucherHistoryHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseDealerDBModelsVoucherHistorySchema['~standard'] },
})

export const getApiV2VouchersHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseDealerDBModelsVoucherSchema['~standard'] },
})

export const postApiV2VouchersHandler = defineHandler({
  form: {
    '~standard': type({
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
        .describe('True if voucher has aleady been used.  False if the voucher has not been used.'),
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
    }).describe('A voucher for EDT activation')['~standard'],
  },
  json: { '~standard': DealerDBModelsVoucherSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2VouchersVoucherCodeHandler = defineHandler({
  param: { '~standard': type({ VoucherCode: 'string' })['~standard'] },
  query: { '~standard': type({ 'Deleted?': "'NotDeleted' | 'Deleted' | 'All'" })['~standard'] },
  response: { '~standard': DealerDBModelsVoucherSchema['~standard'] },
})

export const putApiV2VouchersVoucherCodeHandler = defineHandler({
  param: { '~standard': type({ VoucherCode: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
        .describe('True if voucher has aleady been used.  False if the voucher has not been used.'),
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
    }).describe('A voucher for EDT activation')['~standard'],
  },
  json: { '~standard': DealerDBModelsVoucherSchema['~standard'] },
})

export const deleteApiV2VouchersVoucherCodeHandler = defineHandler({
  param: { '~standard': type({ VoucherCode: 'string' })['~standard'] },
})

export const getApiV2VouchersVoucherCodeVoucherHistoryHandler = defineHandler({
  param: { '~standard': type({ VoucherCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseDealerDBModelsVoucherHistorySchema['~standard'] },
})

export const getApiV2ActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseBuildSystemSharedDTOActivitySchema['~standard'] },
})

export const postApiV2ActivitiesHandler = defineHandler({
  form: {
    '~standard': type({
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
                .describe('The mapping of values from a source to be used for the step parameters'),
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
    }).describe('A DTO for an IActivity')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOActivitySchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2ActivitiesActivityIDHandler = defineHandler({
  param: {
    '~standard': type({
      activityID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOActivitySchema['~standard'] },
})

export const putApiV2ActivitiesActivityIDHandler = defineHandler({
  param: {
    '~standard': type({
      activityID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
                .describe('The mapping of values from a source to be used for the step parameters'),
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
    }).describe('A DTO for an IActivity')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOActivitySchema['~standard'] },
})

export const deleteApiV2ActivitiesActivityIDHandler = defineHandler({
  param: {
    '~standard': type({
      activityID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2ActivityRunsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseBuildSystemSharedDTOActivityRunSchema['~standard'] },
})

export const getApiV2ActivityRunsActivityRunIDHandler = defineHandler({
  param: {
    '~standard': type({
      activityRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOActivityRunSchema['~standard'] },
})

export const putApiV2ActivityRunsActivityRunIDHandler = defineHandler({
  param: {
    '~standard': type({
      activityRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
        'StepStatus?': type('string').describe('The status text from the currently executing step'),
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
                .describe('The mapping of values from a source to be used for the step parameters'),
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
    }).describe('A DTO for an IActivityRun')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOActivityRunSchema['~standard'] },
})

export const getApiV2ActivityRunsActivityRunIDStatusHandler = defineHandler({
  param: {
    '~standard': type({
      activityRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOActivityRunStatusSchema['~standard'] },
})

export const putApiV2ActivityRunsActivityRunIDStatusHandler = defineHandler({
  param: {
    '~standard': type({
      activityRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A DTO for an IActivityRunStatus')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOActivityRunStatusSchema['~standard'] },
})

export const getApiV2AgentsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseBuildSystemSharedDTOAgentSchema['~standard'] },
})

export const postApiV2AgentsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A DTO for an IAgent')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOAgentSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2AgentsCurrentHandler = defineHandler({
  response: { '~standard': BuildSystemSharedDTOAgentSchema['~standard'] },
})

export const getApiV2AgentsCurrentActivityRunHandler = defineHandler({
  response: { '~standard': BuildSystemSharedDTOActivityRunSchema['~standard'] },
})

export const getApiV2AgentsAgentIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOAgentSchema['~standard'] },
})

export const putApiV2AgentsAgentIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A DTO for an IAgent')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOAgentSchema['~standard'] },
})

export const deleteApiV2AgentsAgentIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2AgentsAgentIDActivityRunHandler = defineHandler({
  param: {
    '~standard': type({
      agentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOActivityRunSchema['~standard'] },
})

export const putApiV2AgentsAgentIDActivityRunHandler = defineHandler({
  param: {
    '~standard': type({
      agentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
        'StepStatus?': type('string').describe('The status text from the currently executing step'),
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
                .describe('The mapping of values from a source to be used for the step parameters'),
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
    }).describe('A DTO for an IActivityRun')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOActivityRunSchema['~standard'] },
})

export const putApiV2AgentsAgentIDStatusHandler = defineHandler({
  param: {
    '~standard': type({
      agentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'LastStatusUpdate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ReadOnly. The UTC date and time of the last status update'),
      Online: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the agent is online'),
    }).describe('A DTO for an IAgentStatus')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOAgentStatusSchema['~standard'] },
})

export const getApiV2JobRunsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseBuildSystemSharedDTOJobRunSchema['~standard'] },
})

export const postApiV2JobRunsHandler = defineHandler({
  form: {
    '~standard': type({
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
                        .describe(
                          'The order of this activity step relative to other activity steps',
                        ),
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
    }).describe('A DTO for an IJobRun')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOJobRunSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2JobRunsJobRunIDHandler = defineHandler({
  param: {
    '~standard': type({
      jobRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeActivityRunDetails?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOJobRunSchema['~standard'] },
})

export const putApiV2JobRunsJobRunIDHandler = defineHandler({
  param: {
    '~standard': type({
      jobRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
                        .describe(
                          'The order of this activity step relative to other activity steps',
                        ),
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
    }).describe('A DTO for an IJobRun')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOJobRunSchema['~standard'] },
})

export const deleteApiV2JobRunsJobRunIDHandler = defineHandler({
  param: {
    '~standard': type({
      jobRunID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2JobsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseBuildSystemSharedDTOJobSchema['~standard'] },
})

export const postApiV2JobsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('A DTO for an IJob')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOJobSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2JobsJobIDHandler = defineHandler({
  param: {
    '~standard': type({
      jobID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOJobSchema['~standard'] },
})

export const putApiV2JobsJobIDHandler = defineHandler({
  param: {
    '~standard': type({
      jobID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('A DTO for an IJob')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOJobSchema['~standard'] },
})

export const deleteApiV2JobsJobIDHandler = defineHandler({
  param: {
    '~standard': type({
      jobID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV2StepsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': APIPagedResponseBuildSystemSharedDTOStepSchema['~standard'] },
})

export const postApiV2StepsHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('Step')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOStepSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV2StepsStepIDHandler = defineHandler({
  param: {
    '~standard': type({
      stepID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'isIncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildSystemSharedDTOStepSchema['~standard'] },
})

export const putApiV2StepsStepIDHandler = defineHandler({
  param: {
    '~standard': type({
      stepID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('Step')['~standard'],
  },
  json: { '~standard': BuildSystemSharedDTOStepSchema['~standard'] },
})
