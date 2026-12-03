import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AGCOPowerServicesModelsECUSchema = Type.Object(
  {
    ActivationCode: Type.Optional(
      Type.String({
        description:
          'The code used to activate the ECU. May not be modified. Returned only on activation.',
      }),
    ),
    DamagedDescription: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]{0,4096}$',
        description: 'A description why the ECU cannot be deactivated.',
      }),
    ),
    EngineSerialNumber: Type.String({
      pattern:
        '(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)',
      description: 'The serial number of the ECU’s engine',
    }),
    ReplacesECUSerialNumber: Type.Optional(
      Type.String({
        pattern: '^0?\\d{23}$',
        description:
          'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
      }),
    ),
    SerialNumber: Type.String({
      pattern: '^0?\\d{23}$',
      description: 'The serial number of the ECU',
    }),
    State: Type.Union([Type.Literal('Active'), Type.Literal('Inactive'), Type.Literal('Damaged')], {
      description: 'The state of the ECU',
    }),
  },
  { ref: 'AGCOPowerServices.Models.ECU', description: 'An AGCO Power ECU' },
)

export type AGCOPowerServicesModelsECU = Static<typeof AGCOPowerServicesModelsECUSchema>

export const AGCOPowerServicesModelsProductionDataSchema = Type.Object(
  {
    DataType: Type.String({
      description:
        "Type of data. Valid types are (but not limited to)\r\n            'PowerCalibration'",
    }),
    DataValues: Type.String({ description: 'Raw values of the calibration data' }),
  },
  {
    ref: 'AGCOPowerServices.Models.ProductionData',
    description: 'Production data for an AGCO Power engine.',
  },
)

export type AGCOPowerServicesModelsProductionData = Static<
  typeof AGCOPowerServicesModelsProductionDataSchema
>

export const AGCOPowerServicesModelsUserStatusSchema = Type.Object(
  {
    DealerCode: Type.String({ description: 'The dealer code of the voucher' }),
    State: Type.Optional(
      Type.Union([Type.Literal('Active'), Type.Literal('Inactive'), Type.Literal('None')], {
        description: 'The state of the voucher',
      }),
    ),
    VoucherCode: Type.String({ description: 'The voucher code' }),
  },
  {
    ref: 'AGCOPowerServices.Models.UserStatus',
    description: 'Status of a voucher in the AGCO Power system',
  },
)

export type AGCOPowerServicesModelsUserStatus = Static<
  typeof AGCOPowerServicesModelsUserStatusSchema
>

export const AuthorizationCodesSharedModelsDataFieldSchema = Type.Object(
  {
    DigitsPrecision: Type.Optional(
      Type.Integer({
        description:
          "The number of decimal digits to be used by this data field. Required only by the 'Float' data type. Must be in range 1 - 15.",
      }),
    ),
    MaxExponent: Type.Optional(
      Type.Integer({
        description:
          "The maximum exponent to be used by this data field. Required only by the 'Float' data type. May not be greater than 307.",
      }),
    ),
    MaxValue: Type.Optional(
      Type.Number({
        description:
          "The maximum value that can be represented by this data field. Required only by the 'Decimal' data type.",
      }),
    ),
    MinExponent: Type.Optional(
      Type.Integer({
        description:
          "The minimum exponent to be used by this data field. Required only by the 'Float' data type. May not be less than -292.",
      }),
    ),
    MinValue: Type.Optional(
      Type.Number({
        description:
          "The minimum value that can be represented by this data field. Required only by the 'Decimal' data type.",
      }),
    ),
    Name: Type.String({ description: 'The name of the field.' }),
    ScaleFactor: Type.Optional(
      Type.Number({
        description:
          "The resolution of values that can be represented by this data field. The base value is multiplied by this to compute the final value. Required only by the 'Decimal' data type.",
      }),
    ),
    Signed: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether this value is signed. Required only by the 'Float' data type.",
      }),
    ),
    Type: Type.Union(
      [
        Type.Literal('Boolean'),
        Type.Literal('Decimal'),
        Type.Literal('Float'),
        Type.Literal('VariableLengthByteArray'),
      ],
      { description: 'The type of this data field.' },
    ),
  },
  { ref: 'AuthorizationCodes.Shared.Models.DataField' },
)

export type AuthorizationCodesSharedModelsDataField = Static<
  typeof AuthorizationCodesSharedModelsDataFieldSchema
>

export const AuthorizationCodesSharedModelsValidationFieldSchema = Type.Object(
  {
    Name: Type.String({ description: 'The name of the field.' }),
    Type: Type.Union(
      [
        Type.Literal('Boolean'),
        Type.Literal('Float'),
        Type.Literal('Int'),
        Type.Literal('StringCaseInsensitive'),
        Type.Literal('StringCaseSensitive'),
      ],
      { description: 'The type for this validation field.' },
    ),
  },
  { ref: 'AuthorizationCodes.Shared.Models.ValidationField' },
)

export type AuthorizationCodesSharedModelsValidationField = Static<
  typeof AuthorizationCodesSharedModelsValidationFieldSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema = Type.Object(
  {
    AuthorizationID: Type.Optional(
      Type.String({ description: 'The value used for securing codes generated.' }),
    ),
    CreatedByUserID: Type.Optional(
      Type.Integer({ description: 'The ID of the user that created this definition. Read only.' }),
    ),
    CreatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when this definition was created. Read only.',
      }),
    ),
    DataFields: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsDataFieldSchema, {
        description:
          'The defined fields to include in authorization codes generated from this definition. May not be updated.',
      }),
    ),
    DeletedByUserID: Type.Optional(
      Type.Integer({ description: 'The ID of the user that deleted this definition. Read only.' }),
    ),
    DeletedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when this definition was deleted. Read only.',
      }),
    ),
    Description: Type.Optional(
      Type.String({ description: 'A description of this definition. May not be updated.' }),
    ),
    DurationAccuracy: Type.Optional(
      Type.Integer({
        description:
          'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
      }),
    ),
    DurationAmount: Type.Optional(
      Type.Integer({
        description:
          'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
      }),
    ),
    DurationUnits: Type.Optional(
      Type.Union(
        [
          Type.Literal('Weeks'),
          Type.Literal('Days'),
          Type.Literal('Hours'),
          Type.Literal('Minutes'),
        ],
        {
          description:
            "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
        },
      ),
    ),
    HashLength: Type.Optional(
      Type.Integer({
        description:
          'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
      }),
    ),
    ID: Type.Optional(
      Type.String({ description: 'The ID of the authorization code definition. Read only.' }),
    ),
    IsDeleted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this definition is enabled. True if generating codes is disabled.',
      }),
    ),
    Name: Type.String({
      description: 'The name of the authorization code definition. May not be updated.',
    }),
    RandomLength: Type.Optional(
      Type.Integer({
        description:
          'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
      }),
    ),
    ValidationFields: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsValidationFieldSchema, {
        description:
          'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
      }),
    ),
  },
  {
    ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition',
    description:
      'Represents the model used to define how a type of authorization code is generated.',
  },
)

export type AuthorizationCodesSharedModelsAuthorizationCodeDefinition = Static<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const APIPagedResponseMetadataSchema = Type.Object(
  {
    Limit: Type.Integer({
      description: 'The number of entities this paged response is limited to.',
      readOnly: true,
    }),
    Offset: Type.Integer({
      description: 'The number of entities prior to this page of items.',
      readOnly: true,
    }),
    TotalCount: Type.Integer({
      description: 'The total number of entities matching the request.',
      readOnly: true,
    }),
  },
  { ref: 'API.PagedResponseMetadata', description: 'Metadata for the paged response' },
)

export type APIPagedResponseMetadata = Static<typeof APIPagedResponseMetadataSchema>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema =
  Type.Object(
    {
      Entities: Type.Optional(
        Type.Array(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema, {
          readOnly: true,
        }),
      ),
      Metadata: Type.Optional(APIPagedResponseMetadataSchema),
    },
    { ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCodeDefinition_' },
  )

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinition = Static<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema
>

export const AuthorizationCodesSharedModelsParameterSchema = Type.Object(
  {
    Name: Type.String({ description: 'The name of the parameter. May not be updated.' }),
    Value: Type.String({ description: 'The value of the parameter. May not be updated.' }),
  },
  {
    ref: 'AuthorizationCodes.Shared.Models.Parameter',
    description: 'A parameter used to create an authorization code.',
  },
)

export type AuthorizationCodesSharedModelsParameter = Static<
  typeof AuthorizationCodesSharedModelsParameterSchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.String({ description: 'The code to enter to unlock a feature. Read only.' }),
    ),
    CreatedByUserID: Type.Optional(
      Type.Integer({
        description: 'The ID of the user that created this authorization code. Read only.',
      }),
    ),
    CreatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when this code was created. Read only.',
      }),
    ),
    DataParameters: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsParameterSchema, {
        description:
          'The parameters and values contained as data in this authorization code. May not be updated.',
      }),
    ),
    DefinitionID: Type.Optional(
      Type.String({
        description: 'The id of the definition for this authorization code. May not be updated.',
      }),
    ),
    DeletedByUserID: Type.Optional(
      Type.Integer({
        description: 'The ID of the user that deleted this authorization code. Read only.',
      }),
    ),
    DeletedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when this authorization code was deleted. Read only.',
      }),
    ),
    EffectiveDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A date at which this code should begin being valid. Optional. Set on create only.',
      }),
    ),
    ID: Type.Optional(
      Type.Integer({ description: 'The identifier for the authorization code. Read only.' }),
    ),
    IsDeleted: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this code is deleted.' }),
    ),
    ValidationParameters: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsParameterSchema, {
        description:
          'The parameters and values used to validate this authorization code. May not be updated.',
      }),
    ),
  },
  {
    ref: 'AuthorizationCodes.Shared.Models.AuthorizationCode',
    description:
      'Represents the model containing an authorization code used to unlock a feature in machines and EDT',
  },
)

export type AuthorizationCodesSharedModelsAuthorizationCode = Static<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsAuthorizationCodeSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationCode_' },
)

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCode = Static<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema
>

export const AuthorizationCodesSharedModelsAuthorizationContactInformationSchema = Type.Object(
  {
    AuthorizationCodeID: Type.Integer({
      description: 'AuthorizationCode ID that the contact information ties into.',
    }),
    Code: Type.Optional(Type.String({ description: 'The authorization code. Read Only.' })),
    Contact: Type.String({
      description:
        'Name of contact requesting an authorization code. Minimum length of 3 characters.',
    }),
    CreatedBy: Type.Optional(
      Type.String({ description: 'The name of the user that created this code. Read Only.' }),
    ),
    CreatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the authorization code was created.',
      }),
    ),
    DealerCode: Type.String({
      description: 'Dealer code that relates to the dealership. Minimum length of 3 characters.',
    }),
    Dealership: Type.String({ description: 'Name of dealership. Minimum length of 3 characters.' }),
    DefinitionName: Type.Optional(
      Type.String({
        description:
          'The name of the definition used for generating this authorization code. Read Only.',
      }),
    ),
    Email: Type.Optional(Type.String({ description: 'Email of contact.' })),
    ID: Type.Optional(Type.Integer({ description: 'ID of authorizationContactInformation' })),
    Notes: Type.Optional(Type.String({ description: 'Optional notes used for internal use.' })),
    Phone: Type.String({ description: 'Phone number of contact.' }),
  },
  { ref: 'AuthorizationCodes.Shared.Models.AuthorizationContactInformation' },
)

export type AuthorizationCodesSharedModelsAuthorizationContactInformation = Static<
  typeof AuthorizationCodesSharedModelsAuthorizationContactInformationSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema =
  Type.Object(
    {
      Entities: Type.Optional(
        Type.Array(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema, {
          readOnly: true,
        }),
      ),
      Metadata: Type.Optional(APIPagedResponseMetadataSchema),
    },
    { ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.AuthorizationContactInformation_' },
  )

export type APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformation = Static<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema
>

export const AuthorizationCodesSharedModelsCategorySchema = Type.Object(
  {
    Description: Type.Optional(Type.String({ description: 'A description of the Category.' })),
    ID: Type.Optional(Type.String({ description: 'The ID of the Category.' })),
    Name: Type.Optional(Type.String({ description: 'The Name of the Category.' })),
  },
  {
    ref: 'AuthorizationCodes.Shared.Models.Category',
    description: 'A category for Authorization Code Definitions',
  },
)

export type AuthorizationCodesSharedModelsCategory = Static<
  typeof AuthorizationCodesSharedModelsCategorySchema
>

export const AuthorizationCodesSharedModelsAuthorizationCodeUserSchema = Type.Object(
  {
    Email: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    UserID: Type.Optional(Type.Integer()),
    Username: Type.Optional(Type.String()),
  },
  { ref: 'AuthorizationCodes.Shared.Models.AuthorizationCodeUser' },
)

export type AuthorizationCodesSharedModelsAuthorizationCodeUser = Static<
  typeof AuthorizationCodesSharedModelsAuthorizationCodeUserSchema
>

export const AuthorizationCodesSharedModelsCategoryUserReportSchema = Type.Object(
  {
    Categories: Type.Optional(Type.Array(AuthorizationCodesSharedModelsCategorySchema)),
    User: Type.Optional(AuthorizationCodesSharedModelsAuthorizationCodeUserSchema),
  },
  { ref: 'AuthorizationCodes.Shared.Models.CategoryUserReport' },
)

export type AuthorizationCodesSharedModelsCategoryUserReport = Static<
  typeof AuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsCategoryUserReportSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.CategoryUserReport_' },
)

export type APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReport = Static<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema
>

export const APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(AuthorizationCodesSharedModelsCategorySchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_AuthorizationCodes.Shared.Models.Category_' },
)

export type APIIPagedResponseAuthorizationCodesSharedModelsCategory = Static<
  typeof APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema
>

export const GlobalResourcesSharedModelsFileDownloadSchema = Type.Object(
  {
    CRC: Type.String({
      description:
        'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
    }),
    ContentType: Type.String({ description: 'The type of file; sent as the content-type header.' }),
    Description: Type.String({ description: 'The description of the file.' }),
    Id: Type.Optional(Type.String({ description: 'The Id of the file.' })),
    IsPublic: Type.Boolean({
      description: 'Indicates whether this file is available to the public for download.',
    }),
    Name: Type.String({ description: 'The name of the file when downloaded.' }),
    Path: Type.String({ description: 'The Path of the file.' }),
    Size: Type.Optional(
      Type.Integer({
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
    ),
    State: Type.Union(
      [Type.Literal('Created'), Type.Literal('Available'), Type.Literal('Removed')],
      { description: "Indicates the state of this file. Must be 'Created' when created." },
    ),
  },
  {
    ref: 'GlobalResources.Shared.Models.FileDownload',
    description: 'A language used for string translations.',
  },
)

export type GlobalResourcesSharedModelsFileDownload = Static<
  typeof GlobalResourcesSharedModelsFileDownloadSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsFileDownloadSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.FileDownload_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsFileDownload = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema
>

export const GlobalResourcesSharedModelsGlobalImageCategorySchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The Id of the GlobalImage Categories.' })),
    Name: Type.String({ description: 'The name of the globalImage Catetory.' }),
  },
  {
    ref: 'GlobalResources.Shared.Models.GlobalImageCategory',
    description: 'An image category from the Global Image library.',
  },
)

export type GlobalResourcesSharedModelsGlobalImageCategory = Static<
  typeof GlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImageCategory_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategory = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema
>

export const GlobalResourcesSharedModelsGlobalImageSchema = Type.Object(
  {
    CRC: Type.String({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
    Categories: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsGlobalImageCategorySchema, {
        description: 'The category of the file.',
      }),
    ),
    Date: Type.Optional(Type.String({ format: 'date-time', description: 'The date of the file.' })),
    Description: Type.String({ description: 'The description of the file.' }),
    Height: Type.Integer({ description: 'The height of the file.' }),
    Id: Type.Optional(Type.String({ description: 'The Id of the GlobalImage Metadata.' })),
    Name: Type.String({ description: 'The name of the file when downloaded.' }),
    Publisher: Type.Optional(Type.String({ description: 'The Publisher of the file.' })),
    Size: Type.Optional(
      Type.Integer({
        description:
          "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
    ),
    State: Type.Union(
      [Type.Literal('Created'), Type.Literal('Available'), Type.Literal('Removed')],
      {
        description: "Indicates the state of this file. Must be 'Created' when created. Read Only.",
      },
    ),
    ThumbnailCRC: Type.String({
      description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).',
    }),
    ThumbnailSize: Type.Optional(
      Type.Integer({
        description:
          "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
      }),
    ),
    Width: Type.Integer({ description: 'The width of the file.' }),
  },
  {
    ref: 'GlobalResources.Shared.Models.GlobalImage',
    description: 'An image from the Global Image library.',
  },
)

export type GlobalResourcesSharedModelsGlobalImage = Static<
  typeof GlobalResourcesSharedModelsGlobalImageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsGlobalImageSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.GlobalImage_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsGlobalImage = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema
>

export const GlobalResourcesSharedModelsLanguageSchema = Type.Object(
  {
    Description: Type.String({
      description: 'The description of the language (e.g. “English – United States”).',
    }),
    IsDeleted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the API supports the language. Must be false when created. Read Only.',
      }),
    ),
    LocaleId: Type.Integer({ description: 'The Locale Id of the language.' }),
  },
  {
    ref: 'GlobalResources.Shared.Models.Language',
    description: 'A language used for string translations.',
  },
)

export type GlobalResourcesSharedModelsLanguage = Static<
  typeof GlobalResourcesSharedModelsLanguageSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsLanguageSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.Language_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsLanguage = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema
>

export const GlobalResourcesSharedModelsStringTranslationSchema = Type.Object(
  {
    AuthorId: Type.Optional(
      Type.Integer({ description: 'The id of the user to last edit thie translation' }),
    ),
    LanguageId: Type.Optional(
      Type.Integer({ description: 'The id of the language of the translation' }),
    ),
    State: Type.Optional(
      Type.Union(
        [
          Type.Literal('Original'),
          Type.Literal('Requested'),
          Type.Literal('Processing'),
          Type.Literal('Processed'),
          Type.Literal('Validated'),
          Type.Literal('Invalidated'),
          Type.Literal('RequestPending'),
          Type.Literal('CreatePending'),
        ],
        { description: 'The state of the translation' },
      ),
    ),
    StringId: Type.Optional(
      Type.String({ description: 'The id of the string that is translated' }),
    ),
    StringValue: Type.String({ description: 'The translated string' }),
    Timestamp: Type.Optional(
      Type.String({
        description: 'A value indicating the last modification of this translation. Read Only.',
      }),
    ),
  },
  {
    ref: 'GlobalResources.Shared.Models.StringTranslation',
    description: 'A translation of a string in a specific language',
  },
)

export type GlobalResourcesSharedModelsStringTranslation = Static<
  typeof GlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsStringDefinitionSchema = Type.Object(
  {
    DescriptionForTranslator: Type.String({
      description: 'The description of the string to be translated.',
    }),
    DoNotTranslate: Type.Optional(
      Type.Boolean({
        description: 'True if the string should not be translated. False by default.',
      }),
    ),
    Id: Type.Optional(Type.String({ description: 'The identifier for the string. Read Only.' })),
    ParameterCount: Type.Optional(
      Type.Integer({ description: 'The number of parameters expected for the string.' }),
    ),
    Timestamp: Type.Optional(
      Type.String({
        description: 'A value indicating the last modification of this string. Read Only.',
      }),
    ),
    Translations: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsStringTranslationSchema, {
        description: 'Translations for the string.',
      }),
    ),
  },
  {
    ref: 'GlobalResources.Shared.Models.StringDefinition',
    description: 'The definition of a string to be translated',
  },
)

export type GlobalResourcesSharedModelsStringDefinition = Static<
  typeof GlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsStringDefinitionSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringDefinition_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsStringDefinition = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsStringTranslationSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.StringTranslation_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsStringTranslation = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema
>

export const GlobalResourcesSharedModelsTranslationRequestSchema = Type.Object(
  {
    ApprovalUserId: Type.Optional(
      Type.Integer({
        description: 'The ID of the user from which approval for the request is required',
      }),
    ),
    CCEmailAddresses: Type.Array(Type.String(), {
      description: 'Additional email addresses to CC on emails pertaining to the request',
    }),
    ChargeToAccount: Type.String({ description: 'The account to charge for the request' }),
    Deadline: Type.String({
      format: 'date-time',
      description:
        'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
    }),
    Id: Type.Optional(Type.Integer({ description: 'The ID of the request' })),
    LocaleIds: Type.Array(Type.Integer(), {
      description: 'Locale IDs to which these strings are requested to be translated',
    }),
    Notes: Type.String({ description: 'Additional notes or comments about the request' }),
    QuestionsUserId: Type.Optional(
      Type.Integer({
        description: 'The ID of the user to which to address questions regarding the request',
      }),
    ),
    State: Type.Union(
      [
        Type.Literal('NotSubmitted'),
        Type.Literal('Submitted'),
        Type.Literal('Cancelled'),
        Type.Literal('Completed'),
      ],
      { description: 'The state of the request' },
    ),
    SubmittedBy: Type.Optional(
      Type.Integer({ description: 'The ID of the User that submitted the request' }),
    ),
    TranslatorEmail: Type.Optional(
      Type.String({ description: 'The email address for the translator' }),
    ),
    TranslatorName: Type.Optional(Type.String({ description: 'The name of the translator' })),
  },
  {
    ref: 'GlobalResources.Shared.Models.TranslationRequest',
    description: 'A request to translate specified strings into specified locales',
  },
)

export type GlobalResourcesSharedModelsTranslationRequest = Static<
  typeof GlobalResourcesSharedModelsTranslationRequestSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsTranslationRequestSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationRequest_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationRequest = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema
>

export const GlobalResourcesSharedModelsTranslationSetAttributeSchema = Type.Object(
  {
    ID: Type.Optional(Type.Integer({ description: 'The ID of this attribute.' })),
    Name: Type.String({ pattern: '[a-zA-Z0-9]+', description: 'The name of this Attribute.' }),
    TranslationSetID: Type.Optional(
      Type.Integer({
        description: 'The ID of the translation set to which this attribute belongs.',
      }),
    ),
    Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
  },
  {
    ref: 'GlobalResources.Shared.Models.TranslationSetAttribute',
    description: 'An attribute of a',
  },
)

export type GlobalResourcesSharedModelsTranslationSetAttribute = Static<
  typeof GlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema =
  Type.Object(
    {
      Entities: Type.Optional(
        Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema, { readOnly: true }),
      ),
      Metadata: Type.Optional(APIPagedResponseMetadataSchema),
    },
    { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetAttribute_' },
  )

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttribute = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema
>

export const GlobalResourcesSharedModelsTranslationSetSourceStringSchema = Type.Object(
  {
    DescriptionForTranslator: Type.Optional(
      Type.String({
        description:
          'A description of the string to translate. This should contain context and parameter count.',
      }),
    ),
    LanguageID: Type.Optional(
      Type.Integer({ description: 'The ID of the language from which to translate the string' }),
    ),
    StringID: Type.Optional(Type.String({ description: 'The ID of the string to translate' })),
    StringValue: Type.Optional(Type.String({ description: 'The string to translate' })),
  },
  {
    ref: 'GlobalResources.Shared.Models.TranslationSetSourceString',
    description: 'Information needed to translate a string in a translation set',
  },
)

export type GlobalResourcesSharedModelsTranslationSetSourceString = Static<
  typeof GlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema =
  Type.Object(
    {
      Entities: Type.Optional(
        Type.Array(GlobalResourcesSharedModelsTranslationSetSourceStringSchema, { readOnly: true }),
      ),
      Metadata: Type.Optional(APIPagedResponseMetadataSchema),
    },
    { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetSourceString_' },
  )

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceString = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetStringSchema = Type.Object(
  {
    LanguageID: Type.Integer({
      description: 'The ID of the language into which to translate the string',
    }),
    StringID: Type.String({
      description: 'The Id of the string translation that has been requested',
    }),
    StringValue: Type.Optional(
      Type.String({ description: 'The string value returned from the translator' }),
    ),
    TranslationSetId: Type.Integer({ description: 'The id of the TranslationSet' }),
  },
  {
    ref: 'GlobalResources.Shared.Models.TranslationSetString',
    description:
      'The resulting translation in a translation set.  is the  to which the string will be translated.',
  },
)

export type GlobalResourcesSharedModelsTranslationSetString = Static<
  typeof GlobalResourcesSharedModelsTranslationSetStringSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsTranslationSetStringSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSetString_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSetString = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema
>

export const GlobalResourcesSharedModelsTranslationSetSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema, {
        description: 'Attributes of the Translation Set',
      }),
    ),
    FileIDs: Type.Array(Type.String(), {
      description:
        'IDs for files related to this translation set. For example, the original and processed files',
    }),
    Id: Type.Optional(Type.Integer({ description: 'The id of the TranslationSet.' })),
    InDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read Only. The date the translation set was returned.',
      }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Notes on the TranslationSet' })),
    OutDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read Only. The date the translation set was sent out.',
      }),
    ),
    State: Type.Union(
      [
        Type.Literal('OutForProcessing'),
        Type.Literal('Processing'),
        Type.Literal('PendingApproval'),
        Type.Literal('OutForTranslation'),
        Type.Literal('Cancelled'),
        Type.Literal('Completed'),
      ],
      { description: 'An enum indicating the state of the translation set' },
    ),
    TranslationRequestID: Type.Optional(
      Type.Integer({
        description:
          'Read Only. The Id of the TranslationRequest which generated this translation set.',
      }),
    ),
  },
  {
    ref: 'GlobalResources.Shared.Models.TranslationSet',
    description: 'A set of strings submitted for translation',
  },
)

export type GlobalResourcesSharedModelsTranslationSet = Static<
  typeof GlobalResourcesSharedModelsTranslationSetSchema
>

export const APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(GlobalResourcesSharedModelsTranslationSetSchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_GlobalResources.Shared.Models.TranslationSet_' },
)

export type APIIPagedResponseGlobalResourcesSharedModelsTranslationSet = Static<
  typeof APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema
>

export const OASSupportSharedModelsTranslationKeySchema = Type.Object(
  {
    ID: Type.Optional(
      Type.Integer({ description: 'The identifier for the translationKey. Read Only.' }),
    ),
    KeyName: Type.String({
      description: 'The key name of the item. One example is tkODX_HWIKM14R01',
    }),
    StringID: Type.String({ description: 'Foreign key to StringDefinitionID' }),
  },
  {
    ref: 'OASSupport.Shared.Models.TranslationKey',
    description:
      'A translation key to map the relationship of keyNames, usually for ODX, and string Ids',
  },
)

export type OASSupportSharedModelsTranslationKey = Static<
  typeof OASSupportSharedModelsTranslationKeySchema
>

export const APIIPagedResponseOASSupportSharedModelsTranslationKeySchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Array(OASSupportSharedModelsTranslationKeySchema, { readOnly: true }),
    ),
    Metadata: Type.Optional(APIPagedResponseMetadataSchema),
  },
  { ref: 'API.IPagedResponse_OASSupport.Shared.Models.TranslationKey_' },
)

export type APIIPagedResponseOASSupportSharedModelsTranslationKey = Static<
  typeof APIIPagedResponseOASSupportSharedModelsTranslationKeySchema
>

export const APIModelsApiErrorSchema = Type.Object(
  {
    DeveloperMessage: Type.Optional(Type.String()),
    ErrorCode: Type.Optional(Type.Integer()),
    MoreInfo: Type.Optional(Type.String()),
    UserMessage: Type.Optional(Type.String()),
  },
  { ref: 'API.Models.ApiError' },
)

export type APIModelsApiError = Static<typeof APIModelsApiErrorSchema>

export const APIModelsAuthenticatedUserSchema = Type.Object(
  {
    Email: Type.Optional(Type.String({ description: "The user's email address" })),
    MACId: Type.Optional(Type.String({ description: 'The MAC identifier to use for API access' })),
    MACToken: Type.Optional(Type.String({ description: 'The MAC token to use for API access' })),
    Name: Type.Optional(Type.String({ description: "The user's name" })),
    Token: Type.Optional(Type.String({ description: 'The token to use for API access' })),
    UserID: Type.Optional(Type.Integer({ description: 'The user ID' })),
    Username: Type.Optional(Type.String({ description: 'The username used for authentication' })),
  },
  { ref: 'API.Models.AuthenticatedUser' },
)

export type APIModelsAuthenticatedUser = Static<typeof APIModelsAuthenticatedUserSchema>

export const APIModelsCredentialsSchema = Type.Object(
  {
    BearerAction: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Reset'), Type.Literal('Disable')], {
        description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
      }),
    ),
    MACAction: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Reset'), Type.Literal('Disable')], {
        description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
      }),
    ),
    password: Type.String({
      description: 'A secret word or phrase that must be used to gain admission',
    }),
    username: Type.String({ description: 'A unique ID a user needs to login with' }),
  },
  { ref: 'API.Models.Credentials' },
)

export type APIModelsCredentials = Static<typeof APIModelsCredentialsSchema>

export const APIModelsLogSchema = Type.Object(
  {
    ID: Type.Optional(Type.String()),
    Message: Type.Optional(Type.String()),
    TimeStamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'API.Models.Log' },
)

export type APIModelsLog = Static<typeof APIModelsLogSchema>

export const APIModelsNotificationSchema = Type.Object(
  {
    CC_Addresses: Type.Optional(Type.Array(Type.String())),
    IsBodyHtml: Type.Boolean(),
    MessageBody: Type.String(),
    Subject: Type.String(),
    To_Addresses: Type.Array(Type.String()),
  },
  { ref: 'API.Models.Notification' },
)

export type APIModelsNotification = Static<typeof APIModelsNotificationSchema>

export const APIModelsPasswordResetSchema = Type.Object(
  {
    NewPassword: Type.String({ description: 'The new password' }),
    Token: Type.String({ description: 'The password reset token' }),
  },
  { ref: 'API.Models.PasswordReset' },
)

export type APIModelsPasswordReset = Static<typeof APIModelsPasswordResetSchema>

export const APIModelsPasswordResetRequestSchema = Type.Object(
  {
    ParameterName: Type.String({
      description: 'The query string parameter name to use for supplying the password reset token',
    }),
    Url: Type.String({ description: 'The URL to direct the user to reset the password.' }),
    Username: Type.String({ description: 'The username to reset the password for' }),
  },
  { ref: 'API.Models.PasswordResetRequest' },
)

export type APIModelsPasswordResetRequest = Static<typeof APIModelsPasswordResetRequestSchema>

export const APIModelsPermissionSchema = Type.Object(
  {
    DataDescription: Type.Optional(
      Type.String({ description: 'Description of data to be provided with Role Authorization' }),
    ),
    DataRequired: Type.Union([Type.Literal('Yes'), Type.Literal('No'), Type.Literal('Optional')], {
      description: 'Indicates if data is required or optional',
    }),
    Description: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer({ description: 'The identifier of the permission.' })),
    Name: Type.String({ description: 'The name of the permission.' }),
  },
  { ref: 'API.Models.Permission' },
)

export type APIModelsPermission = Static<typeof APIModelsPermissionSchema>

export const APIModelsRoleSchema = Type.Object(
  {
    Description: Type.String({ description: 'Role description' }),
    Id: Type.Optional(Type.Integer({ description: "The role's identifier." })),
    Name: Type.String({
      pattern: '^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$',
      description: 'The name of the role. Must be alpha-numeric strings separated by a period (.).',
    }),
  },
  { ref: 'API.Models.Role', description: 'Defines an API Role' },
)

export type APIModelsRole = Static<typeof APIModelsRoleSchema>

export const APIModelsRolePermissionChangeSchema = Type.Object(
  {
    Action: Type.Union([Type.Literal('Grant'), Type.Literal('Revoke')], {
      description: 'The action to take.',
    }),
    Permission: Type.String({ description: 'The name of the permission to grant or revoke.' }),
  },
  {
    ref: 'API.Models.RolePermissionChange',
    description: 'Change to the Permissions that a Role is given.',
  },
)

export type APIModelsRolePermissionChange = Static<typeof APIModelsRolePermissionChangeSchema>

export const APIModelsRoleUserChangeSchema = Type.Object(
  {
    Action: Type.Union([Type.Literal('Grant'), Type.Literal('Revoke')], {
      description: 'The action to take with the user',
    }),
    Id: Type.Integer({ description: 'The Id of the User' }),
  },
  { ref: 'API.Models.RoleUserChange' },
)

export type APIModelsRoleUserChange = Static<typeof APIModelsRoleUserChangeSchema>

export const APIModelsTokenOptionsSchema = Type.Object(
  {
    BearerAction: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Reset'), Type.Literal('Disable')], {
        description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
      }),
    ),
    MACAction: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Reset'), Type.Literal('Disable')], {
        description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
      }),
    ),
  },
  { ref: 'API.Models.TokenOptions' },
)

export type APIModelsTokenOptions = Static<typeof APIModelsTokenOptionsSchema>

export const APIModelsUserSchema = Type.Object(
  {
    ChangePassword: Type.Optional(
      Type.String({
        description:
          "Never Returned.  When changing a user's password, this field must contain the new password.",
      }),
    ),
    Email: Type.Optional(Type.String({ description: "The user's email address" })),
    Name: Type.Optional(Type.String({ description: "The user's name" })),
    Password: Type.Optional(
      Type.String({
        description:
          "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
      }),
    ),
    UserID: Type.Optional(Type.Integer({ description: 'The user ID' })),
    Username: Type.Optional(Type.String({ description: 'The username used for authentication' })),
  },
  { ref: 'API.Models.User' },
)

export type APIModelsUser = Static<typeof APIModelsUserSchema>

export const APIModelsUserEffectivePermissionSchema = Type.Object(
  {
    PermissionId: Type.Optional(Type.Integer()),
    PermissionName: Type.Optional(Type.String()),
    UserID: Type.Optional(Type.Integer()),
  },
  { ref: 'API.Models.UserEffectivePermission' },
)

export type APIModelsUserEffectivePermission = Static<typeof APIModelsUserEffectivePermissionSchema>

export const APIModelsUserRoleChangeSchema = Type.Object(
  {
    Action: Type.Union([Type.Literal('Grant'), Type.Literal('Revoke')], {
      description: 'The action to take with the role',
    }),
    Name: Type.String({ description: 'The name of the role' }),
  },
  { ref: 'API.Models.UserRoleChange' },
)

export type APIModelsUserRoleChange = Static<typeof APIModelsUserRoleChangeSchema>

export const APIPagedResponseAPIModelsLogSchema = Type.Object(
  {
    Entities: Type.Array(APIModelsLogSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_API.Models.Log_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseAPIModelsLog = Static<typeof APIPagedResponseAPIModelsLogSchema>

export const APIPagedResponseAPIModelsPermissionSchema = Type.Object(
  {
    Entities: Type.Array(APIModelsPermissionSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_API.Models.Permission_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseAPIModelsPermission = Static<
  typeof APIPagedResponseAPIModelsPermissionSchema
>

export const APIPagedResponseAPIModelsRoleSchema = Type.Object(
  {
    Entities: Type.Array(APIModelsRoleSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_API.Models.Role_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseAPIModelsRole = Static<typeof APIPagedResponseAPIModelsRoleSchema>

export const APIPagedResponseAPIModelsUserEffectivePermissionSchema = Type.Object(
  {
    Entities: Type.Array(APIModelsUserEffectivePermissionSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_API.Models.UserEffectivePermission_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseAPIModelsUserEffectivePermission = Static<
  typeof APIPagedResponseAPIModelsUserEffectivePermissionSchema
>

export const APIPagedResponseAPIModelsUserSchema = Type.Object(
  {
    Entities: Type.Array(APIModelsUserSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_API.Models.User_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseAPIModelsUser = Static<typeof APIPagedResponseAPIModelsUserSchema>

export const BuildSystemSharedDTOParameterValueSchema = Type.Object(
  {
    Direction: Type.Optional(
      Type.Union([Type.Literal('Input'), Type.Literal('Output')], {
        description: 'The parameter direction (Input or Output)',
      }),
    ),
    Name: Type.Optional(
      Type.String({ description: 'The name of the parameter this value is for' }),
    ),
    Value: Type.Optional(
      Type.String({ description: 'The parameter value in string representation' }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.ParameterValue', description: 'A DTO for an IParameterValue' },
)

export type BuildSystemSharedDTOParameterValue = Static<
  typeof BuildSystemSharedDTOParameterValueSchema
>

export const BuildSystemSharedDTOActivityRunStatusSchema = Type.Object(
  {
    CurrentStep: Type.Optional(
      Type.Integer({
        description: 'The activity step currently executing, indicated by numeric order',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ready'),
          Type.Literal('InProgress'),
          Type.Literal('Succeeded'),
          Type.Literal('Cancelled'),
          Type.Literal('Failed'),
        ],
        { description: 'The status of the ActivityRun' },
      ),
    ),
    StepProgress: Type.Optional(
      Type.Integer({
        description:
          'The percent progress from the currently executing step.  This value shall be null if progress is not available',
      }),
    ),
    StepStatus: Type.Optional(
      Type.String({ description: 'The status text from the currently executing step' }),
    ),
  },
  {
    ref: 'BuildSystem.Shared.DTO.ActivityRunStatus',
    description: 'A DTO for an IActivityRunStatus',
  },
)

export type BuildSystemSharedDTOActivityRunStatus = Static<
  typeof BuildSystemSharedDTOActivityRunStatusSchema
>

export const BuildSystemSharedDTOParameterMappingSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({ description: 'The name of the parameter this mapping applies to' }),
    ),
    Source: Type.Optional(
      Type.String({
        description:
          'The source of the value.  The meaning of this value is determined by the source type.  When the source type is “Constant” then source is the value formatted as a string.  When the source type is “Variable” then the source is the name of the variable',
      }),
    ),
    SourceType: Type.Optional(
      Type.Union([Type.Literal('Constant'), Type.Literal('Variable')], {
        description: 'The source type used for supplying the parameter',
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.ParameterMapping', description: 'A DTO for an IParameterMapping' },
)

export type BuildSystemSharedDTOParameterMapping = Static<
  typeof BuildSystemSharedDTOParameterMappingSchema
>

export const BuildSystemSharedDTOActivityStepSchema = Type.Object(
  {
    ActivityID: Type.Optional(
      Type.Integer({ description: 'The id of the activity this activity step belongs to' }),
    ),
    ActivityStepID: Type.Optional(Type.Integer({ description: 'The id of this activity step' })),
    ImplementationID: Type.Optional(
      Type.String({
        description: 'The implementation id which is used to look up the step implementation',
      }),
    ),
    ParameterMappings: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
        description: 'The mapping of values from a source to be used for the step parameters',
        readOnly: true,
      }),
    ),
    RunOrder: Type.Optional(
      Type.Integer({
        description: 'The order of this activity step relative to other activity steps',
      }),
    ),
    StepID: Type.Optional(Type.Integer({ description: 'The id of the step' })),
    StepName: Type.Optional(Type.String({ description: 'The name of the step' })),
    UseConfig: Type.Optional(
      Type.String({
        description:
          'Indicates the configuration for the ActivityStep to use at runtime.  The build agent must provide this configuration',
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.ActivityStep', description: 'A DTO for an IActivityStep' },
)

export type BuildSystemSharedDTOActivityStep = Static<typeof BuildSystemSharedDTOActivityStepSchema>

export const BuildSystemSharedDTOActivityRunSchema = Type.Object(
  {
    ActivityRunID: Type.Optional(
      Type.Integer({ description: 'The identifier for the ActivityRun' }),
    ),
    EndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read Only. The UTC date and time when the activity completed',
      }),
    ),
    JobActivityID: Type.Optional(
      Type.Integer({
        description: 'Read Only. The ID of the Job Activity that defines this activity run',
      }),
    ),
    JobRunID: Type.Optional(
      Type.Integer({
        description: 'Read Only. The ID of the JobRun under which this ActivityRun is executing',
      }),
    ),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterValueSchema, {
        description:
          'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
        readOnly: true,
      }),
    ),
    StartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read Only. The UTC date and time when the activity started',
      }),
    ),
    Status: BuildSystemSharedDTOActivityRunStatusSchema,
    Steps: Type.Optional(
      Type.Array(BuildSystemSharedDTOActivityStepSchema, {
        description:
          'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.ActivityRun', description: 'A DTO for an IActivityRun' },
)

export type BuildSystemSharedDTOActivityRun = Static<typeof BuildSystemSharedDTOActivityRunSchema>

export const APIPagedResponseBuildSystemSharedDTOActivityRunSchema = Type.Object(
  {
    Entities: Type.Array(BuildSystemSharedDTOActivityRunSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_BuildSystem.Shared.DTO.ActivityRun_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseBuildSystemSharedDTOActivityRun = Static<
  typeof APIPagedResponseBuildSystemSharedDTOActivityRunSchema
>

export const BuildSystemSharedDTOParameterSchema = Type.Object(
  {
    Direction: Type.Optional(
      Type.Union([Type.Literal('Input'), Type.Literal('Output')], {
        description: 'The parameter direction (Input or Output)',
      }),
    ),
    Name: Type.Optional(Type.String({ description: 'The name of the parameter' })),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('String'),
          Type.Literal('Boolean'),
          Type.Literal('Integer'),
          Type.Literal('Float'),
          Type.Literal('StringDictionary'),
        ],
        { description: 'The data type of the parameter' },
      ),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.Parameter', description: 'A DTO for an IParameter' },
)

export type BuildSystemSharedDTOParameter = Static<typeof BuildSystemSharedDTOParameterSchema>

export const BuildSystemSharedDTOActivitySchema = Type.Object(
  {
    ActivityID: Type.Optional(Type.Integer({ description: 'The ID of the activity' })),
    Deleted: Type.Optional(Type.Boolean({ description: '' })),
    Name: Type.Optional(Type.String({ description: 'The name of the activity' })),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterSchema, {
        description: 'The parameters for this activity',
        readOnly: true,
      }),
    ),
    Steps: Type.Optional(
      Type.Array(BuildSystemSharedDTOActivityStepSchema, {
        description: 'The steps which are performed for this activity',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.Activity', description: 'A DTO for an IActivity' },
)

export type BuildSystemSharedDTOActivity = Static<typeof BuildSystemSharedDTOActivitySchema>

export const APIPagedResponseBuildSystemSharedDTOActivitySchema = Type.Object(
  {
    Entities: Type.Array(BuildSystemSharedDTOActivitySchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Activity_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseBuildSystemSharedDTOActivity = Static<
  typeof APIPagedResponseBuildSystemSharedDTOActivitySchema
>

export const BuildSystemSharedDTOAgentStatusSchema = Type.Object(
  {
    LastStatusUpdate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ReadOnly. The UTC date and time of the last status update',
      }),
    ),
    Online: Type.Boolean({ description: 'Indicates if the agent is online' }),
  },
  { ref: 'BuildSystem.Shared.DTO.AgentStatus', description: 'A DTO for an IAgentStatus' },
)

export type BuildSystemSharedDTOAgentStatus = Static<typeof BuildSystemSharedDTOAgentStatusSchema>

export const BuildSystemSharedDTOStepConfigurationSchema = Type.Object(
  {
    Configurations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration names supported.  The configurations collection is empty for steps which do not require configuration.',
      }),
    ),
    StepImplementationID: Type.String({
      description: 'The Implementation ID of the step this configuration is for',
    }),
  },
  { ref: 'BuildSystem.Shared.DTO.StepConfiguration', description: 'Step Configuration' },
)

export type BuildSystemSharedDTOStepConfiguration = Static<
  typeof BuildSystemSharedDTOStepConfigurationSchema
>

export const BuildSystemSharedDTOAgentSchema = Type.Object(
  {
    AgentID: Type.Optional(Type.Integer({ description: 'The id of the Agent' })),
    KeepAliveInterval: Type.Integer({
      description: "The 'Heartbeat Interval' used by the Build Agent.",
    }),
    MachineName: Type.String({
      description: 'The machine name of the computer the agent is running on',
    }),
    Status: BuildSystemSharedDTOAgentStatusSchema,
    StepConfigurations: Type.Optional(
      Type.Array(BuildSystemSharedDTOStepConfigurationSchema, {
        description: "The agent's step configurations",
        readOnly: true,
      }),
    ),
    UserID: Type.Integer({ description: 'The UserID of the Agent' }),
  },
  { ref: 'BuildSystem.Shared.DTO.Agent', description: 'A DTO for an IAgent' },
)

export type BuildSystemSharedDTOAgent = Static<typeof BuildSystemSharedDTOAgentSchema>

export const APIPagedResponseBuildSystemSharedDTOAgentSchema = Type.Object(
  {
    Entities: Type.Array(BuildSystemSharedDTOAgentSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Agent_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseBuildSystemSharedDTOAgent = Static<
  typeof APIPagedResponseBuildSystemSharedDTOAgentSchema
>

export const BuildSystemSharedDTOJobRunSchema = Type.Object(
  {
    ActivityRuns: Type.Optional(
      Type.Array(BuildSystemSharedDTOActivityRunSchema, {
        description: 'The activity runs belonging to this JobRun',
        readOnly: true,
      }),
    ),
    EndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time when the job completed',
      }),
    ),
    JobID: Type.Optional(Type.Integer({ description: 'The ID of the job that defines the run' })),
    JobRunID: Type.Optional(Type.Integer({ description: 'The ID of this JobRun' })),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterValueSchema, {
        description: 'The parameters used for this run of the job',
        readOnly: true,
      }),
    ),
    StartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time when the job started',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ready'),
          Type.Literal('InProgress'),
          Type.Literal('Succeeded'),
          Type.Literal('Cancelled'),
          Type.Literal('Failed'),
        ],
        { description: 'The status of this JobRun' },
      ),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.JobRun', description: 'A DTO for an IJobRun' },
)

export type BuildSystemSharedDTOJobRun = Static<typeof BuildSystemSharedDTOJobRunSchema>

export const APIPagedResponseBuildSystemSharedDTOJobRunSchema = Type.Object(
  {
    Entities: Type.Array(BuildSystemSharedDTOJobRunSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_BuildSystem.Shared.DTO.JobRun_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseBuildSystemSharedDTOJobRun = Static<
  typeof APIPagedResponseBuildSystemSharedDTOJobRunSchema
>

export const BuildSystemSharedDTOJobActivitySchema = Type.Object(
  {
    ActivityID: Type.Optional(
      Type.Integer({ description: 'The ID of the activity to be run as part of the job' }),
    ),
    JobActivityID: Type.Optional(Type.Integer({ description: 'The ID of this job activity' })),
    JobID: Type.Optional(
      Type.Integer({ description: 'The ID of the job this job activity belongs to' }),
    ),
    ParameterMappings: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterMappingSchema, {
        description: 'The mapping of values from a source to be used for the activity parameters',
        readOnly: true,
      }),
    ),
    RunOrder: Type.Optional(
      Type.Integer({ description: 'The order of this job activity relative to others in the job' }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.JobActivity', description: 'A DTO for an IJobActivity' },
)

export type BuildSystemSharedDTOJobActivity = Static<typeof BuildSystemSharedDTOJobActivitySchema>

export const BuildSystemSharedDTOJobSchema = Type.Object(
  {
    Activities: Type.Optional(
      Type.Array(BuildSystemSharedDTOJobActivitySchema, {
        description: 'The activities which are performed for the job',
        readOnly: true,
      }),
    ),
    Deleted: Type.Optional(Type.Boolean({ description: 'Indicates if the job has been deleted.' })),
    JobID: Type.Optional(Type.Integer({ description: 'The ID of the job' })),
    Name: Type.Optional(Type.String({ description: 'The name of the job' })),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterSchema, {
        description: 'The parameters for the job',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.DTO.Job', description: 'A DTO for an IJob' },
)

export type BuildSystemSharedDTOJob = Static<typeof BuildSystemSharedDTOJobSchema>

export const APIPagedResponseBuildSystemSharedDTOJobSchema = Type.Object(
  {
    Entities: Type.Array(BuildSystemSharedDTOJobSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Job_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseBuildSystemSharedDTOJob = Static<
  typeof APIPagedResponseBuildSystemSharedDTOJobSchema
>

export const BuildSystemSharedDTOStepSchema = Type.Object(
  {
    ConfigRequired: Type.Boolean({
      description:
        'Indicates if the step requires configuration values to be provided by the build agent',
    }),
    Deleted: Type.Optional(
      Type.Boolean({ description: 'Read Only.  Indicates if the record is deleted.' }),
    ),
    Description: Type.Optional(
      Type.String({ description: 'A description of the step to be presented to a user' }),
    ),
    ImplementationID: Type.String({
      description:
        'The implementation ID used to lookup the step implementation when it is executed',
    }),
    Name: Type.String({ description: 'The name of the step' }),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedDTOParameterSchema, {
        description: 'The parameters for this step',
        readOnly: true,
      }),
    ),
    StepID: Type.Optional(Type.Integer({ description: 'The ID of the step' })),
  },
  { ref: 'BuildSystem.Shared.DTO.Step', description: 'Step' },
)

export type BuildSystemSharedDTOStep = Static<typeof BuildSystemSharedDTOStepSchema>

export const APIPagedResponseBuildSystemSharedDTOStepSchema = Type.Object(
  {
    Entities: Type.Array(BuildSystemSharedDTOStepSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_BuildSystem.Shared.DTO.Step_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseBuildSystemSharedDTOStep = Static<
  typeof APIPagedResponseBuildSystemSharedDTOStepSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema = Type.Object(
  {
    ContentDefinitionID: Type.Optional(
      Type.Integer({
        description: 'The ID of the content definition to which this attribute belongs.',
      }),
    ),
    ID: Type.Optional(Type.Integer({ description: 'The ID of this attribute.' })),
    Name: Type.String({ pattern: '[a-zA-Z0-9]+', description: 'The name of this Attribute.' }),
    Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute',
    description: 'An attribute of a definition of the content for submission',
  },
)

export type ContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute = Static<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema =
  Type.Object(
    {
      Entities: Type.Array(
        ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
        { readOnly: true },
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinitionAttribute_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttribute =
  Static<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema, {
        description: 'Attributes of this ContentDefinition',
      }),
    ),
    ContentDefinitionID: Type.Optional(
      Type.Integer({ description: 'The ID of this content definition.' }),
    ),
    Description: Type.String({
      description: 'The description used on the package type in the AGCO Update System',
    }),
    Name: Type.Optional(
      Type.String({
        description: 'The name of this content. Name must be valid for Attribute on PackageType.',
      }),
    ),
    PackageTypeID: Type.Optional(
      Type.String({ description: 'Read Only. The ID of the package type used for this content.' }),
    ),
    TypeID: Type.Optional(Type.Integer({ description: 'The type of content.' })),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.ContentDefinition',
    description: 'The definition of the content for submission',
  },
)

export type ContentSubmissionSharedBusinessEntitiesContentDefinition = Static<
  typeof ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema =
  Type.Object(
    {
      Entities: Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema, {
        readOnly: true,
      }),
      Metadata: APIPagedResponseMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentDefinition_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinition = Static<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema = Type.Object(
  {
    ContentDefinitionID: Type.Optional(Type.Integer({ description: 'ContentDefinitionID' })),
    ContentReleaseID: Type.Optional(Type.Integer({ description: 'ContentReleaseID' })),
    Deleted: Type.Optional(Type.Boolean({ description: 'deleted flag' })),
    PublisherUserID: Type.Optional(Type.Integer({ description: 'PublisherUser ID' })),
    ReleaseID: Type.Optional(Type.Integer({ description: 'rele4ase Id' })),
    TestReportUrl: Type.Optional(
      Type.String({ description: 'The URL at which test reports for this content can be found' }),
    ),
    UpdatedDate: Type.Optional(Type.String({ format: 'date-time', description: 'Updated Date' })),
    Version: Type.Optional(Type.Integer({ description: 'version' })),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion',
    description: 'ContentReleaseVersion class',
  },
)

export type ContentSubmissionSharedBusinessEntitiesContentReleaseVersion = Static<
  typeof ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema =
  Type.Object(
    {
      Entities: Type.Array(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema, {
        readOnly: true,
      }),
      Metadata: APIPagedResponseMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentReleaseVersion_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersion = Static<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema = Type.Object(
  {
    ContentSubmissionID: Type.Optional(
      Type.Integer({
        description: 'The ID of the content submission to which this attribute belongs.',
      }),
    ),
    ID: Type.Optional(Type.Integer({ description: 'The ID of this attribute.' })),
    Name: Type.String({ pattern: '[a-zA-Z0-9]+', description: 'The name of this Attribute.' }),
    Value: Type.Optional(Type.String({ description: 'The value of this Attribute' })),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute',
    description: 'The definition of the content for submission',
  },
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute = Static<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema =
  Type.Object(
    {
      Entities: Type.Array(
        ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
        { readOnly: true },
      ),
      Metadata: APIPagedResponseMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmissionAttribute_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttribute =
  Static<
    typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema
  >

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema, {
        description: 'Attributes of this ContentSubmission',
      }),
    ),
    BuildID: Type.Optional(
      Type.Integer({
        description:
          'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
      }),
    ),
    ContentDefinitionID: Type.Optional(
      Type.Integer({ description: 'The ID of the Content Definition.' }),
    ),
    ContentSubmissionID: Type.Optional(
      Type.Integer({ description: 'The ID of this Content Submission.' }),
    ),
    Definition: Type.Optional(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
    JobRunID: Type.Optional(
      Type.Integer({
        description: 'ReadOnly. The ID of the JobRun which will build the content package.',
      }),
    ),
    PackageID: Type.Optional(
      Type.String({ description: 'The ID of package generated by this content submission.' }),
    ),
    ReleaseNotes: Type.Optional(
      Type.String({ description: 'Release Notes for this ContentSubmission' }),
    ),
    Repository: Type.Optional(
      Type.String({
        description: 'The SVN repository used as the source of this content submission',
      }),
    ),
    Revision: Type.Optional(
      Type.Integer({
        description: 'The SVN revision used as the source of this content submission.',
      }),
    ),
    SubmissionDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read Only. The UTC date and time the content submission was made.',
      }),
    ),
    UserID: Type.Optional(
      Type.Integer({ description: 'Read Only. The ID of the user who submitted the content' }),
    ),
    Version: Type.Optional(
      Type.Integer({
        description:
          'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
      }),
    ),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmission',
    description: 'A content submission',
  },
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmission = Static<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema =
  Type.Object(
    {
      Entities: Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema, {
        readOnly: true,
      }),
      Metadata: APIPagedResponseMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.ContentSubmission_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmission = Static<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema
>

export const ContentSubmissionSharedBusinessEntitiesReleaseSchema = Type.Object(
  {
    BuildDate: Type.Optional(Type.String({ format: 'date-time', description: 'Build Date' })),
    BundleIDs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of AUC Bundles associated with this Release.',
      }),
    ),
    ReleaseDate: Type.Optional(Type.String({ format: 'date-time', description: 'Release Date' })),
    ReleaseID: Type.Optional(Type.Integer({ description: 'Release ID' })),
    ReleaseNumber: Type.Optional(Type.String({ description: 'Release Number' })),
    Visible: Type.Optional(Type.Boolean({ description: 'Visible' })),
  },
  { ref: 'ContentSubmission.Shared.BusinessEntities.Release', description: 'Release class' },
)

export type ContentSubmissionSharedBusinessEntitiesRelease = Static<
  typeof ContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema = Type.Object(
  {
    Entities: Type.Array(ContentSubmissionSharedBusinessEntitiesReleaseSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.Release_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesRelease = Static<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema
>

export const ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema = Type.Object(
  {
    ContentDefinitionID: Type.Optional(
      Type.Integer({ description: 'The ID of the ContentDefinition.' }),
    ),
    UserContentDefinitionID: Type.Optional(
      Type.Integer({
        description: 'Read Only. The ID of the User to ContentDefinition relationship.',
      }),
    ),
    UserID: Type.Optional(Type.Integer({ description: 'The ID of the user.' })),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.UserContentDefinition',
    description: 'Relationship indicating that a User can manage submissions for the Content',
  },
)

export type ContentSubmissionSharedBusinessEntitiesUserContentDefinition = Static<
  typeof ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema =
  Type.Object(
    {
      Entities: Type.Array(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema, {
        readOnly: true,
      }),
      Metadata: APIPagedResponseMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_ContentSubmission.Shared.BusinessEntities.UserContentDefinition_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinition = Static<
  typeof APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema
>

export const DealerDBModelsDealerSchema = Type.Object(
  {
    BillingAddress: Type.Optional(Type.String()),
    BillingAddress2: Type.Optional(Type.String()),
    BillingAddress3: Type.Optional(Type.String()),
    BillingAddress4: Type.Optional(Type.String()),
    BillingCity: Type.Optional(Type.String()),
    BillingCountry: Type.Optional(Type.String()),
    BillingCountryCode: Type.Optional(Type.String()),
    BillingState: Type.Optional(Type.String()),
    BillingZip: Type.Optional(Type.String()),
    Brands: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    DealerCode: Type.Optional(Type.String()),
    DealerName: Type.Optional(Type.String()),
    DealerStatus: Type.Optional(Type.String()),
    DealerStatusUpdateDate: Type.Optional(Type.String()),
    Filler: Type.Optional(Type.String()),
    IsValid: Type.Optional(Type.Boolean({ readOnly: true })),
    LanguagePreference: Type.Optional(Type.String()),
    Region1: Type.Optional(Type.String()),
    Region2: Type.Optional(Type.String()),
    RegionMapping: Type.Optional(Type.String()),
    RoleBrand: Type.Optional(Type.String()),
    ShippingAddress2: Type.Optional(Type.String()),
    ShippingAddress3: Type.Optional(Type.String()),
    ShippingAddress4: Type.Optional(Type.String()),
    ShippingCity: Type.Optional(Type.String()),
    ShippingCountry: Type.Optional(Type.String()),
    ShippingState: Type.Optional(Type.String()),
    ShippingStreet: Type.Optional(Type.String()),
    ShippingZip: Type.Optional(Type.String()),
    Telephone: Type.Optional(Type.String()),
    VATCode: Type.Optional(Type.String()),
  },
  { ref: 'DealerDB.Models.Dealer' },
)

export type DealerDBModelsDealer = Static<typeof DealerDBModelsDealerSchema>

export const APIPagedResponseDealerDBModelsDealerSchema = Type.Object(
  {
    Entities: Type.Array(DealerDBModelsDealerSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_DealerDB.Models.Dealer_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseDealerDBModelsDealer = Static<
  typeof APIPagedResponseDealerDBModelsDealerSchema
>

export const DealerDBModelsDealersPerCountrySchema = Type.Object(
  { Count: Type.Optional(Type.Integer()), Country: Type.Optional(Type.String()) },
  { ref: 'DealerDB.Models.DealersPerCountry' },
)

export type DealerDBModelsDealersPerCountry = Static<typeof DealerDBModelsDealersPerCountrySchema>

export const APIPagedResponseDealerDBModelsDealersPerCountrySchema = Type.Object(
  {
    Entities: Type.Array(DealerDBModelsDealersPerCountrySchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_DealerDB.Models.DealersPerCountry_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseDealerDBModelsDealersPerCountry = Static<
  typeof APIPagedResponseDealerDBModelsDealersPerCountrySchema
>

export const DealerDBModelsLicenseSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean({ description: 'True if license is active.' })),
    CreatedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the license was created.' }),
    ),
    DeactivatedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the license was deactivated.' }),
    ),
    LicenseActivationType: Type.Optional(
      Type.Union([Type.Literal('EDT'), Type.Literal('EDTLite')], {
        description: 'The type of license (e.g. EDT, EDT Lite)',
      }),
    ),
    LicenseID: Type.Optional(Type.String({ description: 'The LicenseID' })),
    LicenseVersion: Type.Optional(Type.String({ description: 'The version of the license.' })),
    RefreshDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the license was refreshed.' }),
    ),
    SystemInfo: Type.Optional(
      Type.String({ description: 'Information about the system which is licensed.' }),
    ),
    UpdatedLicenseVersion: Type.Optional(
      Type.String({
        description:
          'The updated version of the license.  A value in this field indicates that the update has not been confirmed.',
      }),
    ),
    VoucherCode: Type.Optional(
      Type.String({ description: 'The voucher code that generated the license.' }),
    ),
  },
  { ref: 'DealerDB.Models.License' },
)

export type DealerDBModelsLicense = Static<typeof DealerDBModelsLicenseSchema>

export const APIPagedResponseDealerDBModelsLicenseSchema = Type.Object(
  {
    Entities: Type.Array(DealerDBModelsLicenseSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_DealerDB.Models.License_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseDealerDBModelsLicense = Static<
  typeof APIPagedResponseDealerDBModelsLicenseSchema
>

export const DealerDBModelsVoucherHistorySchema = Type.Object(
  {
    ChangedDate: Type.Optional(Type.String({ format: 'date-time' })),
    CreatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read-Only. The date the voucher was created.',
      }),
    ),
    DealerCode: Type.Optional(
      Type.String({
        description:
          'The dealer code the voucher is assigned to.  Required for commercial vouchers.',
      }),
    ),
    Deleted: Type.Optional(
      Type.Boolean({ description: 'Read-Only. True if voucher has been deleted.' }),
    ),
    Email: Type.Optional(
      Type.String({ description: 'The email address. Required for Internal Vouchers' }),
    ),
    ExpirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiration date of the voucher. Required for Temporary Vouchers.',
      }),
    ),
    ID: Type.Optional(Type.Integer({ description: 'The id of the voucher history item' })),
    LicenseTo: Type.Optional(Type.String({ description: 'Required for Internal Vouchers' })),
    ModifiedBy: Type.Optional(
      Type.String({
        description: 'Read-Only. The user that made the last modification to the voucher.',
      }),
    ),
    OrderNumber: Type.Optional(
      Type.String({
        description:
          'The order number of a commercial license. Required for Commercial Vouchers. Not supported for other Vouchers.',
      }),
    ),
    Punched: Type.Optional(
      Type.Boolean({
        description:
          'True if voucher has aleady been used.  False if the voucher has not been used.',
      }),
    ),
    PunchedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read-Only. The date the voucher was punched.',
      }),
    ),
    Purpose: Type.Optional(Type.String({ description: 'Required for Internal Vouchers' })),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Commercial'),
          Type.Literal('Internal'),
          Type.Literal('Temporary'),
          Type.Literal('RightToRepair'),
        ],
        { description: 'The type of voucher.' },
      ),
    ),
    VoucherCode: Type.Optional(Type.String({ description: 'The voucher code.' })),
  },
  { ref: 'DealerDB.Models.VoucherHistory' },
)

export type DealerDBModelsVoucherHistory = Static<typeof DealerDBModelsVoucherHistorySchema>

export const APIPagedResponseDealerDBModelsVoucherHistorySchema = Type.Object(
  {
    Entities: Type.Array(DealerDBModelsVoucherHistorySchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_DealerDB.Models.VoucherHistory_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseDealerDBModelsVoucherHistory = Static<
  typeof APIPagedResponseDealerDBModelsVoucherHistorySchema
>

export const DealerDBModelsVoucherSchema = Type.Object(
  {
    CreatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read-Only. The date the voucher was created.',
      }),
    ),
    DealerCode: Type.Optional(
      Type.String({
        description:
          'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
      }),
    ),
    Deleted: Type.Optional(
      Type.Boolean({ description: 'Read-Only. True if voucher has been deleted.' }),
    ),
    Email: Type.Optional(Type.String({ description: 'Required for internal vouchers.' })),
    ExpirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
      }),
    ),
    LicenseTo: Type.Optional(Type.String({ description: 'Required for Internal Vouchers' })),
    ModifiedBy: Type.Optional(
      Type.String({
        description: 'Read-Only. The user that made the last modification to the voucher.',
      }),
    ),
    OrderNumber: Type.Optional(
      Type.String({
        description:
          'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
      }),
    ),
    Punched: Type.Optional(
      Type.Boolean({
        description:
          'True if voucher has aleady been used.  False if the voucher has not been used.',
      }),
    ),
    PunchedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read-Only. The date the voucher was punched.',
      }),
    ),
    Purpose: Type.Optional(
      Type.String({
        description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
      }),
    ),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Commercial'),
          Type.Literal('Internal'),
          Type.Literal('Temporary'),
          Type.Literal('RightToRepair'),
        ],
        { description: 'The type of voucher. Commercial is the default if not specified.' },
      ),
    ),
    VoucherCode: Type.Optional(Type.String({ description: 'The voucher code.' })),
  },
  { ref: 'DealerDB.Models.Voucher', description: 'A voucher for EDT activation' },
)

export type DealerDBModelsVoucher = Static<typeof DealerDBModelsVoucherSchema>

export const APIPagedResponseDealerDBModelsVoucherSchema = Type.Object(
  {
    Entities: Type.Array(DealerDBModelsVoucherSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_DealerDB.Models.Voucher_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseDealerDBModelsVoucher = Static<
  typeof APIPagedResponseDealerDBModelsVoucherSchema
>

export const UpdateSystemModelsPackageTypeSchema = Type.Object(
  {
    Attribute: Type.Optional(
      Type.String({
        description:
          'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
      }),
    ),
    Category: Type.Optional(
      Type.String({
        description:
          'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
      }),
    ),
    Description: Type.String({ description: 'The description of the package type' }),
    Icon: Type.Optional(
      Type.String({ description: 'Optional.  The icon to use for the PackageType, in base 64' }),
    ),
    InventoryFrequency: Type.Optional(
      Type.Integer({
        description:
          'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
      }),
    ),
    InventoryPackage: Type.Optional(
      Type.String({
        description:
          'The inventory package used to determine what version of this package type is installed.',
      }),
    ),
    LocalizedDescription: Type.Optional(
      Type.String({
        description: 'Optional. The StringID used to localize the description of the PackageType',
      }),
    ),
    LocalizedName: Type.Optional(
      Type.String({
        description: 'Optional. The StringID used to localize the name of the PackageType',
      }),
    ),
    MaxDeltaPackages: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of "chained" delta packages to use when updating the client',
      }),
    ),
    PackageTypeID: Type.Optional(Type.String({ description: 'Read Only. The package type id.' })),
  },
  { ref: 'UpdateSystem.Models.PackageType' },
)

export type UpdateSystemModelsPackageType = Static<typeof UpdateSystemModelsPackageTypeSchema>

export const UpdateSystemModelsAvailableSubscriptionSchema = Type.Object(
  {
    PackageType: Type.Optional(UpdateSystemModelsPackageTypeSchema),
    SubscriptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Required'),
          Type.Literal('IncludeByDefault'),
          Type.Literal('ExcludeByDefault'),
        ],
        { description: 'The type of subscription supported.' },
      ),
    ),
  },
  { ref: 'UpdateSystem.Models.AvailableSubscription' },
)

export type UpdateSystemModelsAvailableSubscription = Static<
  typeof UpdateSystemModelsAvailableSubscriptionSchema
>

export const UpdateSystemModelsUpdateGroupSchema = Type.Object(
  {
    Description: Type.String({ description: 'The description of the update group' }),
    ID: Type.Optional(Type.String()),
    InventoryFrequency: Type.Optional(
      Type.Integer({
        description:
          'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
      }),
    ),
    InventoryPackage: Type.Optional(
      Type.String({ description: 'The Package ID of the package used for inventory' }),
    ),
    LocalizedDescription: Type.Optional(
      Type.String({
        description: 'Optional. The StringID used to localize the description of the update group',
      }),
    ),
    LocalizedName: Type.Optional(
      Type.String({
        description: 'Optional. The StringID used to localize the name of the update group',
      }),
    ),
    Priority: Type.Integer({
      minimum: 1,
      maximum: 100,
      description:
        'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
    }),
    ReportField: Type.Optional(
      Type.String({
        description:
          'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
      }),
    ),
    UpdateType: Type.String({ description: 'The update type name' }),
    ValidatingField: Type.Optional(
      Type.String({
        description:
          'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
      }),
    ),
    ValueToValidate: Type.Optional(
      Type.String({ description: 'The value to validate the ValidationField against.' }),
    ),
    Version: Type.Optional(
      Type.String({
        description:
          'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
      }),
    ),
  },
  { ref: 'UpdateSystem.Models.UpdateGroup' },
)

export type UpdateSystemModelsUpdateGroup = Static<typeof UpdateSystemModelsUpdateGroupSchema>

export const UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = Type.Object(
  {
    AvailableSubscriptions: Type.Optional(
      Type.Array(UpdateSystemModelsAvailableSubscriptionSchema, {
        description: 'The available subscriptions for this update group.',
      }),
    ),
    UpdateGroup: Type.Optional(UpdateSystemModelsUpdateGroupSchema),
  },
  { ref: 'UpdateSystem.Models.AvailableUpdateGroupSubscription' },
)

export type UpdateSystemModelsAvailableUpdateGroupSubscription = Static<
  typeof UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsAvailableUpdateGroupSubscriptionSchema, {
      readOnly: true,
    }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.AvailableUpdateGroupSubscription_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscription = Static<
  typeof APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema
>

export const UpdateSystemModelsBundleSchema = Type.Object(
  {
    Active: Type.Optional(
      Type.Boolean({
        description:
          'Default Value: false. During the creation of the Bundle, this field must be false.',
      }),
    ),
    BundleID: Type.Optional(Type.String({ description: 'Read-Only.' })),
    BundleNumber: Type.Integer({ description: 'The bundle number' }),
    Description: Type.String({ description: 'The Bundle description.' }),
    UpdateGroupID: Type.String({ description: 'The update group this bundle belongs to.' }),
  },
  { ref: 'UpdateSystem.Models.Bundle' },
)

export type UpdateSystemModelsBundle = Static<typeof UpdateSystemModelsBundleSchema>

export const APIPagedResponseUpdateSystemModelsBundleSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsBundleSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.Bundle_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsBundle = Static<
  typeof APIPagedResponseUpdateSystemModelsBundleSchema
>

export const UpdateSystemModelsClientStatusSchema = Type.Object(
  {
    ClientID: Type.Optional(Type.String({ description: 'The Client ID' })),
    LastCheckin: Type.Optional(
      Type.String({ format: 'date-time', description: "The time of the client's last check-in" }),
    ),
    MinutesElapsed: Type.Optional(
      Type.Integer({
        description: 'The number of minutes that have passed since the last check-in',
      }),
    ),
    ReportResult: Type.Optional(
      Type.String({
        description: "The result for the client included in the UpdateGroup's report",
      }),
    ),
    ReportResultIsValid: Type.Optional(
      Type.Boolean({
        description:
          'True if the result for the client matches what is expected for the UpdateGroup',
      }),
    ),
    ReportValue: Type.Optional(
      Type.String({ description: "The value for the client included in the UpdateGroup's report" }),
    ),
    Tag: Type.Optional(Type.String({ description: 'A descriptive name for the client' })),
  },
  { ref: 'UpdateSystem.Models.ClientStatus' },
)

export type UpdateSystemModelsClientStatus = Static<typeof UpdateSystemModelsClientStatusSchema>

export const UpdateSystemModelsPagedClientStatusMetadataSchema = Type.Object(
  {
    Limit: Type.Integer({
      description: 'The number of entities this paged response is limited to.',
      readOnly: true,
    }),
    Offset: Type.Integer({
      description: 'The number of entities prior to this page of items.',
      readOnly: true,
    }),
    ReportResultExpected: Type.String({
      description: 'The label for data contained in ClientStatus.ReportResults',
    }),
    ReportResultLabel: Type.String({
      description: 'The label for data contained in ClientStatus.ReportResults',
    }),
    ReportValueLabel: Type.String({
      description: 'The label for data contained in ClientStatus.ReportValue',
    }),
    TotalCount: Type.Integer({
      description: 'The total number of entities matching the request.',
      readOnly: true,
    }),
  },
  { ref: 'UpdateSystem.Models.PagedClientStatusMetadata' },
)

export type UpdateSystemModelsPagedClientStatusMetadata = Static<
  typeof UpdateSystemModelsPagedClientStatusMetadataSchema
>

export const APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema =
  Type.Object(
    {
      Entities: Type.Array(UpdateSystemModelsClientStatusSchema, { readOnly: true }),
      Metadata: UpdateSystemModelsPagedClientStatusMetadataSchema,
    },
    {
      ref: 'API.PagedResponse_UpdateSystem.Models.ClientStatus_UpdateSystem.Models.PagedClientStatusMetadata_',
      description: 'A response containing a page of results and metadata concerning the results',
    },
  )

export type APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadata =
  Static<
    typeof APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema
  >

export const UpdateSystemModelsClientSchema = Type.Object(
  {
    ClientID: Type.Optional(Type.String({ description: 'Read Only. The id of the client' })),
    LastCheckin: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Read Only. The time of the client's last checkin with the server.",
      }),
    ),
    Tag: Type.Optional(
      Type.String({
        description: 'A description of the client that can be used for easy reference',
      }),
    ),
  },
  { ref: 'UpdateSystem.Models.Client' },
)

export type UpdateSystemModelsClient = Static<typeof UpdateSystemModelsClientSchema>

export const APIPagedResponseUpdateSystemModelsClientSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsClientSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.Client_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsClient = Static<
  typeof APIPagedResponseUpdateSystemModelsClientSchema
>

export const UpdateSystemModelsPackageStatusSchema = Type.Object(
  {
    ClientID: Type.Optional(Type.String({ description: 'The id of the client' })),
    ClientKey: Type.Optional(Type.String({ description: "The client's tag" })),
    DownloadTime: Type.Optional(
      Type.String({ description: 'The amount of time spent downloading' }),
    ),
    Downloaded: Type.Optional(Type.String({ description: 'The number of bytes downloaded' })),
    InstallCompleted: Type.Optional(Type.String({ description: 'The time the package completed' })),
    InstallResult: Type.Optional(Type.String({ description: 'The package result' })),
    InstallStarted: Type.Optional(Type.String({ description: 'The time the package was started' })),
    InstallTime: Type.Optional(
      Type.String({ description: 'The amount of time required to run the package' }),
    ),
    Percentage: Type.Optional(Type.String({ description: 'The download completion percentage' })),
    Size: Type.Optional(Type.String({ description: 'The total size of the package' })),
    Timestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time the status was last updated' }),
    ),
  },
  { ref: 'UpdateSystem.Models.PackageStatus' },
)

export type UpdateSystemModelsPackageStatus = Static<typeof UpdateSystemModelsPackageStatusSchema>

export const UpdateSystemModelsPackageStatusSummarySchema = Type.Object(
  {
    AverageDownloadTime: Type.Optional(
      Type.String({ description: 'The average time required to complete the download' }),
    ),
    AverageInstallTime: Type.Optional(
      Type.String({ description: 'The average time required to complete the install' }),
    ),
    Downloaded: Type.Optional(
      Type.Integer({ description: 'The number of clients that have completed the download' }),
    ),
    Error: Type.Optional(Type.Integer({ description: 'The result of the install' })),
    Installed: Type.Optional(
      Type.Integer({ description: 'The number of clients that have completed the install' }),
    ),
    Package: Type.Optional(Type.String({ description: 'The name of the package' })),
    PackageID: Type.Optional(Type.String({ description: 'The ID of the package' })),
    PackageStatusItems: Type.Optional(
      Type.Array(UpdateSystemModelsPackageStatusSchema, {
        description: 'The individual package status items',
      }),
    ),
  },
  { ref: 'UpdateSystem.Models.PackageStatusSummary' },
)

export type UpdateSystemModelsPackageStatusSummary = Static<
  typeof UpdateSystemModelsPackageStatusSummarySchema
>

export const APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsPackageStatusSummarySchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.PackageStatusSummary_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsPackageStatusSummary = Static<
  typeof APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema
>

export const UpdateSystemModelsPackageTypeIDtoBundleSchema = Type.Object(
  {
    BundleID: Type.String({ description: 'The bundle to include the package in.' }),
    PackageTypeID: Type.String({ description: 'The package type id of the package to include' }),
    PackageVersion: Type.Integer({ description: 'The package version of the package to include' }),
    Priority: Type.Integer({
      minimum: 1,
      maximum: 100,
      description:
        'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
    }),
    SubscriptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Required'),
          Type.Literal('IncludeByDefault'),
          Type.Literal('ExcludeByDefault'),
        ],
        {
          description:
            'Optional. The type of subscription supported.  The default subscription type is Required.',
        },
      ),
    ),
  },
  { ref: 'UpdateSystem.Models.PackageTypeIDtoBundle' },
)

export type UpdateSystemModelsPackageTypeIDtoBundle = Static<
  typeof UpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsPackageTypeIDtoBundleSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.PackageTypeIDtoBundle_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundle = Static<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema
>

export const APIPagedResponseUpdateSystemModelsPackageTypeSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsPackageTypeSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.PackageType_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsPackageType = Static<
  typeof APIPagedResponseUpdateSystemModelsPackageTypeSchema
>

export const UpdateSystemModelsPackageSchema = Type.Object(
  {
    Autorun: Type.Optional(
      Type.Boolean({
        description: 'Value is true if package should run automatically. Default value is false.',
      }),
    ),
    CRC: Type.String({ description: 'The CRC used to validate the download.' }),
    Description: Type.String({ description: 'The package description' }),
    LocalizedName: Type.Optional(
      Type.String({
        description: 'Optional. The StringID used to localize the name of the Package',
      }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Notes about the package' })),
    PackageID: Type.Optional(Type.String({ description: 'Read Only. The package ID' })),
    PackageTypeID: Type.String({
      description: 'The id of the package type this package belongs to.',
    }),
    PreviousVersion: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
      }),
    ),
    ReleaseDate: Type.String({
      format: 'date-time',
      description: 'The date the package was released',
    }),
    Released: Type.Optional(
      Type.Boolean({ description: 'True if the package is released.  Default value is False.' }),
    ),
    RemoveOnSuccess: Type.Optional(
      Type.Boolean({
        description:
          'True to remove the package after successful execution.  Default value is False.',
      }),
    ),
    Size: Type.Optional(
      Type.Integer({
        description:
          'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
      }),
    ),
    Switches: Type.Optional(
      Type.String({
        description:
          'The command line arguments for the package.  Default value is an empty string.',
      }),
    ),
    Url: Type.String({ description: 'The Url to download the package from.' }),
    Version: Type.Integer({ minimum: 1, maximum: 2147483647, description: 'The version.' }),
  },
  { ref: 'UpdateSystem.Models.Package' },
)

export type UpdateSystemModelsPackage = Static<typeof UpdateSystemModelsPackageSchema>

export const APIPagedResponseUpdateSystemModelsPackageSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsPackageSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.Package_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsPackage = Static<
  typeof APIPagedResponseUpdateSystemModelsPackageSchema
>

export const UpdateSystemModelsPriorityPackageSchema = Type.Object(
  {
    Autorun: Type.Optional(
      Type.Boolean({
        description:
          'Read Only. From the package specified by package ID.\r\n            Value is true if package should run automatically. Default value is false.',
      }),
    ),
    CRC: Type.Optional(
      Type.String({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    ClientID: Type.String({ description: 'The ID of the client to receive the priority package' }),
    Description: Type.Optional(
      Type.String({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    Notes: Type.Optional(
      Type.String({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    PackageID: Type.String({ description: 'The ID of the package to push as a priority package.' }),
    PackageTypeID: Type.Optional(
      Type.String({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    PreviousVersion: Type.Optional(
      Type.Integer({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    PriorityPackageID: Type.Optional(
      Type.String({ description: 'Read Only. The ID of the priority package.' }),
    ),
    ReleaseDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Read Only. From the package specified by package ID.\r\n            The date the package was released',
      }),
    ),
    Released: Type.Optional(
      Type.Boolean({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    RemoveOnSuccess: Type.Optional(
      Type.Boolean({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    Size: Type.Optional(
      Type.Integer({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    Switches: Type.Optional(
      Type.String({
        description:
          'The command line arguments for the priority package.  Default value is an empty string.',
      }),
    ),
    TimeStamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Read Only. The timestamp of the priority package.',
      }),
    ),
    Url: Type.Optional(
      Type.String({ description: 'Read Only. From the package specified by package ID.' }),
    ),
    Version: Type.Optional(
      Type.Integer({ description: 'Read Only. From the package specified by package ID.' }),
    ),
  },
  { ref: 'UpdateSystem.Models.PriorityPackage' },
)

export type UpdateSystemModelsPriorityPackage = Static<
  typeof UpdateSystemModelsPriorityPackageSchema
>

export const APIPagedResponseUpdateSystemModelsPriorityPackageSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsPriorityPackageSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.PriorityPackage_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsPriorityPackage = Static<
  typeof APIPagedResponseUpdateSystemModelsPriorityPackageSchema
>

export const UpdateSystemModelsUpdateGroupClientRelationshipSchema = Type.Object(
  {
    Active: Type.Optional(
      Type.Boolean({ description: 'The subscription status.  The status is active by default.' }),
    ),
    ClientID: Type.String({
      description: 'Read Only after creation. The client id of the subscriber.',
    }),
    LastCheckin: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ReadOnly. The timestamp of the last checkin.',
      }),
    ),
    RelationshipID: Type.Optional(
      Type.String({
        description:
          'Read Only after creation. The relationship id.  A relationship id will be assigned if not provided on creation.',
      }),
    ),
    UpdateGroupID: Type.String({
      description: 'Read Only after creation. The update group to subscribe to.',
    }),
  },
  { ref: 'UpdateSystem.Models.UpdateGroupClientRelationship' },
)

export type UpdateSystemModelsUpdateGroupClientRelationship = Static<
  typeof UpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsUpdateGroupClientRelationshipSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupClientRelationship_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationship = Static<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema
>

export const UpdateSystemModelsUpdateGroupSubscriptionSchema = Type.Object(
  {
    ClientID: Type.String({ description: 'The ClientID.' }),
    Include: Type.Boolean({
      description: 'True to receive content of type indicated by PackageTypeID.',
    }),
    PackageTypeID: Type.String({ description: 'The PackageType to set subscription status for' }),
    UpdateGroupID: Type.String({
      description: 'The Update Group this subscription is relevant for.',
    }),
    UpdateGroupSubscriptionID: Type.Optional(
      Type.Integer({
        description:
          'The Update Group Subscription ID.  This ID will be automatically assigned when creating an Update Group Subscription.',
      }),
    ),
  },
  { ref: 'UpdateSystem.Models.UpdateGroupSubscription' },
)

export type UpdateSystemModelsUpdateGroupSubscription = Static<
  typeof UpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroupSubscription_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsUpdateGroupSubscription = Static<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema
>

export const APIPagedResponseUpdateSystemModelsUpdateGroupSchema = Type.Object(
  {
    Entities: Type.Array(UpdateSystemModelsUpdateGroupSchema, { readOnly: true }),
    Metadata: APIPagedResponseMetadataSchema,
  },
  {
    ref: 'API.PagedResponse_UpdateSystem.Models.UpdateGroup_',
    description: 'A response containing a page of results and metadata concerning the results',
  },
)

export type APIPagedResponseUpdateSystemModelsUpdateGroup = Static<
  typeof APIPagedResponseUpdateSystemModelsUpdateGroupSchema
>

export const AuthorizationCodesSharedModelsCodeValidationModelSchema = Type.Object(
  {
    ExpirationDate: Type.Optional(Type.String({ format: 'date-time' })),
    IsValid: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthorizationCodes.Shared.Models.CodeValidationModel' },
)

export type AuthorizationCodesSharedModelsCodeValidationModel = Static<
  typeof AuthorizationCodesSharedModelsCodeValidationModelSchema
>

export const BuildSystemSharedInterfacesIParameterValueSchema = Type.Object(
  {
    Direction: Type.Optional(
      Type.Union([Type.Literal('Input'), Type.Literal('Output')], {
        description:
          'Gets or sets a value indicating whether the parameter value is an \r\n            input to the build part or an output from the build part.',
      }),
    ),
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name of the parameter.' })),
    Value: Type.Optional(Type.String({ description: 'Gets or sets the value of the parameter.' })),
  },
  {
    ref: 'BuildSystem.Shared.Interfaces.IParameterValue',
    description: 'Declares members that must be implemented by parameter value objects.',
  },
)

export type BuildSystemSharedInterfacesIParameterValue = Static<
  typeof BuildSystemSharedInterfacesIParameterValueSchema
>

export const BuildSystemSharedInterfacesIActivityRunStatusSchema = Type.Object(
  {
    CurrentStep: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the number of the step the activity is currently running.',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ready'),
          Type.Literal('InProgress'),
          Type.Literal('Succeeded'),
          Type.Literal('Cancelled'),
          Type.Literal('Failed'),
        ],
        { description: 'Gets or sets the status of the activity run.' },
      ),
    ),
    StepProgress: Type.Optional(
      Type.Integer({
        description: 'Gets or sets a measurement of the current progress of the current step.',
      }),
    ),
    StepStatus: Type.Optional(
      Type.String({
        description:
          'Gets or sets a description of the current status of the currently \r\n            running step.',
      }),
    ),
  },
  {
    ref: 'BuildSystem.Shared.Interfaces.IActivityRunStatus',
    description:
      'Declares members of objects that communicate the progress of an \r\n            asynchronous activity run.',
  },
)

export type BuildSystemSharedInterfacesIActivityRunStatus = Static<
  typeof BuildSystemSharedInterfacesIActivityRunStatusSchema
>

export const BuildSystemSharedInterfacesIParameterMappingSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'name' })),
    Source: Type.Optional(Type.String({ description: 'Source' })),
    SourceType: Type.Optional(
      Type.Union([Type.Literal('Constant'), Type.Literal('Variable')], {
        description: 'SourceType',
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.Interfaces.IParameterMapping', description: 'IParameterMapping' },
)

export type BuildSystemSharedInterfacesIParameterMapping = Static<
  typeof BuildSystemSharedInterfacesIParameterMappingSchema
>

export const BuildSystemSharedInterfacesIActivityStepSchema = Type.Object(
  {
    ActivityID: Type.Optional(Type.Integer({ description: 'ActivityID' })),
    ActivityStepID: Type.Optional(Type.Integer({ description: 'ActivityStepID', readOnly: true })),
    ImplementationID: Type.Optional(
      Type.String({ description: 'Implementation ID', readOnly: true }),
    ),
    ParameterMappings: Type.Optional(
      Type.Array(BuildSystemSharedInterfacesIParameterMappingSchema, {
        description: 'ParameterMappings',
      }),
    ),
    RunOrder: Type.Optional(Type.Integer({ description: 'run order' })),
    StepID: Type.Optional(Type.Integer({ description: 'step id' })),
    StepName: Type.Optional(Type.String({ description: 'steo name', readOnly: true })),
    UseConfig: Type.Optional(Type.String({ description: 'UseConfig' })),
  },
  { ref: 'BuildSystem.Shared.Interfaces.IActivityStep', description: 'IActivityStep' },
)

export type BuildSystemSharedInterfacesIActivityStep = Static<
  typeof BuildSystemSharedInterfacesIActivityStepSchema
>

export const BuildSystemSharedInterfacesIActivityRunSchema = Type.Object(
  {
    ActivityRunID: Type.Optional(Type.Integer({ description: 'ActivityRunID', readOnly: true })),
    EndDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'EndDate', readOnly: true }),
    ),
    JobActivityID: Type.Optional(Type.Integer({ description: 'JobActivityID', readOnly: true })),
    JobRunID: Type.Optional(Type.Integer({ description: 'JobRunID', readOnly: true })),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedInterfacesIParameterValueSchema, { description: 'Parameters' }),
    ),
    StartDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'StartDate', readOnly: true }),
    ),
    Status: Type.Optional(BuildSystemSharedInterfacesIActivityRunStatusSchema),
    Steps: Type.Optional(
      Type.Array(BuildSystemSharedInterfacesIActivityStepSchema, {
        description: 'Steps',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BuildSystem.Shared.Interfaces.IActivityRun', description: 'IActivityRun' },
)

export type BuildSystemSharedInterfacesIActivityRun = Static<
  typeof BuildSystemSharedInterfacesIActivityRunSchema
>

export const BuildSystemSharedInterfacesIJobRunSchema = Type.Object(
  {
    ActivityRuns: Type.Optional(
      Type.Array(BuildSystemSharedInterfacesIActivityRunSchema, { description: 'ActivityRuns' }),
    ),
    EndDate: Type.Optional(Type.String({ format: 'date-time', description: 'end date' })),
    JobID: Type.Optional(Type.Integer({ description: 'job id' })),
    JobRunID: Type.Optional(Type.Integer({ description: 'JobRunID', readOnly: true })),
    Parameters: Type.Optional(
      Type.Array(BuildSystemSharedInterfacesIParameterValueSchema, {
        description: 'Parameters',
        readOnly: true,
      }),
    ),
    StartDate: Type.Optional(Type.String({ format: 'date-time', description: 'Start Date' })),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ready'),
          Type.Literal('InProgress'),
          Type.Literal('Succeeded'),
          Type.Literal('Cancelled'),
          Type.Literal('Failed'),
        ],
        { description: 'status' },
      ),
    ),
  },
  { ref: 'BuildSystem.Shared.Interfaces.IJobRun', description: 'interface of JobRun' },
)

export type BuildSystemSharedInterfacesIJobRun = Static<
  typeof BuildSystemSharedInterfacesIJobRunSchema
>

export const ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema = Type.Object(
  {
    AttributeTemplate: Type.Optional(
      Type.String({
        description:
          'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
      }),
    ),
    BuildDefinitionID: Type.Optional(
      Type.Integer({
        description:
          "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
      }),
    ),
    CategoryTemplate: Type.Optional(
      Type.String({
        description:
          'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
      }),
    ),
    Description: Type.String({ description: 'A description for the Content Submission Type' }),
    Enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this submission type is available to be used',
      }),
    ),
    ID: Type.Optional(Type.Integer({ description: 'The ID of the Content Submission Type' })),
    InventoryPackageID: Type.Optional(
      Type.String({
        description:
          'The ID of the Inventory Package from which to read the version of the package installed.',
      }),
    ),
    JobID: Type.Optional(
      Type.Integer({
        description:
          "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
      }),
    ),
    Name: Type.String({ description: 'The Name of the Content Submission Type' }),
    ReleaseNotesDescription: Type.Optional(
      Type.String({
        description: 'A description of how release notes for this Content Submission Type are used',
      }),
    ),
  },
  {
    ref: 'ContentSubmission.Shared.BusinessEntities.ContentSubmissionType',
    description: 'A type of content available for submission',
  },
)

export type ContentSubmissionSharedBusinessEntitiesContentSubmissionType = Static<
  typeof ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema
>

export const DealerDBModelsEDTLiteRegistrationSchema = Type.Object(
  {
    DealerCode: Type.Optional(
      Type.String({ description: 'The dealer code with which the EDT Lite was created.' }),
    ),
    ExpirationDate: Type.String({
      format: 'date-time',
      description: 'The date at which the content of the EDT Lite expires.',
    }),
    InstanceID: Type.String({ description: 'The identifier for the EDT Lite.' }),
    VoucherCode: Type.String({
      description: 'The voucher code with which the EDT Lite was created.',
    }),
  },
  { ref: 'DealerDB.Models.EDTLiteRegistration', description: 'Registration for an EDT Lite' },
)

export type DealerDBModelsEDTLiteRegistration = Static<
  typeof DealerDBModelsEDTLiteRegistrationSchema
>

export const DealerDBModelsLicenseActivationSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.String({
        description:
          'The license key in base64 format.  This is only provided when the LicenseData is a new license.',
      }),
    ),
    LicenseData: Type.Optional(Type.String({ description: 'The license data in base64 format.' })),
  },
  { ref: 'DealerDB.Models.LicenseActivation' },
)

export type DealerDBModelsLicenseActivation = Static<typeof DealerDBModelsLicenseActivationSchema>

export const DealerDBModelsLicenseActivationConfirmSchema = Type.Object(
  { LicenseVersion: Type.String({ description: 'The license version to confirm' }) },
  { ref: 'DealerDB.Models.LicenseActivationConfirm' },
)

export type DealerDBModelsLicenseActivationConfirm = Static<
  typeof DealerDBModelsLicenseActivationConfirmSchema
>

export const DealerDBModelsLicenseActivationCreateSchema = Type.Object(
  {
    DealerCode: Type.String({
      description: 'The Dealer Code of the dealer activating the license',
    }),
    LicenseActivationType: Type.Optional(
      Type.Union([Type.Literal('EDT'), Type.Literal('EDTLite')], {
        description: 'The type of license to create (e.g. EDT, EDT Lite)',
      }),
    ),
    PostalCode: Type.String({ description: "The dealer's postal code (zip code)" }),
    SystemInfo: Type.String({ description: 'Information about  the system being activated' }),
    VoucherCode: Type.String({ description: 'The Voucher Code to use for activation' }),
  },
  { ref: 'DealerDB.Models.LicenseActivationCreate' },
)

export type DealerDBModelsLicenseActivationCreate = Static<
  typeof DealerDBModelsLicenseActivationCreateSchema
>

export const DealerDBModelsLicenseActivationUpdateSchema = Type.Object(
  {
    LicenseVersion: Type.String({ description: 'The license version to update' }),
    SystemInfo: Type.Optional(
      Type.String({ description: 'Information about  the system being activated' }),
    ),
  },
  { ref: 'DealerDB.Models.LicenseActivationUpdate' },
)

export type DealerDBModelsLicenseActivationUpdate = Static<
  typeof DealerDBModelsLicenseActivationUpdateSchema
>

export const GlobalResourcesSharedModelsTranslationSetStatisticsSchema = Type.Object(
  {
    LanguageIDs: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The IDs of languages for which translaions in this translation set have been requested',
      }),
    ),
    StringCount: Type.Optional(
      Type.Integer({
        description: 'The count of unique string definitions contained in this translation set',
      }),
    ),
  },
  {
    ref: 'GlobalResources.Shared.Models.TranslationSetStatistics',
    description: 'Statistics for a translation set',
  },
)

export type GlobalResourcesSharedModelsTranslationSetStatistics = Static<
  typeof GlobalResourcesSharedModelsTranslationSetStatisticsSchema
>

export const SystemObjectSchema = Type.Object({}, { ref: 'System.Object' })

export type SystemObject = Static<typeof SystemObjectSchema>

export const UpdateSystemModelsAttributeValueSchema = Type.Object(
  {
    Key: Type.String({ description: 'The attribute name' }),
    TimeStamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'Read Only. The timestamp.' }),
    ),
    Value: Type.Optional(Type.String({ description: 'The value' })),
  },
  { ref: 'UpdateSystem.Models.AttributeValue' },
)

export type UpdateSystemModelsAttributeValue = Static<typeof UpdateSystemModelsAttributeValueSchema>

export const UpdateSystemModelsCategorySchema = Type.Object(
  {
    Values: Type.Optional(Type.Array(UpdateSystemModelsAttributeValueSchema)),
    category: Type.String({ description: 'The category name' }),
  },
  { ref: 'UpdateSystem.Models.Category' },
)

export type UpdateSystemModelsCategory = Static<typeof UpdateSystemModelsCategorySchema>

export const UpdateSystemModelsCheckinResultSchema = Type.Object(
  {
    Packages: Type.Optional(
      Type.Array(UpdateSystemModelsPackageSchema, {
        description: 'The packages for the client to run.',
      }),
    ),
    RemovePackages: Type.Optional(
      Type.Array(Type.String(), { description: 'The package ids for the client to remove.' }),
    ),
  },
  { ref: 'UpdateSystem.Models.CheckinResult' },
)

export type UpdateSystemModelsCheckinResult = Static<typeof UpdateSystemModelsCheckinResultSchema>

export const UpdateSystemModelsPackageReportSchema = Type.Object(
  {
    Categories: Type.Optional(
      Type.Array(UpdateSystemModelsCategorySchema, {
        description: "The package report's categories.",
      }),
    ),
    PackageDescription: Type.Optional(
      Type.String({ description: 'Read Only. The package description' }),
    ),
    PackageID: Type.Optional(Type.String({ description: 'The PackageID.' })),
  },
  { ref: 'UpdateSystem.Models.PackageReport' },
)

export type UpdateSystemModelsPackageReport = Static<typeof UpdateSystemModelsPackageReportSchema>

export const UpdateSystemModelsClientInfoSchema = Type.Object(
  {
    ClientID: Type.Optional(Type.String({ description: 'The id of the client' })),
    Package: Type.Optional(
      Type.Array(UpdateSystemModelsPackageReportSchema, { description: 'The packages' }),
    ),
  },
  { ref: 'UpdateSystem.Models.ClientInfo' },
)

export type UpdateSystemModelsClientInfo = Static<typeof UpdateSystemModelsClientInfoSchema>

export const UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema = Type.Object(
  {
    BundleNumber: Type.Optional(Type.Integer()),
    ClientCount: Type.Optional(Type.Integer()),
    ReleaseName: Type.Optional(Type.String()),
  },
  { ref: 'UpdateSystem.Models.UpdateMetricsData.ActiveVersionByClientRecord' },
)

export type UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecord = Static<
  typeof UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema = Type.Object(
  { ClientCount: Type.Optional(Type.Integer()), State: Type.Optional(Type.String()) },
  { ref: 'UpdateSystem.Models.UpdateMetricsData.CurrentStateByClientRecord' },
)

export type UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecord = Static<
  typeof UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema = Type.Object(
  {
    ClientCount: Type.Optional(Type.Integer()),
    ErrorCode: Type.Optional(Type.String()),
    LongDescription: Type.Optional(Type.String()),
    ShortDescription: Type.Optional(Type.String()),
  },
  { ref: 'UpdateSystem.Models.UpdateMetricsData.PackageErrorsRecord' },
)

export type UpdateSystemModelsUpdateMetricsDataPackageErrorsRecord = Static<
  typeof UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema
>

export const UpdateSystemModelsUpdateMetricsDataSchema = Type.Object(
  {
    ActiveVersion: Type.Optional(
      Type.String({ description: 'Active version (bundle number) of update type.' }),
    ),
    ActiveVersionByClient: Type.Optional(
      Type.Array(UpdateSystemModelsUpdateMetricsDataActiveVersionByClientRecordSchema, {
        description: 'Generic collection that is of type ActiveVersionByClientRecord',
      }),
    ),
    CurrentStateByClient: Type.Optional(
      Type.Array(UpdateSystemModelsUpdateMetricsDataCurrentStateByClientRecordSchema, {
        description: 'Generic collection that is of type CurrentStateByClientRecord',
      }),
    ),
    CutOffDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date that has been configured to only show the most recent clients with a cut off date. (Ex. year from current date)',
      }),
    ),
    DataRefreshed: Type.Optional(
      Type.String({ format: 'date-time', description: 'Data was refreshed at this time.' }),
    ),
    FilteredClientCount: Type.Optional(
      Type.Integer({
        description:
          'Sum of clients represented\r\n            Filtered by updateType and lastCheckedInDate',
      }),
    ),
    PackageErrors: Type.Optional(
      Type.Array(UpdateSystemModelsUpdateMetricsDataPackageErrorsRecordSchema, {
        description: 'Generic collection that is of type PackageErrorsRecord',
      }),
    ),
    TotalClientCount: Type.Optional(
      Type.Integer({ description: 'Total clients we have ever serviced' }),
    ),
  },
  {
    ref: 'UpdateSystem.Models.UpdateMetricsData',
    description: 'Model that retrieves the data for UpdateMetrics',
  },
)

export type UpdateSystemModelsUpdateMetricsData = Static<
  typeof UpdateSystemModelsUpdateMetricsDataSchema
>

export const APIModelsUserRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(APIModelsUserSchema)),
    },
    'application/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
    'text/json': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(APIModelsUserSchema)) },
  },
  description: 'The user',
  required: true,
}
export const AuthorizationCodesSharedModelsAuthorizationCodeDefinitionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema),
      ),
    },
  },
  description: 'An authorization code definition.',
  required: true,
}
export const AuthorizationCodesSharedModelsCategoryRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
    'text/xml': {
      schema: resolver(toStandardSchemaV1(AuthorizationCodesSharedModelsCategorySchema)),
    },
  },
  description: 'An authorization category.',
  required: true,
}
export const ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
        ),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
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
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
        ),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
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
        toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema),
      ),
    },
  },
  description: 'The Content Submission Type',
  required: true,
}
export const GlobalResourcesSharedModelsLanguageRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)),
    },
    'text/xml': { schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsLanguageSchema)) },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    },
    'text/xml': {
      schema: resolver(toStandardSchemaV1(GlobalResourcesSharedModelsTranslationRequestSchema)),
    },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      ),
    },
  },
  required: true,
}
export const GlobalResourcesSharedModelsTranslationSetAttributeArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)),
      ),
    },
  },
  required: true,
}
export const OASSupportSharedModelsTranslationKeyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
    'text/xml': {
      schema: resolver(toStandardSchemaV1(OASSupportSharedModelsTranslationKeySchema)),
    },
  },
  required: true,
}
export const UpdateSystemModelsUpdateGroupSubscriptionArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(UpdateSystemModelsUpdateGroupSubscriptionSchema)),
      ),
    },
  },
  required: true,
}
