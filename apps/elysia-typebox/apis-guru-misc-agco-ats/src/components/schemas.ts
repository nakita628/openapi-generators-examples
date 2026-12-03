import { t } from 'elysia'

export const AGCOPowerServicesModelsECUSchema = t.Object(
  {
    ActivationCode: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The code used to activate the ECU. May not be modified. Returned only on activation.',
      }),
    ),
    DamagedDescription: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]{0,4096}$',
        description: 'A description why the ECU cannot be deactivated.',
      }),
    ),
    EngineSerialNumber: t.String({
      pattern:
        '(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)',
      description: 'The serial number of the ECU’s engine',
    }),
    ReplacesECUSerialNumber: t.Optional(
      t.String({
        pattern: '^0?\\d{23}$',
        description:
          'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
      }),
    ),
    SerialNumber: t.String({ pattern: '^0?\\d{23}$', description: 'The serial number of the ECU' }),
    State: t.UnionEnum(['Active', 'Inactive', 'Damaged'], {
      description: 'The state of the ECU',
      default: undefined,
    }),
  },
  { description: 'An AGCO Power ECU' },
)

export const AGCOPowerServicesModelsProductionDataSchema = t.Object(
  {
    DataType: t.String({
      description:
        "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
    }),
    DataValues: t.String({ format: 'byte', description: 'Raw values of the calibration data' }),
  },
  { description: 'Production data for an AGCO Power engine.' },
)

export const AGCOPowerServicesModelsUserStatusSchema = t.Object(
  {
    DealerCode: t.String({ description: 'The dealer code of the voucher' }),
    State: t.Optional(
      t.UnionEnum(['Active', 'Inactive', 'None'], {
        description: 'The state of the voucher',
        default: undefined,
      }),
    ),
    VoucherCode: t.String({ description: 'The voucher code' }),
  },
  { description: 'Status of a voucher in the AGCO Power system' },
)

export const AuthorizationCodesSharedModelsDataFieldSchema = t.Object({
  DigitsPrecision: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
    }),
  ),
  MaxExponent: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
    }),
  ),
  MaxValue: t.Optional(
    t.Number({
      format: 'double',
      description:
        "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
    }),
  ),
  MinExponent: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
    }),
  ),
  MinValue: t.Optional(
    t.Number({
      format: 'double',
      description:
        "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
    }),
  ),
  Name: t.String({ description: 'The name of the field.' }),
  ScaleFactor: t.Optional(
    t.Number({
      format: 'double',
      description:
        "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
    }),
  ),
  Signed: t.Optional(
    t.Boolean({
      description:
        "Indicates whether this value is signed. Required only by the 'Float' data type.",
    }),
  ),
  Type: t.UnionEnum(['Boolean', 'Decimal', 'Float', 'VariableLengthByteArray'], {
    description: 'The type of this data field.',
    default: undefined,
  }),
})

export const AuthorizationCodesSharedModelsValidationFieldSchema = t.Object({
  Name: t.String({ description: 'The name of the field.' }),
  Type: t.UnionEnum(['Boolean', 'Float', 'Int', 'StringCaseInsensitive', 'StringCaseSensitive'], {
    description: 'The type for this validation field.',
    default: undefined,
  }),
})

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = t.Object(
  {
    AuthorizationID: t.Optional(
      t.String({ description: 'The value used for securing codes generated.' }),
    ),
    CreatedByUserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user that created this definition. Read only.',
      }),
    ),
    CreatedDate: t.Optional(
      t.Date({ description: 'A timestamp of when this definition was created. Read only.' }),
    ),
    DataFields: t.Optional(
      t.Array(AuthorizationCodesSharedModelsDataFieldSchema, {
        description:
          'The defined fields to include in authorization codes generated from this definition. May not be updated.',
      }),
    ),
    DeletedByUserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user that deleted this definition. Read only.',
      }),
    ),
    DeletedDate: t.Optional(
      t.Date({ description: 'A timestamp of when this definition was deleted. Read only.' }),
    ),
    Description: t.Optional(
      t.String({ description: 'A description of this definition. May not be updated.' }),
    ),
    DurationAccuracy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
      }),
    ),
    DurationAmount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
      }),
    ),
    DurationUnits: t.Optional(
      t.UnionEnum(['Weeks', 'Days', 'Hours', 'Minutes'], {
        description:
          "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
        default: undefined,
      }),
    ),
    HashLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
      }),
    ),
    ID: t.Optional(
      t.String({ description: 'The ID of the authorization code definition. Read only.' }),
    ),
    IsDeleted: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this definition is enabled. True if generating codes is disabled.',
      }),
    ),
    Name: t.String({
      description: 'The name of the authorization code definition. May not be updated.',
    }),
    RandomLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
      }),
    ),
    ValidationFields: t.Optional(
      t.Array(AuthorizationCodesSharedModelsValidationFieldSchema, {
        description:
          'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
      }),
    ),
  },
  {
    description:
      'Represents the model used to define how a type of authorization code is generated.',
  },
)

export const APIPagedResponseMetadataSchema = t.Object(
  {
    Limit: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of entities this paged response is limited to.',
        readOnly: true,
      }),
    ),
    Offset: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of entities prior to this page of items.',
        readOnly: true,
      }),
    ),
    TotalCount: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of entities matching the request.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for the paged response' },
)

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  t.Object({
    Entities: t.ReadonlyOptional(
      t.Array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema, { readOnly: true }),
    ),
    Metadata: t.Optional(APIPagedResponseMetadataSchema),
  })

export const AuthorizationCodesSharedModelsParameterSchema = t.Object(
  {
    Name: t.String({ description: 'The name of the parameter. May not be updated.' }),
    Value: t.String({ description: 'The value of the parameter. May not be updated.' }),
  },
  { description: 'A parameter used to create an authorization code.' },
)

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = t.Object(
  {
    Code: t.Optional(
      t.String({ description: 'The code to enter to unlock a feature. Read only.' }),
    ),
    CreatedByUserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user that created this authorization code. Read only.',
      }),
    ),
    CreatedDate: t.Optional(
      t.Date({ description: 'A timestamp of when this code was created. Read only.' }),
    ),
    DataParameters: t.Optional(
      t.Array(AuthorizationCodesSharedModelsParameterSchema, {
        description:
          'The parameters and values contained as data in this authorization code. May not be updated.',
      }),
    ),
    DefinitionID: t.Optional(
      t.String({
        description: 'The id of the definition for this authorization code. May not be updated.',
      }),
    ),
    DeletedByUserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user that deleted this authorization code. Read only.',
      }),
    ),
    DeletedDate: t.Optional(
      t.Date({
        description: 'A timestamp of when this authorization code was deleted. Read only.',
      }),
    ),
    EffectiveDate: t.Optional(
      t.Date({
        description:
          'A date at which this code should begin being valid. Optional. Set on create only.',
      }),
    ),
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The identifier for the authorization code. Read only.',
      }),
    ),
    IsDeleted: t.Optional(t.Boolean({ description: 'Indicates whether this code is deleted.' })),
    ValidationParameters: t.Optional(
      t.Array(AuthorizationCodesSharedModelsParameterSchema, {
        description:
          'The parameters and values used to validate this authorization code. May not be updated.',
      }),
    ),
  },
  {
    description:
      'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
  },
)

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(AuthorizationCodesSharedModelsAuthorizationCodeSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = t.Object({
  AuthorizationCodeID: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'AuthorizationCode ID that the contact information ties into.',
  }),
  Code: t.Optional(t.String({ description: 'The authorization code. Read Only.' })),
  Contact: t.String({
    description:
      'Name of contact requesting an authorization code. Minimum length of 3 characters.',
  }),
  CreatedBy: t.Optional(
    t.String({ description: 'The name of the user that created this code. Read Only.' }),
  ),
  CreatedDate: t.Optional(t.Date({ description: 'The date the authorization code was created.' })),
  DealerCode: t.String({
    description: 'Dealer code that relates to the dealership. Minimum length of 3 characters.',
  }),
  Dealership: t.String({ description: 'Name of dealership. Minimum length of 3 characters.' }),
  DefinitionName: t.Optional(
    t.String({
      description:
        'The name of the definition used for generating this authorization code. Read Only.',
    }),
  ),
  Email: t.Optional(t.String({ description: 'Email of contact.' })),
  ID: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID of authorizationContactInformation',
    }),
  ),
  Notes: t.Optional(t.String({ description: 'Optional notes used for internal use.' })),
  Phone: t.String({ description: 'Phone number of contact.' }),
})

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  t.Object({
    Entities: t.ReadonlyOptional(
      t.Array(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema, {
        readOnly: true,
      }),
    ),
    Metadata: t.Optional(APIPagedResponseMetadataSchema),
  })

export const AuthorizationCodesSharedModelsCategorySchema = t.Object(
  {
    Description: t.Optional(t.String({ description: 'A description of the Category.' })),
    ID: t.Optional(t.String({ description: 'The ID of the Category.' })),
    Name: t.Optional(t.String({ description: 'The Name of the Category.' })),
  },
  { description: 'A category for Authorization Code Definitions' },
)

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = t.Object({
  Email: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Username: t.Optional(t.String()),
})

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = t.Object({
  Categories: t.Optional(t.Array(AuthorizationCodesSharedModelsCategorySchema)),
  User: t.Optional(AuthorizationCodesSharedModelsAuthorizationCodeUserSchema),
})

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(AuthorizationCodesSharedModelsCategoryUserReportSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(AuthorizationCodesSharedModelsCategorySchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsFileDownloadSchema = t.Object(
  {
    CRC: t.String({
      description:
        'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
    }),
    ContentType: t.String({ description: 'The type of file; sent as the content-type header.' }),
    Description: t.String({ description: 'The description of the file.' }),
    Id: t.Optional(t.String({ description: 'The Id of the file.' })),
    IsPublic: t.Boolean({
      description: 'Indicates whether this file is available to the public for download.',
    }),
    Name: t.String({ description: 'The name of the file when downloaded.' }),
    Path: t.String({ description: 'The Path of the file.' }),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
    ),
    State: t.UnionEnum(['Created', 'Available', 'Removed'], {
      description: "Indicates the state of this file. Must be 'Created' when created.",
      default: undefined,
    }),
  },
  { description: 'A language used for string translations.' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsFileDownloadSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The Id of the GlobalImage Categories.' })),
    Name: t.String({ description: 'The name of the globalImage Catetory.' }),
  },
  { description: 'An image category from the Global Image library.' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsGlobalImageSchema = t.Object(
  {
    CRC: t.String({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
    Categories: t.Optional(
      t.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema, {
        description: 'The category of the file.',
      }),
    ),
    Date: t.Optional(t.Date({ description: 'The date of the file.' })),
    Description: t.String({ description: 'The description of the file.' }),
    Height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The height of the file.',
    }),
    Id: t.Optional(t.String({ description: 'The Id of the GlobalImage Metadata.' })),
    Name: t.String({ description: 'The name of the file when downloaded.' }),
    Publisher: t.Optional(t.String({ description: 'The Publisher of the file.' })),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
    ),
    State: t.UnionEnum(['Created', 'Available', 'Removed'], {
      description: "Indicates the state of this file. Must be 'Created' when created. Read Only.",
      default: undefined,
    }),
    ThumbnailCRC: t.String({
      description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).',
    }),
    ThumbnailSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
    ),
    Width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The width of the file.',
    }),
  },
  { description: 'An image from the Global Image library.' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsGlobalImageSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsLanguageSchema = t.Object(
  {
    Description: t.String({
      description: 'The description of the language (e.g. “English – United States”).',
    }),
    IsDeleted: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the API supports the language. Must be false when created. Read Only.',
      }),
    ),
    LocaleId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The Locale Id of the language.',
    }),
  },
  { description: 'A language used for string translations.' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsLanguageSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsStringTranslationSchema = t.Object(
  {
    AuthorId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the user to last edit thie translation',
      }),
    ),
    LanguageId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the language of the translation',
      }),
    ),
    State: t.Optional(
      t.UnionEnum(
        [
          'Original',
          'Requested',
          'Processing',
          'Processed',
          'Validated',
          'Invalidated',
          'RequestPending',
          'CreatePending',
        ],
        { description: 'The state of the translation', default: undefined },
      ),
    ),
    StringId: t.Optional(t.String({ description: 'The id of the string that is translated' })),
    StringValue: t.String({ description: 'The translated string' }),
    Timestamp: t.Optional(
      t.String({
        format: 'byte',
        description: 'A value indicating the last modification of this translation. Read Only.',
      }),
    ),
  },
  { description: 'A translation of a string in a specific language' },
)

export const GlobalResourcesSharedModelsStringDefinitionSchema = t.Object(
  {
    DescriptionForTranslator: t.String({
      description: 'The description of the string to be translated.',
    }),
    DoNotTranslate: t.Optional(
      t.Boolean({ description: 'True if the string should not be translated. False by default.' }),
    ),
    Id: t.Optional(t.String({ description: 'The identifier for the string. Read Only.' })),
    ParameterCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of parameters expected for the string.',
      }),
    ),
    Timestamp: t.Optional(
      t.String({
        format: 'byte',
        description: 'A value indicating the last modification of this string. Read Only.',
      }),
    ),
    Translations: t.Optional(
      t.Array(GlobalResourcesSharedModelsStringTranslationSchema, {
        description: 'Translations for the string.',
      }),
    ),
  },
  { description: 'The definition of a string to be translated' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsStringDefinitionSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsStringTranslationSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsTranslationRequestSchema = t.Object(
  {
    ApprovalUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user from which approval for the request is required',
      }),
    ),
    CCEmailAddresses: t.Array(t.String(), {
      description: 'Additional email addresses to CC on emails pertaining to the request',
    }),
    ChargeToAccount: t.String({ description: 'The account to charge for the request' }),
    Deadline: t.Date({
      description:
        'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
    }),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the request',
      }),
    ),
    LocaleIds: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Locale IDs to which these strings are requested to be translated',
    }),
    Notes: t.String({ description: 'Additional notes or comments about the request' }),
    QuestionsUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user to which to address questions regarding the request',
      }),
    ),
    State: t.UnionEnum(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed'], {
      description: 'The state of the request',
      default: undefined,
    }),
    SubmittedBy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the User that submitted the request',
      }),
    ),
    TranslatorEmail: t.Optional(t.String({ description: 'The email address for the translator' })),
    TranslatorName: t.Optional(t.String({ description: 'The name of the translator' })),
  },
  { description: 'A request to translate specified strings into specified locales' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsTranslationRequestSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = t.Object(
  {
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this attribute.',
      }),
    ),
    Name: t.String({ pattern: '[a-zA-Z0-9]+', description: 'The name of this Attribute.' }),
    TranslationSetID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the translation set to which this attribute belongs.',
      }),
    ),
    Value: t.Optional(t.String({ description: 'The value of this Attribute' })),
  },
  { description: 'An attribute of a' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = t.Object(
  {
    DescriptionForTranslator: t.Optional(
      t.String({
        description:
          'A description of the string to translate. This should contain context and parameter count.',
      }),
    ),
    LanguageID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the language from which to translate the string',
      }),
    ),
    StringID: t.Optional(t.String({ description: 'The ID of the string to translate' })),
    StringValue: t.Optional(t.String({ description: 'The string to translate' })),
  },
  { description: 'Information needed to translate a string in a translation set' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema =
  t.Object({
    Entities: t.ReadonlyOptional(
      t.Array(GlobalResourcesSharedModelsTranslationSetSourceStringSchema, { readOnly: true }),
    ),
    Metadata: t.Optional(APIPagedResponseMetadataSchema),
  })

export const GlobalResourcesSharedModelsTranslationSetStringSchema = t.Object(
  {
    LanguageID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The ID of the language into which to translate the string',
    }),
    StringID: t.String({ description: 'The Id of the string translation that has been requested' }),
    StringValue: t.Optional(
      t.String({ description: 'The string value returned from the translator' }),
    ),
    TranslationSetId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of the TranslationSet',
    }),
  },
  {
    description:
      'The resulting translation in a translation set.  is the  to which the string will be translated.',
  },
)

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsTranslationSetStringSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const GlobalResourcesSharedModelsTranslationSetSchema = t.Object(
  {
    Attributes: t.Optional(
      t.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema, {
        description: 'Attributes of the Translation Set',
      }),
    ),
    FileIDs: t.Array(t.String(), {
      description:
        'IDs for files related to this translation set. For example, the original and processed files',
    }),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the TranslationSet.',
      }),
    ),
    InDate: t.Optional(
      t.Date({ description: 'Read Only. The date the translation set was returned.' }),
    ),
    Notes: t.Optional(t.String({ description: 'Notes on the TranslationSet' })),
    OutDate: t.Optional(
      t.Date({ description: 'Read Only. The date the translation set was sent out.' }),
    ),
    State: t.UnionEnum(
      [
        'OutForProcessing',
        'Processing',
        'PendingApproval',
        'OutForTranslation',
        'Cancelled',
        'Completed',
      ],
      { description: 'An enum indicating the state of the translation set', default: undefined },
    ),
    TranslationRequestID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Read Only. The Id of the TranslationRequest which generated this translation set.',
      }),
    ),
  },
  { description: 'A set of strings submitted for translation' },
)

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(GlobalResourcesSharedModelsTranslationSetSchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const OASSupportSharedModelsTranslationKeySchema = t.Object(
  {
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The identifier for the translationKey. Read Only.',
      }),
    ),
    KeyName: t.String({ description: 'The key name of the item. One example is tkODX_HWIKM14R01' }),
    StringID: t.String({ description: 'Foreign key to StringDefinitionID' }),
  },
  {
    description:
      'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
  },
)

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = t.Object({
  Entities: t.ReadonlyOptional(
    t.Array(OASSupportSharedModelsTranslationKeySchema, { readOnly: true }),
  ),
  Metadata: t.Optional(APIPagedResponseMetadataSchema),
})

export const APIModelsApiErrorSchema = t.Object({
  DeveloperMessage: t.Optional(t.String()),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  MoreInfo: t.Optional(t.String()),
  UserMessage: t.Optional(t.String()),
})

export const APIModelsAuthenticatedUserSchema = t.Object({
  Email: t.Optional(t.String({ description: "The user's email address" })),
  MACId: t.Optional(t.String({ description: 'The MAC identifier to use for API access' })),
  MACToken: t.Optional(t.String({ description: 'The MAC token to use for API access' })),
  Name: t.Optional(t.String({ description: "The user's name" })),
  Token: t.Optional(t.String({ description: 'The token to use for API access' })),
  UserID: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The user ID',
    }),
  ),
  Username: t.Optional(t.String({ description: 'The username used for authentication' })),
})

export const APIModelsCredentialsSchema = t.Object({
  BearerAction: t.Optional(
    t.UnionEnum(['None', 'Reset', 'Disable'], {
      description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
      default: undefined,
    }),
  ),
  MACAction: t.Optional(
    t.UnionEnum(['None', 'Reset', 'Disable'], {
      description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
      default: undefined,
    }),
  ),
  password: t.String({
    description: 'A secret word or phrase that must be used to gain admission',
  }),
  username: t.String({ description: 'A unique ID a user needs to login with' }),
})

export const APIModelsLogSchema = t.Object({
  ID: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  TimeStamp: t.Optional(t.Date()),
})

export const APIModelsNotificationSchema = t.Object({
  CC_Addresses: t.Optional(t.Array(t.String())),
  IsBodyHtml: t.Boolean(),
  MessageBody: t.String(),
  Subject: t.String(),
  To_Addresses: t.Array(t.String()),
})

export const APIModelsPasswordResetSchema = t.Object({
  NewPassword: t.String({ description: 'The new password' }),
  Token: t.String({ description: 'The password reset token' }),
})

export const APIModelsPasswordResetRequestSchema = t.Object({
  ParameterName: t.String({
    description: 'The query string parameter name to use for supplying the password reset token',
  }),
  Url: t.String({ description: 'The URL to direct the user to reset the password.' }),
  Username: t.String({ description: 'The username to reset the password for' }),
})

export const APIModelsPermissionSchema = t.Object({
  DataDescription: t.Optional(
    t.String({ description: 'Description of data to be provided with Role Authorization' }),
  ),
  DataRequired: t.UnionEnum(['Yes', 'No', 'Optional'], {
    description: 'Indicates if data is required or optional',
    default: undefined,
  }),
  Description: t.Optional(t.String()),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The identifier of the permission.',
    }),
  ),
  Name: t.String({ description: 'The name of the permission.' }),
})

export const APIModelsRoleSchema = t.Object(
  {
    Description: t.String({ description: 'Role description' }),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "The role's identifier.",
      }),
    ),
    Name: t.String({
      pattern: '^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$',
      description: 'The name of the role. Must be alpha-numeric strings separated by a period (.).',
    }),
  },
  { description: 'Defines an API Role' },
)

export const APIModelsRolePermissionChangeSchema = t.Object(
  {
    Action: t.UnionEnum(['Grant', 'Revoke'], {
      description: 'The action to take.',
      default: undefined,
    }),
    Permission: t.String({ description: 'The name of the permission to grant or revoke.' }),
  },
  { description: 'Change to the Permissions that a Role is given.' },
)

export const APIModelsRoleUserChangeSchema = t.Object({
  Action: t.UnionEnum(['Grant', 'Revoke'], {
    description: 'The action to take with the user',
    default: undefined,
  }),
  Id: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The Id of the User',
  }),
})

export const APIModelsTokenOptionsSchema = t.Object({
  BearerAction: t.Optional(
    t.UnionEnum(['None', 'Reset', 'Disable'], {
      description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
      default: undefined,
    }),
  ),
  MACAction: t.Optional(
    t.UnionEnum(['None', 'Reset', 'Disable'], {
      description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
      default: undefined,
    }),
  ),
})

export const APIModelsUserSchema = t.Object({
  ChangePassword: t.Optional(
    t.String({
      description:
        "Never Returned.  When changing a user's password, this field must contain the new password.",
    }),
  ),
  Email: t.Optional(t.String({ description: "The user's email address" })),
  Name: t.Optional(t.String({ description: "The user's name" })),
  Password: t.Optional(
    t.String({
      description:
        "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
    }),
  ),
  UserID: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The user ID',
    }),
  ),
  Username: t.Optional(t.String({ description: 'The username used for authentication' })),
})

export const APIModelsUserEffectivePermissionSchema = t.Object({
  PermissionId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  PermissionName: t.Optional(t.String()),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const APIModelsUserRoleChangeSchema = t.Object({
  Action: t.UnionEnum(['Grant', 'Revoke'], {
    description: 'The action to take with the role',
    default: undefined,
  }),
  Name: t.String({ description: 'The name of the role' }),
})

export const APIPagedResponseAPIModelsLogSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(APIModelsLogSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const APIPagedResponseAPIModelsPermissionSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(APIModelsPermissionSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const APIPagedResponseAPIModelsRoleSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(APIModelsRoleSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(APIModelsUserEffectivePermissionSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const APIPagedResponseAPIModelsUserSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(APIModelsUserSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const BuildSystemSharedDTOParameterValueSchema = t.Object(
  {
    Direction: t.Optional(
      t.UnionEnum(['Input', 'Output'], {
        description: 'The parameter direction (Input or Output)',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ description: 'The name of the parameter this value is for' })),
    Value: t.Optional(t.String({ description: 'The parameter value in string representation' })),
  },
  { description: 'A DTO for an IParameterValue' },
)

export const BuildSystemSharedDTOActivityRunStatusSchema = t.Object(
  {
    CurrentStep: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The activity step currently executing, indicated by numeric order',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'], {
        description: 'The status of the ActivityRun',
        default: undefined,
      }),
    ),
    StepProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percent progress from the currently executing step.  This value shall be null if progress is not available',
      }),
    ),
    StepStatus: t.Optional(
      t.String({ description: 'The status text from the currently executing step' }),
    ),
  },
  { description: 'A DTO for an IActivityRunStatus' },
)

export const BuildSystemSharedDTOParameterMappingSchema = t.Object(
  {
    Name: t.Optional(
      t.String({ description: 'The name of the parameter this mapping applies to' }),
    ),
    Source: t.Optional(
      t.String({
        description:
          'The source of the value.  The meaning of this value is determined by the source type.  When the source type is “Constant” then source is the value formatted as a string.  When the source type is “Variable” then the source is the name of the variable',
      }),
    ),
    SourceType: t.Optional(
      t.UnionEnum(['Constant', 'Variable'], {
        description: 'The source type used for supplying the parameter',
        default: undefined,
      }),
    ),
  },
  { description: 'A DTO for an IParameterMapping' },
)

export const BuildSystemSharedDTOActivityStepSchema = t.Object(
  {
    ActivityID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the activity this activity step belongs to',
      }),
    ),
    ActivityStepID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of this activity step',
      }),
    ),
    ImplementationID: t.Optional(
      t.String({
        description: 'The implementation id which is used to look up the step implementation',
      }),
    ),
    ParameterMappings: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterMappingSchema, {
        description: 'The mapping of values from a source to be used for the step parameters',
        readOnly: true,
      }),
    ),
    RunOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The order of this activity step relative to other activity steps',
      }),
    ),
    StepID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the step',
      }),
    ),
    StepName: t.Optional(t.String({ description: 'The name of the step' })),
    UseConfig: t.Optional(
      t.String({
        description:
          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
      }),
    ),
  },
  { description: 'A DTO for an IActivityStep' },
)

export const BuildSystemSharedDTOActivityRunSchema = t.Object(
  {
    ActivityRunID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The identifier for the ActivityRun',
      }),
    ),
    EndDate: t.Optional(
      t.Date({ description: 'Read Only. The UTC date and time when the activity completed' }),
    ),
    JobActivityID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Read Only. The ID of the Job Activity that defines this activity run',
      }),
    ),
    JobRunID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Read Only. The ID of the JobRun under which this ActivityRun is executing',
      }),
    ),
    Parameters: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterValueSchema, {
        description:
          'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
        readOnly: true,
      }),
    ),
    StartDate: t.Optional(
      t.Date({ description: 'Read Only. The UTC date and time when the activity started' }),
    ),
    Status: BuildSystemSharedDTOActivityRunStatusSchema,
    Steps: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOActivityStepSchema, {
        description:
          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
        readOnly: true,
      }),
    ),
  },
  { description: 'A DTO for an IActivityRun' },
)

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(BuildSystemSharedDTOActivityRunSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const BuildSystemSharedDTOParameterSchema = t.Object(
  {
    Direction: t.Optional(
      t.UnionEnum(['Input', 'Output'], {
        description: 'The parameter direction (Input or Output)',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ description: 'The name of the parameter' })),
    Type: t.Optional(
      t.UnionEnum(['String', 'Boolean', 'Integer', 'Float', 'StringDictionary'], {
        description: 'The data type of the parameter',
        default: undefined,
      }),
    ),
  },
  { description: 'A DTO for an IParameter' },
)

export const BuildSystemSharedDTOActivitySchema = t.Object(
  {
    ActivityID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the activity',
      }),
    ),
    Deleted: t.Optional(t.Boolean({ description: '' })),
    Name: t.Optional(t.String({ description: 'The name of the activity' })),
    Parameters: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterSchema, {
        description: 'The parameters for this activity',
        readOnly: true,
      }),
    ),
    Steps: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOActivityStepSchema, {
        description: 'The steps which are performed for this activity',
        readOnly: true,
      }),
    ),
  },
  { description: 'A DTO for an IActivity' },
)

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = t.Object(
  {
    Entities: t.Readonly(t.Array(BuildSystemSharedDTOActivitySchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const BuildSystemSharedDTOAgentStatusSchema = t.Object(
  {
    LastStatusUpdate: t.Optional(
      t.Date({ description: 'ReadOnly. The UTC date and time of the last status update' }),
    ),
    Online: t.Boolean({ description: 'Indicates if the agent is online' }),
  },
  { description: 'A DTO for an IAgentStatus' },
)

export const BuildSystemSharedDTOStepConfigurationSchema = t.Object(
  {
    Configurations: t.Optional(
      t.Array(t.String(), {
        description:
          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
      }),
    ),
    StepImplementationID: t.String({
      description: 'The Implementation ID of the step this configuration is for',
    }),
  },
  { description: 'Step Configuration' },
)

export const BuildSystemSharedDTOAgentSchema = t.Object(
  {
    AgentID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the Agent',
      }),
    ),
    KeepAliveInterval: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The 'Heartbeat Interval' used by the Build Agent.",
    }),
    MachineName: t.String({
      description: 'The machine name of the computer the agent is running on',
    }),
    Status: BuildSystemSharedDTOAgentStatusSchema,
    StepConfigurations: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOStepConfigurationSchema, {
        description: "The agent's step configurations",
        readOnly: true,
      }),
    ),
    UserID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The UserID of the Agent',
    }),
  },
  { description: 'A DTO for an IAgent' },
)

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(BuildSystemSharedDTOAgentSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const BuildSystemSharedDTOJobRunSchema = t.Object(
  {
    ActivityRuns: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOActivityRunSchema, {
        description: 'The activity runs belonging to this JobRun',
        readOnly: true,
      }),
    ),
    EndDate: t.Optional(t.Date({ description: 'The UTC date and time when the job completed' })),
    JobID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the job that defines the run',
      }),
    ),
    JobRunID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this JobRun',
      }),
    ),
    Parameters: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterValueSchema, {
        description: 'The parameters used for this run of the job',
        readOnly: true,
      }),
    ),
    StartDate: t.Optional(t.Date({ description: 'The UTC date and time when the job started' })),
    Status: t.Optional(
      t.UnionEnum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'], {
        description: 'The status of this JobRun',
        default: undefined,
      }),
    ),
  },
  { description: 'A DTO for an IJobRun' },
)

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(BuildSystemSharedDTOJobRunSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const BuildSystemSharedDTOJobActivitySchema = t.Object(
  {
    ActivityID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the activity to be run as part of the job',
      }),
    ),
    JobActivityID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this job activity',
      }),
    ),
    JobID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the job this job activity belongs to',
      }),
    ),
    ParameterMappings: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterMappingSchema, {
        description: 'The mapping of values from a source to be used for the activity parameters',
        readOnly: true,
      }),
    ),
    RunOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The order of this job activity relative to others in the job',
      }),
    ),
  },
  { description: 'A DTO for an IJobActivity' },
)

export const BuildSystemSharedDTOJobSchema = t.Object(
  {
    Activities: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOJobActivitySchema, {
        description: 'The activities which are performed for the job',
        readOnly: true,
      }),
    ),
    Deleted: t.Optional(t.Boolean({ description: 'Indicates if the job has been deleted.' })),
    JobID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the job',
      }),
    ),
    Name: t.Optional(t.String({ description: 'The name of the job' })),
    Parameters: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterSchema, {
        description: 'The parameters for the job',
        readOnly: true,
      }),
    ),
  },
  { description: 'A DTO for an IJob' },
)

export const APIPagedResponseBuildSystemSharedDTOJobSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(BuildSystemSharedDTOJobSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const BuildSystemSharedDTOStepSchema = t.Object(
  {
    ConfigRequired: t.Boolean({
      description:
        'Indicates if the step requires configuration values to be provided by the build agent',
    }),
    Deleted: t.Optional(
      t.Boolean({ description: 'Read Only.  Indicates if the record is deleted.' }),
    ),
    Description: t.Optional(
      t.String({ description: 'A description of the step to be presented to a user' }),
    ),
    ImplementationID: t.String({
      description:
        'The implementation ID used to lookup the step implementation when it is executed',
    }),
    Name: t.String({ description: 'The name of the step' }),
    Parameters: t.ReadonlyOptional(
      t.Array(BuildSystemSharedDTOParameterSchema, {
        description: 'The parameters for this step',
        readOnly: true,
      }),
    ),
    StepID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the step',
      }),
    ),
  },
  { description: 'Step' },
)

export const APIPagedResponseBuildSystemSharedDTOStepSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(BuildSystemSharedDTOStepSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema = t.Object(
  {
    ContentDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the content definition to which this attribute belongs.',
      }),
    ),
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this attribute.',
      }),
    ),
    Name: t.String({ pattern: '[a-zA-Z0-9]+', description: 'The name of this Attribute.' }),
    Value: t.Optional(t.String({ description: 'The value of this Attribute' })),
  },
  { description: 'An attribute of a definition of the content for submission' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  t.Object(
    {
      Entities: t.Readonly(
        t.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema, {
          readOnly: true,
        }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = t.Object(
  {
    Attributes: t.Optional(
      t.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema, {
        description: 'Attributes of this ContentDefinition',
      }),
    ),
    ContentDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this content definition.',
      }),
    ),
    Description: t.String({
      description: 'The description used on the package type in the AGCO Update System',
    }),
    Name: t.Optional(
      t.String({
        description: 'The name of this content. Name must be valid for Attribute on PackageType.',
      }),
    ),
    PackageTypeID: t.Optional(
      t.String({ description: 'Read Only. The ID of the package type used for this content.' }),
    ),
    TypeID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The type of content.',
      }),
    ),
  },
  { description: 'The definition of the content for submission' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema =
  t.Object(
    {
      Entities: t.Readonly(
        t.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema, { readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = t.Object(
  {
    ContentDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ContentDefinitionID',
      }),
    ),
    ContentReleaseID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ContentReleaseID',
      }),
    ),
    Deleted: t.Optional(t.Boolean({ description: 'deleted flag' })),
    PublisherUserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'PublisherUser ID',
      }),
    ),
    ReleaseID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'rele4ase Id',
      }),
    ),
    TestReportUrl: t.Optional(
      t.String({ description: 'The URL at which test reports for this content can be found' }),
    ),
    UpdatedDate: t.Optional(t.Date({ description: 'Updated Date' })),
    Version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'version',
      }),
    ),
  },
  { description: 'ContentReleaseVersion class' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  t.Object(
    {
      Entities: t.Readonly(
        t.Array(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema, {
          readOnly: true,
        }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema = t.Object(
  {
    ContentSubmissionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the content submission to which this attribute belongs.',
      }),
    ),
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this attribute.',
      }),
    ),
    Name: t.String({ pattern: '[a-zA-Z0-9]+', description: 'The name of this Attribute.' }),
    Value: t.Optional(t.String({ description: 'The value of this Attribute' })),
  },
  { description: 'The definition of the content for submission' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  t.Object(
    {
      Entities: t.Readonly(
        t.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema, {
          readOnly: true,
        }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = t.Object(
  {
    Attributes: t.Optional(
      t.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema, {
        description: 'Attributes of this ContentSubmission',
      }),
    ),
    BuildID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
      }),
    ),
    ContentDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the Content Definition.',
      }),
    ),
    ContentSubmissionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of this Content Submission.',
      }),
    ),
    Definition: t.Optional(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    JobRunID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ReadOnly. The ID of the JobRun which will build the content package.',
      }),
    ),
    PackageID: t.Optional(
      t.String({ description: 'The ID of package generated by this content submission.' }),
    ),
    ReleaseNotes: t.Optional(t.String({ description: 'Release Notes for this ContentSubmission' })),
    Repository: t.Optional(
      t.String({ description: 'The SVN repository used as the source of this content submission' }),
    ),
    Revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The SVN revision used as the source of this content submission.',
      }),
    ),
    SubmissionDate: t.Optional(
      t.Date({ description: 'Read Only. The UTC date and time the content submission was made.' }),
    ),
    UserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Read Only. The ID of the user who submitted the content',
      }),
    ),
    Version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
      }),
    ),
  },
  { description: 'A content submission' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema =
  t.Object(
    {
      Entities: t.Readonly(
        t.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema, { readOnly: true }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = t.Object(
  {
    BuildDate: t.Optional(t.Date({ description: 'Build Date' })),
    BundleIDs: t.Optional(
      t.Array(t.String(), { description: 'IDs of AUC Bundles associated with this Release.' }),
    ),
    ReleaseDate: t.Optional(t.Date({ description: 'Release Date' })),
    ReleaseID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Release ID',
      }),
    ),
    ReleaseNumber: t.Optional(t.String({ description: 'Release Number' })),
    Visible: t.Optional(t.Boolean({ description: 'Visible' })),
  },
  { description: 'Release class' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = t.Object(
  {
    Entities: t.Readonly(
      t.Array(ContentSubmissionSharedBusinessEntitiesReleaseSchema, { readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = t.Object(
  {
    ContentDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the ContentDefinition.',
      }),
    ),
    UserContentDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Read Only. The ID of the User to ContentDefinition relationship.',
      }),
    ),
    UserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user.',
      }),
    ),
  },
  { description: 'Relationship indicating that a User can manage submissions for the Content' },
)

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  t.Object(
    {
      Entities: t.Readonly(
        t.Array(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema, {
          readOnly: true,
        }),
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const DealerDBModelsDealerSchema = t.Object({
  BillingAddress: t.Optional(t.String()),
  BillingAddress2: t.Optional(t.String()),
  BillingAddress3: t.Optional(t.String()),
  BillingAddress4: t.Optional(t.String()),
  BillingCity: t.Optional(t.String()),
  BillingCountry: t.Optional(t.String()),
  BillingCountryCode: t.Optional(t.String()),
  BillingState: t.Optional(t.String()),
  BillingZip: t.Optional(t.String()),
  Brands: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
  DealerCode: t.Optional(t.String()),
  DealerName: t.Optional(t.String()),
  DealerStatus: t.Optional(t.String()),
  DealerStatusUpdateDate: t.Optional(t.String()),
  Filler: t.Optional(t.String()),
  IsValid: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  LanguagePreference: t.Optional(t.String()),
  Region1: t.Optional(t.String()),
  Region2: t.Optional(t.String()),
  RegionMapping: t.Optional(t.String()),
  RoleBrand: t.Optional(t.String()),
  ShippingAddress2: t.Optional(t.String()),
  ShippingAddress3: t.Optional(t.String()),
  ShippingAddress4: t.Optional(t.String()),
  ShippingCity: t.Optional(t.String()),
  ShippingCountry: t.Optional(t.String()),
  ShippingState: t.Optional(t.String()),
  ShippingStreet: t.Optional(t.String()),
  ShippingZip: t.Optional(t.String()),
  Telephone: t.Optional(t.String()),
  VATCode: t.Optional(t.String()),
})

export const APIPagedResponseDealerDBModelsDealerSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(DealerDBModelsDealerSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const DealerDBModelsDealersPerCountrySchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Country: t.Optional(t.String()),
})

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = t.Object(
  {
    Entities: t.Readonly(t.Array(DealerDBModelsDealersPerCountrySchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const DealerDBModelsLicenseSchema = t.Object({
  Active: t.Optional(t.Boolean({ description: 'True if license is active.' })),
  CreatedDate: t.Optional(t.Date({ description: 'The date the license was created.' })),
  DeactivatedDate: t.Optional(t.Date({ description: 'The date the license was deactivated.' })),
  LicenseActivationType: t.Optional(
    t.UnionEnum(['EDT', 'EDTLite'], {
      description: 'The type of license (e.g. EDT, EDT Lite)',
      default: undefined,
    }),
  ),
  LicenseID: t.Optional(t.String({ description: 'The LicenseID' })),
  LicenseVersion: t.Optional(t.String({ description: 'The version of the license.' })),
  RefreshDate: t.Optional(t.Date({ description: 'The date the license was refreshed.' })),
  SystemInfo: t.Optional(
    t.String({ description: 'Information about the system which is licensed.' }),
  ),
  UpdatedLicenseVersion: t.Optional(
    t.String({
      description:
        'The updated version of the license.  A value in this field indicates that the update has not been confirmed.',
    }),
  ),
  VoucherCode: t.Optional(
    t.String({ description: 'The voucher code that generated the license.' }),
  ),
})

export const APIPagedResponseDealerDBModelsLicenseSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(DealerDBModelsLicenseSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const DealerDBModelsVoucherHistorySchema = t.Object({
  ChangedDate: t.Optional(t.Date()),
  CreatedDate: t.Optional(t.Date({ description: 'Read-Only. The date the voucher was created.' })),
  DealerCode: t.Optional(
    t.String({
      description: 'The dealer code the voucher is assigned to.  Required for commercial vouchers.',
    }),
  ),
  Deleted: t.Optional(t.Boolean({ description: 'Read-Only. True if voucher has been deleted.' })),
  Email: t.Optional(t.String({ description: 'The email address. Required for Internal Vouchers' })),
  ExpirationDate: t.Optional(
    t.Date({ description: 'The expiration date of the voucher. Required for Temporary Vouchers.' }),
  ),
  ID: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of the voucher history item',
    }),
  ),
  LicenseTo: t.Optional(t.String({ description: 'Required for Internal Vouchers' })),
  ModifiedBy: t.Optional(
    t.String({
      description: 'Read-Only. The user that made the last modification to the voucher.',
    }),
  ),
  OrderNumber: t.Optional(
    t.String({
      description:
        'The order number of a commercial license. Required for Commercial Vouchers. Not supported for other Vouchers.',
    }),
  ),
  Punched: t.Optional(
    t.Boolean({
      description: 'True if voucher has aleady been used.  False if the voucher has not been used.',
    }),
  ),
  PunchedDate: t.Optional(t.Date({ description: 'Read-Only. The date the voucher was punched.' })),
  Purpose: t.Optional(t.String({ description: 'Required for Internal Vouchers' })),
  Type: t.Optional(
    t.UnionEnum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'], {
      description: 'The type of voucher.',
      default: undefined,
    }),
  ),
  VoucherCode: t.Optional(t.String({ description: 'The voucher code.' })),
})

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = t.Object(
  {
    Entities: t.Readonly(t.Array(DealerDBModelsVoucherHistorySchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const DealerDBModelsVoucherSchema = t.Object(
  {
    CreatedDate: t.Optional(
      t.Date({ description: 'Read-Only. The date the voucher was created.' }),
    ),
    DealerCode: t.Optional(
      t.String({
        description:
          'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
      }),
    ),
    Deleted: t.Optional(t.Boolean({ description: 'Read-Only. True if voucher has been deleted.' })),
    Email: t.Optional(t.String({ description: 'Required for internal vouchers.' })),
    ExpirationDate: t.Optional(
      t.Date({
        description:
          'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
      }),
    ),
    LicenseTo: t.Optional(t.String({ description: 'Required for Internal Vouchers' })),
    ModifiedBy: t.Optional(
      t.String({
        description: 'Read-Only. The user that made the last modification to the voucher.',
      }),
    ),
    OrderNumber: t.Optional(
      t.String({
        description:
          'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
      }),
    ),
    Punched: t.Optional(
      t.Boolean({
        description:
          'True if voucher has aleady been used.  False if the voucher has not been used.',
      }),
    ),
    PunchedDate: t.Optional(
      t.Date({ description: 'Read-Only. The date the voucher was punched.' }),
    ),
    Purpose: t.Optional(
      t.String({
        description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
      }),
    ),
    Type: t.Optional(
      t.UnionEnum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'], {
        description: 'The type of voucher. Commercial is the default if not specified.',
        default: undefined,
      }),
    ),
    VoucherCode: t.Optional(t.String({ description: 'The voucher code.' })),
  },
  { description: 'A voucher for EDT activation' },
)

export const APIPagedResponseDealerDBModelsVoucherSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(DealerDBModelsVoucherSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsPackageTypeSchema = t.Object({
  Attribute: t.Optional(
    t.String({
      description:
        'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
    }),
  ),
  Category: t.Optional(
    t.String({
      description:
        'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
    }),
  ),
  Description: t.String({ description: 'The description of the package type' }),
  Icon: t.Optional(
    t.String({ description: 'Optional.  The icon to use for the PackageType, in base 64' }),
  ),
  InventoryFrequency: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
    }),
  ),
  InventoryPackage: t.Optional(
    t.String({
      description:
        'The inventory package used to determine what version of this package type is installed.',
    }),
  ),
  LocalizedDescription: t.Optional(
    t.String({
      description: 'Optional. The StringID used to localize the description of the PackageType',
    }),
  ),
  LocalizedName: t.Optional(
    t.String({
      description: 'Optional. The StringID used to localize the name of the PackageType',
    }),
  ),
  MaxDeltaPackages: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of "chained" delta packages to use when updating the client',
    }),
  ),
  PackageTypeID: t.Optional(t.String({ description: 'Read Only. The package type id.' })),
})

export const UpdateSystemModelsAvailableSubscriptionSchema = t.Object({
  PackageType: t.Optional(UpdateSystemModelsPackageTypeSchema),
  SubscriptionType: t.Optional(
    t.UnionEnum(['Required', 'IncludeByDefault', 'ExcludeByDefault'], {
      description: 'The type of subscription supported.',
      default: undefined,
    }),
  ),
})

export const UpdateSystemModelsUpdateGroupSchema = t.Object({
  Description: t.String({ description: 'The description of the update group' }),
  ID: t.Optional(t.String()),
  InventoryFrequency: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
    }),
  ),
  InventoryPackage: t.Optional(
    t.String({ description: 'The Package ID of the package used for inventory' }),
  ),
  LocalizedDescription: t.Optional(
    t.String({
      description: 'Optional. The StringID used to localize the description of the update group',
    }),
  ),
  LocalizedName: t.Optional(
    t.String({
      description: 'Optional. The StringID used to localize the name of the update group',
    }),
  ),
  Priority: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 100,
    description:
      'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
  }),
  ReportField: t.Optional(
    t.String({
      description:
        'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
    }),
  ),
  UpdateType: t.String({ description: 'The update type name' }),
  ValidatingField: t.Optional(
    t.String({
      description:
        'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
    }),
  ),
  ValueToValidate: t.Optional(
    t.String({ description: 'The value to validate the ValidationField against.' }),
  ),
  Version: t.Optional(
    t.String({
      format: 'byte',
      description:
        'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
    }),
  ),
})

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = t.Object({
  AvailableSubscriptions: t.Optional(
    t.Array(UpdateSystemModelsAvailableSubscriptionSchema, {
      description: 'The available subscriptions for this update group.',
    }),
  ),
  UpdateGroup: t.Optional(UpdateSystemModelsUpdateGroupSchema),
})

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = t.Object(
  {
    Entities: t.Readonly(
      t.Array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema, { readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsBundleSchema = t.Object({
  Active: t.Optional(
    t.Boolean({
      description:
        'Default Value: false. During the creation of the Bundle, this field must be false.',
    }),
  ),
  BundleID: t.Optional(t.String({ description: 'Read-Only.' })),
  BundleNumber: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The bundle number',
  }),
  Description: t.String({ description: 'The Bundle description.' }),
  UpdateGroupID: t.String({ description: 'The update group this bundle belongs to.' }),
})

export const APIPagedResponseUpdateSystemModelsBundleSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsBundleSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsClientStatusSchema = t.Object({
  ClientID: t.Optional(t.String({ description: 'The Client ID' })),
  LastCheckin: t.Optional(t.Date({ description: "The time of the client's last check-in" })),
  MinutesElapsed: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of minutes that have passed since the last check-in',
    }),
  ),
  ReportResult: t.Optional(
    t.String({ description: "The result for the client included in the UpdateGroup's report" }),
  ),
  ReportResultIsValid: t.Optional(
    t.Boolean({
      description: 'True if the result for the client matches what is expected for the UpdateGroup',
    }),
  ),
  ReportValue: t.Optional(
    t.String({ description: "The value for the client included in the UpdateGroup's report" }),
  ),
  Tag: t.Optional(t.String({ description: 'A descriptive name for the client' })),
})

export const UpdateSystemModelsPagedClientStatusMetadataSchema = t.Object({
  Limit: t.Readonly(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of entities this paged response is limited to.',
      readOnly: true,
    }),
  ),
  Offset: t.Readonly(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of entities prior to this page of items.',
      readOnly: true,
    }),
  ),
  ReportResultExpected: t.String({
    description: 'The label for data contained in ClientStatus.ReportResults',
  }),
  ReportResultLabel: t.String({
    description: 'The label for data contained in ClientStatus.ReportResults',
  }),
  ReportValueLabel: t.String({
    description: 'The label for data contained in ClientStatus.ReportValue',
  }),
  TotalCount: t.Readonly(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of entities matching the request.',
      readOnly: true,
    }),
  ),
})

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  t.Object(
    {
      Entities: t.Readonly(t.Array(UpdateSystemModelsClientStatusSchema, { readOnly: true })),
      Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
    },
    { description: 'A response containing a page of results and metadata concerning the results' },
  )

export const UpdateSystemModelsClientSchema = t.Object({
  ClientID: t.Optional(t.String({ description: 'Read Only. The id of the client' })),
  LastCheckin: t.Optional(
    t.Date({ description: "Read Only. The time of the client's last checkin with the server." }),
  ),
  Tag: t.Optional(
    t.String({ description: 'A description of the client that can be used for easy reference' }),
  ),
})

export const APIPagedResponseUpdateSystemModelsClientSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsClientSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsPackageStatusSchema = t.Object({
  ClientID: t.Optional(t.String({ description: 'The id of the client' })),
  ClientKey: t.Optional(t.String({ description: "The client's tag" })),
  DownloadTime: t.Optional(t.String({ description: 'The amount of time spent downloading' })),
  Downloaded: t.Optional(t.String({ description: 'The number of bytes downloaded' })),
  InstallCompleted: t.Optional(t.String({ description: 'The time the package completed' })),
  InstallResult: t.Optional(t.String({ description: 'The package result' })),
  InstallStarted: t.Optional(t.String({ description: 'The time the package was started' })),
  InstallTime: t.Optional(
    t.String({ description: 'The amount of time required to run the package' }),
  ),
  Percentage: t.Optional(t.String({ description: 'The download completion percentage' })),
  Size: t.Optional(t.String({ description: 'The total size of the package' })),
  Timestamp: t.Optional(t.Date({ description: 'The time the status was last updated' })),
})

export const UpdateSystemModelsPackageStatusSummarySchema = t.Object({
  AverageDownloadTime: t.Optional(
    t.String({ description: 'The average time required to complete the download' }),
  ),
  AverageInstallTime: t.Optional(
    t.String({ description: 'The average time required to complete the install' }),
  ),
  Downloaded: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of clients that have completed the download',
    }),
  ),
  Error: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The result of the install',
    }),
  ),
  Installed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of clients that have completed the install',
    }),
  ),
  Package: t.Optional(t.String({ description: 'The name of the package' })),
  PackageID: t.Optional(t.String({ description: 'The ID of the package' })),
  PackageStatusItems: t.Optional(
    t.Array(UpdateSystemModelsPackageStatusSchema, {
      description: 'The individual package status items',
    }),
  ),
})

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsPackageStatusSummarySchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = t.Object({
  BundleID: t.String({ description: 'The bundle to include the package in.' }),
  PackageTypeID: t.String({ description: 'The package type id of the package to include' }),
  PackageVersion: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The package version of the package to include',
  }),
  Priority: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 100,
    description:
      'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
  }),
  SubscriptionType: t.Optional(
    t.UnionEnum(['Required', 'IncludeByDefault', 'ExcludeByDefault'], {
      description:
        'Optional. The type of subscription supported.  The default subscription type is Required.',
      default: undefined,
    }),
  ),
})

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = t.Object(
  {
    Entities: t.Readonly(
      t.Array(UpdateSystemModelsPackageTypeIDtoBundleSchema, { readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsPackageTypeSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsPackageSchema = t.Object({
  Autorun: t.Optional(
    t.Boolean({
      description: 'Value is true if package should run automatically. Default value is false.',
    }),
  ),
  CRC: t.String({ description: 'The CRC used to validate the download.' }),
  Description: t.String({ description: 'The package description' }),
  LocalizedName: t.Optional(
    t.String({ description: 'Optional. The StringID used to localize the name of the Package' }),
  ),
  Notes: t.Optional(t.String({ description: 'Notes about the package' })),
  PackageID: t.Optional(t.String({ description: 'Read Only. The package ID' })),
  PackageTypeID: t.String({ description: 'The id of the package type this package belongs to.' }),
  PreviousVersion: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description:
        'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
    }),
  ),
  ReleaseDate: t.Date({ description: 'The date the package was released' }),
  Released: t.Optional(
    t.Boolean({ description: 'True if the package is released.  Default value is False.' }),
  ),
  RemoveOnSuccess: t.Optional(
    t.Boolean({
      description:
        'True to remove the package after successful execution.  Default value is False.',
    }),
  ),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
    }),
  ),
  Switches: t.Optional(
    t.String({
      description: 'The command line arguments for the package.  Default value is an empty string.',
    }),
  ),
  Url: t.String({ description: 'The Url to download the package from.' }),
  Version: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: 'The version.',
  }),
})

export const APIPagedResponseUpdateSystemModelsPackageSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsPackageSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsPriorityPackageSchema = t.Object({
  Autorun: t.Optional(
    t.Boolean({
      description:
        'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
    }),
  ),
  CRC: t.Optional(
    t.String({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  ClientID: t.String({ description: 'The ID of the client to receive the priority package' }),
  Description: t.Optional(
    t.String({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  Notes: t.Optional(
    t.String({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  PackageID: t.String({ description: 'The ID of the package to push as a priority package.' }),
  PackageTypeID: t.Optional(
    t.String({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  PreviousVersion: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Read Only. From the package specified by package ID.',
    }),
  ),
  PriorityPackageID: t.Optional(
    t.String({ description: 'Read Only. The ID of the priority package.' }),
  ),
  ReleaseDate: t.Optional(
    t.Date({
      description:
        'Read Only. From the package specified by package ID.\r\n            The date the package was released',
    }),
  ),
  Released: t.Optional(
    t.Boolean({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  RemoveOnSuccess: t.Optional(
    t.Boolean({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Read Only. From the package specified by package ID.',
    }),
  ),
  Switches: t.Optional(
    t.String({
      description:
        'The command line arguments for the priority package.  Default value is an empty string.',
    }),
  ),
  TimeStamp: t.Optional(
    t.Date({ description: 'Read Only. The timestamp of the priority package.' }),
  ),
  Url: t.Optional(
    t.String({ description: 'Read Only. From the package specified by package ID.' }),
  ),
  Version: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Read Only. From the package specified by package ID.',
    }),
  ),
})

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsPriorityPackageSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = t.Object({
  Active: t.Optional(
    t.Boolean({ description: 'The subscription status.  The status is active by default.' }),
  ),
  ClientID: t.String({ description: 'Read Only after creation. The client id of the subscriber.' }),
  LastCheckin: t.Optional(t.Date({ description: 'ReadOnly. The timestamp of the last checkin.' })),
  RelationshipID: t.Optional(
    t.String({
      description:
        'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
    }),
  ),
  UpdateGroupID: t.String({
    description: 'Read Only after creation. The update group to subscribe to.',
  }),
})

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = t.Object(
  {
    Entities: t.Readonly(
      t.Array(UpdateSystemModelsUpdateGroupClientRelationshipSchema, { readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = t.Object({
  ClientID: t.String({ description: 'The ClientID.' }),
  Include: t.Boolean({
    description: 'True to receive content of type indicated by PackageTypeID.',
  }),
  PackageTypeID: t.String({ description: 'The PackageType to set subscription status for' }),
  UpdateGroupID: t.String({ description: 'The Update Group this subscription is relevant for.' }),
  UpdateGroupSubscriptionID: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
    }),
  ),
})

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = t.Object(
  {
    Entities: t.Readonly(
      t.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema, { readOnly: true }),
    ),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = t.Object(
  {
    Entities: t.Readonly(t.Array(UpdateSystemModelsUpdateGroupSchema, { readOnly: true })),
    Metadata: APIPagedResponseMetadataSchema,
  },
  { description: 'A response containing a page of results and metadata concerning the results' },
)

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = t.Object({
  ExpirationDate: t.Optional(t.Date()),
  IsValid: t.Optional(t.Boolean()),
})

export const BuildSystemSharedInterfacesIParameterValueSchema = t.Object(
  {
    Direction: t.Optional(
      t.UnionEnum(['Input', 'Output'], {
        description:
          'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ description: 'Gets or sets the name of the parameter.' })),
    Value: t.Optional(t.String({ description: 'Gets or sets the value of the parameter.' })),
  },
  { description: 'Declares members that must be implemented by parameter value objects.' },
)

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = t.Object(
  {
    CurrentStep: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the number of the step the activity is currently running.',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'], {
        description: 'Gets or sets the status of the activity run.',
        default: undefined,
      }),
    ),
    StepProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets a measurement of the current progress of the current step.',
      }),
    ),
    StepStatus: t.Optional(
      t.String({
        description:
          'Gets or sets a description of the current status of the currently \r\n            running step.',
      }),
    ),
  },
  {
    description:
      'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
  },
)

export const BuildSystemSharedInterfacesIParameterMappingSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'name' })),
    Source: t.Optional(t.String({ description: 'Source' })),
    SourceType: t.Optional(
      t.UnionEnum(['Constant', 'Variable'], { description: 'SourceType', default: undefined }),
    ),
  },
  { description: 'IParameterMapping' },
)

export const BuildSystemSharedInterfacesIActivityStepSchema = t.Object(
  {
    ActivityID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ActivityID',
      }),
    ),
    ActivityStepID: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ActivityStepID',
        readOnly: true,
      }),
    ),
    ImplementationID: t.ReadonlyOptional(
      t.String({ description: 'Implementation ID', readOnly: true }),
    ),
    ParameterMappings: t.Optional(
      t.Array(BuildSystemSharedInterfacesIParameterMappingSchema, {
        description: 'ParameterMappings',
      }),
    ),
    RunOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'run order',
      }),
    ),
    StepID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'step id',
      }),
    ),
    StepName: t.ReadonlyOptional(t.String({ description: 'steo name', readOnly: true })),
    UseConfig: t.Optional(t.String({ description: 'UseConfig' })),
  },
  { description: 'IActivityStep' },
)

export const BuildSystemSharedInterfacesIActivityRunSchema = t.Object(
  {
    ActivityRunID: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ActivityRunID',
        readOnly: true,
      }),
    ),
    EndDate: t.ReadonlyOptional(t.Date({ description: 'EndDate', readOnly: true })),
    JobActivityID: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'JobActivityID',
        readOnly: true,
      }),
    ),
    JobRunID: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'JobRunID',
        readOnly: true,
      }),
    ),
    Parameters: t.Optional(
      t.Array(BuildSystemSharedInterfacesIParameterValueSchema, { description: 'Parameters' }),
    ),
    StartDate: t.ReadonlyOptional(t.Date({ description: 'StartDate', readOnly: true })),
    Status: t.Optional(BuildSystemSharedInterfacesIActivityRunStatusSchema),
    Steps: t.ReadonlyOptional(
      t.Array(BuildSystemSharedInterfacesIActivityStepSchema, {
        description: 'Steps',
        readOnly: true,
      }),
    ),
  },
  { description: 'IActivityRun' },
)

export const BuildSystemSharedInterfacesIJobRunSchema = t.Object(
  {
    ActivityRuns: t.Optional(
      t.Array(BuildSystemSharedInterfacesIActivityRunSchema, { description: 'ActivityRuns' }),
    ),
    EndDate: t.Optional(t.Date({ description: 'end date' })),
    JobID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'job id',
      }),
    ),
    JobRunID: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'JobRunID',
        readOnly: true,
      }),
    ),
    Parameters: t.ReadonlyOptional(
      t.Array(BuildSystemSharedInterfacesIParameterValueSchema, {
        description: 'Parameters',
        readOnly: true,
      }),
    ),
    StartDate: t.Optional(t.Date({ description: 'Start Date' })),
    Status: t.Optional(
      t.UnionEnum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'], {
        description: 'status',
        default: undefined,
      }),
    ),
  },
  { description: 'interface of JobRun' },
)

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = t.Object(
  {
    AttributeTemplate: t.Optional(
      t.String({
        description:
          'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
      }),
    ),
    BuildDefinitionID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
      }),
    ),
    CategoryTemplate: t.Optional(
      t.String({
        description:
          'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
      }),
    ),
    Description: t.String({ description: 'A description for the Content Submission Type' }),
    Enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether this submission type is available to be used' }),
    ),
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the Content Submission Type',
      }),
    ),
    InventoryPackageID: t.Optional(
      t.String({
        description:
          'The ID of the Inventory Package from which to read the version of the package installed.',
      }),
    ),
    JobID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
      }),
    ),
    Name: t.String({ description: 'The Name of the Content Submission Type' }),
    ReleaseNotesDescription: t.Optional(
      t.String({
        description: 'A description of how release notes for this Content Submission Type are used',
      }),
    ),
  },
  { description: 'A type of content available for submission' },
)

export const DealerDBModelsEDTLiteRegistrationSchema = t.Object(
  {
    DealerCode: t.Optional(
      t.String({ description: 'The dealer code with which the EDT Lite was created.' }),
    ),
    ExpirationDate: t.Date({
      description: 'The date at which the content of the EDT Lite expires.',
    }),
    InstanceID: t.String({ description: 'The identifier for the EDT Lite.' }),
    VoucherCode: t.String({ description: 'The voucher code with which the EDT Lite was created.' }),
  },
  { description: 'Registration for an EDT Lite' },
)

export const DealerDBModelsLicenseActivationSchema = t.Object({
  Key: t.Optional(
    t.String({
      description:
        'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
    }),
  ),
  LicenseData: t.Optional(t.String({ description: 'The license data in base64 format.' })),
})

export const DealerDBModelsLicenseActivationConfirmSchema = t.Object({
  LicenseVersion: t.String({ description: 'The license version to confirm' }),
})

export const DealerDBModelsLicenseActivationCreateSchema = t.Object({
  DealerCode: t.String({ description: 'The Dealer Code of the dealer activating the license' }),
  LicenseActivationType: t.Optional(
    t.UnionEnum(['EDT', 'EDTLite'], {
      description: 'The type of license to create (e.g. EDT, EDT Lite)',
      default: undefined,
    }),
  ),
  PostalCode: t.String({ description: "The dealer's postal code (zip code)" }),
  SystemInfo: t.String({ description: 'Information about  the system being activated' }),
  VoucherCode: t.String({ description: 'The Voucher Code to use for activation' }),
})

export const DealerDBModelsLicenseActivationUpdateSchema = t.Object({
  LicenseVersion: t.String({ description: 'The license version to update' }),
  SystemInfo: t.Optional(
    t.String({ description: 'Information about  the system being activated' }),
  ),
})

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = t.Object(
  {
    LanguageIDs: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The IDs of languages for which translaions in this translation set have been requested',
      }),
    ),
    StringCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The count of unique string definitions contained in this translation set',
      }),
    ),
  },
  { description: 'Statistics for a translation set' },
)

export const SystemObjectSchema = t.Object({})

export const UpdateSystemModelsAttributeValueSchema = t.Object({
  Key: t.String({ description: 'The attribute name' }),
  TimeStamp: t.Optional(t.Date({ description: 'Read Only. The timestamp.' })),
  Value: t.Optional(t.String({ description: 'The value' })),
})

export const UpdateSystemModelsCategorySchema = t.Object({
  Values: t.Optional(t.Array(UpdateSystemModelsAttributeValueSchema)),
  category: t.String({ description: 'The category name' }),
})

export const UpdateSystemModelsCheckinResultSchema = t.Object({
  Packages: t.Optional(
    t.Array(UpdateSystemModelsPackageSchema, {
      description: 'The packages for the client to run.',
    }),
  ),
  RemovePackages: t.Optional(
    t.Array(t.String(), { description: 'The package ids for the client to remove.' }),
  ),
})

export const UpdateSystemModelsPackageReportSchema = t.Object({
  Categories: t.Optional(
    t.Array(UpdateSystemModelsCategorySchema, { description: "The package report's categories." }),
  ),
  PackageDescription: t.Optional(t.String({ description: 'Read Only. The package description' })),
  PackageID: t.Optional(t.String({ description: 'The PackageID.' })),
})

export const UpdateSystemModelsClientInfoSchema = t.Object({
  ClientID: t.Optional(t.String({ description: 'The id of the client' })),
  Package: t.Optional(
    t.Array(UpdateSystemModelsPackageReportSchema, { description: 'The packages' }),
  ),
})

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = t.Object({
  BundleNumber: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ClientCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ReleaseName: t.Optional(t.String()),
})

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = t.Object({
  ClientCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  State: t.Optional(t.String()),
})

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = t.Object({
  ClientCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorCode: t.Optional(t.String()),
  LongDescription: t.Optional(t.String()),
  ShortDescription: t.Optional(t.String()),
})

export const UpdateSystemModelsUpdateMetricsDataSchema = t.Object(
  {
    ActiveVersion: t.Optional(
      t.String({ description: 'Active version (bundle number) of update type.' }),
    ),
    ActiveVersionByClient: t.Optional(
      t.Array(UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema, {
        description: 'Generic collection that is of type ActiveVersionByClientRecord',
      }),
    ),
    CurrentStateByClient: t.Optional(
      t.Array(UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema, {
        description: 'Generic collection that is of type CurrentStateByClientRecord',
      }),
    ),
    CutOffDate: t.Optional(
      t.Date({
        description:
          'Date that has been configured to only show the most recent clients with a cut off date. (Ex. year from current date)',
      }),
    ),
    DataRefreshed: t.Optional(t.Date({ description: 'Data was refreshed at this time.' })),
    FilteredClientCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sum of clients represented\r\n            Filtered by updateType and lastCheckedInDate',
      }),
    ),
    PackageErrors: t.Optional(
      t.Array(UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema, {
        description: 'Generic collection that is of type PackageErrorsRecord',
      }),
    ),
    TotalClientCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total clients we have ever serviced',
      }),
    ),
  },
  { description: 'Model that retrieves the data for UpdateMetrics' },
)
