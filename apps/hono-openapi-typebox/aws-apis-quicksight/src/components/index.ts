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

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const IngestionIdSchema = Type.String({
  ref: 'IngestionId',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 128,
})

export type IngestionId = Static<typeof IngestionIdSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const StatusCodeSchema = Type.Integer({ ref: 'StatusCode' })

export type StatusCode = Static<typeof StatusCodeSchema>

export const CancelIngestionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the data ingestion.' }),
      ]),
    ),
    IngestionId: Type.Optional(
      Type.Intersect([IngestionIdSchema, Type.Any({ description: 'An ID for the ingestion.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CancelIngestionResponse' },
)

export type CancelIngestionResponse = Static<typeof CancelIngestionResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ResourceExistsExceptionSchema = Type.Any({ ref: 'ResourceExistsException' })

export type ResourceExistsException = Static<typeof ResourceExistsExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '^[0-9]{12}$',
  minLength: 12,
  maxLength: 12,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const NamespaceSchema = Type.String({
  ref: 'Namespace',
  pattern: '^[a-zA-Z0-9._-]*$',
  maxLength: 64,
})

export type Namespace = Static<typeof NamespaceSchema>

export const AccountCustomizationSchema = Type.Object(
  {
    DefaultTheme: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The default theme for this Amazon QuickSight subscription.' }),
      ]),
    ),
    DefaultEmailCustomizationTemplate: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The default email customization template.' }),
      ]),
    ),
  },
  {
    ref: 'AccountCustomization',
    description:
      'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
  },
)

export type AccountCustomization = Static<typeof AccountCustomizationSchema>

export const CreateAccountCustomizationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the customization that you created for this Amazon Web Services account.',
        }),
      ]),
    ),
    AwsAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'The ID for the Amazon Web Services account that you want to customize Amazon QuickSight for.',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description: "The namespace associated with the customization you're creating. ",
        }),
      ]),
    ),
    AccountCustomization: Type.Optional(
      Type.Intersect([
        AccountCustomizationSchema,
        Type.Any({
          description:
            "The Amazon QuickSight customizations you're adding in the current Amazon Web Services Region. ",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateAccountCustomizationResponse' },
)

export type CreateAccountCustomizationResponse = Static<
  typeof CreateAccountCustomizationResponseSchema
>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'Tag key.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'Tag value.' })]),
  },
  {
    ref: 'Tag',
    description:
      'The key or keys of the key-value pairs for the resource tag or tags assigned to the resource.',
  },
)

export type Tag = Static<typeof TagSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceUnavailableExceptionSchema = Type.Any({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const SignupResponseSchema = Type.Object(
  {
    IAMUser: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean that is <code>TRUE</code> if the Amazon QuickSight uses IAM as an authentication method.',
        }),
      ]),
    ),
    userLoginName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user login name for your Amazon QuickSight account.' }),
      ]),
    ),
    accountName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of your Amazon QuickSight account.' }),
      ]),
    ),
    directoryType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of Active Directory that is being used to authenticate the Amazon QuickSight account. Valid values are <code>SIMPLE_AD</code>, <code>AD_CONNECTOR</code>, and <code>MICROSOFT_AD</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SignupResponse',
    description:
      'A <code>SignupResponse</code> object that contains a summary of a newly created account.',
  },
)

export type SignupResponse = Static<typeof SignupResponseSchema>

export const CreateAccountSubscriptionResponseSchema = Type.Object(
  {
    SignupResponse: Type.Optional(
      Type.Intersect([
        SignupResponseSchema,
        Type.Any({
          description:
            'A <code>SignupResponse</code> object that returns information about a newly created Amazon QuickSight account.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateAccountSubscriptionResponse' },
)

export type CreateAccountSubscriptionResponse = Static<
  typeof CreateAccountSubscriptionResponseSchema
>

export const PreconditionNotMetExceptionSchema = Type.Any({ ref: 'PreconditionNotMetException' })

export type PreconditionNotMetException = Static<typeof PreconditionNotMetExceptionSchema>

export const ShortRestrictiveResourceIdSchema = Type.String({
  ref: 'ShortRestrictiveResourceId',
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 512,
})

export type ShortRestrictiveResourceId = Static<typeof ShortRestrictiveResourceIdSchema>

export const ResourceStatusSchema = Type.Union(
  [
    Type.Literal('CREATION_IN_PROGRESS'),
    Type.Literal('CREATION_SUCCESSFUL'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_SUCCESSFUL'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ResourceStatus' },
)

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const CreateAnalysisResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the analysis.' })]),
    ),
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the analysis.' }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The status of the creation of the analysis. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateAnalysisResponse' },
)

export type CreateAnalysisResponse = Static<typeof CreateAnalysisResponseSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', pattern: '.*\\S.*' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const SensitiveStringListSchema = Type.Array(SensitiveStringSchema, {
  ref: 'SensitiveStringList',
})

export type SensitiveStringList = Static<typeof SensitiveStringListSchema>

export const StringParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'A display name for a string parameter.' }),
    ]),
    Values: Type.Intersect([
      SensitiveStringListSchema,
      Type.Any({ description: 'The values of a string parameter.' }),
    ]),
  },
  { ref: 'StringParameter', description: 'A string parameter.' },
)

export type StringParameter = Static<typeof StringParameterSchema>

export const StringParameterListSchema = Type.Array(StringParameterSchema, {
  ref: 'StringParameterList',
  maxItems: 100,
})

export type StringParameterList = Static<typeof StringParameterListSchema>

export const SensitiveLongSchema = Type.Integer({ ref: 'SensitiveLong' })

export type SensitiveLong = Static<typeof SensitiveLongSchema>

export const SensitiveLongListSchema = Type.Array(SensitiveLongSchema, { ref: 'SensitiveLongList' })

export type SensitiveLongList = Static<typeof SensitiveLongListSchema>

export const IntegerParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The name of the integer parameter.' }),
    ]),
    Values: Type.Intersect([
      SensitiveLongListSchema,
      Type.Any({ description: 'The values for the integer parameter.' }),
    ]),
  },
  { ref: 'IntegerParameter', description: 'An integer parameter.' },
)

export type IntegerParameter = Static<typeof IntegerParameterSchema>

export const IntegerParameterListSchema = Type.Array(IntegerParameterSchema, {
  ref: 'IntegerParameterList',
  maxItems: 100,
})

export type IntegerParameterList = Static<typeof IntegerParameterListSchema>

export const SensitiveDoubleSchema = Type.Number({ ref: 'SensitiveDouble' })

export type SensitiveDouble = Static<typeof SensitiveDoubleSchema>

export const SensitiveDoubleListSchema = Type.Array(SensitiveDoubleSchema, {
  ref: 'SensitiveDoubleList',
})

export type SensitiveDoubleList = Static<typeof SensitiveDoubleListSchema>

export const DecimalParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'A display name for the decimal parameter.' }),
    ]),
    Values: Type.Intersect([
      SensitiveDoubleListSchema,
      Type.Any({ description: 'The values for the decimal parameter.' }),
    ]),
  },
  { ref: 'DecimalParameter', description: 'A decimal parameter.' },
)

export type DecimalParameter = Static<typeof DecimalParameterSchema>

export const DecimalParameterListSchema = Type.Array(DecimalParameterSchema, {
  ref: 'DecimalParameterList',
  maxItems: 100,
})

export type DecimalParameterList = Static<typeof DecimalParameterListSchema>

export const SensitiveTimestampSchema = Type.String({
  ref: 'SensitiveTimestamp',
  format: 'date-time',
})

export type SensitiveTimestamp = Static<typeof SensitiveTimestampSchema>

export const SensitiveTimestampListSchema = Type.Array(SensitiveTimestampSchema, {
  ref: 'SensitiveTimestampList',
})

export type SensitiveTimestampList = Static<typeof SensitiveTimestampListSchema>

export const DateTimeParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'A display name for the date-time parameter.' }),
    ]),
    Values: Type.Intersect([
      SensitiveTimestampListSchema,
      Type.Any({ description: 'The values for the date-time parameter.' }),
    ]),
  },
  { ref: 'DateTimeParameter', description: 'A date-time parameter.' },
)

export type DateTimeParameter = Static<typeof DateTimeParameterSchema>

export const DateTimeParameterListSchema = Type.Array(DateTimeParameterSchema, {
  ref: 'DateTimeParameterList',
  maxItems: 100,
})

export type DateTimeParameterList = Static<typeof DateTimeParameterListSchema>

export const PrincipalSchema = Type.String({ ref: 'Principal', minLength: 1, maxLength: 256 })

export type Principal = Static<typeof PrincipalSchema>

export const ActionListSchema = Type.Array(StringSchema, {
  ref: 'ActionList',
  minItems: 1,
  maxItems: 16,
})

export type ActionList = Static<typeof ActionListSchema>

export const ResourcePermissionSchema = Type.Object(
  {
    Principal: Type.Intersect([
      PrincipalSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the principal. This can be one of the following:</p> <ul> <li> <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p> </li> <li> <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p> </li> <li> <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight ARN. Use this option only to share resources (templates) across Amazon Web Services accounts. (This is less common.) </p> </li> </ul>',
      }),
    ]),
    Actions: Type.Intersect([
      ActionListSchema,
      Type.Any({ description: 'The IAM action to grant or revoke permissions on.' }),
    ]),
  },
  { ref: 'ResourcePermission', description: 'Permission for the resource.' },
)

export type ResourcePermission = Static<typeof ResourcePermissionSchema>

export const DataSetReferenceSchema = Type.Object(
  {
    DataSetPlaceholder: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'Dataset placeholder.' }),
    ]),
    DataSetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Dataset Amazon Resource Name (ARN).' }),
    ]),
  },
  { ref: 'DataSetReference', description: 'Dataset reference.' },
)

export type DataSetReference = Static<typeof DataSetReferenceSchema>

export const DataSetReferenceListSchema = Type.Array(DataSetReferenceSchema, {
  ref: 'DataSetReferenceList',
  minItems: 1,
})

export type DataSetReferenceList = Static<typeof DataSetReferenceListSchema>

export const AnalysisSourceTemplateSchema = Type.Object(
  {
    DataSetReferences: Type.Intersect([
      DataSetReferenceListSchema,
      Type.Any({ description: 'The dataset references of the source template of an analysis.' }),
    ]),
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the source template of an analysis.',
      }),
    ]),
  },
  { ref: 'AnalysisSourceTemplate', description: 'The source template of an analysis.' },
)

export type AnalysisSourceTemplate = Static<typeof AnalysisSourceTemplateSchema>

export const DataSetIdentifierSchema = Type.String({
  ref: 'DataSetIdentifier',
  minLength: 1,
  maxLength: 2048,
})

export type DataSetIdentifier = Static<typeof DataSetIdentifierSchema>

export const DataSetIdentifierDeclarationSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      DataSetIdentifierSchema,
      Type.Any({ description: "The identifier of the data set, typically the data set's name." }),
    ]),
    DataSetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the data set.' }),
    ]),
  },
  { ref: 'DataSetIdentifierDeclaration', description: 'A data set.' },
)

export type DataSetIdentifierDeclaration = Static<typeof DataSetIdentifierDeclarationSchema>

export const DataSetIdentifierDeclarationListSchema = Type.Array(
  DataSetIdentifierDeclarationSchema,
  { ref: 'DataSetIdentifierDeclarationList', minItems: 1, maxItems: 50 },
)

export type DataSetIdentifierDeclarationList = Static<typeof DataSetIdentifierDeclarationListSchema>

export const SheetTitleSchema = Type.String({ ref: 'SheetTitle', minLength: 1, maxLength: 1024 })

export type SheetTitle = Static<typeof SheetTitleSchema>

export const SheetDescriptionSchema = Type.String({
  ref: 'SheetDescription',
  minLength: 1,
  maxLength: 1024,
})

export type SheetDescription = Static<typeof SheetDescriptionSchema>

export const SheetNameSchema = Type.String({ ref: 'SheetName', minLength: 1, maxLength: 2048 })

export type SheetName = Static<typeof SheetNameSchema>

export const SheetControlTitleSchema = Type.String({
  ref: 'SheetControlTitle',
  minLength: 1,
  maxLength: 2048,
})

export type SheetControlTitle = Static<typeof SheetControlTitleSchema>

export const ParameterNameSchema = Type.String({
  ref: 'ParameterName',
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 2048,
})

export type ParameterName = Static<typeof ParameterNameSchema>

export const VisibilitySchema = Type.Union([Type.Literal('HIDDEN'), Type.Literal('VISIBLE')], {
  ref: 'Visibility',
})

export type Visibility = Static<typeof VisibilitySchema>

export const RelativeFontSizeSchema = Type.Union(
  [
    Type.Literal('EXTRA_SMALL'),
    Type.Literal('SMALL'),
    Type.Literal('MEDIUM'),
    Type.Literal('LARGE'),
    Type.Literal('EXTRA_LARGE'),
  ],
  { ref: 'RelativeFontSize' },
)

export type RelativeFontSize = Static<typeof RelativeFontSizeSchema>

export const FontSizeSchema = Type.Object(
  {
    Relative: Type.Optional(
      Type.Intersect([
        RelativeFontSizeSchema,
        Type.Any({
          description:
            'The lexical name for the text size, proportional to its surrounding context.',
        }),
      ]),
    ),
  },
  { ref: 'FontSize', description: 'The option that determines the text display size.' },
)

export type FontSize = Static<typeof FontSizeSchema>

export const FontDecorationSchema = Type.Union([Type.Literal('UNDERLINE'), Type.Literal('NONE')], {
  ref: 'FontDecoration',
})

export type FontDecoration = Static<typeof FontDecorationSchema>

export const HexColorSchema = Type.String({ ref: 'HexColor', pattern: '^#[A-F0-9]{6}$' })

export type HexColor = Static<typeof HexColorSchema>

export const FontWeightNameSchema = Type.Union([Type.Literal('NORMAL'), Type.Literal('BOLD')], {
  ref: 'FontWeightName',
})

export type FontWeightName = Static<typeof FontWeightNameSchema>

export const FontWeightSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FontWeightNameSchema,
        Type.Any({
          description: 'The lexical name for the level of boldness of the text display.',
        }),
      ]),
    ),
  },
  {
    ref: 'FontWeight',
    description: 'The option that determines the text display weight, or boldness.',
  },
)

export type FontWeight = Static<typeof FontWeightSchema>

export const FontStyleSchema = Type.Union([Type.Literal('NORMAL'), Type.Literal('ITALIC')], {
  ref: 'FontStyle',
})

export type FontStyle = Static<typeof FontStyleSchema>

export const FontConfigurationSchema = Type.Object(
  {
    FontSize: Type.Optional(
      Type.Intersect([
        FontSizeSchema,
        Type.Any({ description: 'The option that determines the text display size.' }),
      ]),
    ),
    FontDecoration: Type.Optional(
      Type.Intersect([
        FontDecorationSchema,
        Type.Any({ description: 'Determines the appearance of decorative lines on the text.' }),
      ]),
    ),
    FontColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'Determines the color of the text.' }),
      ]),
    ),
    FontWeight: Type.Optional(
      Type.Intersect([
        FontWeightSchema,
        Type.Any({
          description: 'The option that determines the text display weight, or boldness.',
        }),
      ]),
    ),
    FontStyle: Type.Optional(
      Type.Intersect([
        FontStyleSchema,
        Type.Any({
          description:
            'Determines the text display face that is inherited by the given font family.',
        }),
      ]),
    ),
  },
  { ref: 'FontConfiguration', description: 'Configures the display properties of the given text.' },
)

export type FontConfiguration = Static<typeof FontConfigurationSchema>

export const LabelOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not the label is visible.' }),
      ]),
    ),
    FontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({ description: 'The font configuration of the label.' }),
      ]),
    ),
    CustomLabel: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text for the label.' })]),
    ),
  },
  { ref: 'LabelOptions', description: 'The share label options for the labels.' },
)

export type LabelOptions = Static<typeof LabelOptionsSchema>

export const DateTimeFormatSchema = Type.String({
  ref: 'DateTimeFormat',
  minLength: 1,
  maxLength: 128,
})

export type DateTimeFormat = Static<typeof DateTimeFormatSchema>

export const DateTimePickerControlDisplayOptionsSchema = Type.Object(
  {
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
    DateTimeFormat: Type.Optional(
      Type.Intersect([
        DateTimeFormatSchema,
        Type.Any({ description: 'Customize how dates are formatted in controls.' }),
      ]),
    ),
  },
  { ref: 'DateTimePickerControlDisplayOptions', description: 'The display options of a control.' },
)

export type DateTimePickerControlDisplayOptions = Static<
  typeof DateTimePickerControlDisplayOptionsSchema
>

export const ParameterDateTimePickerControlSchema = Type.Object(
  {
    ParameterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>ParameterDateTimePickerControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>ParameterDateTimePickerControl</code>.' }),
    ]),
    SourceParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({ description: 'The name of the <code>ParameterDateTimePickerControl</code>.' }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        DateTimePickerControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterDateTimePickerControl',
    description: 'A control from a date parameter that specifies date and time.',
  },
)

export type ParameterDateTimePickerControl = Static<typeof ParameterDateTimePickerControlSchema>

export const ListControlSearchOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description: 'The visibility configuration of the search options in a list control.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListControlSearchOptions',
    description: 'The configuration of the search options in a list control.',
  },
)

export type ListControlSearchOptions = Static<typeof ListControlSearchOptionsSchema>

export const ListControlSelectAllOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            'The visibility configuration of the <code>Select all</code> options in a list control.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListControlSelectAllOptions',
    description: 'The configuration of the <code>Select all</code> options in a list control.',
  },
)

export type ListControlSelectAllOptions = Static<typeof ListControlSelectAllOptionsSchema>

export const ListControlDisplayOptionsSchema = Type.Object(
  {
    SearchOptions: Type.Optional(
      Type.Intersect([
        ListControlSearchOptionsSchema,
        Type.Any({ description: 'The configuration of the search options in a list control.' }),
      ]),
    ),
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        ListControlSelectAllOptionsSchema,
        Type.Any({
          description:
            'The configuration of the <code>Select all</code> options in a list control.',
        }),
      ]),
    ),
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
  },
  { ref: 'ListControlDisplayOptions', description: 'The display options of a control.' },
)

export type ListControlDisplayOptions = Static<typeof ListControlDisplayOptionsSchema>

export const SheetControlListTypeSchema = Type.Union(
  [Type.Literal('MULTI_SELECT'), Type.Literal('SINGLE_SELECT')],
  { ref: 'SheetControlListType' },
)

export type SheetControlListType = Static<typeof SheetControlListTypeSchema>

export const ParameterSelectableValueListSchema = Type.Array(StringSchema, {
  ref: 'ParameterSelectableValueList',
  maxItems: 50000,
})

export type ParameterSelectableValueList = Static<typeof ParameterSelectableValueListSchema>

export const ColumnNameSchema = Type.String({ ref: 'ColumnName', minLength: 1, maxLength: 128 })

export type ColumnName = Static<typeof ColumnNameSchema>

export const ColumnIdentifierSchema = Type.Object(
  {
    DataSetIdentifier: Type.Intersect([
      DataSetIdentifierSchema,
      Type.Any({ description: 'The data set that the column belongs to.' }),
    ]),
    ColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The name of the column.' }),
    ]),
  },
  { ref: 'ColumnIdentifier', description: 'A column of a data set.' },
)

export type ColumnIdentifier = Static<typeof ColumnIdentifierSchema>

export const ParameterSelectableValuesSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ParameterSelectableValueListSchema,
        Type.Any({
          description: 'The values that are used in <code>ParameterSelectableValues</code>.',
        }),
      ]),
    ),
    LinkToDataSetColumn: Type.Optional(
      Type.Intersect([
        ColumnIdentifierSchema,
        Type.Any({ description: 'The column identifier that fetches values from the data set.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterSelectableValues',
    description: 'A list of selectable values that are used in a control.',
  },
)

export type ParameterSelectableValues = Static<typeof ParameterSelectableValuesSchema>

export const CascadingControlSourceSchema = Type.Object(
  {
    SourceSheetControlId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The source sheet control ID of a <code>CascadingControlSource</code>.',
        }),
      ]),
    ),
    ColumnToMatch: Type.Optional(
      Type.Intersect([
        ColumnIdentifierSchema,
        Type.Any({
          description:
            'The column identifier that determines which column to look up for the source sheet control.',
        }),
      ]),
    ),
  },
  {
    ref: 'CascadingControlSource',
    description:
      'The source controls that are used in a <code>CascadingControlConfiguration</code>.',
  },
)

export type CascadingControlSource = Static<typeof CascadingControlSourceSchema>

export const CascadingControlSourceListSchema = Type.Array(CascadingControlSourceSchema, {
  ref: 'CascadingControlSourceList',
  maxItems: 200,
})

export type CascadingControlSourceList = Static<typeof CascadingControlSourceListSchema>

export const CascadingControlConfigurationSchema = Type.Object(
  {
    SourceControls: Type.Optional(
      Type.Intersect([
        CascadingControlSourceListSchema,
        Type.Any({
          description:
            'A list of source controls that determine the values that are used in the current control.',
        }),
      ]),
    ),
  },
  {
    ref: 'CascadingControlConfiguration',
    description:
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
  },
)

export type CascadingControlConfiguration = Static<typeof CascadingControlConfigurationSchema>

export const ParameterListControlSchema = Type.Object(
  {
    ParameterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>ParameterListControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>ParameterListControl</code>.' }),
    ]),
    SourceParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({
        description: 'The source parameter name of the <code>ParameterListControl</code>.',
      }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        ListControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SheetControlListTypeSchema,
        Type.Any({ description: 'The type of <code>ParameterListControl</code>.' }),
      ]),
    ),
    SelectableValues: Type.Optional(
      Type.Intersect([
        ParameterSelectableValuesSchema,
        Type.Any({ description: 'A list of selectable values that are used in a control.' }),
      ]),
    ),
    CascadingControlConfiguration: Type.Optional(
      Type.Intersect([
        CascadingControlConfigurationSchema,
        Type.Any({
          description:
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterListControl',
    description:
      'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
  },
)

export type ParameterListControl = Static<typeof ParameterListControlSchema>

export const DropDownControlDisplayOptionsSchema = Type.Object(
  {
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        ListControlSelectAllOptionsSchema,
        Type.Any({
          description:
            'The configuration of the <code>Select all</code> options in a dropdown control.',
        }),
      ]),
    ),
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
  },
  { ref: 'DropDownControlDisplayOptions', description: 'The display options of a control.' },
)

export type DropDownControlDisplayOptions = Static<typeof DropDownControlDisplayOptionsSchema>

export const ParameterDropDownControlSchema = Type.Object(
  {
    ParameterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>ParameterDropDownControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>ParameterDropDownControl</code>.' }),
    ]),
    SourceParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({
        description: 'The source parameter name of the <code>ParameterDropDownControl</code>.',
      }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        DropDownControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SheetControlListTypeSchema,
        Type.Any({
          description: 'The type parameter name of the <code>ParameterDropDownControl</code>.',
        }),
      ]),
    ),
    SelectableValues: Type.Optional(
      Type.Intersect([
        ParameterSelectableValuesSchema,
        Type.Any({ description: 'A list of selectable values that are used in a control.' }),
      ]),
    ),
    CascadingControlConfiguration: Type.Optional(
      Type.Intersect([
        CascadingControlConfigurationSchema,
        Type.Any({
          description:
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterDropDownControl',
    description:
      'A control to display a dropdown list with buttons that are used to select a single value.',
  },
)

export type ParameterDropDownControl = Static<typeof ParameterDropDownControlSchema>

export const TextControlPlaceholderOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description: 'The visibility configuration of the placeholder options in a text control.',
        }),
      ]),
    ),
  },
  {
    ref: 'TextControlPlaceholderOptions',
    description: 'The configuration of the placeholder options in a text control.',
  },
)

export type TextControlPlaceholderOptions = Static<typeof TextControlPlaceholderOptionsSchema>

export const TextFieldControlDisplayOptionsSchema = Type.Object(
  {
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
    PlaceholderOptions: Type.Optional(
      Type.Intersect([
        TextControlPlaceholderOptionsSchema,
        Type.Any({
          description: 'The configuration of the placeholder options in a text field control.',
        }),
      ]),
    ),
  },
  { ref: 'TextFieldControlDisplayOptions', description: 'The display options of a control.' },
)

export type TextFieldControlDisplayOptions = Static<typeof TextFieldControlDisplayOptionsSchema>

export const ParameterTextFieldControlSchema = Type.Object(
  {
    ParameterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>ParameterTextFieldControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>ParameterTextFieldControl</code>.' }),
    ]),
    SourceParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({
        description: 'The source parameter name of the <code>ParameterTextFieldControl</code>.',
      }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        TextFieldControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterTextFieldControl',
    description: 'A control to display a text box that is used to enter a single entry.',
  },
)

export type ParameterTextFieldControl = Static<typeof ParameterTextFieldControlSchema>

export const TextAreaControlDelimiterSchema = Type.String({
  ref: 'TextAreaControlDelimiter',
  minLength: 1,
  maxLength: 2048,
})

export type TextAreaControlDelimiter = Static<typeof TextAreaControlDelimiterSchema>

export const TextAreaControlDisplayOptionsSchema = Type.Object(
  {
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
    PlaceholderOptions: Type.Optional(
      Type.Intersect([
        TextControlPlaceholderOptionsSchema,
        Type.Any({
          description: 'The configuration of the placeholder options in a text area control.',
        }),
      ]),
    ),
  },
  { ref: 'TextAreaControlDisplayOptions', description: 'The display options of a control.' },
)

export type TextAreaControlDisplayOptions = Static<typeof TextAreaControlDisplayOptionsSchema>

export const ParameterTextAreaControlSchema = Type.Object(
  {
    ParameterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>ParameterTextAreaControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>ParameterTextAreaControl</code>.' }),
    ]),
    SourceParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({
        description: 'The source parameter name of the <code>ParameterTextAreaControl</code>.',
      }),
    ]),
    Delimiter: Type.Optional(
      Type.Intersect([
        TextAreaControlDelimiterSchema,
        Type.Any({ description: 'The delimiter that is used to separate the lines in text.' }),
      ]),
    ),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        TextAreaControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterTextAreaControl',
    description: 'A control to display a text box that is used to enter multiple entries.',
  },
)

export type ParameterTextAreaControl = Static<typeof ParameterTextAreaControlSchema>

export const SliderControlDisplayOptionsSchema = Type.Object(
  {
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
  },
  { ref: 'SliderControlDisplayOptions', description: 'The display options of a control.' },
)

export type SliderControlDisplayOptions = Static<typeof SliderControlDisplayOptionsSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ParameterSliderControlSchema = Type.Object(
  {
    ParameterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>ParameterSliderControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>ParameterSliderControl</code>.' }),
    ]),
    SourceParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({
        description: 'The source parameter name of the <code>ParameterSliderControl</code>.',
      }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        SliderControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
    MaximumValue: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The smaller value that is displayed at the left of the slider.' }),
    ]),
    MinimumValue: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The larger value that is displayed at the right of the slider.' }),
    ]),
    StepSize: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The number of increments that the slider bar is divided into.' }),
    ]),
  },
  {
    ref: 'ParameterSliderControl',
    description:
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  },
)

export type ParameterSliderControl = Static<typeof ParameterSliderControlSchema>

export const ParameterControlSchema = Type.Object(
  {
    DateTimePicker: Type.Optional(
      Type.Intersect([
        ParameterDateTimePickerControlSchema,
        Type.Any({ description: 'A control from a date parameter that specifies date and time.' }),
      ]),
    ),
    List: Type.Optional(
      Type.Intersect([
        ParameterListControlSchema,
        Type.Any({
          description:
            'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
        }),
      ]),
    ),
    Dropdown: Type.Optional(
      Type.Intersect([
        ParameterDropDownControlSchema,
        Type.Any({
          description:
            'A control to display a dropdown list with buttons that are used to select a single value.',
        }),
      ]),
    ),
    TextField: Type.Optional(
      Type.Intersect([
        ParameterTextFieldControlSchema,
        Type.Any({
          description: 'A control to display a text box that is used to enter a single entry.',
        }),
      ]),
    ),
    TextArea: Type.Optional(
      Type.Intersect([
        ParameterTextAreaControlSchema,
        Type.Any({
          description: 'A control to display a text box that is used to enter multiple entries.',
        }),
      ]),
    ),
    Slider: Type.Optional(
      Type.Intersect([
        ParameterSliderControlSchema,
        Type.Any({
          description:
            'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterControl',
    description:
      '<p>The control of a parameter that users can interact with in a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type ParameterControl = Static<typeof ParameterControlSchema>

export const ParameterControlListSchema = Type.Array(ParameterControlSchema, {
  ref: 'ParameterControlList',
  maxItems: 200,
})

export type ParameterControlList = Static<typeof ParameterControlListSchema>

export const SheetControlDateTimePickerTypeSchema = Type.Union(
  [Type.Literal('SINGLE_VALUED'), Type.Literal('DATE_RANGE')],
  { ref: 'SheetControlDateTimePickerType' },
)

export type SheetControlDateTimePickerType = Static<typeof SheetControlDateTimePickerTypeSchema>

export const FilterDateTimePickerControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterDateTimePickerControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterDateTimePickerControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description: 'The source filter ID of the <code>FilterDateTimePickerControl</code>.',
      }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        DateTimePickerControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SheetControlDateTimePickerTypeSchema,
        Type.Any({
          description:
            '<p>The date time picker type of a <code>FilterDateTimePickerControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_VALUED</code>: The filter condition is a fixed date.</p> </li> <li> <p> <code>DATE_RANGE</code>: The filter condition is a date time range.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterDateTimePickerControl',
    description: 'A control from a date filter that is used to specify date and time.',
  },
)

export type FilterDateTimePickerControl = Static<typeof FilterDateTimePickerControlSchema>

export const FilterSelectableValuesSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ParameterSelectableValueListSchema,
        Type.Any({
          description: 'The values that are used in the <code>FilterSelectableValues</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterSelectableValues',
    description: 'A list of selectable values that are used in a control.',
  },
)

export type FilterSelectableValues = Static<typeof FilterSelectableValuesSchema>

export const FilterListControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterListControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterListControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The source filter ID of the <code>FilterListControl</code>.' }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        ListControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SheetControlListTypeSchema,
        Type.Any({
          description:
            '<p>The type of <code>FilterListControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from the list.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from the list.</p> </li> </ul>',
        }),
      ]),
    ),
    SelectableValues: Type.Optional(
      Type.Intersect([
        FilterSelectableValuesSchema,
        Type.Any({ description: 'A list of selectable values that are used in a control.' }),
      ]),
    ),
    CascadingControlConfiguration: Type.Optional(
      Type.Intersect([
        CascadingControlConfigurationSchema,
        Type.Any({
          description:
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
        }),
      ]),
    ),
  },
  {
    ref: 'FilterListControl',
    description:
      'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
  },
)

export type FilterListControl = Static<typeof FilterListControlSchema>

export const FilterDropDownControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterDropDownControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterDropDownControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The source filter ID of the <code>FilterDropDownControl</code>.' }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        DropDownControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of the <code>FilterDropDownControl</code>.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SheetControlListTypeSchema,
        Type.Any({
          description:
            '<p>The type of the <code>FilterDropDownControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from a dropdown menu.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from a dropdown menu.</p> </li> </ul>',
        }),
      ]),
    ),
    SelectableValues: Type.Optional(
      Type.Intersect([
        FilterSelectableValuesSchema,
        Type.Any({ description: 'A list of selectable values that are used in a control.' }),
      ]),
    ),
    CascadingControlConfiguration: Type.Optional(
      Type.Intersect([
        CascadingControlConfigurationSchema,
        Type.Any({
          description:
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
        }),
      ]),
    ),
  },
  {
    ref: 'FilterDropDownControl',
    description:
      'A control to display a dropdown list with buttons that are used to select a single value.',
  },
)

export type FilterDropDownControl = Static<typeof FilterDropDownControlSchema>

export const FilterTextFieldControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterTextFieldControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterTextFieldControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The source filter ID of the <code>FilterTextFieldControl</code>.' }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        TextFieldControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
  },
  {
    ref: 'FilterTextFieldControl',
    description: 'A control to display a text box that is used to enter a single entry.',
  },
)

export type FilterTextFieldControl = Static<typeof FilterTextFieldControlSchema>

export const FilterTextAreaControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterTextAreaControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterTextAreaControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The source filter ID of the <code>FilterTextAreaControl</code>.' }),
    ]),
    Delimiter: Type.Optional(
      Type.Intersect([
        TextAreaControlDelimiterSchema,
        Type.Any({ description: 'The delimiter that is used to separate the lines in text.' }),
      ]),
    ),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        TextAreaControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
  },
  {
    ref: 'FilterTextAreaControl',
    description: 'A control to display a text box that is used to enter multiple entries.',
  },
)

export type FilterTextAreaControl = Static<typeof FilterTextAreaControlSchema>

export const SheetControlSliderTypeSchema = Type.Union(
  [Type.Literal('SINGLE_POINT'), Type.Literal('RANGE')],
  { ref: 'SheetControlSliderType' },
)

export type SheetControlSliderType = Static<typeof SheetControlSliderTypeSchema>

export const FilterSliderControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterSliderControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterSliderControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The source filter ID of the <code>FilterSliderControl</code>.' }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        SliderControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SheetControlSliderTypeSchema,
        Type.Any({
          description:
            '<p>The type of <code>FilterSliderControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_POINT</code>: Filter against(equals) a single data point.</p> </li> <li> <p> <code>RANGE</code>: Filter data that is in a specified range.</p> </li> </ul>',
        }),
      ]),
    ),
    MaximumValue: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The smaller value that is displayed at the left of the slider.' }),
    ]),
    MinimumValue: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The larger value that is displayed at the right of the slider.' }),
    ]),
    StepSize: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The number of increments that the slider bar is divided into.' }),
    ]),
  },
  {
    ref: 'FilterSliderControl',
    description:
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  },
)

export type FilterSliderControl = Static<typeof FilterSliderControlSchema>

export const RelativeDateTimeControlDisplayOptionsSchema = Type.Object(
  {
    TitleOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description: 'The options to configure the title visibility, name, and font size.',
        }),
      ]),
    ),
    DateTimeFormat: Type.Optional(
      Type.Intersect([
        DateTimeFormatSchema,
        Type.Any({ description: 'Customize how dates are formatted in controls.' }),
      ]),
    ),
  },
  {
    ref: 'RelativeDateTimeControlDisplayOptions',
    description: 'The display options of a control.',
  },
)

export type RelativeDateTimeControlDisplayOptions = Static<
  typeof RelativeDateTimeControlDisplayOptionsSchema
>

export const FilterRelativeDateTimeControlSchema = Type.Object(
  {
    FilterControlId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>FilterTextAreaControl</code>.' }),
    ]),
    Title: Type.Intersect([
      SheetControlTitleSchema,
      Type.Any({ description: 'The title of the <code>FilterTextAreaControl</code>.' }),
    ]),
    SourceFilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The source filter ID of the <code>FilterTextAreaControl</code>.' }),
    ]),
    DisplayOptions: Type.Optional(
      Type.Intersect([
        RelativeDateTimeControlDisplayOptionsSchema,
        Type.Any({ description: 'The display options of a control.' }),
      ]),
    ),
  },
  {
    ref: 'FilterRelativeDateTimeControl',
    description: 'A control from a date filter that is used to specify the relative date.',
  },
)

export type FilterRelativeDateTimeControl = Static<typeof FilterRelativeDateTimeControlSchema>

export const FilterControlSchema = Type.Object(
  {
    DateTimePicker: Type.Optional(
      Type.Intersect([
        FilterDateTimePickerControlSchema,
        Type.Any({
          description: 'A control from a date filter that is used to specify date and time.',
        }),
      ]),
    ),
    List: Type.Optional(
      Type.Intersect([
        FilterListControlSchema,
        Type.Any({
          description:
            'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
        }),
      ]),
    ),
    Dropdown: Type.Optional(
      Type.Intersect([
        FilterDropDownControlSchema,
        Type.Any({
          description:
            'A control to display a dropdown list with buttons that are used to select a single value.',
        }),
      ]),
    ),
    TextField: Type.Optional(
      Type.Intersect([
        FilterTextFieldControlSchema,
        Type.Any({
          description: 'A control to display a text box that is used to enter a single entry.',
        }),
      ]),
    ),
    TextArea: Type.Optional(
      Type.Intersect([
        FilterTextAreaControlSchema,
        Type.Any({
          description: 'A control to display a text box that is used to enter multiple entries.',
        }),
      ]),
    ),
    Slider: Type.Optional(
      Type.Intersect([
        FilterSliderControlSchema,
        Type.Any({
          description:
            'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
        }),
      ]),
    ),
    RelativeDateTime: Type.Optional(
      Type.Intersect([
        FilterRelativeDateTimeControlSchema,
        Type.Any({
          description: 'A control from a date filter that is used to specify the relative date.',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterControl',
    description:
      '<p>The control of a filter that is used to interact with a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type FilterControl = Static<typeof FilterControlSchema>

export const FilterControlListSchema = Type.Array(FilterControlSchema, {
  ref: 'FilterControlList',
  maxItems: 200,
})

export type FilterControlList = Static<typeof FilterControlListSchema>

export const ShortPlainTextSchema = Type.String({
  ref: 'ShortPlainText',
  minLength: 1,
  maxLength: 512,
})

export type ShortPlainText = Static<typeof ShortPlainTextSchema>

export const ShortRichTextSchema = Type.String({
  ref: 'ShortRichText',
  minLength: 1,
  maxLength: 1024,
})

export type ShortRichText = Static<typeof ShortRichTextSchema>

export const ShortFormatTextSchema = Type.Object(
  {
    PlainText: Type.Optional(
      Type.Intersect([ShortPlainTextSchema, Type.Any({ description: 'Plain text format.' })]),
    ),
    RichText: Type.Optional(
      Type.Intersect([
        ShortRichTextSchema,
        Type.Any({
          description: 'Rich text. Examples of rich text include bold, underline, and italics.',
        }),
      ]),
    ),
  },
  {
    ref: 'ShortFormatText',
    description:
      '<p>The text format for the title.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type ShortFormatText = Static<typeof ShortFormatTextSchema>

export const VisualTitleLabelOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the title label.' }),
      ]),
    ),
    FormatText: Type.Optional(
      Type.Intersect([
        ShortFormatTextSchema,
        Type.Any({
          description: 'The short text format of the title label, such as plain text or rich text.',
        }),
      ]),
    ),
  },
  { ref: 'VisualTitleLabelOptions', description: 'The title label options for a visual.' },
)

export type VisualTitleLabelOptions = Static<typeof VisualTitleLabelOptionsSchema>

export const LongPlainTextSchema = Type.String({
  ref: 'LongPlainText',
  minLength: 1,
  maxLength: 1024,
})

export type LongPlainText = Static<typeof LongPlainTextSchema>

export const LongRichTextSchema = Type.String({
  ref: 'LongRichText',
  minLength: 1,
  maxLength: 2048,
})

export type LongRichText = Static<typeof LongRichTextSchema>

export const LongFormatTextSchema = Type.Object(
  {
    PlainText: Type.Optional(
      Type.Intersect([LongPlainTextSchema, Type.Any({ description: 'Plain text format.' })]),
    ),
    RichText: Type.Optional(
      Type.Intersect([
        LongRichTextSchema,
        Type.Any({
          description: 'Rich text. Examples of rich text include bold, underline, and italics.',
        }),
      ]),
    ),
  },
  {
    ref: 'LongFormatText',
    description:
      '<p>The text format for a subtitle.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type LongFormatText = Static<typeof LongFormatTextSchema>

export const VisualSubtitleLabelOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the subtitle label.' }),
      ]),
    ),
    FormatText: Type.Optional(
      Type.Intersect([
        LongFormatTextSchema,
        Type.Any({
          description:
            'The long text format of the subtitle label, such as plain text or rich text.',
        }),
      ]),
    ),
  },
  { ref: 'VisualSubtitleLabelOptions', description: 'The subtitle label options for a visual.' },
)

export type VisualSubtitleLabelOptions = Static<typeof VisualSubtitleLabelOptionsSchema>

export const FieldIdSchema = Type.String({ ref: 'FieldId', minLength: 1, maxLength: 512 })

export type FieldId = Static<typeof FieldIdSchema>

export const HierarchyIdSchema = Type.String({ ref: 'HierarchyId', minLength: 1, maxLength: 512 })

export type HierarchyId = Static<typeof HierarchyIdSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix', minLength: 1, maxLength: 128 })

export type Prefix = Static<typeof PrefixSchema>

export const SuffixSchema = Type.String({ ref: 'Suffix', minLength: 1, maxLength: 128 })

export type Suffix = Static<typeof SuffixSchema>

export const NumericSeparatorSymbolSchema = Type.Union(
  [Type.Literal('COMMA'), Type.Literal('DOT'), Type.Literal('SPACE')],
  { ref: 'NumericSeparatorSymbol' },
)

export type NumericSeparatorSymbol = Static<typeof NumericSeparatorSymbolSchema>

export const ThousandSeparatorOptionsSchema = Type.Object(
  {
    Symbol: Type.Optional(
      Type.Intersect([
        NumericSeparatorSymbolSchema,
        Type.Any({ description: 'Determines the thousands separator symbol.' }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the thousands separator.' }),
      ]),
    ),
  },
  {
    ref: 'ThousandSeparatorOptions',
    description: 'The options that determine the thousands separator configuration.',
  },
)

export type ThousandSeparatorOptions = Static<typeof ThousandSeparatorOptionsSchema>

export const NumericSeparatorConfigurationSchema = Type.Object(
  {
    DecimalSeparator: Type.Optional(
      Type.Intersect([
        NumericSeparatorSymbolSchema,
        Type.Any({ description: 'Determines the decimal separator.' }),
      ]),
    ),
    ThousandsSeparator: Type.Optional(
      Type.Intersect([
        ThousandSeparatorOptionsSchema,
        Type.Any({
          description: 'The options that determine the thousands separator configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'NumericSeparatorConfiguration',
    description: 'The options that determine the numeric separator configuration.',
  },
)

export type NumericSeparatorConfiguration = Static<typeof NumericSeparatorConfigurationSchema>

export const DecimalPlacesSchema = Type.Integer({ ref: 'DecimalPlaces', minimum: 0, maximum: 20 })

export type DecimalPlaces = Static<typeof DecimalPlacesSchema>

export const DecimalPlacesConfigurationSchema = Type.Object(
  {
    DecimalPlaces: Type.Intersect([
      DecimalPlacesSchema,
      Type.Any({ description: 'The values of the decimal places.' }),
    ]),
  },
  {
    ref: 'DecimalPlacesConfiguration',
    description: 'The option that determines the decimal places configuration.',
  },
)

export type DecimalPlacesConfiguration = Static<typeof DecimalPlacesConfigurationSchema>

export const NumberScaleSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('AUTO'),
    Type.Literal('THOUSANDS'),
    Type.Literal('MILLIONS'),
    Type.Literal('BILLIONS'),
    Type.Literal('TRILLIONS'),
  ],
  { ref: 'NumberScale' },
)

export type NumberScale = Static<typeof NumberScaleSchema>

export const NegativeValueDisplayModeSchema = Type.Union(
  [Type.Literal('POSITIVE'), Type.Literal('NEGATIVE')],
  { ref: 'NegativeValueDisplayMode' },
)

export type NegativeValueDisplayMode = Static<typeof NegativeValueDisplayModeSchema>

export const NegativeValueConfigurationSchema = Type.Object(
  {
    DisplayMode: Type.Intersect([
      NegativeValueDisplayModeSchema,
      Type.Any({ description: 'Determines the display mode of the negative value configuration.' }),
    ]),
  },
  {
    ref: 'NegativeValueConfiguration',
    description: 'The options that determine the negative value configuration.',
  },
)

export type NegativeValueConfiguration = Static<typeof NegativeValueConfigurationSchema>

export const NullStringSchema = Type.String({ ref: 'NullString', minLength: 1, maxLength: 128 })

export type NullString = Static<typeof NullStringSchema>

export const NullValueFormatConfigurationSchema = Type.Object(
  {
    NullString: Type.Intersect([
      NullStringSchema,
      Type.Any({ description: 'Determines the null string of null values.' }),
    ]),
  },
  {
    ref: 'NullValueFormatConfiguration',
    description: 'The options that determine the null value format configuration.',
  },
)

export type NullValueFormatConfiguration = Static<typeof NullValueFormatConfigurationSchema>

export const NumberDisplayFormatConfigurationSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'Determines the prefix value of the number format.' }),
      ]),
    ),
    Suffix: Type.Optional(
      Type.Intersect([
        SuffixSchema,
        Type.Any({ description: 'Determines the suffix value of the number format.' }),
      ]),
    ),
    SeparatorConfiguration: Type.Optional(
      Type.Intersect([
        NumericSeparatorConfigurationSchema,
        Type.Any({
          description: 'The options that determine the numeric separator configuration.',
        }),
      ]),
    ),
    DecimalPlacesConfiguration: Type.Optional(
      Type.Intersect([
        DecimalPlacesConfigurationSchema,
        Type.Any({ description: 'The option that determines the decimal places configuration.' }),
      ]),
    ),
    NumberScale: Type.Optional(
      Type.Intersect([
        NumberScaleSchema,
        Type.Any({ description: 'Determines the number scale value of the number format.' }),
      ]),
    ),
    NegativeValueConfiguration: Type.Optional(
      Type.Intersect([
        NegativeValueConfigurationSchema,
        Type.Any({ description: 'The options that determine the negative value configuration.' }),
      ]),
    ),
    NullValueFormatConfiguration: Type.Optional(
      Type.Intersect([
        NullValueFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the null value format configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'NumberDisplayFormatConfiguration',
    description: 'The options that determine the number display format configuration.',
  },
)

export type NumberDisplayFormatConfiguration = Static<typeof NumberDisplayFormatConfigurationSchema>

export const CurrencyCodeSchema = Type.String({ ref: 'CurrencyCode', pattern: '[A-Z]{3}' })

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const CurrencyDisplayFormatConfigurationSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'Determines the prefix value of the currency format.' }),
      ]),
    ),
    Suffix: Type.Optional(
      Type.Intersect([
        SuffixSchema,
        Type.Any({ description: 'Determines the suffix value of the currency format.' }),
      ]),
    ),
    SeparatorConfiguration: Type.Optional(
      Type.Intersect([
        NumericSeparatorConfigurationSchema,
        Type.Any({
          description: 'The options that determine the numeric separator configuration.',
        }),
      ]),
    ),
    Symbol: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({ description: 'Determines the symbol for the currency format.' }),
      ]),
    ),
    DecimalPlacesConfiguration: Type.Optional(
      Type.Intersect([
        DecimalPlacesConfigurationSchema,
        Type.Any({ description: 'The option that determines the decimal places configuration.' }),
      ]),
    ),
    NumberScale: Type.Optional(
      Type.Intersect([
        NumberScaleSchema,
        Type.Any({ description: 'Determines the number scale value for the currency format.' }),
      ]),
    ),
    NegativeValueConfiguration: Type.Optional(
      Type.Intersect([
        NegativeValueConfigurationSchema,
        Type.Any({ description: 'The options that determine the negative value configuration.' }),
      ]),
    ),
    NullValueFormatConfiguration: Type.Optional(
      Type.Intersect([
        NullValueFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the null value format configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'CurrencyDisplayFormatConfiguration',
    description: 'The options that determine the currency display format configuration.',
  },
)

export type CurrencyDisplayFormatConfiguration = Static<
  typeof CurrencyDisplayFormatConfigurationSchema
>

export const PercentageDisplayFormatConfigurationSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'Determines the prefix value of the percentage format.' }),
      ]),
    ),
    Suffix: Type.Optional(
      Type.Intersect([
        SuffixSchema,
        Type.Any({ description: 'Determines the suffix value of the percentage format.' }),
      ]),
    ),
    SeparatorConfiguration: Type.Optional(
      Type.Intersect([
        NumericSeparatorConfigurationSchema,
        Type.Any({
          description: 'The options that determine the numeric separator configuration.',
        }),
      ]),
    ),
    DecimalPlacesConfiguration: Type.Optional(
      Type.Intersect([
        DecimalPlacesConfigurationSchema,
        Type.Any({ description: 'The option that determines the decimal places configuration.' }),
      ]),
    ),
    NegativeValueConfiguration: Type.Optional(
      Type.Intersect([
        NegativeValueConfigurationSchema,
        Type.Any({ description: 'The options that determine the negative value configuration.' }),
      ]),
    ),
    NullValueFormatConfiguration: Type.Optional(
      Type.Intersect([
        NullValueFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the null value format configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'PercentageDisplayFormatConfiguration',
    description: 'The options that determine the percentage display format configuration.',
  },
)

export type PercentageDisplayFormatConfiguration = Static<
  typeof PercentageDisplayFormatConfigurationSchema
>

export const NumericFormatConfigurationSchema = Type.Object(
  {
    NumberDisplayFormatConfiguration: Type.Optional(
      Type.Intersect([
        NumberDisplayFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the number display format configuration.',
        }),
      ]),
    ),
    CurrencyDisplayFormatConfiguration: Type.Optional(
      Type.Intersect([
        CurrencyDisplayFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the currency display format configuration.',
        }),
      ]),
    ),
    PercentageDisplayFormatConfiguration: Type.Optional(
      Type.Intersect([
        PercentageDisplayFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the percentage display format configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'NumericFormatConfiguration',
    description:
      '<p>The options that determine the numeric format configuration.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type NumericFormatConfiguration = Static<typeof NumericFormatConfigurationSchema>

export const NumberFormatConfigurationSchema = Type.Object(
  {
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        NumericFormatConfigurationSchema,
        Type.Any({ description: 'The options that determine the numeric format configuration.' }),
      ]),
    ),
  },
  { ref: 'NumberFormatConfiguration', description: 'Formatting configuration for number fields.' },
)

export type NumberFormatConfiguration = Static<typeof NumberFormatConfigurationSchema>

export const NumericalDimensionFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({
        description: 'The column that is used in the <code>NumericalDimensionField</code>.',
      }),
    ]),
    HierarchyId: Type.Optional(
      Type.Intersect([HierarchyIdSchema, Type.Any({ description: 'The custom hierarchy ID.' })]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        NumberFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  {
    ref: 'NumericalDimensionField',
    description: 'The dimension type field with numerical type columns.',
  },
)

export type NumericalDimensionField = Static<typeof NumericalDimensionFieldSchema>

export const StringFormatConfigurationSchema = Type.Object(
  {
    NullValueFormatConfiguration: Type.Optional(
      Type.Intersect([
        NullValueFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the null value format configuration.',
        }),
      ]),
    ),
    NumericFormatConfiguration: Type.Optional(
      Type.Intersect([
        NumericFormatConfigurationSchema,
        Type.Any({ description: 'The formatting configuration for numeric strings.' }),
      ]),
    ),
  },
  { ref: 'StringFormatConfiguration', description: 'Formatting configuration for string fields.' },
)

export type StringFormatConfiguration = Static<typeof StringFormatConfigurationSchema>

export const CategoricalDimensionFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({
        description: 'The column that is used in the <code>CategoricalDimensionField</code>.',
      }),
    ]),
    HierarchyId: Type.Optional(
      Type.Intersect([HierarchyIdSchema, Type.Any({ description: 'The custom hierarchy ID.' })]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        StringFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  {
    ref: 'CategoricalDimensionField',
    description: 'The dimension type field with categorical type columns..',
  },
)

export type CategoricalDimensionField = Static<typeof CategoricalDimensionFieldSchema>

export const TimeGranularitySchema = Type.Union(
  [
    Type.Literal('YEAR'),
    Type.Literal('QUARTER'),
    Type.Literal('MONTH'),
    Type.Literal('WEEK'),
    Type.Literal('DAY'),
    Type.Literal('HOUR'),
    Type.Literal('MINUTE'),
    Type.Literal('SECOND'),
    Type.Literal('MILLISECOND'),
  ],
  { ref: 'TimeGranularity' },
)

export type TimeGranularity = Static<typeof TimeGranularitySchema>

export const DateTimeFormatConfigurationSchema = Type.Object(
  {
    DateTimeFormat: Type.Optional(
      Type.Intersect([
        DateTimeFormatSchema,
        Type.Any({ description: 'Determines the <code>DateTime</code> format.' }),
      ]),
    ),
    NullValueFormatConfiguration: Type.Optional(
      Type.Intersect([
        NullValueFormatConfigurationSchema,
        Type.Any({
          description: 'The options that determine the null value format configuration.',
        }),
      ]),
    ),
    NumericFormatConfiguration: Type.Optional(
      Type.Intersect([
        NumericFormatConfigurationSchema,
        Type.Any({
          description: 'The formatting configuration for numeric <code>DateTime</code> fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'DateTimeFormatConfiguration',
    description: 'Formatting configuration for <code>DateTime</code> fields.',
  },
)

export type DateTimeFormatConfiguration = Static<typeof DateTimeFormatConfigurationSchema>

export const DateDimensionFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that is used in the <code>DateDimensionField</code>.' }),
    ]),
    DateGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description:
            '<p>The date granularity of the <code>DateDimensionField</code>. Choose one of the following options:</p> <ul> <li> <p> <code>YEAR</code> </p> </li> <li> <p> <code>QUARTER</code> </p> </li> <li> <p> <code>MONTH</code> </p> </li> <li> <p> <code>WEEK</code> </p> </li> <li> <p> <code>DAY</code> </p> </li> <li> <p> <code>HOUR</code> </p> </li> <li> <p> <code>MINUTE</code> </p> </li> <li> <p> <code>SECOND</code> </p> </li> <li> <p> <code>MILLISECOND</code> </p> </li> </ul>',
        }),
      ]),
    ),
    HierarchyId: Type.Optional(
      Type.Intersect([HierarchyIdSchema, Type.Any({ description: 'The custom hierarchy ID.' })]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        DateTimeFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  { ref: 'DateDimensionField', description: 'The dimension type field with date type columns.' },
)

export type DateDimensionField = Static<typeof DateDimensionFieldSchema>

export const DimensionFieldSchema = Type.Object(
  {
    NumericalDimensionField: Type.Optional(
      Type.Intersect([
        NumericalDimensionFieldSchema,
        Type.Any({ description: 'The dimension type field with numerical type columns.' }),
      ]),
    ),
    CategoricalDimensionField: Type.Optional(
      Type.Intersect([
        CategoricalDimensionFieldSchema,
        Type.Any({ description: 'The dimension type field with categorical type columns.' }),
      ]),
    ),
    DateDimensionField: Type.Optional(
      Type.Intersect([
        DateDimensionFieldSchema,
        Type.Any({ description: 'The dimension type field with date type columns.' }),
      ]),
    ),
  },
  { ref: 'DimensionField', description: 'The dimension type field.' },
)

export type DimensionField = Static<typeof DimensionFieldSchema>

export const DimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'DimensionFieldList',
  maxItems: 200,
})

export type DimensionFieldList = Static<typeof DimensionFieldListSchema>

export const SimpleNumericalAggregationFunctionSchema = Type.Union(
  [
    Type.Literal('SUM'),
    Type.Literal('AVERAGE'),
    Type.Literal('MIN'),
    Type.Literal('MAX'),
    Type.Literal('COUNT'),
    Type.Literal('DISTINCT_COUNT'),
    Type.Literal('VAR'),
    Type.Literal('VARP'),
    Type.Literal('STDEV'),
    Type.Literal('STDEVP'),
    Type.Literal('MEDIAN'),
  ],
  { ref: 'SimpleNumericalAggregationFunction' },
)

export type SimpleNumericalAggregationFunction = Static<
  typeof SimpleNumericalAggregationFunctionSchema
>

export const PercentileValueSchema = Type.Number({
  ref: 'PercentileValue',
  minimum: 0,
  maximum: 100,
})

export type PercentileValue = Static<typeof PercentileValueSchema>

export const PercentileAggregationSchema = Type.Object(
  {
    PercentileValue: Type.Optional(
      Type.Intersect([
        PercentileValueSchema,
        Type.Any({
          description:
            'The percentile value. This value can be any numeric constant 0–100. A percentile value of 50 computes the median value of the measure.',
        }),
      ]),
    ),
  },
  {
    ref: 'PercentileAggregation',
    description: 'An aggregation based on the percentile of values in a dimension or measure.',
  },
)

export type PercentileAggregation = Static<typeof PercentileAggregationSchema>

export const NumericalAggregationFunctionSchema = Type.Object(
  {
    SimpleNumericalAggregation: Type.Optional(
      Type.Intersect([
        SimpleNumericalAggregationFunctionSchema,
        Type.Any({
          description:
            '<p>Built-in aggregation functions for numerical values.</p> <ul> <li> <p> <code>SUM</code>: The sum of a dimension or measure. </p> </li> <li> <p> <code>AVERAGE</code>: The average of a dimension or measure.</p> </li> <li> <p> <code>MIN</code>: The minimum value of a dimension or measure.</p> </li> <li> <p> <code>MAX</code>: The maximum value of a dimension or measure.</p> </li> <li> <p> <code>COUNT</code>: The count of a dimension or measure.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: The count of distinct values in a dimension or measure.</p> </li> <li> <p> <code>VAR</code>: The variance of a dimension or measure.</p> </li> <li> <p> <code>VARP</code>: The partitioned variance of a dimension or measure.</p> </li> <li> <p> <code>STDEV</code>: The standard deviation of a dimension or measure.</p> </li> <li> <p> <code>STDEVP</code>: The partitioned standard deviation of a dimension or measure.</p> </li> <li> <p> <code>MEDIAN</code>: The median value of a dimension or measure.</p> </li> </ul>',
        }),
      ]),
    ),
    PercentileAggregation: Type.Optional(
      Type.Intersect([
        PercentileAggregationSchema,
        Type.Any({
          description:
            'An aggregation based on the percentile of values in a dimension or measure.',
        }),
      ]),
    ),
  },
  { ref: 'NumericalAggregationFunction', description: 'Aggregation for numerical values.' },
)

export type NumericalAggregationFunction = Static<typeof NumericalAggregationFunctionSchema>

export const NumericalMeasureFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({
        description: 'The column that is used in the <code>NumericalMeasureField</code>.',
      }),
    ]),
    AggregationFunction: Type.Optional(
      Type.Intersect([
        NumericalAggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function of the measure field.' }),
      ]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        NumberFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  {
    ref: 'NumericalMeasureField',
    description: 'The measure type field with numerical type columns.',
  },
)

export type NumericalMeasureField = Static<typeof NumericalMeasureFieldSchema>

export const CategoricalAggregationFunctionSchema = Type.Union(
  [Type.Literal('COUNT'), Type.Literal('DISTINCT_COUNT')],
  { ref: 'CategoricalAggregationFunction' },
)

export type CategoricalAggregationFunction = Static<typeof CategoricalAggregationFunctionSchema>

export const CategoricalMeasureFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({
        description: 'The column that is used in the <code>CategoricalMeasureField</code>.',
      }),
    ]),
    AggregationFunction: Type.Optional(
      Type.Intersect([
        CategoricalAggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function of the measure field.' }),
      ]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        StringFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  {
    ref: 'CategoricalMeasureField',
    description: 'The measure type field with categorical type columns.',
  },
)

export type CategoricalMeasureField = Static<typeof CategoricalMeasureFieldSchema>

export const DateAggregationFunctionSchema = Type.Union(
  [Type.Literal('COUNT'), Type.Literal('DISTINCT_COUNT'), Type.Literal('MIN'), Type.Literal('MAX')],
  { ref: 'DateAggregationFunction' },
)

export type DateAggregationFunction = Static<typeof DateAggregationFunctionSchema>

export const DateMeasureFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that is used in the <code>DateMeasureField</code>.' }),
    ]),
    AggregationFunction: Type.Optional(
      Type.Intersect([
        DateAggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function of the measure field.' }),
      ]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        DateTimeFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  { ref: 'DateMeasureField', description: 'The measure type field with date type columns.' },
)

export type DateMeasureField = Static<typeof DateMeasureFieldSchema>

export const ExpressionSchema = Type.String({ ref: 'Expression', minLength: 1, maxLength: 4096 })

export type Expression = Static<typeof ExpressionSchema>

export const CalculatedMeasureFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression in the table calculation.' }),
    ]),
  },
  {
    ref: 'CalculatedMeasureField',
    description: 'The table calculation measure field for pivot tables.',
  },
)

export type CalculatedMeasureField = Static<typeof CalculatedMeasureFieldSchema>

export const MeasureFieldSchema = Type.Object(
  {
    NumericalMeasureField: Type.Optional(
      Type.Intersect([
        NumericalMeasureFieldSchema,
        Type.Any({ description: 'The measure type field with numerical type columns.' }),
      ]),
    ),
    CategoricalMeasureField: Type.Optional(
      Type.Intersect([
        CategoricalMeasureFieldSchema,
        Type.Any({ description: 'The measure type field with categorical type columns.' }),
      ]),
    ),
    DateMeasureField: Type.Optional(
      Type.Intersect([
        DateMeasureFieldSchema,
        Type.Any({ description: 'The measure type field with date type columns.' }),
      ]),
    ),
    CalculatedMeasureField: Type.Optional(
      Type.Intersect([
        CalculatedMeasureFieldSchema,
        Type.Any({ description: 'The calculated measure field only used in pivot tables.' }),
      ]),
    ),
  },
  { ref: 'MeasureField', description: 'The measure (metric) type field.' },
)

export type MeasureField = Static<typeof MeasureFieldSchema>

export const MeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'MeasureFieldList',
  maxItems: 200,
})

export type MeasureFieldList = Static<typeof MeasureFieldListSchema>

export const TableAggregatedFieldWellsSchema = Type.Object(
  {
    GroupBy: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({
          description:
            'The group by field well for a pivot table. Values are grouped by group by fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description:
            'The values field well for a pivot table. Values are aggregated based on group by fields.',
        }),
      ]),
    ),
  },
  { ref: 'TableAggregatedFieldWells', description: 'The aggregated field well for the table.' },
)

export type TableAggregatedFieldWells = Static<typeof TableAggregatedFieldWellsSchema>

export const FormatConfigurationSchema = Type.Object(
  {
    StringFormatConfiguration: Type.Optional(
      Type.Intersect([
        StringFormatConfigurationSchema,
        Type.Any({ description: 'Formatting configuration for string fields.' }),
      ]),
    ),
    NumberFormatConfiguration: Type.Optional(
      Type.Intersect([
        NumberFormatConfigurationSchema,
        Type.Any({ description: 'Formatting configuration for number fields.' }),
      ]),
    ),
    DateTimeFormatConfiguration: Type.Optional(
      Type.Intersect([
        DateTimeFormatConfigurationSchema,
        Type.Any({ description: 'Formatting configuration for <code>DateTime</code> fields.' }),
      ]),
    ),
  },
  {
    ref: 'FormatConfiguration',
    description: 'The formatting configuration for all types of field.',
  },
)

export type FormatConfiguration = Static<typeof FormatConfigurationSchema>

export const UnaggregatedFieldSchema = Type.Object(
  {
    FieldId: Type.Intersect([FieldIdSchema, Type.Any({ description: 'The custom field ID.' })]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that is used in the <code>UnaggregatedField</code>.' }),
    ]),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        FormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the field.' }),
      ]),
    ),
  },
  { ref: 'UnaggregatedField', description: 'The unaggregated field for a table.' },
)

export type UnaggregatedField = Static<typeof UnaggregatedFieldSchema>

export const UnaggregatedFieldListSchema = Type.Array(UnaggregatedFieldSchema, {
  ref: 'UnaggregatedFieldList',
  maxItems: 200,
})

export type UnaggregatedFieldList = Static<typeof UnaggregatedFieldListSchema>

export const TableUnaggregatedFieldWellsSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        UnaggregatedFieldListSchema,
        Type.Any({
          description:
            'The values field well for a pivot table. Values are unaggregated for an unaggregated table.',
        }),
      ]),
    ),
  },
  { ref: 'TableUnaggregatedFieldWells', description: 'The unaggregated field well for the table.' },
)

export type TableUnaggregatedFieldWells = Static<typeof TableUnaggregatedFieldWellsSchema>

export const TableFieldWellsSchema = Type.Object(
  {
    TableAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        TableAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field well for the table.' }),
      ]),
    ),
    TableUnaggregatedFieldWells: Type.Optional(
      Type.Intersect([
        TableUnaggregatedFieldWellsSchema,
        Type.Any({ description: 'The unaggregated field well for the table.' }),
      ]),
    ),
  },
  {
    ref: 'TableFieldWells',
    description:
      '<p>The field wells for a table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type TableFieldWells = Static<typeof TableFieldWellsSchema>

export const SortDirectionSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortDirection',
})

export type SortDirection = Static<typeof SortDirectionSchema>

export const FieldSortSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The sort configuration target field.' }),
    ]),
    Direction: Type.Intersect([
      SortDirectionSchema,
      Type.Any({
        description:
          '<p>The sort direction. Choose one of the following options:</p> <ul> <li> <p> <code>ASC</code>: Ascending</p> </li> <li> <p> <code>DESC</code>: Descending</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'FieldSort', description: 'The sort configuration for a field in a field well.' },
)

export type FieldSort = Static<typeof FieldSortSchema>

export const AggregationFunctionSchema = Type.Object(
  {
    NumericalAggregationFunction: Type.Optional(
      Type.Intersect([
        NumericalAggregationFunctionSchema,
        Type.Any({ description: 'Aggregation for numerical values.' }),
      ]),
    ),
    CategoricalAggregationFunction: Type.Optional(
      Type.Intersect([
        CategoricalAggregationFunctionSchema,
        Type.Any({
          description:
            '<p>Aggregation for categorical values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> </ul>',
        }),
      ]),
    ),
    DateAggregationFunction: Type.Optional(
      Type.Intersect([
        DateAggregationFunctionSchema,
        Type.Any({
          description:
            '<p>Aggregation for date values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> <li> <p> <code>MIN</code>: Select the smallest date value.</p> </li> <li> <p> <code>MAX</code>: Select the largest date value.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregationFunction',
    description:
      '<p>An aggregation function aggregates values from a dimension or measure.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type AggregationFunction = Static<typeof AggregationFunctionSchema>

export const ColumnSortSchema = Type.Object(
  {
    SortBy: ColumnIdentifierSchema,
    Direction: Type.Intersect([
      SortDirectionSchema,
      Type.Any({ description: 'The sort direction.' }),
    ]),
    AggregationFunction: Type.Optional(
      Type.Intersect([
        AggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function that is defined in the column sort.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnSort',
    description: 'The sort configuration for a column that is not used in a field well.',
  },
)

export type ColumnSort = Static<typeof ColumnSortSchema>

export const FieldSortOptionsSchema = Type.Object(
  {
    FieldSort: Type.Optional(
      Type.Intersect([
        FieldSortSchema,
        Type.Any({ description: 'The sort configuration for a field in a field well.' }),
      ]),
    ),
    ColumnSort: Type.Optional(
      Type.Intersect([
        ColumnSortSchema,
        Type.Any({
          description: 'The sort configuration for a column that is not used in a field well.',
        }),
      ]),
    ),
  },
  { ref: 'FieldSortOptions', description: 'The field sort options in a chart configuration.' },
)

export type FieldSortOptions = Static<typeof FieldSortOptionsSchema>

export const RowSortListSchema = Type.Array(FieldSortOptionsSchema, {
  ref: 'RowSortList',
  maxItems: 100,
})

export type RowSortList = Static<typeof RowSortListSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const PageNumberSchema = Type.Integer({ ref: 'PageNumber', minimum: 0 })

export type PageNumber = Static<typeof PageNumberSchema>

export const PaginationConfigurationSchema = Type.Object(
  {
    PageSize: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'Indicates how many items render in one page.' }),
    ]),
    PageNumber: Type.Intersect([
      PageNumberSchema,
      Type.Any({ description: 'Indicates the page number.' }),
    ]),
  },
  {
    ref: 'PaginationConfiguration',
    description: 'The pagination configuration for a table visual or boxplot.',
  },
)

export type PaginationConfiguration = Static<typeof PaginationConfigurationSchema>

export const TableSortConfigurationSchema = Type.Object(
  {
    RowSort: Type.Optional(
      Type.Intersect([
        RowSortListSchema,
        Type.Any({ description: 'The field sort options for rows in the table.' }),
      ]),
    ),
    PaginationConfiguration: Type.Optional(
      Type.Intersect([
        PaginationConfigurationSchema,
        Type.Any({
          description: 'The pagination configuration (page size, page number) for the table.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableSortConfiguration',
    description: 'The sort configuration for a <code>TableVisual</code>.',
  },
)

export type TableSortConfiguration = Static<typeof TableSortConfigurationSchema>

export const TableOrientationSchema = Type.Union(
  [Type.Literal('VERTICAL'), Type.Literal('HORIZONTAL')],
  { ref: 'TableOrientation' },
)

export type TableOrientation = Static<typeof TableOrientationSchema>

export const TextWrapSchema = Type.Union([Type.Literal('NONE'), Type.Literal('WRAP')], {
  ref: 'TextWrap',
})

export type TextWrap = Static<typeof TextWrapSchema>

export const HorizontalTextAlignmentSchema = Type.Union(
  [Type.Literal('LEFT'), Type.Literal('CENTER'), Type.Literal('RIGHT'), Type.Literal('AUTO')],
  { ref: 'HorizontalTextAlignment' },
)

export type HorizontalTextAlignment = Static<typeof HorizontalTextAlignmentSchema>

export const VerticalTextAlignmentSchema = Type.Union(
  [Type.Literal('TOP'), Type.Literal('MIDDLE'), Type.Literal('BOTTOM')],
  { ref: 'VerticalTextAlignment' },
)

export type VerticalTextAlignment = Static<typeof VerticalTextAlignmentSchema>

export const TableFieldHeightSchema = Type.Integer({
  ref: 'TableFieldHeight',
  minimum: 8,
  maximum: 500,
})

export type TableFieldHeight = Static<typeof TableFieldHeightSchema>

export const TableBorderThicknessSchema = Type.Integer({
  ref: 'TableBorderThickness',
  minimum: 1,
  maximum: 4,
})

export type TableBorderThickness = Static<typeof TableBorderThicknessSchema>

export const TableBorderStyleSchema = Type.Union([Type.Literal('NONE'), Type.Literal('SOLID')], {
  ref: 'TableBorderStyle',
})

export type TableBorderStyle = Static<typeof TableBorderStyleSchema>

export const TableBorderOptionsSchema = Type.Object(
  {
    Color: Type.Optional(
      Type.Intersect([HexColorSchema, Type.Any({ description: 'The color of a table border.' })]),
    ),
    Thickness: Type.Optional(
      Type.Intersect([
        TableBorderThicknessSchema,
        Type.Any({ description: 'The thickness of a table border.' }),
      ]),
    ),
    Style: Type.Optional(
      Type.Intersect([
        TableBorderStyleSchema,
        Type.Any({ description: 'The style (none, solid) of a table border.' }),
      ]),
    ),
  },
  { ref: 'TableBorderOptions', description: 'The border options for a table border.' },
)

export type TableBorderOptions = Static<typeof TableBorderOptionsSchema>

export const TableSideBorderOptionsSchema = Type.Object(
  {
    InnerVertical: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'The table border options of the inner vertical border.' }),
      ]),
    ),
    InnerHorizontal: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'The table border options of the inner horizontal border.' }),
      ]),
    ),
    Left: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'The table border options of the left border.' }),
      ]),
    ),
    Right: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'The table border options of the right border.' }),
      ]),
    ),
    Top: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'The table border options of the top border.' }),
      ]),
    ),
    Bottom: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'The table border options of the bottom border.' }),
      ]),
    ),
  },
  { ref: 'TableSideBorderOptions', description: 'The side border options for a table.' },
)

export type TableSideBorderOptions = Static<typeof TableSideBorderOptionsSchema>

export const GlobalTableBorderOptionsSchema = Type.Object(
  {
    UniformBorder: Type.Optional(
      Type.Intersect([
        TableBorderOptionsSchema,
        Type.Any({ description: 'Determines the options for uniform border.' }),
      ]),
    ),
    SideSpecificBorder: Type.Optional(
      Type.Intersect([
        TableSideBorderOptionsSchema,
        Type.Any({ description: 'Determines the options for side specific border.' }),
      ]),
    ),
  },
  {
    ref: 'GlobalTableBorderOptions',
    description: 'Determines the border options for a table visual.',
  },
)

export type GlobalTableBorderOptions = Static<typeof GlobalTableBorderOptionsSchema>

export const TableCellStyleSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the table cells.' }),
      ]),
    ),
    FontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({ description: 'The font configuration of the table cells.' }),
      ]),
    ),
    TextWrap: Type.Optional(
      Type.Intersect([
        TextWrapSchema,
        Type.Any({ description: 'The text wrap (none, wrap) for the table cells.' }),
      ]),
    ),
    HorizontalTextAlignment: Type.Optional(
      Type.Intersect([
        HorizontalTextAlignmentSchema,
        Type.Any({
          description:
            'The horizontal text alignment (left, center, right, auto) for the table cells.',
        }),
      ]),
    ),
    VerticalTextAlignment: Type.Optional(
      Type.Intersect([
        VerticalTextAlignmentSchema,
        Type.Any({
          description: 'The vertical text alignment (top, middle, bottom) for the table cells.',
        }),
      ]),
    ),
    BackgroundColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The background color for the table cells.' }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        TableFieldHeightSchema,
        Type.Any({ description: 'The height color for the table cells.' }),
      ]),
    ),
    Border: Type.Optional(
      Type.Intersect([
        GlobalTableBorderOptionsSchema,
        Type.Any({ description: 'The borders for the table cells.' }),
      ]),
    ),
  },
  {
    ref: 'TableCellStyle',
    description: 'The table cell style for a cell in pivot table or table visual.',
  },
)

export type TableCellStyle = Static<typeof TableCellStyleSchema>

export const WidgetStatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'WidgetStatus',
})

export type WidgetStatus = Static<typeof WidgetStatusSchema>

export const RowAlternateColorListSchema = Type.Array(HexColorSchema, {
  ref: 'RowAlternateColorList',
  maxItems: 1,
})

export type RowAlternateColorList = Static<typeof RowAlternateColorListSchema>

export const RowAlternateColorOptionsSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        WidgetStatusSchema,
        Type.Any({ description: 'Determines the widget status.' }),
      ]),
    ),
    RowAlternateColors: Type.Optional(
      Type.Intersect([
        RowAlternateColorListSchema,
        Type.Any({ description: 'Determines the list of row alternate colors.' }),
      ]),
    ),
  },
  { ref: 'RowAlternateColorOptions', description: 'Determines the row alternate color options.' },
)

export type RowAlternateColorOptions = Static<typeof RowAlternateColorOptionsSchema>

export const TableOptionsSchema = Type.Object(
  {
    Orientation: Type.Optional(
      Type.Intersect([
        TableOrientationSchema,
        Type.Any({ description: 'The orientation (vertical, horizontal) for a table.' }),
      ]),
    ),
    HeaderStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The table cell style of a table header.' }),
      ]),
    ),
    CellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The table cell style of table cells.' }),
      ]),
    ),
    RowAlternateColorOptions: Type.Optional(
      Type.Intersect([
        RowAlternateColorOptionsSchema,
        Type.Any({
          description:
            'The row alternate color options (widget status, row alternate colors) for a table.',
        }),
      ]),
    ),
  },
  { ref: 'TableOptions', description: 'The table options for a table visual.' },
)

export type TableOptions = Static<typeof TableOptionsSchema>

export const TableTotalsPlacementSchema = Type.Union([Type.Literal('START'), Type.Literal('END')], {
  ref: 'TableTotalsPlacement',
})

export type TableTotalsPlacement = Static<typeof TableTotalsPlacementSchema>

export const TableTotalsScrollStatusSchema = Type.Union(
  [Type.Literal('PINNED'), Type.Literal('SCROLLED')],
  { ref: 'TableTotalsScrollStatus' },
)

export type TableTotalsScrollStatus = Static<typeof TableTotalsScrollStatusSchema>

export const TotalOptionsSchema = Type.Object(
  {
    TotalsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility configuration for the total cells.' }),
      ]),
    ),
    Placement: Type.Optional(
      Type.Intersect([
        TableTotalsPlacementSchema,
        Type.Any({ description: 'The placement (start, end) for the total cells.' }),
      ]),
    ),
    ScrollStatus: Type.Optional(
      Type.Intersect([
        TableTotalsScrollStatusSchema,
        Type.Any({ description: 'The scroll status (pinned, scrolled) for the total cells.' }),
      ]),
    ),
    CustomLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom label string for the total cells.' }),
      ]),
    ),
    TotalCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'Cell styling options for the total cells.' }),
      ]),
    ),
  },
  { ref: 'TotalOptions', description: 'The total options for a table visual.' },
)

export type TotalOptions = Static<typeof TotalOptionsSchema>

export const PixelLengthSchema = Type.String({
  ref: 'PixelLength',
  description: 'String based length that is composed of value and unit in px',
})

export type PixelLength = Static<typeof PixelLengthSchema>

export const CustomLabelSchema = Type.String({ ref: 'CustomLabel', minLength: 1, maxLength: 2048 })

export type CustomLabel = Static<typeof CustomLabelSchema>

export const URLTargetConfigurationSchema = Type.Union(
  [Type.Literal('NEW_TAB'), Type.Literal('NEW_WINDOW'), Type.Literal('SAME_TAB')],
  { ref: 'URLTargetConfiguration' },
)

export type URLTargetConfiguration = Static<typeof URLTargetConfigurationSchema>

export const TableFieldCustomTextContentSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string value of the custom text content for the table URL link content.',
        }),
      ]),
    ),
    FontConfiguration: Type.Intersect([
      FontConfigurationSchema,
      Type.Any({
        description:
          'The font configuration of the custom text content for the table URL link content.',
      }),
    ]),
  },
  {
    ref: 'TableFieldCustomTextContent',
    description:
      'The custom text content (value, font configuration) for the table link content configuration.',
  },
)

export type TableFieldCustomTextContent = Static<typeof TableFieldCustomTextContentSchema>

export const TableFieldIconSetTypeSchema = Type.Literal('LINK', { ref: 'TableFieldIconSetType' })

export type TableFieldIconSetType = Static<typeof TableFieldIconSetTypeSchema>

export const TableFieldCustomIconContentSchema = Type.Object(
  {
    Icon: Type.Optional(
      Type.Intersect([
        TableFieldIconSetTypeSchema,
        Type.Any({
          description:
            'The icon set type (link) of the custom icon content for table URL link content.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableFieldCustomIconContent',
    description: 'The custom icon content for the table link content configuration.',
  },
)

export type TableFieldCustomIconContent = Static<typeof TableFieldCustomIconContentSchema>

export const TableFieldLinkContentConfigurationSchema = Type.Object(
  {
    CustomTextContent: Type.Optional(
      Type.Intersect([
        TableFieldCustomTextContentSchema,
        Type.Any({
          description:
            'The custom text content (value, font configuration) for the table link content configuration.',
        }),
      ]),
    ),
    CustomIconContent: Type.Optional(
      Type.Intersect([
        TableFieldCustomIconContentSchema,
        Type.Any({
          description: 'The custom icon content for the table link content configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableFieldLinkContentConfiguration',
    description: 'The URL content (text, icon) for the table link configuration.',
  },
)

export type TableFieldLinkContentConfiguration = Static<
  typeof TableFieldLinkContentConfigurationSchema
>

export const TableFieldLinkConfigurationSchema = Type.Object(
  {
    Target: Type.Intersect([
      URLTargetConfigurationSchema,
      Type.Any({
        description:
          'The URL target (new tab, new window, same tab) for the table link configuration.',
      }),
    ]),
    Content: Type.Intersect([
      TableFieldLinkContentConfigurationSchema,
      Type.Any({ description: 'The URL content (text, icon) for the table link configuration.' }),
    ]),
  },
  {
    ref: 'TableFieldLinkConfiguration',
    description: 'The link configuration of a table field URL.',
  },
)

export type TableFieldLinkConfiguration = Static<typeof TableFieldLinkConfigurationSchema>

export const TableCellImageScalingConfigurationSchema = Type.Union(
  [
    Type.Literal('FIT_TO_CELL_HEIGHT'),
    Type.Literal('FIT_TO_CELL_WIDTH'),
    Type.Literal('DO_NOT_SCALE'),
  ],
  { ref: 'TableCellImageScalingConfiguration' },
)

export type TableCellImageScalingConfiguration = Static<
  typeof TableCellImageScalingConfigurationSchema
>

export const TableCellImageSizingConfigurationSchema = Type.Object(
  {
    TableCellImageScalingConfiguration: Type.Optional(
      Type.Intersect([
        TableCellImageScalingConfigurationSchema,
        Type.Any({
          description:
            'The cell scaling configuration of the sizing options for the table image configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableCellImageSizingConfiguration',
    description: 'The sizing options for the table image configuration.',
  },
)

export type TableCellImageSizingConfiguration = Static<
  typeof TableCellImageSizingConfigurationSchema
>

export const TableFieldImageConfigurationSchema = Type.Object(
  {
    SizingOptions: Type.Optional(
      Type.Intersect([
        TableCellImageSizingConfigurationSchema,
        Type.Any({ description: 'The sizing options for the table image configuration.' }),
      ]),
    ),
  },
  {
    ref: 'TableFieldImageConfiguration',
    description: 'The image configuration of a table field URL.',
  },
)

export type TableFieldImageConfiguration = Static<typeof TableFieldImageConfigurationSchema>

export const TableFieldURLConfigurationSchema = Type.Object(
  {
    LinkConfiguration: Type.Optional(
      Type.Intersect([
        TableFieldLinkConfigurationSchema,
        Type.Any({ description: 'The link configuration of a table field URL.' }),
      ]),
    ),
    ImageConfiguration: Type.Optional(
      Type.Intersect([
        TableFieldImageConfigurationSchema,
        Type.Any({ description: 'The image configuration of a table field URL.' }),
      ]),
    ),
  },
  { ref: 'TableFieldURLConfiguration', description: 'The URL configuration for a table field.' },
)

export type TableFieldURLConfiguration = Static<typeof TableFieldURLConfigurationSchema>

export const TableFieldOptionSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID for a table field.' }),
    ]),
    Width: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({ description: 'The width for a table field.' }),
      ]),
    ),
    CustomLabel: Type.Optional(
      Type.Intersect([
        CustomLabelSchema,
        Type.Any({ description: 'The custom label for a table field.' }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of a table field.' }),
      ]),
    ),
    URLStyling: Type.Optional(
      Type.Intersect([
        TableFieldURLConfigurationSchema,
        Type.Any({ description: 'The URL configuration for a table field.' }),
      ]),
    ),
  },
  { ref: 'TableFieldOption', description: 'The options for a table field.' },
)

export type TableFieldOption = Static<typeof TableFieldOptionSchema>

export const TableFieldOptionListSchema = Type.Array(TableFieldOptionSchema, {
  ref: 'TableFieldOptionList',
  maxItems: 100,
})

export type TableFieldOptionList = Static<typeof TableFieldOptionListSchema>

export const FieldOrderListSchema = Type.Array(FieldIdSchema, {
  ref: 'FieldOrderList',
  maxItems: 100,
})

export type FieldOrderList = Static<typeof FieldOrderListSchema>

export const TableFieldOptionsSchema = Type.Object(
  {
    SelectedFieldOptions: Type.Optional(
      Type.Intersect([
        TableFieldOptionListSchema,
        Type.Any({ description: 'The selected field options for the table field options.' }),
      ]),
    ),
    Order: Type.Optional(
      Type.Intersect([
        FieldOrderListSchema,
        Type.Any({
          description: 'The order of field IDs of the field options for a table visual.',
        }),
      ]),
    ),
  },
  { ref: 'TableFieldOptions', description: 'The field options for a table visual.' },
)

export type TableFieldOptions = Static<typeof TableFieldOptionsSchema>

export const TablePaginatedReportOptionsSchema = Type.Object(
  {
    VerticalOverflowVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of printing table overflow across pages.' }),
      ]),
    ),
    OverflowColumnHeaderVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of repeating header rows on each page.' }),
      ]),
    ),
  },
  {
    ref: 'TablePaginatedReportOptions',
    description: 'The paginated report options for a table visual.',
  },
)

export type TablePaginatedReportOptions = Static<typeof TablePaginatedReportOptionsSchema>

export const DataBarsOptionsSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID for the data bars options.' }),
    ]),
    PositiveColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The color of the positive data bar.' }),
      ]),
    ),
    NegativeColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The color of the negative data bar.' }),
      ]),
    ),
  },
  { ref: 'DataBarsOptions', description: 'The options for data bars.' },
)

export type DataBarsOptions = Static<typeof DataBarsOptionsSchema>

export const TableInlineVisualizationSchema = Type.Object(
  {
    DataBars: Type.Optional(
      Type.Intersect([
        DataBarsOptionsSchema,
        Type.Any({
          description:
            'The configuration of the inline visualization of the data bars within a chart.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableInlineVisualization',
    description: 'The inline visualization of a specific type to display within a chart.',
  },
)

export type TableInlineVisualization = Static<typeof TableInlineVisualizationSchema>

export const TableInlineVisualizationListSchema = Type.Array(TableInlineVisualizationSchema, {
  ref: 'TableInlineVisualizationList',
  maxItems: 200,
})

export type TableInlineVisualizationList = Static<typeof TableInlineVisualizationListSchema>

export const TableConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        TableFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        TableSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration for a <code>TableVisual</code>.' }),
      ]),
    ),
    TableOptions: Type.Optional(
      Type.Intersect([
        TableOptionsSchema,
        Type.Any({ description: 'The table options for a table visual.' }),
      ]),
    ),
    TotalOptions: Type.Optional(
      Type.Intersect([
        TotalOptionsSchema,
        Type.Any({ description: 'The total options for a table visual.' }),
      ]),
    ),
    FieldOptions: Type.Optional(
      Type.Intersect([
        TableFieldOptionsSchema,
        Type.Any({ description: 'The field options for a table visual.' }),
      ]),
    ),
    PaginatedReportOptions: Type.Optional(
      Type.Intersect([
        TablePaginatedReportOptionsSchema,
        Type.Any({ description: 'The paginated report options for a table visual.' }),
      ]),
    ),
    TableInlineVisualizations: Type.Optional(
      Type.Intersect([
        TableInlineVisualizationListSchema,
        Type.Any({
          description: 'A collection of inline visualizations to display within a chart.',
        }),
      ]),
    ),
  },
  { ref: 'TableConfiguration', description: 'The configuration for a <code>TableVisual</code>.' },
)

export type TableConfiguration = Static<typeof TableConfigurationSchema>

export const ConditionalFormattingSolidColorSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description: 'The expression that determines the formatting configuration for solid color.',
      }),
    ]),
    Color: Type.Optional(
      Type.Intersect([HexColorSchema, Type.Any({ description: 'Determines the color.' })]),
    ),
  },
  {
    ref: 'ConditionalFormattingSolidColor',
    description: 'Formatting configuration for solid color.',
  },
)

export type ConditionalFormattingSolidColor = Static<typeof ConditionalFormattingSolidColorSchema>

export const GradientStopSchema = Type.Object(
  {
    GradientOffset: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'Determines gradient offset value.' }),
    ]),
    DataValue: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'Determines the data value.' })]),
    ),
    Color: Type.Optional(
      Type.Intersect([HexColorSchema, Type.Any({ description: 'Determines the color.' })]),
    ),
  },
  { ref: 'GradientStop', description: 'Determines the gradient stop configuration.' },
)

export type GradientStop = Static<typeof GradientStopSchema>

export const GradientStopListSchema = Type.Array(GradientStopSchema, {
  ref: 'GradientStopList',
  maxItems: 100,
})

export type GradientStopList = Static<typeof GradientStopListSchema>

export const GradientColorSchema = Type.Object(
  {
    Stops: Type.Optional(
      Type.Intersect([
        GradientStopListSchema,
        Type.Any({ description: 'The list of gradient color stops.' }),
      ]),
    ),
  },
  { ref: 'GradientColor', description: 'Determines the gradient color settings.' },
)

export type GradientColor = Static<typeof GradientColorSchema>

export const ConditionalFormattingGradientColorSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'The expression that determines the formatting configuration for gradient color.',
      }),
    ]),
    Color: Type.Intersect([
      GradientColorSchema,
      Type.Any({ description: 'Determines the color.' }),
    ]),
  },
  {
    ref: 'ConditionalFormattingGradientColor',
    description: 'Formatting configuration for gradient color.',
  },
)

export type ConditionalFormattingGradientColor = Static<
  typeof ConditionalFormattingGradientColorSchema
>

export const ConditionalFormattingColorSchema = Type.Object(
  {
    Solid: Type.Optional(
      Type.Intersect([
        ConditionalFormattingSolidColorSchema,
        Type.Any({ description: 'Formatting configuration for solid color.' }),
      ]),
    ),
    Gradient: Type.Optional(
      Type.Intersect([
        ConditionalFormattingGradientColorSchema,
        Type.Any({ description: 'Formatting configuration for gradient color.' }),
      ]),
    ),
  },
  { ref: 'ConditionalFormattingColor', description: 'The formatting configuration for the color.' },
)

export type ConditionalFormattingColor = Static<typeof ConditionalFormattingColorSchema>

export const ConditionalFormattingIconSetTypeSchema = Type.Union(
  [
    Type.Literal('PLUS_MINUS'),
    Type.Literal('CHECK_X'),
    Type.Literal('THREE_COLOR_ARROW'),
    Type.Literal('THREE_GRAY_ARROW'),
    Type.Literal('CARET_UP_MINUS_DOWN'),
    Type.Literal('THREE_SHAPE'),
    Type.Literal('THREE_CIRCLE'),
    Type.Literal('FLAGS'),
    Type.Literal('BARS'),
    Type.Literal('FOUR_COLOR_ARROW'),
    Type.Literal('FOUR_GRAY_ARROW'),
  ],
  { ref: 'ConditionalFormattingIconSetType' },
)

export type ConditionalFormattingIconSetType = Static<typeof ConditionalFormattingIconSetTypeSchema>

export const ConditionalFormattingIconSetSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'The expression that determines the formatting configuration for the icon set.',
      }),
    ]),
    IconSetType: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconSetTypeSchema,
        Type.Any({ description: 'Determines the icon set type.' }),
      ]),
    ),
  },
  { ref: 'ConditionalFormattingIconSet', description: 'Formatting configuration for icon set.' },
)

export type ConditionalFormattingIconSet = Static<typeof ConditionalFormattingIconSetSchema>

export const IconSchema = Type.Union(
  [
    Type.Literal('CARET_UP'),
    Type.Literal('CARET_DOWN'),
    Type.Literal('PLUS'),
    Type.Literal('MINUS'),
    Type.Literal('ARROW_UP'),
    Type.Literal('ARROW_DOWN'),
    Type.Literal('ARROW_LEFT'),
    Type.Literal('ARROW_UP_LEFT'),
    Type.Literal('ARROW_DOWN_LEFT'),
    Type.Literal('ARROW_RIGHT'),
    Type.Literal('ARROW_UP_RIGHT'),
    Type.Literal('ARROW_DOWN_RIGHT'),
    Type.Literal('FACE_UP'),
    Type.Literal('FACE_DOWN'),
    Type.Literal('FACE_FLAT'),
    Type.Literal('ONE_BAR'),
    Type.Literal('TWO_BAR'),
    Type.Literal('THREE_BAR'),
    Type.Literal('CIRCLE'),
    Type.Literal('TRIANGLE'),
    Type.Literal('SQUARE'),
    Type.Literal('FLAG'),
    Type.Literal('THUMBS_UP'),
    Type.Literal('THUMBS_DOWN'),
    Type.Literal('CHECKMARK'),
    Type.Literal('X'),
  ],
  { ref: 'Icon' },
)

export type Icon = Static<typeof IconSchema>

export const UnicodeIconSchema = Type.String({
  ref: 'UnicodeIcon',
  pattern: '^[^\\u0000-\\u00FF]$',
})

export type UnicodeIcon = Static<typeof UnicodeIconSchema>

export const ConditionalFormattingCustomIconOptionsSchema = Type.Object(
  {
    Icon: Type.Optional(
      Type.Intersect([IconSchema, Type.Any({ description: 'Determines the type of icon.' })]),
    ),
    UnicodeIcon: Type.Optional(
      Type.Intersect([
        UnicodeIconSchema,
        Type.Any({ description: 'Determines the Unicode icon type.' }),
      ]),
    ),
  },
  {
    ref: 'ConditionalFormattingCustomIconOptions',
    description: 'Custom icon options for an icon set.',
  },
)

export type ConditionalFormattingCustomIconOptions = Static<
  typeof ConditionalFormattingCustomIconOptionsSchema
>

export const ConditionalFormattingIconDisplayOptionSchema = Type.Literal('ICON_ONLY', {
  ref: 'ConditionalFormattingIconDisplayOption',
})

export type ConditionalFormattingIconDisplayOption = Static<
  typeof ConditionalFormattingIconDisplayOptionSchema
>

export const ConditionalFormattingIconDisplayConfigurationSchema = Type.Object(
  {
    IconDisplayOption: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconDisplayOptionSchema,
        Type.Any({ description: 'Determines the icon display configuration.' }),
      ]),
    ),
  },
  {
    ref: 'ConditionalFormattingIconDisplayConfiguration',
    description: 'Determines the icon display configuration.',
  },
)

export type ConditionalFormattingIconDisplayConfiguration = Static<
  typeof ConditionalFormattingIconDisplayConfigurationSchema
>

export const ConditionalFormattingCustomIconConditionSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression that determines the condition of the icon set.' }),
    ]),
    IconOptions: Type.Intersect([
      ConditionalFormattingCustomIconOptionsSchema,
      Type.Any({ description: 'Custom icon options for an icon set.' }),
    ]),
    Color: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'Determines the color of the icon.' }),
      ]),
    ),
    DisplayConfiguration: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconDisplayConfigurationSchema,
        Type.Any({ description: 'Determines the icon display configuration.' }),
      ]),
    ),
  },
  {
    ref: 'ConditionalFormattingCustomIconCondition',
    description: 'Determines the custom condition for an icon set.',
  },
)

export type ConditionalFormattingCustomIconCondition = Static<
  typeof ConditionalFormattingCustomIconConditionSchema
>

export const ConditionalFormattingIconSchema = Type.Object(
  {
    IconSet: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconSetSchema,
        Type.Any({ description: 'Formatting configuration for icon set.' }),
      ]),
    ),
    CustomCondition: Type.Optional(
      Type.Intersect([
        ConditionalFormattingCustomIconConditionSchema,
        Type.Any({ description: 'Determines the custom condition for an icon set.' }),
      ]),
    ),
  },
  { ref: 'ConditionalFormattingIcon', description: 'The formatting configuration for the icon.' },
)

export type ConditionalFormattingIcon = Static<typeof ConditionalFormattingIconSchema>

export const TextConditionalFormatSchema = Type.Object(
  {
    BackgroundColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({ description: 'The conditional formatting for the text background color.' }),
      ]),
    ),
    TextColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({ description: 'The conditional formatting for the text color.' }),
      ]),
    ),
    Icon: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconSchema,
        Type.Any({ description: 'The conditional formatting for the icon.' }),
      ]),
    ),
  },
  { ref: 'TextConditionalFormat', description: 'The conditional formatting for the text.' },
)

export type TextConditionalFormat = Static<typeof TextConditionalFormatSchema>

export const TableCellConditionalFormattingSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID of the cell for conditional formatting.' }),
    ]),
    TextFormat: Type.Optional(
      Type.Intersect([
        TextConditionalFormatSchema,
        Type.Any({ description: 'The text format of the cell for conditional formatting.' }),
      ]),
    ),
  },
  {
    ref: 'TableCellConditionalFormatting',
    description: 'The cell conditional formatting option for a table.',
  },
)

export type TableCellConditionalFormatting = Static<typeof TableCellConditionalFormattingSchema>

export const TableRowConditionalFormattingSchema = Type.Object(
  {
    BackgroundColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({
          description:
            'The conditional formatting color (solid, gradient) of the background for a table row.',
        }),
      ]),
    ),
    TextColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({
          description:
            'The conditional formatting color (solid, gradient) of the text for a table row.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableRowConditionalFormatting',
    description: 'The conditional formatting of a table row.',
  },
)

export type TableRowConditionalFormatting = Static<typeof TableRowConditionalFormattingSchema>

export const TableConditionalFormattingOptionSchema = Type.Object(
  {
    Cell: Type.Optional(
      Type.Intersect([
        TableCellConditionalFormattingSchema,
        Type.Any({ description: 'The cell conditional formatting option for a table.' }),
      ]),
    ),
    Row: Type.Optional(
      Type.Intersect([
        TableRowConditionalFormattingSchema,
        Type.Any({ description: 'The row conditional formatting option for a table.' }),
      ]),
    ),
  },
  {
    ref: 'TableConditionalFormattingOption',
    description: 'Conditional formatting options for a <code>PivotTableVisual</code>.',
  },
)

export type TableConditionalFormattingOption = Static<typeof TableConditionalFormattingOptionSchema>

export const TableConditionalFormattingOptionListSchema = Type.Array(
  TableConditionalFormattingOptionSchema,
  { ref: 'TableConditionalFormattingOptionList', maxItems: 100 },
)

export type TableConditionalFormattingOptionList = Static<
  typeof TableConditionalFormattingOptionListSchema
>

export const TableConditionalFormattingSchema = Type.Object(
  {
    ConditionalFormattingOptions: Type.Optional(
      Type.Intersect([
        TableConditionalFormattingOptionListSchema,
        Type.Any({
          description: 'Conditional formatting options for a <code>PivotTableVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableConditionalFormatting',
    description: 'The conditional formatting for a <code>PivotTableVisual</code>.',
  },
)

export type TableConditionalFormatting = Static<typeof TableConditionalFormattingSchema>

export const VisualCustomActionNameSchema = Type.String({
  ref: 'VisualCustomActionName',
  minLength: 1,
  maxLength: 256,
})

export type VisualCustomActionName = Static<typeof VisualCustomActionNameSchema>

export const VisualCustomActionTriggerSchema = Type.Union(
  [Type.Literal('DATA_POINT_CLICK'), Type.Literal('DATA_POINT_MENU')],
  { ref: 'VisualCustomActionTrigger' },
)

export type VisualCustomActionTrigger = Static<typeof VisualCustomActionTriggerSchema>

export const SelectedFieldListSchema = Type.Array(FieldIdSchema, {
  ref: 'SelectedFieldList',
  minItems: 1,
  maxItems: 20,
})

export type SelectedFieldList = Static<typeof SelectedFieldListSchema>

export const SelectedFieldOptionsSchema = Type.Literal('ALL_FIELDS', {
  ref: 'SelectedFieldOptions',
})

export type SelectedFieldOptions = Static<typeof SelectedFieldOptionsSchema>

export const FilterOperationSelectedFieldsConfigurationSchema = Type.Object(
  {
    SelectedFields: Type.Optional(
      Type.Intersect([
        SelectedFieldListSchema,
        Type.Any({
          description:
            'Chooses the fields that are filtered in <code>CustomActionFilterOperation</code>.',
        }),
      ]),
    ),
    SelectedFieldOptions: Type.Optional(
      Type.Intersect([
        SelectedFieldOptionsSchema,
        Type.Any({
          description:
            '<p>A structure that contains the options that choose which fields are filtered in the <code>CustomActionFilterOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_FIELDS</code>: Applies the filter operation to all fields.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterOperationSelectedFieldsConfiguration',
    description:
      '<p>The configuration of selected fields in the<code>CustomActionFilterOperation</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type FilterOperationSelectedFieldsConfiguration = Static<
  typeof FilterOperationSelectedFieldsConfigurationSchema
>

export const TargetVisualListSchema = Type.Array(ShortRestrictiveResourceIdSchema, {
  ref: 'TargetVisualList',
  minItems: 1,
  maxItems: 30,
})

export type TargetVisualList = Static<typeof TargetVisualListSchema>

export const TargetVisualOptionsSchema = Type.Literal('ALL_VISUALS', { ref: 'TargetVisualOptions' })

export type TargetVisualOptions = Static<typeof TargetVisualOptionsSchema>

export const SameSheetTargetVisualConfigurationSchema = Type.Object(
  {
    TargetVisuals: Type.Optional(
      Type.Intersect([
        TargetVisualListSchema,
        Type.Any({
          description:
            'A list of the target visual IDs that are located in the same sheet of the analysis.',
        }),
      ]),
    ),
    TargetVisualOptions: Type.Optional(
      Type.Intersect([
        TargetVisualOptionsSchema,
        Type.Any({
          description:
            '<p>The options that choose the target visual in the same sheet.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_VISUALS</code>: Applies the filter operation to all visuals in the same sheet.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SameSheetTargetVisualConfiguration',
    description:
      '<p>The configuration of the same-sheet target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type SameSheetTargetVisualConfiguration = Static<
  typeof SameSheetTargetVisualConfigurationSchema
>

export const FilterOperationTargetVisualsConfigurationSchema = Type.Object(
  {
    SameSheetTargetVisualConfiguration: Type.Optional(
      Type.Intersect([
        SameSheetTargetVisualConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the same-sheet target visuals that you want to be filtered.',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterOperationTargetVisualsConfiguration',
    description:
      '<p>The configuration of target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type FilterOperationTargetVisualsConfiguration = Static<
  typeof FilterOperationTargetVisualsConfigurationSchema
>

export const CustomActionFilterOperationSchema = Type.Object(
  {
    SelectedFieldsConfiguration: Type.Intersect([
      FilterOperationSelectedFieldsConfigurationSchema,
      Type.Any({ description: 'The configuration that chooses the fields to be filtered.' }),
    ]),
    TargetVisualsConfiguration: Type.Intersect([
      FilterOperationTargetVisualsConfigurationSchema,
      Type.Any({
        description: 'The configuration that chooses the target visuals to be filtered.',
      }),
    ]),
  },
  {
    ref: 'CustomActionFilterOperation',
    description:
      'The filter operation that filters data included in a visual or in an entire sheet.',
  },
)

export type CustomActionFilterOperation = Static<typeof CustomActionFilterOperationSchema>

export const LocalNavigationConfigurationSchema = Type.Object(
  {
    TargetSheetId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The sheet that is targeted for navigation in the same analysis.' }),
    ]),
  },
  {
    ref: 'LocalNavigationConfiguration',
    description: 'The navigation configuration for <code>CustomActionNavigationOperation</code>.',
  },
)

export type LocalNavigationConfiguration = Static<typeof LocalNavigationConfigurationSchema>

export const CustomActionNavigationOperationSchema = Type.Object(
  {
    LocalNavigationConfiguration: Type.Optional(
      Type.Intersect([
        LocalNavigationConfigurationSchema,
        Type.Any({ description: 'The configuration that chooses the navigation target.' }),
      ]),
    ),
  },
  {
    ref: 'CustomActionNavigationOperation',
    description:
      '<p>The navigation operation that navigates between different sheets in the same analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type CustomActionNavigationOperation = Static<typeof CustomActionNavigationOperationSchema>

export const URLOperationTemplateSchema = Type.String({
  ref: 'URLOperationTemplate',
  minLength: 1,
  maxLength: 2048,
})

export type URLOperationTemplate = Static<typeof URLOperationTemplateSchema>

export const CustomActionURLOperationSchema = Type.Object(
  {
    URLTemplate: Type.Intersect([
      URLOperationTemplateSchema,
      Type.Any({ description: 'THe URL link of the <code>CustomActionURLOperation</code>.' }),
    ]),
    URLTarget: Type.Intersect([
      URLTargetConfigurationSchema,
      Type.Any({
        description:
          '<p>The target of the <code>CustomActionURLOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>NEW_TAB</code>: Opens the target URL in a new browser tab.</p> </li> <li> <p> <code>NEW_WINDOW</code>: Opens the target URL in a new browser window.</p> </li> <li> <p> <code>SAME_TAB</code>: Opens the target URL in the same browser tab.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CustomActionURLOperation',
    description: 'The URL operation that opens a link to another webpage.',
  },
)

export type CustomActionURLOperation = Static<typeof CustomActionURLOperationSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const SensitiveStringObjectSchema = Type.String({ ref: 'SensitiveStringObject' })

export type SensitiveStringObject = Static<typeof SensitiveStringObjectSchema>

export const StringDefaultValueListSchema = Type.Array(SensitiveStringObjectSchema, {
  ref: 'StringDefaultValueList',
  maxItems: 50000,
})

export type StringDefaultValueList = Static<typeof StringDefaultValueListSchema>

export const SensitiveLongObjectSchema = Type.Integer({ ref: 'SensitiveLongObject' })

export type SensitiveLongObject = Static<typeof SensitiveLongObjectSchema>

export const IntegerDefaultValueListSchema = Type.Array(SensitiveLongObjectSchema, {
  ref: 'IntegerDefaultValueList',
  maxItems: 50000,
})

export type IntegerDefaultValueList = Static<typeof IntegerDefaultValueListSchema>

export const SensitiveDoubleObjectSchema = Type.Number({ ref: 'SensitiveDoubleObject' })

export type SensitiveDoubleObject = Static<typeof SensitiveDoubleObjectSchema>

export const DecimalDefaultValueListSchema = Type.Array(SensitiveDoubleObjectSchema, {
  ref: 'DecimalDefaultValueList',
  maxItems: 50000,
})

export type DecimalDefaultValueList = Static<typeof DecimalDefaultValueListSchema>

export const DateTimeDefaultValueListSchema = Type.Array(SensitiveTimestampSchema, {
  ref: 'DateTimeDefaultValueList',
  maxItems: 50000,
})

export type DateTimeDefaultValueList = Static<typeof DateTimeDefaultValueListSchema>

export const CustomParameterValuesSchema = Type.Object(
  {
    StringValues: Type.Optional(
      Type.Intersect([
        StringDefaultValueListSchema,
        Type.Any({ description: 'A list of string-type parameter values.' }),
      ]),
    ),
    IntegerValues: Type.Optional(
      Type.Intersect([
        IntegerDefaultValueListSchema,
        Type.Any({ description: 'A list of integer-type parameter values.' }),
      ]),
    ),
    DecimalValues: Type.Optional(
      Type.Intersect([
        DecimalDefaultValueListSchema,
        Type.Any({ description: 'A list of decimal-type parameter values.' }),
      ]),
    ),
    DateTimeValues: Type.Optional(
      Type.Intersect([
        DateTimeDefaultValueListSchema,
        Type.Any({ description: 'A list of datetime-type parameter values.' }),
      ]),
    ),
  },
  {
    ref: 'CustomParameterValues',
    description:
      '<p>The customized parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type CustomParameterValues = Static<typeof CustomParameterValuesSchema>

export const CustomValuesConfigurationSchema = Type.Object(
  {
    IncludeNullValue: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Includes the null value in custom action parameter values.' }),
      ]),
    ),
    CustomValues: CustomParameterValuesSchema,
  },
  {
    ref: 'CustomValuesConfiguration',
    description:
      'The configuration of custom values for the destination parameter in <code>DestinationParameterValueConfiguration</code>.',
  },
)

export type CustomValuesConfiguration = Static<typeof CustomValuesConfigurationSchema>

export const SelectAllValueOptionsSchema = Type.Literal('ALL_VALUES', {
  ref: 'SelectAllValueOptions',
})

export type SelectAllValueOptions = Static<typeof SelectAllValueOptionsSchema>

export const DestinationParameterValueConfigurationSchema = Type.Object(
  {
    CustomValuesConfiguration: Type.Optional(
      Type.Intersect([
        CustomValuesConfigurationSchema,
        Type.Any({
          description:
            'The configuration of custom values for destination parameter in <code>DestinationParameterValueConfiguration</code>.',
        }),
      ]),
    ),
    SelectAllValueOptions: Type.Optional(
      Type.Intersect([
        SelectAllValueOptionsSchema,
        Type.Any({ description: 'The configuration that selects all options.' }),
      ]),
    ),
    SourceParameterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source parameter name of the destination parameter.' }),
      ]),
    ),
    SourceField: Type.Optional(
      Type.Intersect([
        FieldIdSchema,
        Type.Any({ description: 'The source field ID of the destination parameter.' }),
      ]),
    ),
  },
  {
    ref: 'DestinationParameterValueConfiguration',
    description:
      '<p>The configuration of destination parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type DestinationParameterValueConfiguration = Static<
  typeof DestinationParameterValueConfigurationSchema
>

export const SetParameterValueConfigurationSchema = Type.Object(
  {
    DestinationParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({
        description:
          'The destination parameter name of the <code>SetParameterValueConfiguration</code>.',
      }),
    ]),
    Value: DestinationParameterValueConfigurationSchema,
  },
  {
    ref: 'SetParameterValueConfiguration',
    description: 'The configuration of adding parameters in action.',
  },
)

export type SetParameterValueConfiguration = Static<typeof SetParameterValueConfigurationSchema>

export const SetParameterValueConfigurationListSchema = Type.Array(
  SetParameterValueConfigurationSchema,
  { ref: 'SetParameterValueConfigurationList', minItems: 1, maxItems: 200 },
)

export type SetParameterValueConfigurationList = Static<
  typeof SetParameterValueConfigurationListSchema
>

export const CustomActionSetParametersOperationSchema = Type.Object(
  {
    ParameterValueConfigurations: Type.Intersect([
      SetParameterValueConfigurationListSchema,
      Type.Any({ description: 'The parameter that determines the value configuration.' }),
    ]),
  },
  {
    ref: 'CustomActionSetParametersOperation',
    description: 'The set parameter operation that sets parameters in custom action.',
  },
)

export type CustomActionSetParametersOperation = Static<
  typeof CustomActionSetParametersOperationSchema
>

export const VisualCustomActionOperationSchema = Type.Object(
  {
    FilterOperation: Type.Optional(
      Type.Intersect([
        CustomActionFilterOperationSchema,
        Type.Any({
          description:
            'The filter operation that filters data included in a visual or in an entire sheet.',
        }),
      ]),
    ),
    NavigationOperation: Type.Optional(
      Type.Intersect([
        CustomActionNavigationOperationSchema,
        Type.Any({
          description:
            'The navigation operation that navigates between different sheets in the same analysis.',
        }),
      ]),
    ),
    URLOperation: Type.Optional(
      Type.Intersect([
        CustomActionURLOperationSchema,
        Type.Any({ description: 'The URL operation that opens a link to another webpage.' }),
      ]),
    ),
    SetParametersOperation: Type.Optional(
      Type.Intersect([
        CustomActionSetParametersOperationSchema,
        Type.Any({
          description: 'The set parameter operation that sets parameters in custom action.',
        }),
      ]),
    ),
  },
  {
    ref: 'VisualCustomActionOperation',
    description:
      '<p>The operation that is defined by the custom action.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type VisualCustomActionOperation = Static<typeof VisualCustomActionOperationSchema>

export const VisualCustomActionOperationListSchema = Type.Array(VisualCustomActionOperationSchema, {
  ref: 'VisualCustomActionOperationList',
  minItems: 1,
  maxItems: 2,
})

export type VisualCustomActionOperationList = Static<typeof VisualCustomActionOperationListSchema>

export const VisualCustomActionSchema = Type.Object(
  {
    CustomActionId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID of the <code>VisualCustomAction</code>.' }),
    ]),
    Name: Type.Intersect([
      VisualCustomActionNameSchema,
      Type.Any({ description: 'The name of the <code>VisualCustomAction</code>.' }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        WidgetStatusSchema,
        Type.Any({ description: 'The status of the <code>VisualCustomAction</code>.' }),
      ]),
    ),
    Trigger: Type.Intersect([
      VisualCustomActionTriggerSchema,
      Type.Any({
        description:
          '<p>The trigger of the <code>VisualCustomAction</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DATA_POINT_CLICK</code>: Initiates a custom action by a left pointer click on a data point.</p> </li> <li> <p> <code>DATA_POINT_MENU</code>: Initiates a custom action by right pointer click from the menu.</p> </li> </ul>',
      }),
    ]),
    ActionOperations: Type.Intersect([
      VisualCustomActionOperationListSchema,
      Type.Any({
        description:
          '<p>A list of <code>VisualCustomActionOperations</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
      }),
    ]),
  },
  { ref: 'VisualCustomAction', description: 'A custom action defined on a visual.' },
)

export type VisualCustomAction = Static<typeof VisualCustomActionSchema>

export const VisualCustomActionListSchema = Type.Array(VisualCustomActionSchema, {
  ref: 'VisualCustomActionList',
  maxItems: 10,
})

export type VisualCustomActionList = Static<typeof VisualCustomActionListSchema>

export const TableVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        TableConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    ConditionalFormatting: Type.Optional(
      Type.Intersect([
        TableConditionalFormattingSchema,
        Type.Any({
          description: 'The conditional formatting for a <code>PivotTableVisual</code>.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'TableVisual',
    description:
      '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type TableVisual = Static<typeof TableVisualSchema>

export const PivotTableDimensionListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'PivotTableDimensionList',
  maxItems: 40,
})

export type PivotTableDimensionList = Static<typeof PivotTableDimensionListSchema>

export const PivotMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'PivotMeasureFieldList',
  maxItems: 40,
})

export type PivotMeasureFieldList = Static<typeof PivotMeasureFieldListSchema>

export const PivotTableAggregatedFieldWellsSchema = Type.Object(
  {
    Rows: Type.Optional(
      Type.Intersect([
        PivotTableDimensionListSchema,
        Type.Any({
          description: 'The rows field well for a pivot table. Values are grouped by rows fields.',
        }),
      ]),
    ),
    Columns: Type.Optional(
      Type.Intersect([
        PivotTableDimensionListSchema,
        Type.Any({
          description:
            'The columns field well for a pivot table. Values are grouped by columns fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        PivotMeasureFieldListSchema,
        Type.Any({
          description:
            'The values field well for a pivot table. Values are aggregated based on rows and columns fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'PivotTableAggregatedFieldWells',
    description: 'The aggregated field well for the pivot table.',
  },
)

export type PivotTableAggregatedFieldWells = Static<typeof PivotTableAggregatedFieldWellsSchema>

export const PivotTableFieldWellsSchema = Type.Object(
  {
    PivotTableAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        PivotTableAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field well for the pivot table.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableFieldWells',
    description:
      '<p>The field wells for a pivot table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type PivotTableFieldWells = Static<typeof PivotTableFieldWellsSchema>

export const FieldValueSchema = Type.String({ ref: 'FieldValue', maxLength: 2048 })

export type FieldValue = Static<typeof FieldValueSchema>

export const DataPathValueSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID of the field that needs to be sorted.' }),
    ]),
    FieldValue: Type.Intersect([
      FieldValueSchema,
      Type.Any({ description: 'The actual value of the field that needs to be sorted.' }),
    ]),
  },
  { ref: 'DataPathValue', description: 'The data path that needs to be sorted.' },
)

export type DataPathValue = Static<typeof DataPathValueSchema>

export const DataPathValueListSchema = Type.Array(DataPathValueSchema, {
  ref: 'DataPathValueList',
  maxItems: 20,
})

export type DataPathValueList = Static<typeof DataPathValueListSchema>

export const DataPathSortSchema = Type.Object(
  {
    Direction: Type.Intersect([
      SortDirectionSchema,
      Type.Any({ description: 'Determines the sort direction.' }),
    ]),
    SortPaths: Type.Intersect([
      DataPathValueListSchema,
      Type.Any({ description: 'The list of data paths that need to be sorted.' }),
    ]),
  },
  { ref: 'DataPathSort', description: 'Allows data paths to be sorted by a specific data value.' },
)

export type DataPathSort = Static<typeof DataPathSortSchema>

export const PivotTableSortBySchema = Type.Object(
  {
    Field: Type.Optional(
      Type.Intersect([
        FieldSortSchema,
        Type.Any({
          description: 'The field sort (field id, direction) for the pivot table sort by options.',
        }),
      ]),
    ),
    Column: Type.Optional(
      Type.Intersect([
        ColumnSortSchema,
        Type.Any({
          description: 'The column sort (field id, direction) for the pivot table sort by options.',
        }),
      ]),
    ),
    DataPath: Type.Optional(
      Type.Intersect([
        DataPathSortSchema,
        Type.Any({
          description:
            'The data path sort (data path value, direction) for the pivot table sort by options.',
        }),
      ]),
    ),
  },
  { ref: 'PivotTableSortBy', description: 'The sort by field for the field sort options.' },
)

export type PivotTableSortBy = Static<typeof PivotTableSortBySchema>

export const PivotFieldSortOptionsSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID for the field sort options.' }),
    ]),
    SortBy: Type.Intersect([
      PivotTableSortBySchema,
      Type.Any({ description: 'The sort by field for the field sort options.' }),
    ]),
  },
  {
    ref: 'PivotFieldSortOptions',
    description: 'The field sort options for a pivot table sort configuration.',
  },
)

export type PivotFieldSortOptions = Static<typeof PivotFieldSortOptionsSchema>

export const PivotFieldSortOptionsListSchema = Type.Array(PivotFieldSortOptionsSchema, {
  ref: 'PivotFieldSortOptionsList',
  maxItems: 200,
})

export type PivotFieldSortOptionsList = Static<typeof PivotFieldSortOptionsListSchema>

export const PivotTableSortConfigurationSchema = Type.Object(
  {
    FieldSortOptions: Type.Optional(
      Type.Intersect([
        PivotFieldSortOptionsListSchema,
        Type.Any({ description: 'The field sort options for a pivot table sort configuration.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableSortConfiguration',
    description: 'The sort configuration for a <code>PivotTableVisual</code>.',
  },
)

export type PivotTableSortConfiguration = Static<typeof PivotTableSortConfigurationSchema>

export const PivotTableMetricPlacementSchema = Type.Union(
  [Type.Literal('ROW'), Type.Literal('COLUMN')],
  { ref: 'PivotTableMetricPlacement' },
)

export type PivotTableMetricPlacement = Static<typeof PivotTableMetricPlacementSchema>

export const PivotTableOptionsSchema = Type.Object(
  {
    MetricPlacement: Type.Optional(
      Type.Intersect([
        PivotTableMetricPlacementSchema,
        Type.Any({ description: 'The metric placement (row, column) options.' }),
      ]),
    ),
    SingleMetricVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the single metric options.' }),
      ]),
    ),
    ColumnNamesVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the column names.' }),
      ]),
    ),
    ToggleButtonsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the pivot table.' }),
      ]),
    ),
    ColumnHeaderStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The table cell style of the column header.' }),
      ]),
    ),
    RowHeaderStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The table cell style of the row headers.' }),
      ]),
    ),
    CellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The table cell style of cells.' }),
      ]),
    ),
    RowFieldNamesStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The table cell style of row field names.' }),
      ]),
    ),
    RowAlternateColorOptions: Type.Optional(
      Type.Intersect([
        RowAlternateColorOptionsSchema,
        Type.Any({
          description: 'The row alternate color options (widget status, row alternate colors).',
        }),
      ]),
    ),
    CollapsedRowDimensionsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            "The visibility setting of a pivot table's collapsed row dimension fields. If the value of this structure is <code>HIDDEN</code>, all collapsed columns in a pivot table are automatically hidden. The default value is <code>VISIBLE</code>.",
        }),
      ]),
    ),
  },
  { ref: 'PivotTableOptions', description: 'The table options for a pivot table visual.' },
)

export type PivotTableOptions = Static<typeof PivotTableOptionsSchema>

export const PivotTableSubtotalLevelSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('CUSTOM'), Type.Literal('LAST')],
  { ref: 'PivotTableSubtotalLevel' },
)

export type PivotTableSubtotalLevel = Static<typeof PivotTableSubtotalLevelSchema>

export const PivotTableFieldSubtotalOptionsSchema = Type.Object(
  {
    FieldId: Type.Optional(
      Type.Intersect([
        FieldIdSchema,
        Type.Any({ description: 'The field ID of the subtotal options.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableFieldSubtotalOptions',
    description: 'The optional configuration of subtotals cells.',
  },
)

export type PivotTableFieldSubtotalOptions = Static<typeof PivotTableFieldSubtotalOptionsSchema>

export const PivotTableFieldSubtotalOptionsListSchema = Type.Array(
  PivotTableFieldSubtotalOptionsSchema,
  { ref: 'PivotTableFieldSubtotalOptionsList', maxItems: 100 },
)

export type PivotTableFieldSubtotalOptionsList = Static<
  typeof PivotTableFieldSubtotalOptionsListSchema
>

export const SubtotalOptionsSchema = Type.Object(
  {
    TotalsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility configuration for the subtotal cells.' }),
      ]),
    ),
    CustomLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom label string for the subtotal cells.' }),
      ]),
    ),
    FieldLevel: Type.Optional(
      Type.Intersect([
        PivotTableSubtotalLevelSchema,
        Type.Any({ description: 'The field level (all, custom, last) for the subtotal cells.' }),
      ]),
    ),
    FieldLevelOptions: Type.Optional(
      Type.Intersect([
        PivotTableFieldSubtotalOptionsListSchema,
        Type.Any({ description: 'The optional configuration of subtotal cells.' }),
      ]),
    ),
    TotalCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The cell styling options for the subtotal cells.' }),
      ]),
    ),
    ValueCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The cell styling options for the subtotals of value cells.' }),
      ]),
    ),
    MetricHeaderCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The cell styling options for the subtotals of header cells.' }),
      ]),
    ),
  },
  { ref: 'SubtotalOptions', description: 'The subtotal options.' },
)

export type SubtotalOptions = Static<typeof SubtotalOptionsSchema>

export const PivotTotalOptionsSchema = Type.Object(
  {
    TotalsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility configuration for the total cells.' }),
      ]),
    ),
    Placement: Type.Optional(
      Type.Intersect([
        TableTotalsPlacementSchema,
        Type.Any({ description: 'The placement (start, end) for the total cells.' }),
      ]),
    ),
    ScrollStatus: Type.Optional(
      Type.Intersect([
        TableTotalsScrollStatusSchema,
        Type.Any({ description: 'The scroll status (pinned, scrolled) for the total cells.' }),
      ]),
    ),
    CustomLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom label string for the total cells.' }),
      ]),
    ),
    TotalCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The cell styling options for the total cells.' }),
      ]),
    ),
    ValueCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The cell styling options for the totals of value cells.' }),
      ]),
    ),
    MetricHeaderCellStyle: Type.Optional(
      Type.Intersect([
        TableCellStyleSchema,
        Type.Any({ description: 'The cell styling options for the total of header cells.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTotalOptions',
    description: 'The optional configuration of totals cells in a <code>PivotTableVisual</code>.',
  },
)

export type PivotTotalOptions = Static<typeof PivotTotalOptionsSchema>

export const PivotTableTotalOptionsSchema = Type.Object(
  {
    RowSubtotalOptions: Type.Optional(
      Type.Intersect([
        SubtotalOptionsSchema,
        Type.Any({ description: 'The row subtotal options.' }),
      ]),
    ),
    ColumnSubtotalOptions: Type.Optional(
      Type.Intersect([
        SubtotalOptionsSchema,
        Type.Any({ description: 'The column subtotal options.' }),
      ]),
    ),
    RowTotalOptions: Type.Optional(
      Type.Intersect([
        PivotTotalOptionsSchema,
        Type.Any({ description: 'The row total options.' }),
      ]),
    ),
    ColumnTotalOptions: Type.Optional(
      Type.Intersect([
        PivotTotalOptionsSchema,
        Type.Any({ description: 'The column total options.' }),
      ]),
    ),
  },
  { ref: 'PivotTableTotalOptions', description: 'The total options for a pivot table visual.' },
)

export type PivotTableTotalOptions = Static<typeof PivotTableTotalOptionsSchema>

export const PivotTableFieldOptionSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID of the pivot table field.' }),
    ]),
    CustomLabel: Type.Optional(
      Type.Intersect([
        CustomLabelSchema,
        Type.Any({ description: 'The custom label of the pivot table field.' }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the pivot table field.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableFieldOption',
    description: 'The selected field options for the pivot table field options.',
  },
)

export type PivotTableFieldOption = Static<typeof PivotTableFieldOptionSchema>

export const PivotTableFieldOptionListSchema = Type.Array(PivotTableFieldOptionSchema, {
  ref: 'PivotTableFieldOptionList',
  maxItems: 100,
})

export type PivotTableFieldOptionList = Static<typeof PivotTableFieldOptionListSchema>

export const PivotTableDataPathOptionSchema = Type.Object(
  {
    DataPathList: Type.Intersect([
      DataPathValueListSchema,
      Type.Any({ description: 'The list of data path values for the data path options.' }),
    ]),
    Width: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({ description: 'The width of the data path option.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableDataPathOption',
    description: 'The data path options for the pivot table field options.',
  },
)

export type PivotTableDataPathOption = Static<typeof PivotTableDataPathOptionSchema>

export const PivotTableDataPathOptionListSchema = Type.Array(PivotTableDataPathOptionSchema, {
  ref: 'PivotTableDataPathOptionList',
  maxItems: 100,
})

export type PivotTableDataPathOptionList = Static<typeof PivotTableDataPathOptionListSchema>

export const PivotTableFieldOptionsSchema = Type.Object(
  {
    SelectedFieldOptions: Type.Optional(
      Type.Intersect([
        PivotTableFieldOptionListSchema,
        Type.Any({ description: 'The selected field options for the pivot table field options.' }),
      ]),
    ),
    DataPathOptions: Type.Optional(
      Type.Intersect([
        PivotTableDataPathOptionListSchema,
        Type.Any({ description: 'The data path options for the pivot table field options.' }),
      ]),
    ),
  },
  { ref: 'PivotTableFieldOptions', description: 'The field options for a pivot table visual.' },
)

export type PivotTableFieldOptions = Static<typeof PivotTableFieldOptionsSchema>

export const PivotTablePaginatedReportOptionsSchema = Type.Object(
  {
    VerticalOverflowVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the printing table overflow across pages.' }),
      ]),
    ),
    OverflowColumnHeaderVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the repeating header rows on each page.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTablePaginatedReportOptions',
    description: 'The paginated report options for a pivot table visual.',
  },
)

export type PivotTablePaginatedReportOptions = Static<typeof PivotTablePaginatedReportOptionsSchema>

export const PivotTableConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        PivotTableFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        PivotTableSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration for a <code>PivotTableVisual</code>.' }),
      ]),
    ),
    TableOptions: Type.Optional(
      Type.Intersect([
        PivotTableOptionsSchema,
        Type.Any({ description: 'The table options for a pivot table visual.' }),
      ]),
    ),
    TotalOptions: Type.Optional(
      Type.Intersect([
        PivotTableTotalOptionsSchema,
        Type.Any({ description: 'The total options for a pivot table visual.' }),
      ]),
    ),
    FieldOptions: Type.Optional(
      Type.Intersect([
        PivotTableFieldOptionsSchema,
        Type.Any({ description: 'The field options for a pivot table visual.' }),
      ]),
    ),
    PaginatedReportOptions: Type.Optional(
      Type.Intersect([
        PivotTablePaginatedReportOptionsSchema,
        Type.Any({ description: 'The paginated report options for a pivot table visual.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableConfiguration',
    description: 'The configuration for a <code>PivotTableVisual</code>.',
  },
)

export type PivotTableConfiguration = Static<typeof PivotTableConfigurationSchema>

export const PivotTableConditionalFormattingScopeRoleSchema = Type.Union(
  [Type.Literal('FIELD'), Type.Literal('FIELD_TOTAL'), Type.Literal('GRAND_TOTAL')],
  { ref: 'PivotTableConditionalFormattingScopeRole' },
)

export type PivotTableConditionalFormattingScopeRole = Static<
  typeof PivotTableConditionalFormattingScopeRoleSchema
>

export const PivotTableConditionalFormattingScopeSchema = Type.Object(
  {
    Role: Type.Optional(
      Type.Intersect([
        PivotTableConditionalFormattingScopeRoleSchema,
        Type.Any({
          description:
            'The role (field, field total, grand total) of the cell for conditional formatting.',
        }),
      ]),
    ),
  },
  {
    ref: 'PivotTableConditionalFormattingScope',
    description: 'The scope of the cell for conditional formatting.',
  },
)

export type PivotTableConditionalFormattingScope = Static<
  typeof PivotTableConditionalFormattingScopeSchema
>

export const PivotTableCellConditionalFormattingSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID of the cell for conditional formatting.' }),
    ]),
    TextFormat: Type.Optional(
      Type.Intersect([
        TextConditionalFormatSchema,
        Type.Any({ description: 'The text format of the cell for conditional formatting.' }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        PivotTableConditionalFormattingScopeSchema,
        Type.Any({ description: 'The scope of the cell for conditional formatting.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableCellConditionalFormatting',
    description: 'The cell conditional formatting option for a pivot table.',
  },
)

export type PivotTableCellConditionalFormatting = Static<
  typeof PivotTableCellConditionalFormattingSchema
>

export const PivotTableConditionalFormattingOptionSchema = Type.Object(
  {
    Cell: Type.Optional(
      Type.Intersect([
        PivotTableCellConditionalFormattingSchema,
        Type.Any({ description: 'The cell conditional formatting option for a pivot table.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableConditionalFormattingOption',
    description: 'Conditional formatting options for a <code>PivotTableVisual</code>.',
  },
)

export type PivotTableConditionalFormattingOption = Static<
  typeof PivotTableConditionalFormattingOptionSchema
>

export const PivotTableConditionalFormattingOptionListSchema = Type.Array(
  PivotTableConditionalFormattingOptionSchema,
  { ref: 'PivotTableConditionalFormattingOptionList', maxItems: 100 },
)

export type PivotTableConditionalFormattingOptionList = Static<
  typeof PivotTableConditionalFormattingOptionListSchema
>

export const PivotTableConditionalFormattingSchema = Type.Object(
  {
    ConditionalFormattingOptions: Type.Optional(
      Type.Intersect([
        PivotTableConditionalFormattingOptionListSchema,
        Type.Any({
          description: 'Conditional formatting options for a <code>PivotTableVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PivotTableConditionalFormatting',
    description: 'The conditional formatting for a <code>PivotTableVisual</code>.',
  },
)

export type PivotTableConditionalFormatting = Static<typeof PivotTableConditionalFormattingSchema>

export const PivotTableVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        PivotTableConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    ConditionalFormatting: Type.Optional(
      Type.Intersect([
        PivotTableConditionalFormattingSchema,
        Type.Any({
          description: 'The conditional formatting for a <code>PivotTableVisual</code>.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'PivotTableVisual',
    description:
      '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type PivotTableVisual = Static<typeof PivotTableVisualSchema>

export const SmallMultiplesDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'SmallMultiplesDimensionFieldList',
  maxItems: 1,
})

export type SmallMultiplesDimensionFieldList = Static<typeof SmallMultiplesDimensionFieldListSchema>

export const BarChartAggregatedFieldWellsSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The category (y-axis) field well of a bar chart.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description: 'The value field wells of a bar chart. Values are aggregated by category.',
        }),
      ]),
    ),
    Colors: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The color (group/color) field well of a bar chart.' }),
      ]),
    ),
    SmallMultiples: Type.Optional(
      Type.Intersect([
        SmallMultiplesDimensionFieldListSchema,
        Type.Any({ description: 'The small multiples field well of a bar chart.' }),
      ]),
    ),
  },
  {
    ref: 'BarChartAggregatedFieldWells',
    description: 'The aggregated field wells of a bar chart.',
  },
)

export type BarChartAggregatedFieldWells = Static<typeof BarChartAggregatedFieldWellsSchema>

export const BarChartFieldWellsSchema = Type.Object(
  {
    BarChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        BarChartAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field wells of a bar chart.' }),
      ]),
    ),
  },
  {
    ref: 'BarChartFieldWells',
    description:
      '<p>The field wells of a <code>BarChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type BarChartFieldWells = Static<typeof BarChartFieldWellsSchema>

export const FieldSortOptionsListSchema = Type.Array(FieldSortOptionsSchema, {
  ref: 'FieldSortOptionsList',
  maxItems: 100,
})

export type FieldSortOptionsList = Static<typeof FieldSortOptionsListSchema>

export const OtherCategoriesSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  { ref: 'OtherCategories' },
)

export type OtherCategories = Static<typeof OtherCategoriesSchema>

export const ItemsLimitConfigurationSchema = Type.Object(
  {
    ItemsLimit: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The limit on how many items of a field are showed in the chart. For example, the number of slices that are displayed in a pie chart.',
        }),
      ]),
    ),
    OtherCategories: Type.Optional(
      Type.Intersect([
        OtherCategoriesSchema,
        Type.Any({
          description:
            '<p>The <code>Show other</code> of an axis in the chart. Choose one of the following options:</p> <ul> <li> <p> <code>INCLUDE</code> </p> </li> <li> <p> <code>EXCLUDE</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ItemsLimitConfiguration',
    description: 'The limit configuration of the visual display for an axis.',
  },
)

export type ItemsLimitConfiguration = Static<typeof ItemsLimitConfigurationSchema>

export const BarChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of category fields.' }),
      ]),
    ),
    CategoryItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of categories displayed in a bar chart.',
        }),
      ]),
    ),
    ColorSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of color fields in a bar chart.' }),
      ]),
    ),
    ColorItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({ description: 'The limit on the number of values displayed in a bar chart.' }),
      ]),
    ),
    SmallMultiplesSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the small multiples field.' }),
      ]),
    ),
    SmallMultiplesLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of small multiples panels that are displayed.',
        }),
      ]),
    ),
  },
  { ref: 'BarChartSortConfiguration', description: 'sort-configuration-description' },
)

export type BarChartSortConfiguration = Static<typeof BarChartSortConfigurationSchema>

export const BarChartOrientationSchema = Type.Union(
  [Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')],
  { ref: 'BarChartOrientation' },
)

export type BarChartOrientation = Static<typeof BarChartOrientationSchema>

export const BarsArrangementSchema = Type.Union(
  [Type.Literal('CLUSTERED'), Type.Literal('STACKED'), Type.Literal('STACKED_PERCENT')],
  { ref: 'BarsArrangement' },
)

export type BarsArrangement = Static<typeof BarsArrangementSchema>

export const DataPathColorSchema = Type.Object(
  {
    Element: Type.Intersect([
      DataPathValueSchema,
      Type.Any({ description: 'The element that the color needs to be applied to.' }),
    ]),
    Color: Type.Intersect([
      HexColorSchema,
      Type.Any({ description: 'The color that needs to be applied to the element.' }),
    ]),
    TimeGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description: 'The time granularity of the field that the color needs to be applied to.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataPathColor',
    description: 'The color map that determines the color options for a particular element.',
  },
)

export type DataPathColor = Static<typeof DataPathColorSchema>

export const DataPathColorListSchema = Type.Array(DataPathColorSchema, {
  ref: 'DataPathColorList',
  maxItems: 5000,
})

export type DataPathColorList = Static<typeof DataPathColorListSchema>

export const VisualPaletteSchema = Type.Object(
  {
    ChartColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The chart color options for the visual palette.' }),
      ]),
    ),
    ColorMap: Type.Optional(
      Type.Intersect([
        DataPathColorListSchema,
        Type.Any({ description: 'The color map options for the visual palette.' }),
      ]),
    ),
  },
  { ref: 'VisualPalette', description: 'The visual display options for the visual palette.' },
)

export type VisualPalette = Static<typeof VisualPaletteSchema>

export const VisiblePanelRowsSchema = Type.Integer({
  ref: 'VisiblePanelRows',
  minimum: 1,
  maximum: 10,
})

export type VisiblePanelRows = Static<typeof VisiblePanelRowsSchema>

export const VisiblePanelColumnsSchema = Type.Integer({
  ref: 'VisiblePanelColumns',
  minimum: 1,
  maximum: 10,
})

export type VisiblePanelColumns = Static<typeof VisiblePanelColumnsSchema>

export const PanelTitleOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not panel titles are displayed.' }),
      ]),
    ),
    FontConfiguration: Type.Optional(FontConfigurationSchema),
    HorizontalTextAlignment: Type.Optional(
      Type.Intersect([
        HorizontalTextAlignmentSchema,
        Type.Any({
          description: 'Sets the horizontal text alignment of the title within each panel.',
        }),
      ]),
    ),
  },
  {
    ref: 'PanelTitleOptions',
    description: 'The options that determine the title styles for each small multiples panel.',
  },
)

export type PanelTitleOptions = Static<typeof PanelTitleOptionsSchema>

export const PanelBorderStyleSchema = Type.Union(
  [Type.Literal('SOLID'), Type.Literal('DASHED'), Type.Literal('DOTTED')],
  { ref: 'PanelBorderStyle' },
)

export type PanelBorderStyle = Static<typeof PanelBorderStyleSchema>

export const HexColorWithTransparencySchema = Type.String({
  ref: 'HexColorWithTransparency',
  pattern: '^#[A-F0-9]{6}(?:[A-F0-9]{2})?$',
})

export type HexColorWithTransparency = Static<typeof HexColorWithTransparencySchema>

export const PanelConfigurationSchema = Type.Object(
  {
    Title: Type.Optional(
      Type.Intersect([
        PanelTitleOptionsSchema,
        Type.Any({
          description: 'Configures the title display within each small multiples panel.',
        }),
      ]),
    ),
    BorderVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not each panel displays a border.' }),
      ]),
    ),
    BorderThickness: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({ description: 'Sets the line thickness of panel borders.' }),
      ]),
    ),
    BorderStyle: Type.Optional(
      Type.Intersect([
        PanelBorderStyleSchema,
        Type.Any({ description: 'Sets the line style of panel borders.' }),
      ]),
    ),
    BorderColor: Type.Optional(
      Type.Intersect([
        HexColorWithTransparencySchema,
        Type.Any({ description: 'Sets the line color of panel borders.' }),
      ]),
    ),
    GutterVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            'Determines whether or not negative space between sibling panels is rendered.',
        }),
      ]),
    ),
    GutterSpacing: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({
          description: 'Sets the total amount of negative space to display between sibling panels.',
        }),
      ]),
    ),
    BackgroundVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            'Determines whether or not a background for each small multiples panel is rendered.',
        }),
      ]),
    ),
    BackgroundColor: Type.Optional(
      Type.Intersect([
        HexColorWithTransparencySchema,
        Type.Any({ description: 'Sets the background color for each panel.' }),
      ]),
    ),
  },
  {
    ref: 'PanelConfiguration',
    description:
      'A collection of options that configure how each panel displays in a small multiples chart.',
  },
)

export type PanelConfiguration = Static<typeof PanelConfigurationSchema>

export const SmallMultiplesOptionsSchema = Type.Object(
  {
    MaxVisibleRows: Type.Optional(
      Type.Intersect([
        VisiblePanelRowsSchema,
        Type.Any({
          description:
            '<p>Sets the maximum number of visible rows to display in the grid of small multiples panels.</p> <p>The default value is <code>Auto</code>, which automatically adjusts the rows in the grid to fit the overall layout and size of the given chart.</p>',
        }),
      ]),
    ),
    MaxVisibleColumns: Type.Optional(
      Type.Intersect([
        VisiblePanelColumnsSchema,
        Type.Any({
          description:
            '<p>Sets the maximum number of visible columns to display in the grid of small multiples panels.</p> <p>The default is <code>Auto</code>, which automatically adjusts the columns in the grid to fit the overall layout and size of the given chart.</p>',
        }),
      ]),
    ),
    PanelConfiguration: Type.Optional(
      Type.Intersect([
        PanelConfigurationSchema,
        Type.Any({ description: 'Configures the display options for each small multiples panel.' }),
      ]),
    ),
  },
  {
    ref: 'SmallMultiplesOptions',
    description:
      "Options that determine the layout and display options of a chart's small multiples.",
  },
)

export type SmallMultiplesOptions = Static<typeof SmallMultiplesOptionsSchema>

export const AxisTickLabelOptionsSchema = Type.Object(
  {
    LabelOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({ description: 'Determines whether or not the axis ticks are visible.' }),
      ]),
    ),
    RotationAngle: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The rotation angle of the axis tick labels.' }),
      ]),
    ),
  },
  { ref: 'AxisTickLabelOptions', description: 'The tick label options of an axis.' },
)

export type AxisTickLabelOptions = Static<typeof AxisTickLabelOptionsSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const AxisLinearScaleSchema = Type.Object(
  {
    StepCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The step count setup of a linear axis.' }),
      ]),
    ),
    StepSize: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The step size setup of a linear axis.' }),
      ]),
    ),
  },
  {
    ref: 'AxisLinearScale',
    description:
      '<p>The liner axis scale setup.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type AxisLinearScale = Static<typeof AxisLinearScaleSchema>

export const AxisLogarithmicScaleSchema = Type.Object(
  {
    Base: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The base setup of a logarithmic axis scale.' }),
      ]),
    ),
  },
  { ref: 'AxisLogarithmicScale', description: 'The logarithmic axis scale setup.' },
)

export type AxisLogarithmicScale = Static<typeof AxisLogarithmicScaleSchema>

export const AxisScaleSchema = Type.Object(
  {
    Linear: Type.Optional(
      Type.Intersect([
        AxisLinearScaleSchema,
        Type.Any({ description: 'The linear axis scale setup.' }),
      ]),
    ),
    Logarithmic: Type.Optional(
      Type.Intersect([
        AxisLogarithmicScaleSchema,
        Type.Any({ description: 'The logarithmic axis scale setup.' }),
      ]),
    ),
  },
  {
    ref: 'AxisScale',
    description:
      '<p>The scale setup options for a numeric axis display.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type AxisScale = Static<typeof AxisScaleSchema>

export const AxisDisplayMinMaxRangeSchema = Type.Object(
  {
    Minimum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The minimum setup for an axis display range.' }),
      ]),
    ),
    Maximum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The maximum setup for an axis display range.' }),
      ]),
    ),
  },
  {
    ref: 'AxisDisplayMinMaxRange',
    description: 'The minimum and maximum setup for an axis display range.',
  },
)

export type AxisDisplayMinMaxRange = Static<typeof AxisDisplayMinMaxRangeSchema>

export const AxisDisplayDataDrivenRangeSchema = Type.Object(
  {},
  {
    ref: 'AxisDisplayDataDrivenRange',
    description: 'The options that are saved for future extension.',
  },
)

export type AxisDisplayDataDrivenRange = Static<typeof AxisDisplayDataDrivenRangeSchema>

export const AxisDisplayRangeSchema = Type.Object(
  {
    MinMax: Type.Optional(
      Type.Intersect([
        AxisDisplayMinMaxRangeSchema,
        Type.Any({ description: 'The minimum and maximum setup of an axis display range.' }),
      ]),
    ),
    DataDriven: Type.Optional(
      Type.Intersect([
        AxisDisplayDataDrivenRangeSchema,
        Type.Any({ description: 'The data-driven setup of an axis display range.' }),
      ]),
    ),
  },
  {
    ref: 'AxisDisplayRange',
    description:
      '<p>The range setup of a numeric axis display range.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type AxisDisplayRange = Static<typeof AxisDisplayRangeSchema>

export const NumericAxisOptionsSchema = Type.Object(
  {
    Scale: Type.Optional(
      Type.Intersect([
        AxisScaleSchema,
        Type.Any({ description: 'The scale setup of a numeric axis.' }),
      ]),
    ),
    Range: Type.Optional(
      Type.Intersect([
        AxisDisplayRangeSchema,
        Type.Any({ description: 'The range setup of a numeric axis.' }),
      ]),
    ),
  },
  { ref: 'NumericAxisOptions', description: 'The options for an axis with a numeric field.' },
)

export type NumericAxisOptions = Static<typeof NumericAxisOptionsSchema>

export const DateAxisOptionsSchema = Type.Object(
  {
    MissingDateVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not missing dates are displayed.' }),
      ]),
    ),
  },
  {
    ref: 'DateAxisOptions',
    description: 'The options that determine how a date axis is displayed.',
  },
)

export type DateAxisOptions = Static<typeof DateAxisOptionsSchema>

export const AxisDataOptionsSchema = Type.Object(
  {
    NumericAxisOptions: Type.Optional(
      Type.Intersect([
        NumericAxisOptionsSchema,
        Type.Any({ description: 'The options for an axis with a numeric field.' }),
      ]),
    ),
    DateAxisOptions: Type.Optional(
      Type.Intersect([
        DateAxisOptionsSchema,
        Type.Any({ description: 'The options for an axis with a date field.' }),
      ]),
    ),
  },
  {
    ref: 'AxisDataOptions',
    description:
      '<p>The data options for an axis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type AxisDataOptions = Static<typeof AxisDataOptionsSchema>

export const PercentNumberSchema = Type.Number({ ref: 'PercentNumber', minimum: 0, maximum: 100 })

export type PercentNumber = Static<typeof PercentNumberSchema>

export const PercentVisibleRangeSchema = Type.Object(
  {
    From: Type.Optional(
      Type.Intersect([
        PercentNumberSchema,
        Type.Any({ description: 'The lower bound of the range.' }),
      ]),
    ),
    To: Type.Optional(
      Type.Intersect([
        PercentNumberSchema,
        Type.Any({ description: 'The top bound of the range.' }),
      ]),
    ),
  },
  { ref: 'PercentVisibleRange', description: 'The percent range in the visible range.' },
)

export type PercentVisibleRange = Static<typeof PercentVisibleRangeSchema>

export const VisibleRangeOptionsSchema = Type.Object(
  {
    PercentRange: Type.Optional(
      Type.Intersect([
        PercentVisibleRangeSchema,
        Type.Any({ description: 'The percent range in the visible range.' }),
      ]),
    ),
  },
  { ref: 'VisibleRangeOptions', description: 'The range options for the data zoom scroll bar.' },
)

export type VisibleRangeOptions = Static<typeof VisibleRangeOptionsSchema>

export const ScrollBarOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the data zoom scroll bar.' }),
      ]),
    ),
    VisibleRange: Type.Optional(
      Type.Intersect([
        VisibleRangeOptionsSchema,
        Type.Any({ description: 'The visibility range for the data zoom scroll bar.' }),
      ]),
    ),
  },
  {
    ref: 'ScrollBarOptions',
    description: 'The visual display options for a data zoom scroll bar.',
  },
)

export type ScrollBarOptions = Static<typeof ScrollBarOptionsSchema>

export const AxisDisplayOptionsSchema = Type.Object(
  {
    TickLabelOptions: Type.Optional(
      Type.Intersect([
        AxisTickLabelOptionsSchema,
        Type.Any({ description: 'The tick label options of an axis.' }),
      ]),
    ),
    AxisLineVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not the axis line is visible.' }),
      ]),
    ),
    GridLineVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not the grid line is visible.' }),
      ]),
    ),
    DataOptions: Type.Optional(
      Type.Intersect([
        AxisDataOptionsSchema,
        Type.Any({ description: 'The data options for an axis.' }),
      ]),
    ),
    ScrollbarOptions: Type.Optional(
      Type.Intersect([
        ScrollBarOptionsSchema,
        Type.Any({ description: 'The scroll bar options for an axis.' }),
      ]),
    ),
    AxisOffset: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({
          description:
            "The offset value that determines the starting placement of the axis within a visual's bounds.",
        }),
      ]),
    ),
  },
  { ref: 'AxisDisplayOptions', description: 'The display options for the axis label.' },
)

export type AxisDisplayOptions = Static<typeof AxisDisplayOptionsSchema>

export const AxisLabelReferenceOptionsSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field that the axis label is targeted to.' }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the axis label is targeted to.' }),
    ]),
  },
  {
    ref: 'AxisLabelReferenceOptions',
    description: 'The reference that specifies where the axis label is applied to.',
  },
)

export type AxisLabelReferenceOptions = Static<typeof AxisLabelReferenceOptionsSchema>

export const AxisLabelOptionsSchema = Type.Object(
  {
    FontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({ description: 'The font configuration of the axis label.' }),
      ]),
    ),
    CustomLabel: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text for the axis label.' })]),
    ),
    ApplyTo: Type.Optional(
      Type.Intersect([
        AxisLabelReferenceOptionsSchema,
        Type.Any({ description: 'The options that indicate which field the label belongs to.' }),
      ]),
    ),
  },
  {
    ref: 'AxisLabelOptions',
    description:
      'The label options for a chart axis. You must specify the field that the label is targeted to.',
  },
)

export type AxisLabelOptions = Static<typeof AxisLabelOptionsSchema>

export const AxisLabelOptionsListSchema = Type.Array(AxisLabelOptionsSchema, {
  ref: 'AxisLabelOptionsList',
  maxItems: 100,
})

export type AxisLabelOptionsList = Static<typeof AxisLabelOptionsListSchema>

export const ChartAxisLabelOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            '<p>The visibility of an axis label on a chart. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code>: Shows the axis.</p> </li> <li> <p> <code>HIDDEN</code>: Hides the axis.</p> </li> </ul>',
        }),
      ]),
    ),
    SortIconVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description: "The visibility configuration of the sort icon on a chart's axis label.",
        }),
      ]),
    ),
    AxisLabelOptions: Type.Optional(
      Type.Intersect([
        AxisLabelOptionsListSchema,
        Type.Any({ description: 'The label options for a chart axis.' }),
      ]),
    ),
  },
  { ref: 'ChartAxisLabelOptions', description: 'The label options for an axis on a chart.' },
)

export type ChartAxisLabelOptions = Static<typeof ChartAxisLabelOptionsSchema>

export const LegendPositionSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('RIGHT'), Type.Literal('BOTTOM'), Type.Literal('TOP')],
  { ref: 'LegendPosition' },
)

export type LegendPosition = Static<typeof LegendPositionSchema>

export const LegendOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not the legend is visible.' }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({ description: 'The custom title for the legend.' }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        LegendPositionSchema,
        Type.Any({
          description:
            '<p>The positions for the legend. Choose one of the following options:</p> <ul> <li> <p> <code>AUTO</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> <li> <p> <code>BOTTOM</code> </p> </li> <li> <p> <code>LEFT</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({
          description:
            'The width of the legend. If this value is omitted, a default width is used when rendering.',
        }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({
          description:
            'The height of the legend. If this value is omitted, a default height is used when rendering.',
        }),
      ]),
    ),
  },
  { ref: 'LegendOptions', description: 'The options for the legend setup of a visual.' },
)

export type LegendOptions = Static<typeof LegendOptionsSchema>

export const FieldLabelTypeSchema = Type.Object(
  {
    FieldId: Type.Optional(
      Type.Intersect([
        FieldIdSchema,
        Type.Any({ description: 'Indicates the field that is targeted by the field label.' }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the field label.' }),
      ]),
    ),
  },
  { ref: 'FieldLabelType', description: 'The field label type.' },
)

export type FieldLabelType = Static<typeof FieldLabelTypeSchema>

export const DataPathLabelTypeSchema = Type.Object(
  {
    FieldId: Type.Optional(
      Type.Intersect([
        FieldIdSchema,
        Type.Any({
          description: 'The field ID of the field that the data label needs to be applied to.',
        }),
      ]),
    ),
    FieldValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({ description: 'The actual value of the field that is labeled.' }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the data label.' }),
      ]),
    ),
  },
  {
    ref: 'DataPathLabelType',
    description: 'The option that specifies individual data values for labels.',
  },
)

export type DataPathLabelType = Static<typeof DataPathLabelTypeSchema>

export const RangeEndsLabelTypeSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the range ends label.' }),
      ]),
    ),
  },
  { ref: 'RangeEndsLabelType', description: 'The range ends label type of a data path label.' },
)

export type RangeEndsLabelType = Static<typeof RangeEndsLabelTypeSchema>

export const MinimumLabelTypeSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the minimum label.' }),
      ]),
    ),
  },
  { ref: 'MinimumLabelType', description: 'The minimum label of a data path label.' },
)

export type MinimumLabelType = Static<typeof MinimumLabelTypeSchema>

export const MaximumLabelTypeSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the maximum label.' }),
      ]),
    ),
  },
  { ref: 'MaximumLabelType', description: 'The maximum label of a data path label.' },
)

export type MaximumLabelType = Static<typeof MaximumLabelTypeSchema>

export const DataLabelTypeSchema = Type.Object(
  {
    FieldLabelType: Type.Optional(
      Type.Intersect([
        FieldLabelTypeSchema,
        Type.Any({ description: 'Determines the label configuration for the entire field.' }),
      ]),
    ),
    DataPathLabelType: Type.Optional(
      Type.Intersect([
        DataPathLabelTypeSchema,
        Type.Any({ description: 'The option that specifies individual data values for labels.' }),
      ]),
    ),
    RangeEndsLabelType: Type.Optional(
      Type.Intersect([
        RangeEndsLabelTypeSchema,
        Type.Any({
          description: 'Determines the label configuration for range end value in a visual.',
        }),
      ]),
    ),
    MinimumLabelType: Type.Optional(
      Type.Intersect([
        MinimumLabelTypeSchema,
        Type.Any({
          description: 'Determines the label configuration for the minimum value in a visual.',
        }),
      ]),
    ),
    MaximumLabelType: Type.Optional(
      Type.Intersect([
        MaximumLabelTypeSchema,
        Type.Any({
          description: 'Determines the label configuration for the maximum value in a visual.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataLabelType',
    description:
      '<p>The option that determines the data label type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type DataLabelType = Static<typeof DataLabelTypeSchema>

export const DataLabelTypesSchema = Type.Array(DataLabelTypeSchema, {
  ref: 'DataLabelTypes',
  maxItems: 100,
})

export type DataLabelTypes = Static<typeof DataLabelTypesSchema>

export const DataLabelPositionSchema = Type.Union(
  [
    Type.Literal('INSIDE'),
    Type.Literal('OUTSIDE'),
    Type.Literal('LEFT'),
    Type.Literal('TOP'),
    Type.Literal('BOTTOM'),
    Type.Literal('RIGHT'),
  ],
  { ref: 'DataLabelPosition' },
)

export type DataLabelPosition = Static<typeof DataLabelPositionSchema>

export const DataLabelContentSchema = Type.Union(
  [Type.Literal('VALUE'), Type.Literal('PERCENT'), Type.Literal('VALUE_AND_PERCENT')],
  { ref: 'DataLabelContent' },
)

export type DataLabelContent = Static<typeof DataLabelContentSchema>

export const DataLabelOverlapSchema = Type.Union(
  [Type.Literal('DISABLE_OVERLAP'), Type.Literal('ENABLE_OVERLAP')],
  { ref: 'DataLabelOverlap' },
)

export type DataLabelOverlap = Static<typeof DataLabelOverlapSchema>

export const DataLabelOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the data labels.' }),
      ]),
    ),
    CategoryLabelVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the category field labels.' }),
      ]),
    ),
    MeasureLabelVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the measure field labels.' }),
      ]),
    ),
    DataLabelTypes: Type.Optional(
      Type.Intersect([
        DataLabelTypesSchema,
        Type.Any({ description: 'The option that determines the data label type.' }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        DataLabelPositionSchema,
        Type.Any({ description: 'Determines the position of the data labels.' }),
      ]),
    ),
    LabelContent: Type.Optional(
      Type.Intersect([
        DataLabelContentSchema,
        Type.Any({ description: 'Determines the content of the data labels.' }),
      ]),
    ),
    LabelFontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({ description: 'Determines the font configuration of the data labels.' }),
      ]),
    ),
    LabelColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'Determines the color of the data labels.' }),
      ]),
    ),
    Overlap: Type.Optional(
      Type.Intersect([
        DataLabelOverlapSchema,
        Type.Any({
          description: 'Determines whether overlap is enabled or disabled for the data labels.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataLabelOptions',
    description: 'The options that determine the presentation of the data labels.',
  },
)

export type DataLabelOptions = Static<typeof DataLabelOptionsSchema>

export const SelectedTooltipTypeSchema = Type.Union(
  [Type.Literal('BASIC'), Type.Literal('DETAILED')],
  { ref: 'SelectedTooltipType' },
)

export type SelectedTooltipType = Static<typeof SelectedTooltipTypeSchema>

export const TooltipTitleTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PRIMARY_VALUE')],
  { ref: 'TooltipTitleType' },
)

export type TooltipTitleType = Static<typeof TooltipTitleTypeSchema>

export const FieldTooltipItemSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The unique ID of the field that is targeted by the tooltip.' }),
    ]),
    Label: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The label of the tooltip item.' })]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the tooltip item.' }),
      ]),
    ),
  },
  { ref: 'FieldTooltipItem', description: 'The tooltip item for the fields.' },
)

export type FieldTooltipItem = Static<typeof FieldTooltipItemSchema>

export const ColumnTooltipItemSchema = Type.Object(
  {
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The target column of the tooltip item.' }),
    ]),
    Label: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The label of the tooltip item.' })]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the tooltip item.' }),
      ]),
    ),
    Aggregation: Type.Optional(
      Type.Intersect([
        AggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function of the column tooltip item.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnTooltipItem',
    description: 'The tooltip item for the columns that are not part of a field well.',
  },
)

export type ColumnTooltipItem = Static<typeof ColumnTooltipItemSchema>

export const TooltipItemSchema = Type.Object(
  {
    FieldTooltipItem: Type.Optional(
      Type.Intersect([
        FieldTooltipItemSchema,
        Type.Any({ description: 'The tooltip item for the fields.' }),
      ]),
    ),
    ColumnTooltipItem: Type.Optional(
      Type.Intersect([
        ColumnTooltipItemSchema,
        Type.Any({
          description: 'The tooltip item for the columns that are not part of a field well.',
        }),
      ]),
    ),
  },
  {
    ref: 'TooltipItem',
    description:
      '<p>The tooltip.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type TooltipItem = Static<typeof TooltipItemSchema>

export const TooltipItemListSchema = Type.Array(TooltipItemSchema, {
  ref: 'TooltipItemList',
  maxItems: 100,
})

export type TooltipItemList = Static<typeof TooltipItemListSchema>

export const FieldBasedTooltipSchema = Type.Object(
  {
    AggregationVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of <code>Show aggregations</code>.' }),
      ]),
    ),
    TooltipTitleType: Type.Optional(
      Type.Intersect([
        TooltipTitleTypeSchema,
        Type.Any({
          description:
            "<p>The type for the &gt;tooltip title. Choose one of the following options:</p> <ul> <li> <p> <code>NONE</code>: Doesn't use the primary value as the title.</p> </li> <li> <p> <code>PRIMARY_VALUE</code>: Uses primary value as the title.</p> </li> </ul>",
        }),
      ]),
    ),
    TooltipFields: Type.Optional(
      Type.Intersect([
        TooltipItemListSchema,
        Type.Any({ description: 'The fields configuration in the tooltip.' }),
      ]),
    ),
  },
  { ref: 'FieldBasedTooltip', description: 'The setup for the detailed tooltip.' },
)

export type FieldBasedTooltip = Static<typeof FieldBasedTooltipSchema>

export const TooltipOptionsSchema = Type.Object(
  {
    TooltipVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines whether or not the tooltip is visible.' }),
      ]),
    ),
    SelectedTooltipType: Type.Optional(
      Type.Intersect([
        SelectedTooltipTypeSchema,
        Type.Any({
          description:
            '<p>The selected type for the tooltip. Choose one of the following options:</p> <ul> <li> <p> <code>BASIC</code>: A basic tooltip.</p> </li> <li> <p> <code>DETAILED</code>: A detailed tooltip.</p> </li> </ul>',
        }),
      ]),
    ),
    FieldBasedTooltip: Type.Optional(
      Type.Intersect([
        FieldBasedTooltipSchema,
        Type.Any({
          description:
            'The setup for the detailed tooltip. The tooltip setup is always saved. The display type is decided based on the tooltip type.',
        }),
      ]),
    ),
  },
  { ref: 'TooltipOptions', description: 'The display options for the visual tooltip.' },
)

export type TooltipOptions = Static<typeof TooltipOptionsSchema>

export const ReferenceLineStaticDataConfigurationSchema = Type.Object(
  {
    Value: Type.Intersect([
      SensitiveDoubleSchema,
      Type.Any({ description: 'The double input of the static data.' }),
    ]),
  },
  {
    ref: 'ReferenceLineStaticDataConfiguration',
    description: 'The static data configuration of the reference line data configuration.',
  },
)

export type ReferenceLineStaticDataConfiguration = Static<
  typeof ReferenceLineStaticDataConfigurationSchema
>

export const ReferenceLineDynamicDataConfigurationSchema = Type.Object(
  {
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the dynamic data targets.' }),
    ]),
    MeasureAggregationFunction: Type.Intersect([
      AggregationFunctionSchema,
      Type.Any({ description: 'The aggregation function that is used in the dynamic data.' }),
    ]),
    Calculation: Type.Intersect([
      NumericalAggregationFunctionSchema,
      Type.Any({ description: 'The calculation that is used in the dynamic data.' }),
    ]),
  },
  {
    ref: 'ReferenceLineDynamicDataConfiguration',
    description: 'The dynamic configuration of the reference line data configuration.',
  },
)

export type ReferenceLineDynamicDataConfiguration = Static<
  typeof ReferenceLineDynamicDataConfigurationSchema
>

export const AxisBindingSchema = Type.Union(
  [Type.Literal('PRIMARY_YAXIS'), Type.Literal('SECONDARY_YAXIS')],
  { ref: 'AxisBinding' },
)

export type AxisBinding = Static<typeof AxisBindingSchema>

export const ReferenceLineDataConfigurationSchema = Type.Object(
  {
    StaticConfiguration: Type.Optional(
      Type.Intersect([
        ReferenceLineStaticDataConfigurationSchema,
        Type.Any({
          description: 'The static data configuration of the reference line data configuration.',
        }),
      ]),
    ),
    DynamicConfiguration: Type.Optional(
      Type.Intersect([
        ReferenceLineDynamicDataConfigurationSchema,
        Type.Any({
          description: 'The dynamic configuration of the reference line data configuration.',
        }),
      ]),
    ),
    AxisBinding: Type.Optional(
      Type.Intersect([
        AxisBindingSchema,
        Type.Any({
          description:
            '<p>The axis binding type of the reference line. Choose one of the following options:</p> <ul> <li> <p>PrimaryY</p> </li> <li> <p>SecondaryY</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReferenceLineDataConfiguration',
    description: 'The data configuration of the reference line.',
  },
)

export type ReferenceLineDataConfiguration = Static<typeof ReferenceLineDataConfigurationSchema>

export const ReferenceLinePatternTypeSchema = Type.Union(
  [Type.Literal('SOLID'), Type.Literal('DASHED'), Type.Literal('DOTTED')],
  { ref: 'ReferenceLinePatternType' },
)

export type ReferenceLinePatternType = Static<typeof ReferenceLinePatternTypeSchema>

export const ReferenceLineStyleConfigurationSchema = Type.Object(
  {
    Pattern: Type.Optional(
      Type.Intersect([
        ReferenceLinePatternTypeSchema,
        Type.Any({
          description:
            '<p>The pattern type of the line style. Choose one of the following options:</p> <ul> <li> <p> <code>SOLID</code> </p> </li> <li> <p> <code>DASHED</code> </p> </li> <li> <p> <code>DOTTED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The hex color of the reference line.' }),
      ]),
    ),
  },
  {
    ref: 'ReferenceLineStyleConfiguration',
    description: 'The style configuration of the reference line.',
  },
)

export type ReferenceLineStyleConfiguration = Static<typeof ReferenceLineStyleConfigurationSchema>

export const ReferenceLineValueLabelRelativePositionSchema = Type.Union(
  [Type.Literal('BEFORE_CUSTOM_LABEL'), Type.Literal('AFTER_CUSTOM_LABEL')],
  { ref: 'ReferenceLineValueLabelRelativePosition' },
)

export type ReferenceLineValueLabelRelativePosition = Static<
  typeof ReferenceLineValueLabelRelativePositionSchema
>

export const ReferenceLineValueLabelConfigurationSchema = Type.Object(
  {
    RelativePosition: Type.Optional(
      Type.Intersect([
        ReferenceLineValueLabelRelativePositionSchema,
        Type.Any({
          description:
            '<p>The relative position of the value label. Choose one of the following options:</p> <ul> <li> <p> <code>BEFORE_CUSTOM_LABEL</code> </p> </li> <li> <p> <code>AFTER_CUSTOM_LABEL</code> </p> </li> </ul>',
        }),
      ]),
    ),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        NumericFormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of the value label.' }),
      ]),
    ),
  },
  {
    ref: 'ReferenceLineValueLabelConfiguration',
    description: 'The value label configuration of the label in a reference line.',
  },
)

export type ReferenceLineValueLabelConfiguration = Static<
  typeof ReferenceLineValueLabelConfigurationSchema
>

export const ReferenceLineCustomLabelConfigurationSchema = Type.Object(
  {
    CustomLabel: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The string text of the custom label.' }),
    ]),
  },
  {
    ref: 'ReferenceLineCustomLabelConfiguration',
    description: 'The configuration for a custom label on a <code>ReferenceLine</code>.',
  },
)

export type ReferenceLineCustomLabelConfiguration = Static<
  typeof ReferenceLineCustomLabelConfigurationSchema
>

export const ReferenceLineLabelHorizontalPositionSchema = Type.Union(
  [Type.Literal('LEFT'), Type.Literal('CENTER'), Type.Literal('RIGHT')],
  { ref: 'ReferenceLineLabelHorizontalPosition' },
)

export type ReferenceLineLabelHorizontalPosition = Static<
  typeof ReferenceLineLabelHorizontalPositionSchema
>

export const ReferenceLineLabelVerticalPositionSchema = Type.Union(
  [Type.Literal('ABOVE'), Type.Literal('BELOW')],
  { ref: 'ReferenceLineLabelVerticalPosition' },
)

export type ReferenceLineLabelVerticalPosition = Static<
  typeof ReferenceLineLabelVerticalPositionSchema
>

export const ReferenceLineLabelConfigurationSchema = Type.Object(
  {
    ValueLabelConfiguration: Type.Optional(
      Type.Intersect([
        ReferenceLineValueLabelConfigurationSchema,
        Type.Any({
          description: 'The value label configuration of the label in a reference line.',
        }),
      ]),
    ),
    CustomLabelConfiguration: Type.Optional(
      Type.Intersect([
        ReferenceLineCustomLabelConfigurationSchema,
        Type.Any({
          description: 'The custom label configuration of the label in a reference line.',
        }),
      ]),
    ),
    FontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({ description: 'The font configuration of the label in a reference line.' }),
      ]),
    ),
    FontColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The font color configuration of the label in a reference line.' }),
      ]),
    ),
    HorizontalPosition: Type.Optional(
      Type.Intersect([
        ReferenceLineLabelHorizontalPositionSchema,
        Type.Any({
          description:
            '<p>The horizontal position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>LEFT</code> </p> </li> <li> <p> <code>CENTER</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VerticalPosition: Type.Optional(
      Type.Intersect([
        ReferenceLineLabelVerticalPositionSchema,
        Type.Any({
          description:
            '<p>The vertical position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ABOVE</code> </p> </li> <li> <p> <code>BELOW</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReferenceLineLabelConfiguration',
    description: 'The label configuration of a reference line.',
  },
)

export type ReferenceLineLabelConfiguration = Static<typeof ReferenceLineLabelConfigurationSchema>

export const ReferenceLineSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        WidgetStatusSchema,
        Type.Any({
          description:
            '<p>The status of the reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DataConfiguration: Type.Intersect([
      ReferenceLineDataConfigurationSchema,
      Type.Any({ description: 'The data configuration of the reference line.' }),
    ]),
    StyleConfiguration: Type.Optional(
      Type.Intersect([
        ReferenceLineStyleConfigurationSchema,
        Type.Any({ description: 'The style configuration of the reference line.' }),
      ]),
    ),
    LabelConfiguration: Type.Optional(
      Type.Intersect([
        ReferenceLineLabelConfigurationSchema,
        Type.Any({ description: 'The label configuration of the reference line.' }),
      ]),
    ),
  },
  { ref: 'ReferenceLine', description: 'The reference line visual display options.' },
)

export type ReferenceLine = Static<typeof ReferenceLineSchema>

export const ReferenceLineListSchema = Type.Array(ReferenceLineSchema, {
  ref: 'ReferenceLineList',
  maxItems: 20,
})

export type ReferenceLineList = Static<typeof ReferenceLineListSchema>

export const ContributorDimensionListSchema = Type.Array(ColumnIdentifierSchema, {
  ref: 'ContributorDimensionList',
  minItems: 1,
  maxItems: 4,
})

export type ContributorDimensionList = Static<typeof ContributorDimensionListSchema>

export const ContributionAnalysisDefaultSchema = Type.Object(
  {
    MeasureFieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The measure field that is used in the contribution analysis.' }),
    ]),
    ContributorDimensions: Type.Intersect([
      ContributorDimensionListSchema,
      Type.Any({
        description:
          'The dimensions columns that are used in the contribution analysis, usually a list of <code>ColumnIdentifiers</code>.',
      }),
    ]),
  },
  {
    ref: 'ContributionAnalysisDefault',
    description: 'The contribution analysis visual display for a line, pie, or bar chart.',
  },
)

export type ContributionAnalysisDefault = Static<typeof ContributionAnalysisDefaultSchema>

export const ContributionAnalysisDefaultListSchema = Type.Array(ContributionAnalysisDefaultSchema, {
  ref: 'ContributionAnalysisDefaultList',
  minItems: 1,
  maxItems: 200,
})

export type ContributionAnalysisDefaultList = Static<typeof ContributionAnalysisDefaultListSchema>

export const BarChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        BarChartFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        BarChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a <code>BarChartVisual</code>.' }),
      ]),
    ),
    Orientation: Type.Optional(
      Type.Intersect([
        BarChartOrientationSchema,
        Type.Any({
          description:
            '<p>The orientation of the bars in a bar chart visual. There are two valid values in this structure:</p> <ul> <li> <p> <code>HORIZONTAL</code>: Used for charts that have horizontal bars. Visuals that use this value are horizontal bar charts, horizontal stacked bar charts, and horizontal stacked 100% bar charts.</p> </li> <li> <p> <code>VERTICAL</code>: Used for charts that have vertical bars. Visuals that use this value are vertical bar charts, vertical stacked bar charts, and vertical stacked 100% bar charts.</p> </li> </ul>',
        }),
      ]),
    ),
    BarsArrangement: Type.Optional(
      Type.Intersect([
        BarsArrangementSchema,
        Type.Any({
          description:
            'Determines the arrangement of the bars. The orientation and arrangement of bars determine the type of bar that is used in the visual.',
        }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The palette (chart color) display setup of the visual.' }),
      ]),
    ),
    SmallMultiplesOptions: Type.Optional(
      Type.Intersect([
        SmallMultiplesOptionsSchema,
        Type.Any({ description: 'The small multiples setup for the visual.' }),
      ]),
    ),
    CategoryAxis: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            'The label display options (grid line, range, scale, axis step) for bar chart category.',
        }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility and sort icon visibility) for a bar chart.',
        }),
      ]),
    ),
    ValueAxis: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            'The label display options (grid line, range, scale, axis step) for a bar chart value.',
        }),
      ]),
    ),
    ValueLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility and sort icon visibility) for a bar chart value.',
        }),
      ]),
    ),
    ColorLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility and sort icon visibility) for a color that is used in a bar chart.',
        }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine if visual data labels are displayed.',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
    ReferenceLines: Type.Optional(
      Type.Intersect([
        ReferenceLineListSchema,
        Type.Any({ description: 'The reference line setup of the visual.' }),
      ]),
    ),
    ContributionAnalysisDefaults: Type.Optional(
      Type.Intersect([
        ContributionAnalysisDefaultListSchema,
        Type.Any({
          description: 'The contribution analysis (anomaly configuration) setup of the visual.',
        }),
      ]),
    ),
  },
  {
    ref: 'BarChartConfiguration',
    description: 'The configuration of a <code>BarChartVisual</code>.',
  },
)

export type BarChartConfiguration = Static<typeof BarChartConfigurationSchema>

export const ExplicitHierarchyColumnListSchema = Type.Array(ColumnIdentifierSchema, {
  ref: 'ExplicitHierarchyColumnList',
  minItems: 2,
  maxItems: 10,
})

export type ExplicitHierarchyColumnList = Static<typeof ExplicitHierarchyColumnListSchema>

export const NumericEqualityDrillDownFilterSchema = Type.Object(
  {
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    Value: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The value of the double input numeric drill down filter.' }),
    ]),
  },
  { ref: 'NumericEqualityDrillDownFilter', description: 'The category drill down filter.' },
)

export type NumericEqualityDrillDownFilter = Static<typeof NumericEqualityDrillDownFilterSchema>

export const CategoryValueSchema = Type.String({ ref: 'CategoryValue', maxLength: 512 })

export type CategoryValue = Static<typeof CategoryValueSchema>

export const CategoryValueListSchema = Type.Array(CategoryValueSchema, {
  ref: 'CategoryValueList',
  maxItems: 100000,
})

export type CategoryValueList = Static<typeof CategoryValueListSchema>

export const CategoryDrillDownFilterSchema = Type.Object(
  {
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    CategoryValues: Type.Intersect([
      CategoryValueListSchema,
      Type.Any({
        description:
          'A list of the string inputs that are the values of the category drill down filter.',
      }),
    ]),
  },
  { ref: 'CategoryDrillDownFilter', description: 'The numeric equality type drill down filter.' },
)

export type CategoryDrillDownFilter = Static<typeof CategoryDrillDownFilterSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimeRangeDrillDownFilterSchema = Type.Object(
  {
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    RangeMinimum: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The minimum value for the filter value range.' }),
    ]),
    RangeMaximum: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The maximum value for the filter value range.' }),
    ]),
    TimeGranularity: Type.Intersect([
      TimeGranularitySchema,
      Type.Any({
        description:
          'The level of time precision that is used to aggregate <code>DateTime</code> values.',
      }),
    ]),
  },
  { ref: 'TimeRangeDrillDownFilter', description: 'The time range drill down filter.' },
)

export type TimeRangeDrillDownFilter = Static<typeof TimeRangeDrillDownFilterSchema>

export const DrillDownFilterSchema = Type.Object(
  {
    NumericEqualityFilter: Type.Optional(
      Type.Intersect([
        NumericEqualityDrillDownFilterSchema,
        Type.Any({
          description:
            'The numeric equality type drill down filter. This filter is used for number type columns.',
        }),
      ]),
    ),
    CategoryFilter: Type.Optional(
      Type.Intersect([
        CategoryDrillDownFilterSchema,
        Type.Any({
          description:
            'The category type drill down filter. This filter is used for string type columns.',
        }),
      ]),
    ),
    TimeRangeFilter: Type.Optional(
      Type.Intersect([
        TimeRangeDrillDownFilterSchema,
        Type.Any({
          description:
            'The time range drill down filter. This filter is used for date time columns.',
        }),
      ]),
    ),
  },
  {
    ref: 'DrillDownFilter',
    description:
      '<p>The drill down filter for the column hierarchies.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type DrillDownFilter = Static<typeof DrillDownFilterSchema>

export const DrillDownFilterListSchema = Type.Array(DrillDownFilterSchema, {
  ref: 'DrillDownFilterList',
  maxItems: 10,
})

export type DrillDownFilterList = Static<typeof DrillDownFilterListSchema>

export const ExplicitHierarchySchema = Type.Object(
  {
    HierarchyId: Type.Intersect([
      HierarchyIdSchema,
      Type.Any({ description: 'The hierarchy ID of the explicit hierarchy.' }),
    ]),
    Columns: Type.Intersect([
      ExplicitHierarchyColumnListSchema,
      Type.Any({ description: 'The list of columns that define the explicit hierarchy.' }),
    ]),
    DrillDownFilters: Type.Optional(
      Type.Intersect([
        DrillDownFilterListSchema,
        Type.Any({
          description:
            'The option that determines the drill down filters for the explicit hierarchy.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExplicitHierarchy',
    description:
      "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
  },
)

export type ExplicitHierarchy = Static<typeof ExplicitHierarchySchema>

export const DateTimeHierarchySchema = Type.Object(
  {
    HierarchyId: Type.Intersect([
      HierarchyIdSchema,
      Type.Any({ description: 'The hierarchy ID of the <code>DateTime</code> hierarchy.' }),
    ]),
    DrillDownFilters: Type.Optional(
      Type.Intersect([
        DrillDownFilterListSchema,
        Type.Any({
          description:
            'The option that determines the drill down filters for the <code>DateTime</code> hierarchy.',
        }),
      ]),
    ),
  },
  {
    ref: 'DateTimeHierarchy',
    description: 'The option that determines the hierarchy of any <code>DateTime</code> fields.',
  },
)

export type DateTimeHierarchy = Static<typeof DateTimeHierarchySchema>

export const PredefinedHierarchyColumnListSchema = Type.Array(ColumnIdentifierSchema, {
  ref: 'PredefinedHierarchyColumnList',
  minItems: 1,
  maxItems: 10,
})

export type PredefinedHierarchyColumnList = Static<typeof PredefinedHierarchyColumnListSchema>

export const PredefinedHierarchySchema = Type.Object(
  {
    HierarchyId: Type.Intersect([
      HierarchyIdSchema,
      Type.Any({ description: 'The hierarchy ID of the predefined hierarchy.' }),
    ]),
    Columns: Type.Intersect([
      PredefinedHierarchyColumnListSchema,
      Type.Any({ description: 'The list of columns that define the predefined hierarchy.' }),
    ]),
    DrillDownFilters: Type.Optional(
      Type.Intersect([
        DrillDownFilterListSchema,
        Type.Any({
          description:
            'The option that determines the drill down filters for the predefined hierarchy.',
        }),
      ]),
    ),
  },
  {
    ref: 'PredefinedHierarchy',
    description:
      'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
  },
)

export type PredefinedHierarchy = Static<typeof PredefinedHierarchySchema>

export const ColumnHierarchySchema = Type.Object(
  {
    ExplicitHierarchy: Type.Optional(
      Type.Intersect([
        ExplicitHierarchySchema,
        Type.Any({
          description:
            "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
        }),
      ]),
    ),
    DateTimeHierarchy: Type.Optional(
      Type.Intersect([
        DateTimeHierarchySchema,
        Type.Any({
          description:
            'The option that determines the hierarchy of any <code>DateTime</code> fields.',
        }),
      ]),
    ),
    PredefinedHierarchy: Type.Optional(
      Type.Intersect([
        PredefinedHierarchySchema,
        Type.Any({
          description:
            'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'ColumnHierarchy',
    description: 'The option that determines the hierarchy of the fields for a visual element.',
  },
)

export type ColumnHierarchy = Static<typeof ColumnHierarchySchema>

export const ColumnHierarchyListSchema = Type.Array(ColumnHierarchySchema, {
  ref: 'ColumnHierarchyList',
  maxItems: 2,
})

export type ColumnHierarchyList = Static<typeof ColumnHierarchyListSchema>

export const BarChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        BarChartConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'BarChartVisual',
    description:
      '<p>A bar chart.</p> <p>The <code>BarChartVisual</code> structure describes a visual that is a member of the bar chart family. The following charts can be described using this structure:</p> <ul> <li> <p>Horizontal bar chart</p> </li> <li> <p>Vertical bar chart</p> </li> <li> <p>Horizontal stacked bar chart</p> </li> <li> <p>Vertical stacked bar chart</p> </li> <li> <p>Horizontal stacked 100% bar chart</p> </li> <li> <p>Vertical stacked 100% bar chart</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type BarChartVisual = Static<typeof BarChartVisualSchema>

export const KPIFieldWellsSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The value field wells of a KPI visual.' }),
      ]),
    ),
    TargetValues: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The target value field wells of a KPI visual.' }),
      ]),
    ),
    TrendGroups: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The trend group field wells of a KPI visual.' }),
      ]),
    ),
  },
  { ref: 'KPIFieldWells', description: 'The field well configuration of a KPI visual.' },
)

export type KPIFieldWells = Static<typeof KPIFieldWellsSchema>

export const KPISortConfigurationSchema = Type.Object(
  {
    TrendGroupSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the trend group fields.' }),
      ]),
    ),
  },
  { ref: 'KPISortConfiguration', description: 'The sort configuration of a KPI visual.' },
)

export type KPISortConfiguration = Static<typeof KPISortConfigurationSchema>

export const ProgressBarOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the progress bar.' }),
      ]),
    ),
  },
  {
    ref: 'ProgressBarOptions',
    description: 'The options that determine the presentation of the progress bar of a KPI visual.',
  },
)

export type ProgressBarOptions = Static<typeof ProgressBarOptionsSchema>

export const TrendArrowOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the trend arrows.' }),
      ]),
    ),
  },
  {
    ref: 'TrendArrowOptions',
    description: 'The options that determine the presentation of trend arrows in a KPI visual.',
  },
)

export type TrendArrowOptions = Static<typeof TrendArrowOptionsSchema>

export const SecondaryValueOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the secondary value.' }),
      ]),
    ),
  },
  {
    ref: 'SecondaryValueOptions',
    description:
      'The options that determine the presentation of the secondary value of a KPI visual.',
  },
)

export type SecondaryValueOptions = Static<typeof SecondaryValueOptionsSchema>

export const ComparisonMethodSchema = Type.Union(
  [Type.Literal('DIFFERENCE'), Type.Literal('PERCENT_DIFFERENCE'), Type.Literal('PERCENT')],
  { ref: 'ComparisonMethod' },
)

export type ComparisonMethod = Static<typeof ComparisonMethodSchema>

export const ComparisonFormatConfigurationSchema = Type.Object(
  {
    NumberDisplayFormatConfiguration: Type.Optional(
      Type.Intersect([
        NumberDisplayFormatConfigurationSchema,
        Type.Any({ description: 'The number display format.' }),
      ]),
    ),
    PercentageDisplayFormatConfiguration: Type.Optional(
      Type.Intersect([
        PercentageDisplayFormatConfigurationSchema,
        Type.Any({ description: 'The percentage display format.' }),
      ]),
    ),
  },
  {
    ref: 'ComparisonFormatConfiguration',
    description:
      '<p>The format of the comparison.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type ComparisonFormatConfiguration = Static<typeof ComparisonFormatConfigurationSchema>

export const ComparisonConfigurationSchema = Type.Object(
  {
    ComparisonMethod: Type.Optional(
      Type.Intersect([
        ComparisonMethodSchema,
        Type.Any({
          description:
            '<p>The method of the comparison. Choose from the following options:</p> <ul> <li> <p> <code>DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT_DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ComparisonFormat: Type.Optional(
      Type.Intersect([
        ComparisonFormatConfigurationSchema,
        Type.Any({ description: 'The format of the comparison.' }),
      ]),
    ),
  },
  {
    ref: 'ComparisonConfiguration',
    description: 'The comparison display configuration of a KPI or gauge chart.',
  },
)

export type ComparisonConfiguration = Static<typeof ComparisonConfigurationSchema>

export const PrimaryValueDisplayTypeSchema = Type.Union(
  [Type.Literal('HIDDEN'), Type.Literal('COMPARISON'), Type.Literal('ACTUAL')],
  { ref: 'PrimaryValueDisplayType' },
)

export type PrimaryValueDisplayType = Static<typeof PrimaryValueDisplayTypeSchema>

export const KPIOptionsSchema = Type.Object(
  {
    ProgressBar: Type.Optional(
      Type.Intersect([
        ProgressBarOptionsSchema,
        Type.Any({
          description:
            'The options that determine the presentation of the progress bar of a KPI visual.',
        }),
      ]),
    ),
    TrendArrows: Type.Optional(
      Type.Intersect([
        TrendArrowOptionsSchema,
        Type.Any({
          description:
            'The options that determine the presentation of trend arrows in a KPI visual.',
        }),
      ]),
    ),
    SecondaryValue: Type.Optional(
      Type.Intersect([
        SecondaryValueOptionsSchema,
        Type.Any({
          description:
            'The options that determine the presentation of the secondary value of a KPI visual.',
        }),
      ]),
    ),
    Comparison: Type.Optional(
      Type.Intersect([
        ComparisonConfigurationSchema,
        Type.Any({ description: 'The comparison configuration of a KPI visual.' }),
      ]),
    ),
    PrimaryValueDisplayType: Type.Optional(
      Type.Intersect([
        PrimaryValueDisplayTypeSchema,
        Type.Any({ description: 'The options that determine the primary value display type.' }),
      ]),
    ),
    PrimaryValueFontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({
          description: 'The options that determine the primary value font configuration.',
        }),
      ]),
    ),
    SecondaryValueFontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({
          description: 'The options that determine the secondary value font configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'KPIOptions',
    description: 'The options that determine the presentation of a KPI visual.',
  },
)

export type KPIOptions = Static<typeof KPIOptionsSchema>

export const KPIConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        KPIFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a KPI visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        KPISortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a KPI visual.' }),
      ]),
    ),
    KPIOptions: Type.Optional(
      Type.Intersect([
        KPIOptionsSchema,
        Type.Any({ description: 'The options that determine the presentation of a KPI visual.' }),
      ]),
    ),
  },
  { ref: 'KPIConfiguration', description: 'The configuration of a KPI visual.' },
)

export type KPIConfiguration = Static<typeof KPIConfigurationSchema>

export const KPIPrimaryValueConditionalFormattingSchema = Type.Object(
  {
    TextColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({ description: "The conditional formatting of the primary value's text color." }),
      ]),
    ),
    Icon: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconSchema,
        Type.Any({ description: "The conditional formatting of the primary value's icon." }),
      ]),
    ),
  },
  {
    ref: 'KPIPrimaryValueConditionalFormatting',
    description: 'The conditional formatting for the primary value of a KPI visual.',
  },
)

export type KPIPrimaryValueConditionalFormatting = Static<
  typeof KPIPrimaryValueConditionalFormattingSchema
>

export const KPIProgressBarConditionalFormattingSchema = Type.Object(
  {
    ForegroundColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({
          description: "The conditional formatting of the progress bar's foreground color.",
        }),
      ]),
    ),
  },
  {
    ref: 'KPIProgressBarConditionalFormatting',
    description: 'The conditional formatting for the progress bar of a KPI visual.',
  },
)

export type KPIProgressBarConditionalFormatting = Static<
  typeof KPIProgressBarConditionalFormattingSchema
>

export const KPIConditionalFormattingOptionSchema = Type.Object(
  {
    PrimaryValue: Type.Optional(
      Type.Intersect([
        KPIPrimaryValueConditionalFormattingSchema,
        Type.Any({
          description: 'The conditional formatting for the primary value of a KPI visual.',
        }),
      ]),
    ),
    ProgressBar: Type.Optional(
      Type.Intersect([
        KPIProgressBarConditionalFormattingSchema,
        Type.Any({
          description: 'The conditional formatting for the progress bar of a KPI visual.',
        }),
      ]),
    ),
  },
  {
    ref: 'KPIConditionalFormattingOption',
    description: 'The conditional formatting options of a KPI visual.',
  },
)

export type KPIConditionalFormattingOption = Static<typeof KPIConditionalFormattingOptionSchema>

export const KPIConditionalFormattingOptionListSchema = Type.Array(
  KPIConditionalFormattingOptionSchema,
  { ref: 'KPIConditionalFormattingOptionList', maxItems: 100 },
)

export type KPIConditionalFormattingOptionList = Static<
  typeof KPIConditionalFormattingOptionListSchema
>

export const KPIConditionalFormattingSchema = Type.Object(
  {
    ConditionalFormattingOptions: Type.Optional(
      Type.Intersect([
        KPIConditionalFormattingOptionListSchema,
        Type.Any({ description: 'The conditional formatting options of a KPI visual.' }),
      ]),
    ),
  },
  { ref: 'KPIConditionalFormatting', description: 'The conditional formatting of a KPI visual.' },
)

export type KPIConditionalFormatting = Static<typeof KPIConditionalFormattingSchema>

export const KPIVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        KPIConfigurationSchema,
        Type.Any({ description: 'The configuration of a KPI visual.' }),
      ]),
    ),
    ConditionalFormatting: Type.Optional(
      Type.Intersect([
        KPIConditionalFormattingSchema,
        Type.Any({ description: 'The conditional formatting of a KPI visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'KPIVisual',
    description:
      '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type KPIVisual = Static<typeof KPIVisualSchema>

export const PieChartAggregatedFieldWellsSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The category (group/color) field wells of a pie chart.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description:
            'The value field wells of a pie chart. Values are aggregated based on categories.',
        }),
      ]),
    ),
    SmallMultiples: Type.Optional(
      Type.Intersect([
        SmallMultiplesDimensionFieldListSchema,
        Type.Any({ description: 'The small multiples field well of a pie chart.' }),
      ]),
    ),
  },
  {
    ref: 'PieChartAggregatedFieldWells',
    description: 'The field well configuration of a pie chart.',
  },
)

export type PieChartAggregatedFieldWells = Static<typeof PieChartAggregatedFieldWellsSchema>

export const PieChartFieldWellsSchema = Type.Object(
  {
    PieChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        PieChartAggregatedFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a pie chart.' }),
      ]),
    ),
  },
  {
    ref: 'PieChartFieldWells',
    description:
      '<p>The field well configuration of a pie chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type PieChartFieldWells = Static<typeof PieChartFieldWellsSchema>

export const PieChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the category fields.' }),
      ]),
    ),
    CategoryItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of categories that are displayed in a pie chart.',
        }),
      ]),
    ),
    SmallMultiplesSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the small multiples field.' }),
      ]),
    ),
    SmallMultiplesLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of small multiples panels that are displayed.',
        }),
      ]),
    ),
  },
  { ref: 'PieChartSortConfiguration', description: 'The sort configuration of a pie chart.' },
)

export type PieChartSortConfiguration = Static<typeof PieChartSortConfigurationSchema>

export const ArcThicknessSchema = Type.Union(
  [Type.Literal('SMALL'), Type.Literal('MEDIUM'), Type.Literal('LARGE'), Type.Literal('WHOLE')],
  { ref: 'ArcThickness' },
)

export type ArcThickness = Static<typeof ArcThicknessSchema>

export const ArcOptionsSchema = Type.Object(
  {
    ArcThickness: Type.Optional(
      Type.Intersect([
        ArcThicknessSchema,
        Type.Any({ description: 'The arc thickness of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
  },
  {
    ref: 'ArcOptions',
    description: 'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
  },
)

export type ArcOptions = Static<typeof ArcOptionsSchema>

export const DonutCenterOptionsSchema = Type.Object(
  {
    LabelVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            "Determines the visibility of the label in a donut chart. In the Amazon QuickSight console, this option is called <code>'Show total'</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'DonutCenterOptions',
    description:
      "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
  },
)

export type DonutCenterOptions = Static<typeof DonutCenterOptionsSchema>

export const DonutOptionsSchema = Type.Object(
  {
    ArcOptions: Type.Optional(
      Type.Intersect([
        ArcOptionsSchema,
        Type.Any({
          description:
            '<p>The option for define the arc of the chart shape. Valid values are as follows:</p> <ul> <li> <p> <code>WHOLE</code> - A pie chart</p> </li> <li> <p> <code>SMALL</code>- A small-sized donut chart</p> </li> <li> <p> <code>MEDIUM</code>- A medium-sized donut chart</p> </li> <li> <p> <code>LARGE</code>- A large-sized donut chart</p> </li> </ul>',
        }),
      ]),
    ),
    DonutCenterOptions: Type.Optional(
      Type.Intersect([
        DonutCenterOptionsSchema,
        Type.Any({
          description:
            "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
        }),
      ]),
    ),
  },
  { ref: 'DonutOptions', description: 'The options for configuring a donut chart or pie chart.' },
)

export type DonutOptions = Static<typeof DonutOptionsSchema>

export const PieChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        PieChartFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        PieChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a pie chart.' }),
      ]),
    ),
    DonutOptions: Type.Optional(
      Type.Intersect([
        DonutOptionsSchema,
        Type.Any({
          description:
            'The options that determine the shape of the chart. This option determines whether the chart is a pie chart or a donut chart.',
        }),
      ]),
    ),
    SmallMultiplesOptions: Type.Optional(
      Type.Intersect([
        SmallMultiplesOptionsSchema,
        Type.Any({ description: 'The small multiples setup for the visual.' }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The label options of the group/color that is displayed in a pie chart.',
        }),
      ]),
    ),
    ValueLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The label options for the value that is displayed in a pie chart.',
        }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine if visual data labels are displayed.',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The palette (chart color) display setup of the visual.' }),
      ]),
    ),
    ContributionAnalysisDefaults: Type.Optional(
      Type.Intersect([
        ContributionAnalysisDefaultListSchema,
        Type.Any({
          description: 'The contribution analysis (anomaly configuration) setup of the visual.',
        }),
      ]),
    ),
  },
  { ref: 'PieChartConfiguration', description: 'The configuration of a pie chart.' },
)

export type PieChartConfiguration = Static<typeof PieChartConfigurationSchema>

export const PieChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        PieChartConfigurationSchema,
        Type.Any({ description: 'The configuration of a pie chart.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'PieChartVisual',
    description:
      '<p>A pie or donut chart.</p> <p>The <code>PieChartVisual</code> structure describes a visual that is a member of the pie chart family.</p> <p>The following charts can be described by using this structure:</p> <ul> <li> <p>Pie charts</p> </li> <li> <p>Donut charts</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/donut-chart.html">Using donut charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type PieChartVisual = Static<typeof PieChartVisualSchema>

export const GaugeChartFieldWellsSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The value field wells of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    TargetValues: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description: 'The target value field wells of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartFieldWells',
    description: 'The field well configuration of a <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartFieldWells = Static<typeof GaugeChartFieldWellsSchema>

export const ArcAxisDisplayRangeSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The minimum value of the arc axis range.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The maximum value of the arc axis range.' }),
      ]),
    ),
  },
  {
    ref: 'ArcAxisDisplayRange',
    description: 'The arc axis range of a <code>GaugeChartVisual</code>.',
  },
)

export type ArcAxisDisplayRange = Static<typeof ArcAxisDisplayRangeSchema>

export const ArcAxisConfigurationSchema = Type.Object(
  {
    Range: Type.Optional(
      Type.Intersect([
        ArcAxisDisplayRangeSchema,
        Type.Any({ description: 'The arc axis range of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    ReserveRange: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The reserved range of the arc axis.' }),
      ]),
    ),
  },
  {
    ref: 'ArcAxisConfiguration',
    description: 'The arc axis configuration of a <code>GaugeChartVisual</code>.',
  },
)

export type ArcAxisConfiguration = Static<typeof ArcAxisConfigurationSchema>

export const ArcThicknessOptionsSchema = Type.Union(
  [Type.Literal('SMALL'), Type.Literal('MEDIUM'), Type.Literal('LARGE')],
  { ref: 'ArcThicknessOptions' },
)

export type ArcThicknessOptions = Static<typeof ArcThicknessOptionsSchema>

export const ArcConfigurationSchema = Type.Object(
  {
    ArcAngle: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The option that determines the arc angle of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
    ArcThickness: Type.Optional(
      Type.Intersect([
        ArcThicknessOptionsSchema,
        Type.Any({
          description:
            'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ArcConfiguration',
    description: 'The arc configuration of a <code>GaugeChartVisual</code>.',
  },
)

export type ArcConfiguration = Static<typeof ArcConfigurationSchema>

export const GaugeChartOptionsSchema = Type.Object(
  {
    PrimaryValueDisplayType: Type.Optional(
      Type.Intersect([
        PrimaryValueDisplayTypeSchema,
        Type.Any({ description: 'The options that determine the primary value display type.' }),
      ]),
    ),
    Comparison: Type.Optional(
      Type.Intersect([
        ComparisonConfigurationSchema,
        Type.Any({
          description: 'The comparison configuration of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
    ArcAxis: Type.Optional(
      Type.Intersect([
        ArcAxisConfigurationSchema,
        Type.Any({ description: 'The arc axis configuration of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    Arc: Type.Optional(
      Type.Intersect([
        ArcConfigurationSchema,
        Type.Any({ description: 'The arc configuration of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    PrimaryValueFontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({
          description: 'The options that determine the primary value font configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartOptions',
    description:
      'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartOptions = Static<typeof GaugeChartOptionsSchema>

export const GaugeChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        GaugeChartFieldWellsSchema,
        Type.Any({
          description: 'The field well configuration of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
    GaugeChartOptions: Type.Optional(
      Type.Intersect([
        GaugeChartOptionsSchema,
        Type.Any({
          description:
            'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description: 'The data label configuration of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
    TooltipOptions: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip configuration of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({
          description: 'The visual palette configuration of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartConfiguration',
    description: 'The configuration of a <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartConfiguration = Static<typeof GaugeChartConfigurationSchema>

export const GaugeChartPrimaryValueConditionalFormattingSchema = Type.Object(
  {
    TextColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({ description: 'The conditional formatting of the primary value text color.' }),
      ]),
    ),
    Icon: Type.Optional(
      Type.Intersect([
        ConditionalFormattingIconSchema,
        Type.Any({ description: 'The conditional formatting of the primary value icon.' }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartPrimaryValueConditionalFormatting',
    description:
      'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartPrimaryValueConditionalFormatting = Static<
  typeof GaugeChartPrimaryValueConditionalFormattingSchema
>

export const GaugeChartArcConditionalFormattingSchema = Type.Object(
  {
    ForegroundColor: Type.Optional(
      Type.Intersect([
        ConditionalFormattingColorSchema,
        Type.Any({ description: 'The conditional formatting of the arc foreground color.' }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartArcConditionalFormatting',
    description:
      'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartArcConditionalFormatting = Static<
  typeof GaugeChartArcConditionalFormattingSchema
>

export const GaugeChartConditionalFormattingOptionSchema = Type.Object(
  {
    PrimaryValue: Type.Optional(
      Type.Intersect([
        GaugeChartPrimaryValueConditionalFormattingSchema,
        Type.Any({
          description:
            'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
    Arc: Type.Optional(
      Type.Intersect([
        GaugeChartArcConditionalFormattingSchema,
        Type.Any({
          description:
            'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartConditionalFormattingOption',
    description: 'Conditional formatting options of a <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartConditionalFormattingOption = Static<
  typeof GaugeChartConditionalFormattingOptionSchema
>

export const GaugeChartConditionalFormattingOptionListSchema = Type.Array(
  GaugeChartConditionalFormattingOptionSchema,
  { ref: 'GaugeChartConditionalFormattingOptionList', maxItems: 100 },
)

export type GaugeChartConditionalFormattingOptionList = Static<
  typeof GaugeChartConditionalFormattingOptionListSchema
>

export const GaugeChartConditionalFormattingSchema = Type.Object(
  {
    ConditionalFormattingOptions: Type.Optional(
      Type.Intersect([
        GaugeChartConditionalFormattingOptionListSchema,
        Type.Any({
          description: 'Conditional formatting options of a <code>GaugeChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartConditionalFormatting',
    description: 'The conditional formatting of a <code>GaugeChartVisual</code>.',
  },
)

export type GaugeChartConditionalFormatting = Static<typeof GaugeChartConditionalFormattingSchema>

export const GaugeChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        GaugeChartConfigurationSchema,
        Type.Any({ description: 'The configuration of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    ConditionalFormatting: Type.Optional(
      Type.Intersect([
        GaugeChartConditionalFormattingSchema,
        Type.Any({ description: 'The conditional formatting of a <code>GaugeChartVisual</code>.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'GaugeChartVisual',
    description:
      '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type GaugeChartVisual = Static<typeof GaugeChartVisualSchema>

export const LineChartAggregatedFieldWellsSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({
          description:
            'The category field wells of a line chart. Values are grouped by category fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description:
            'The value field wells of a line chart. Values are aggregated based on categories.',
        }),
      ]),
    ),
    Colors: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({
          description:
            'The color field wells of a line chart. Values are grouped by category fields.',
        }),
      ]),
    ),
    SmallMultiples: Type.Optional(
      Type.Intersect([
        SmallMultiplesDimensionFieldListSchema,
        Type.Any({ description: 'The small multiples field well of a line chart.' }),
      ]),
    ),
  },
  {
    ref: 'LineChartAggregatedFieldWells',
    description: 'The field well configuration of a line chart.',
  },
)

export type LineChartAggregatedFieldWells = Static<typeof LineChartAggregatedFieldWellsSchema>

export const LineChartFieldWellsSchema = Type.Object(
  {
    LineChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        LineChartAggregatedFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a line chart.' }),
      ]),
    ),
  },
  { ref: 'LineChartFieldWells', description: 'The field well configuration of a line chart.' },
)

export type LineChartFieldWells = Static<typeof LineChartFieldWellsSchema>

export const LineChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the category fields.' }),
      ]),
    ),
    CategoryItemsLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of categories that are displayed in a line chart.',
        }),
      ]),
    ),
    ColorItemsLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of lines that are displayed in a line chart.',
        }),
      ]),
    ),
    SmallMultiplesSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the small multiples field.' }),
      ]),
    ),
    SmallMultiplesLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of small multiples panels that are displayed.',
        }),
      ]),
    ),
  },
  { ref: 'LineChartSortConfiguration', description: 'The sort configuration of a line chart.' },
)

export type LineChartSortConfiguration = Static<typeof LineChartSortConfigurationSchema>

export const PeriodsForwardSchema = Type.Integer({
  ref: 'PeriodsForward',
  minimum: 1,
  maximum: 1000,
})

export type PeriodsForward = Static<typeof PeriodsForwardSchema>

export const PeriodsBackwardSchema = Type.Integer({
  ref: 'PeriodsBackward',
  minimum: 0,
  maximum: 1000,
})

export type PeriodsBackward = Static<typeof PeriodsBackwardSchema>

export const PredictionIntervalSchema = Type.Integer({
  ref: 'PredictionInterval',
  minimum: 50,
  maximum: 95,
})

export type PredictionInterval = Static<typeof PredictionIntervalSchema>

export const SeasonalitySchema = Type.Integer({ ref: 'Seasonality', minimum: 1, maximum: 180 })

export type Seasonality = Static<typeof SeasonalitySchema>

export const TimeBasedForecastPropertiesSchema = Type.Object(
  {
    PeriodsForward: Type.Optional(
      Type.Intersect([
        PeriodsForwardSchema,
        Type.Any({ description: 'The periods forward setup of a forecast computation.' }),
      ]),
    ),
    PeriodsBackward: Type.Optional(
      Type.Intersect([
        PeriodsBackwardSchema,
        Type.Any({ description: 'The periods backward setup of a forecast computation.' }),
      ]),
    ),
    UpperBoundary: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The upper boundary setup of a forecast computation.' }),
      ]),
    ),
    LowerBoundary: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The lower boundary setup of a forecast computation.' }),
      ]),
    ),
    PredictionInterval: Type.Optional(
      Type.Intersect([
        PredictionIntervalSchema,
        Type.Any({ description: 'The prediction interval setup of a forecast computation.' }),
      ]),
    ),
    Seasonality: Type.Optional(
      Type.Intersect([
        SeasonalitySchema,
        Type.Any({
          description:
            '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>NULL</code>: The input is set to <code>NULL</code>.</p> </li> <li> <p> <code>NON_NULL</code>: The input is set to a custom value.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeBasedForecastProperties',
    description: 'The forecast properties setup of a forecast in the line chart.',
  },
)

export type TimeBasedForecastProperties = Static<typeof TimeBasedForecastPropertiesSchema>

export const WhatIfPointScenarioSchema = Type.Object(
  {
    Date: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date that you need the forecast results for.' }),
    ]),
    Value: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The target value that you want to meet for the provided date.' }),
    ]),
  },
  {
    ref: 'WhatIfPointScenario',
    description: 'Provides the forecast to meet the target for a particular date.',
  },
)

export type WhatIfPointScenario = Static<typeof WhatIfPointScenarioSchema>

export const WhatIfRangeScenarioSchema = Type.Object(
  {
    StartDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The start date in the date range that you need the forecast results for.',
      }),
    ]),
    EndDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The end date in the date range that you need the forecast results for.',
      }),
    ]),
    Value: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description: 'The target value that you want to meet for the provided date range.',
      }),
    ]),
  },
  {
    ref: 'WhatIfRangeScenario',
    description: 'Provides the forecast to meet the target for a particular date range.',
  },
)

export type WhatIfRangeScenario = Static<typeof WhatIfRangeScenarioSchema>

export const ForecastScenarioSchema = Type.Object(
  {
    WhatIfPointScenario: Type.Optional(
      Type.Intersect([
        WhatIfPointScenarioSchema,
        Type.Any({ description: 'The what-if analysis forecast setup with the target date.' }),
      ]),
    ),
    WhatIfRangeScenario: Type.Optional(
      Type.Intersect([
        WhatIfRangeScenarioSchema,
        Type.Any({ description: 'The what-if analysis forecast setup with the date range.' }),
      ]),
    ),
  },
  {
    ref: 'ForecastScenario',
    description: 'The forecast scenario of a forecast in the line chart.',
  },
)

export type ForecastScenario = Static<typeof ForecastScenarioSchema>

export const ForecastConfigurationSchema = Type.Object(
  {
    ForecastProperties: Type.Optional(
      Type.Intersect([
        TimeBasedForecastPropertiesSchema,
        Type.Any({ description: 'The forecast properties setup of a forecast in the line chart.' }),
      ]),
    ),
    Scenario: Type.Optional(
      Type.Intersect([
        ForecastScenarioSchema,
        Type.Any({ description: 'The forecast scenario of a forecast in the line chart.' }),
      ]),
    ),
  },
  {
    ref: 'ForecastConfiguration',
    description: "The forecast configuration that is used in a line chart's display properties.",
  },
)

export type ForecastConfiguration = Static<typeof ForecastConfigurationSchema>

export const ForecastConfigurationListSchema = Type.Array(ForecastConfigurationSchema, {
  ref: 'ForecastConfigurationList',
  maxItems: 10,
})

export type ForecastConfigurationList = Static<typeof ForecastConfigurationListSchema>

export const LineChartTypeSchema = Type.Union(
  [Type.Literal('LINE'), Type.Literal('AREA'), Type.Literal('STACKED_AREA')],
  { ref: 'LineChartType' },
)

export type LineChartType = Static<typeof LineChartTypeSchema>

export const MissingDataTreatmentOptionSchema = Type.Union(
  [Type.Literal('INTERPOLATE'), Type.Literal('SHOW_AS_ZERO'), Type.Literal('SHOW_AS_BLANK')],
  { ref: 'MissingDataTreatmentOption' },
)

export type MissingDataTreatmentOption = Static<typeof MissingDataTreatmentOptionSchema>

export const MissingDataConfigurationSchema = Type.Object(
  {
    TreatmentOption: Type.Optional(
      Type.Intersect([
        MissingDataTreatmentOptionSchema,
        Type.Any({
          description:
            '<p>The treatment option that determines how missing data should be rendered. Choose from the following options:</p> <ul> <li> <p> <code>INTERPOLATE</code>: Interpolate missing values between the prior and the next known value.</p> </li> <li> <p> <code>SHOW_AS_ZERO</code>: Show missing values as the value <code>0</code>.</p> </li> <li> <p> <code>SHOW_AS_BLANK</code>: Display a blank space when rendering missing data.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'MissingDataConfiguration',
    description:
      'The configuration options that determine how missing data is treated during the rendering of a line chart.',
  },
)

export type MissingDataConfiguration = Static<typeof MissingDataConfigurationSchema>

export const MissingDataConfigurationListSchema = Type.Array(MissingDataConfigurationSchema, {
  ref: 'MissingDataConfigurationList',
  maxItems: 100,
})

export type MissingDataConfigurationList = Static<typeof MissingDataConfigurationListSchema>

export const LineSeriesAxisDisplayOptionsSchema = Type.Object(
  {
    AxisOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the line series axis.',
        }),
      ]),
    ),
    MissingDataConfigurations: Type.Optional(
      Type.Intersect([
        MissingDataConfigurationListSchema,
        Type.Any({
          description:
            'The configuration options that determine how missing data is treated during the rendering of a line chart.',
        }),
      ]),
    ),
  },
  {
    ref: 'LineSeriesAxisDisplayOptions',
    description: 'The series axis configuration of a line chart.',
  },
)

export type LineSeriesAxisDisplayOptions = Static<typeof LineSeriesAxisDisplayOptionsSchema>

export const LineInterpolationSchema = Type.Union(
  [Type.Literal('LINEAR'), Type.Literal('SMOOTH'), Type.Literal('STEPPED')],
  { ref: 'LineInterpolation' },
)

export type LineInterpolation = Static<typeof LineInterpolationSchema>

export const LineChartLineStyleSchema = Type.Union(
  [Type.Literal('SOLID'), Type.Literal('DOTTED'), Type.Literal('DASHED')],
  { ref: 'LineChartLineStyle' },
)

export type LineChartLineStyle = Static<typeof LineChartLineStyleSchema>

export const LineChartLineStyleSettingsSchema = Type.Object(
  {
    LineVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            'Configuration option that determines whether to show the line for the series.',
        }),
      ]),
    ),
    LineInterpolation: Type.Optional(
      Type.Intersect([
        LineInterpolationSchema,
        Type.Any({
          description:
            '<p>Interpolation style for line series.</p> <ul> <li> <p> <code>LINEAR</code>: Show as default, linear style.</p> </li> <li> <p> <code>SMOOTH</code>: Show as a smooth curve.</p> </li> <li> <p> <code>STEPPED</code>: Show steps in line.</p> </li> </ul>',
        }),
      ]),
    ),
    LineStyle: Type.Optional(
      Type.Intersect([
        LineChartLineStyleSchema,
        Type.Any({
          description:
            '<p>Line style for line series.</p> <ul> <li> <p> <code>SOLID</code>: Show as a solid line.</p> </li> <li> <p> <code>DOTTED</code>: Show as a dotted line.</p> </li> <li> <p> <code>DASHED</code>: Show as a dashed line.</p> </li> </ul>',
        }),
      ]),
    ),
    LineWidth: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({ description: 'Width that determines the line thickness.' }),
      ]),
    ),
  },
  {
    ref: 'LineChartLineStyleSettings',
    description: 'Line styles options for a line series in <code>LineChartVisual</code>.',
  },
)

export type LineChartLineStyleSettings = Static<typeof LineChartLineStyleSettingsSchema>

export const LineChartMarkerShapeSchema = Type.Union(
  [
    Type.Literal('CIRCLE'),
    Type.Literal('TRIANGLE'),
    Type.Literal('SQUARE'),
    Type.Literal('DIAMOND'),
    Type.Literal('ROUNDED_SQUARE'),
  ],
  { ref: 'LineChartMarkerShape' },
)

export type LineChartMarkerShape = Static<typeof LineChartMarkerShapeSchema>

export const LineChartMarkerStyleSettingsSchema = Type.Object(
  {
    MarkerVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            'Configuration option that determines whether to show the markers in the series.',
        }),
      ]),
    ),
    MarkerShape: Type.Optional(
      Type.Intersect([
        LineChartMarkerShapeSchema,
        Type.Any({
          description:
            '<p>Shape option for markers in the series.</p> <ul> <li> <p> <code>CIRCLE</code>: Show marker as a circle.</p> </li> <li> <p> <code>TRIANGLE</code>: Show marker as a triangle.</p> </li> <li> <p> <code>SQUARE</code>: Show marker as a square.</p> </li> <li> <p> <code>DIAMOND</code>: Show marker as a diamond.</p> </li> <li> <p> <code>ROUNDED_SQUARE</code>: Show marker as a rounded square.</p> </li> </ul>',
        }),
      ]),
    ),
    MarkerSize: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({ description: 'Size of marker in the series.' }),
      ]),
    ),
    MarkerColor: Type.Optional(
      Type.Intersect([HexColorSchema, Type.Any({ description: 'Color of marker in the series.' })]),
    ),
  },
  {
    ref: 'LineChartMarkerStyleSettings',
    description: 'Marker styles options for a line series in <code>LineChartVisual</code>.',
  },
)

export type LineChartMarkerStyleSettings = Static<typeof LineChartMarkerStyleSettingsSchema>

export const LineChartDefaultSeriesSettingsSchema = Type.Object(
  {
    AxisBinding: Type.Optional(
      Type.Intersect([
        AxisBindingSchema,
        Type.Any({ description: 'The axis to which you are binding all line series to.' }),
      ]),
    ),
    LineStyleSettings: Type.Optional(
      Type.Intersect([
        LineChartLineStyleSettingsSchema,
        Type.Any({ description: 'Line styles options for all line series in the visual.' }),
      ]),
    ),
    MarkerStyleSettings: Type.Optional(
      Type.Intersect([
        LineChartMarkerStyleSettingsSchema,
        Type.Any({ description: 'Marker styles options for all line series in the visual.' }),
      ]),
    ),
  },
  {
    ref: 'LineChartDefaultSeriesSettings',
    description:
      'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
  },
)

export type LineChartDefaultSeriesSettings = Static<typeof LineChartDefaultSeriesSettingsSchema>

export const LineChartSeriesSettingsSchema = Type.Object(
  {
    LineStyleSettings: Type.Optional(
      Type.Intersect([
        LineChartLineStyleSettingsSchema,
        Type.Any({
          description: 'Line styles options for a line series in <code>LineChartVisual</code>.',
        }),
      ]),
    ),
    MarkerStyleSettings: Type.Optional(
      Type.Intersect([
        LineChartMarkerStyleSettingsSchema,
        Type.Any({
          description: 'Marker styles options for a line series in <code>LineChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LineChartSeriesSettings',
    description: 'The options that determine the presentation of a line series in the visual',
  },
)

export type LineChartSeriesSettings = Static<typeof LineChartSeriesSettingsSchema>

export const FieldSeriesItemSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({
        description: 'The field ID of the field for which you are setting the axis binding.',
      }),
    ]),
    AxisBinding: Type.Intersect([
      AxisBindingSchema,
      Type.Any({ description: 'The axis that you are binding the field to.' }),
    ]),
    Settings: Type.Optional(
      Type.Intersect([
        LineChartSeriesSettingsSchema,
        Type.Any({
          description:
            'The options that determine the presentation of line series associated to the field.',
        }),
      ]),
    ),
  },
  { ref: 'FieldSeriesItem', description: 'The field series item configuration of a line chart.' },
)

export type FieldSeriesItem = Static<typeof FieldSeriesItemSchema>

export const DataFieldSeriesItemSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({
        description: 'The field ID of the field that you are setting the axis binding to.',
      }),
    ]),
    FieldValue: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description: 'The field value of the field that you are setting the axis binding to.',
        }),
      ]),
    ),
    AxisBinding: Type.Intersect([
      AxisBindingSchema,
      Type.Any({ description: 'The axis that you are binding the field to.' }),
    ]),
    Settings: Type.Optional(
      Type.Intersect([
        LineChartSeriesSettingsSchema,
        Type.Any({
          description:
            'The options that determine the presentation of line series associated to the field.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataFieldSeriesItem',
    description: 'The data field series item configuration of a line chart.',
  },
)

export type DataFieldSeriesItem = Static<typeof DataFieldSeriesItemSchema>

export const SeriesItemSchema = Type.Object(
  {
    FieldSeriesItem: Type.Optional(
      Type.Intersect([
        FieldSeriesItemSchema,
        Type.Any({ description: 'The field series item configuration of a line chart.' }),
      ]),
    ),
    DataFieldSeriesItem: Type.Optional(
      Type.Intersect([
        DataFieldSeriesItemSchema,
        Type.Any({ description: 'The data field series item configuration of a line chart.' }),
      ]),
    ),
  },
  {
    ref: 'SeriesItem',
    description:
      '<p>The series item configuration of a line chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type SeriesItem = Static<typeof SeriesItemSchema>

export const SeriesItemListSchema = Type.Array(SeriesItemSchema, {
  ref: 'SeriesItemList',
  maxItems: 10,
})

export type SeriesItemList = Static<typeof SeriesItemListSchema>

export const LineChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        LineChartFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a line chart.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        LineChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a line chart.' }),
      ]),
    ),
    ForecastConfigurations: Type.Optional(
      Type.Intersect([
        ForecastConfigurationListSchema,
        Type.Any({ description: 'The forecast configuration of a line chart.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        LineChartTypeSchema,
        Type.Any({ description: 'Determines the type of the line chart.' }),
      ]),
    ),
    SmallMultiplesOptions: Type.Optional(
      Type.Intersect([
        SmallMultiplesOptionsSchema,
        Type.Any({ description: 'The small multiples setup for the visual.' }),
      ]),
    ),
    XAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The options that determine the presentation of the x-axis.' }),
      ]),
    ),
    XAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the x-axis label.',
        }),
      ]),
    ),
    PrimaryYAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        LineSeriesAxisDisplayOptionsSchema,
        Type.Any({ description: 'The series axis configuration of a line chart.' }),
      ]),
    ),
    PrimaryYAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the y-axis label.',
        }),
      ]),
    ),
    SecondaryYAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        LineSeriesAxisDisplayOptionsSchema,
        Type.Any({ description: 'The series axis configuration of a line chart.' }),
      ]),
    ),
    SecondaryYAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the secondary y-axis label.',
        }),
      ]),
    ),
    DefaultSeriesSettings: Type.Optional(
      Type.Intersect([
        LineChartDefaultSeriesSettingsSchema,
        Type.Any({
          description:
            'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
        }),
      ]),
    ),
    Series: Type.Optional(
      Type.Intersect([
        SeriesItemListSchema,
        Type.Any({ description: 'The series item configuration of a line chart.' }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend configuration of a line chart.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({ description: 'The data label configuration of a line chart.' }),
      ]),
    ),
    ReferenceLines: Type.Optional(
      Type.Intersect([
        ReferenceLineListSchema,
        Type.Any({ description: 'The reference lines configuration of a line chart.' }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip configuration of a line chart.' }),
      ]),
    ),
    ContributionAnalysisDefaults: Type.Optional(
      Type.Intersect([
        ContributionAnalysisDefaultListSchema,
        Type.Any({
          description: "The default configuration of a line chart's contribution analysis.",
        }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The visual palette configuration of a line chart.' }),
      ]),
    ),
  },
  { ref: 'LineChartConfiguration', description: 'The configuration of a line chart.' },
)

export type LineChartConfiguration = Static<typeof LineChartConfigurationSchema>

export const LineChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        LineChartConfigurationSchema,
        Type.Any({ description: 'The configuration of a line chart.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'LineChartVisual',
    description:
      '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type LineChartVisual = Static<typeof LineChartVisualSchema>

export const HeatMapDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'HeatMapDimensionFieldList',
  maxItems: 1,
})

export type HeatMapDimensionFieldList = Static<typeof HeatMapDimensionFieldListSchema>

export const HeatMapMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'HeatMapMeasureFieldList',
  maxItems: 1,
})

export type HeatMapMeasureFieldList = Static<typeof HeatMapMeasureFieldListSchema>

export const HeatMapAggregatedFieldWellsSchema = Type.Object(
  {
    Rows: Type.Optional(
      Type.Intersect([
        HeatMapDimensionFieldListSchema,
        Type.Any({ description: 'The rows field well of a heat map.' }),
      ]),
    ),
    Columns: Type.Optional(
      Type.Intersect([
        HeatMapDimensionFieldListSchema,
        Type.Any({ description: 'The columns field well of a heat map.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        HeatMapMeasureFieldListSchema,
        Type.Any({ description: 'The values field well of a heat map.' }),
      ]),
    ),
  },
  { ref: 'HeatMapAggregatedFieldWells', description: 'The aggregated field wells of a heat map.' },
)

export type HeatMapAggregatedFieldWells = Static<typeof HeatMapAggregatedFieldWellsSchema>

export const HeatMapFieldWellsSchema = Type.Object(
  {
    HeatMapAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        HeatMapAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field wells of a heat map.' }),
      ]),
    ),
  },
  {
    ref: 'HeatMapFieldWells',
    description:
      '<p>The field well configuration of a heat map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type HeatMapFieldWells = Static<typeof HeatMapFieldWellsSchema>

export const HeatMapSortConfigurationSchema = Type.Object(
  {
    HeatMapRowSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The field sort configuration of the rows fields.' }),
      ]),
    ),
    HeatMapColumnSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({
          description:
            "The column sort configuration for heat map for columns that aren't a part of a field well.",
        }),
      ]),
    ),
    HeatMapRowItemsLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of rows that are displayed in a heat map.',
        }),
      ]),
    ),
    HeatMapColumnItemsLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of columns that are displayed in a heat map.',
        }),
      ]),
    ),
  },
  { ref: 'HeatMapSortConfiguration', description: 'The sort configuration of a heat map.' },
)

export type HeatMapSortConfiguration = Static<typeof HeatMapSortConfigurationSchema>

export const DataColorSchema = Type.Object(
  {
    Color: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The color that is applied to the data value.' }),
      ]),
    ),
    DataValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The data value that the color is applied to.' }),
      ]),
    ),
  },
  {
    ref: 'DataColor',
    description: 'Determines the color that is applied to a particular data value.',
  },
)

export type DataColor = Static<typeof DataColorSchema>

export const ColorScaleColorListSchema = Type.Array(DataColorSchema, {
  ref: 'ColorScaleColorList',
  minItems: 2,
  maxItems: 3,
})

export type ColorScaleColorList = Static<typeof ColorScaleColorListSchema>

export const ColorFillTypeSchema = Type.Union(
  [Type.Literal('DISCRETE'), Type.Literal('GRADIENT')],
  { ref: 'ColorFillType' },
)

export type ColorFillType = Static<typeof ColorFillTypeSchema>

export const ColorScaleSchema = Type.Object(
  {
    Colors: Type.Intersect([
      ColorScaleColorListSchema,
      Type.Any({ description: 'Determines the list of colors that are applied to the visual.' }),
    ]),
    ColorFillType: Type.Intersect([
      ColorFillTypeSchema,
      Type.Any({ description: 'Determines the color fill type.' }),
    ]),
    NullValueColor: Type.Optional(
      Type.Intersect([
        DataColorSchema,
        Type.Any({ description: 'Determines the color that is applied to null values.' }),
      ]),
    ),
  },
  { ref: 'ColorScale', description: 'Determines the color scale that is applied to the visual.' },
)

export type ColorScale = Static<typeof ColorScaleSchema>

export const HeatMapConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        HeatMapFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        HeatMapSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a heat map.' }),
      ]),
    ),
    RowLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The label options of the row that is displayed in a <code>heat map</code>.',
        }),
      ]),
    ),
    ColumnLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The label options of the column that is displayed in a heat map.',
        }),
      ]),
    ),
    ColorScale: Type.Optional(
      Type.Intersect([
        ColorScaleSchema,
        Type.Any({
          description: 'The color options (gradient color, point of divergence) in a heat map.',
        }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine if visual data labels are displayed.',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
  },
  { ref: 'HeatMapConfiguration', description: 'The configuration of a heat map.' },
)

export type HeatMapConfiguration = Static<typeof HeatMapConfigurationSchema>

export const HeatMapVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        HeatMapConfigurationSchema,
        Type.Any({ description: 'The configuration of a heat map.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'HeatMapVisual',
    description:
      '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type HeatMapVisual = Static<typeof HeatMapVisualSchema>

export const TreeMapDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'TreeMapDimensionFieldList',
  maxItems: 1,
})

export type TreeMapDimensionFieldList = Static<typeof TreeMapDimensionFieldListSchema>

export const TreeMapMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'TreeMapMeasureFieldList',
  maxItems: 1,
})

export type TreeMapMeasureFieldList = Static<typeof TreeMapMeasureFieldListSchema>

export const TreeMapAggregatedFieldWellsSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        TreeMapDimensionFieldListSchema,
        Type.Any({
          description:
            'The group by field well of a tree map. Values are grouped based on group by fields.',
        }),
      ]),
    ),
    Sizes: Type.Optional(
      Type.Intersect([
        TreeMapMeasureFieldListSchema,
        Type.Any({
          description:
            'The size field well of a tree map. Values are aggregated based on group by fields.',
        }),
      ]),
    ),
    Colors: Type.Optional(
      Type.Intersect([
        TreeMapMeasureFieldListSchema,
        Type.Any({
          description:
            'The color field well of a tree map. Values are grouped by aggregations based on group by fields.',
        }),
      ]),
    ),
  },
  { ref: 'TreeMapAggregatedFieldWells', description: 'Aggregated field wells of a tree map.' },
)

export type TreeMapAggregatedFieldWells = Static<typeof TreeMapAggregatedFieldWellsSchema>

export const TreeMapFieldWellsSchema = Type.Object(
  {
    TreeMapAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        TreeMapAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field wells of a tree map.' }),
      ]),
    ),
  },
  {
    ref: 'TreeMapFieldWells',
    description:
      '<p>The field wells of a tree map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type TreeMapFieldWells = Static<typeof TreeMapFieldWellsSchema>

export const TreeMapSortConfigurationSchema = Type.Object(
  {
    TreeMapSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of group by fields.' }),
      ]),
    ),
    TreeMapGroupItemsLimitConfiguration: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({ description: 'The limit on the number of groups that are displayed.' }),
      ]),
    ),
  },
  { ref: 'TreeMapSortConfiguration', description: 'The sort configuration of a tree map.' },
)

export type TreeMapSortConfiguration = Static<typeof TreeMapSortConfigurationSchema>

export const TreeMapConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        TreeMapFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        TreeMapSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a tree map.' }),
      ]),
    ),
    GroupLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility) of the groups that are displayed in a tree map.',
        }),
      ]),
    ),
    SizeLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility) of the sizes that are displayed in a tree map.',
        }),
      ]),
    ),
    ColorLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility) for the colors displayed in a tree map.',
        }),
      ]),
    ),
    ColorScale: Type.Optional(
      Type.Intersect([
        ColorScaleSchema,
        Type.Any({
          description: 'The color options (gradient color, point of divergence) of a tree map.',
        }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine if visual data labels are displayed.',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
  },
  { ref: 'TreeMapConfiguration', description: 'The configuration of a tree map.' },
)

export type TreeMapConfiguration = Static<typeof TreeMapConfigurationSchema>

export const TreeMapVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        TreeMapConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'TreeMapVisual',
    description:
      '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type TreeMapVisual = Static<typeof TreeMapVisualSchema>

export const GeospatialMapAggregatedFieldWellsSchema = Type.Object(
  {
    Geospatial: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({
          description:
            'The geospatial field wells of a geospatial map. Values are grouped by geospatial fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description:
            'The size field wells of a geospatial map. Values are aggregated based on geospatial fields.',
        }),
      ]),
    ),
    Colors: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The color field wells of a geospatial map.' }),
      ]),
    ),
  },
  {
    ref: 'GeospatialMapAggregatedFieldWells',
    description: 'The aggregated field wells for a geospatial map.',
  },
)

export type GeospatialMapAggregatedFieldWells = Static<
  typeof GeospatialMapAggregatedFieldWellsSchema
>

export const GeospatialMapFieldWellsSchema = Type.Object(
  {
    GeospatialMapAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        GeospatialMapAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field well for a geospatial map.' }),
      ]),
    ),
  },
  {
    ref: 'GeospatialMapFieldWells',
    description:
      '<p>The field wells of a <code>GeospatialMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type GeospatialMapFieldWells = Static<typeof GeospatialMapFieldWellsSchema>

export const LatitudeSchema = Type.Number({ ref: 'Latitude', minimum: -90, maximum: 90 })

export type Latitude = Static<typeof LatitudeSchema>

export const LongitudeSchema = Type.Number({ ref: 'Longitude', minimum: -1800, maximum: 1800 })

export type Longitude = Static<typeof LongitudeSchema>

export const GeospatialCoordinateBoundsSchema = Type.Object(
  {
    North: Type.Intersect([
      LatitudeSchema,
      Type.Any({
        description: 'The latitude of the north bound of the geospatial coordinate bounds.',
      }),
    ]),
    South: Type.Intersect([
      LatitudeSchema,
      Type.Any({
        description: 'The latitude of the south bound of the geospatial coordinate bounds.',
      }),
    ]),
    West: Type.Intersect([
      LongitudeSchema,
      Type.Any({
        description: 'The longitude of the west bound of the geospatial coordinate bounds.',
      }),
    ]),
    East: Type.Intersect([
      LongitudeSchema,
      Type.Any({
        description: 'The longitude of the east bound of the geospatial coordinate bounds.',
      }),
    ]),
  },
  {
    ref: 'GeospatialCoordinateBounds',
    description: 'The bound options (north, south, west, east) of the geospatial window options.',
  },
)

export type GeospatialCoordinateBounds = Static<typeof GeospatialCoordinateBoundsSchema>

export const MapZoomModeSchema = Type.Union([Type.Literal('AUTO'), Type.Literal('MANUAL')], {
  ref: 'MapZoomMode',
})

export type MapZoomMode = Static<typeof MapZoomModeSchema>

export const GeospatialWindowOptionsSchema = Type.Object(
  {
    Bounds: Type.Optional(
      Type.Intersect([
        GeospatialCoordinateBoundsSchema,
        Type.Any({
          description:
            'The bounds options (north, south, west, east) of the geospatial window options.',
        }),
      ]),
    ),
    MapZoomMode: Type.Optional(
      Type.Intersect([
        MapZoomModeSchema,
        Type.Any({
          description: 'The map zoom modes (manual, auto) of the geospatial window options.',
        }),
      ]),
    ),
  },
  {
    ref: 'GeospatialWindowOptions',
    description: 'The window options of the geospatial map visual.',
  },
)

export type GeospatialWindowOptions = Static<typeof GeospatialWindowOptionsSchema>

export const BaseMapStyleTypeSchema = Type.Union(
  [
    Type.Literal('LIGHT_GRAY'),
    Type.Literal('DARK_GRAY'),
    Type.Literal('STREET'),
    Type.Literal('IMAGERY'),
  ],
  { ref: 'BaseMapStyleType' },
)

export type BaseMapStyleType = Static<typeof BaseMapStyleTypeSchema>

export const GeospatialMapStyleOptionsSchema = Type.Object(
  {
    BaseMapStyle: Type.Optional(
      Type.Intersect([
        BaseMapStyleTypeSchema,
        Type.Any({ description: 'The base map style of the geospatial map.' }),
      ]),
    ),
  },
  { ref: 'GeospatialMapStyleOptions', description: 'The map style options of the geospatial map.' },
)

export type GeospatialMapStyleOptions = Static<typeof GeospatialMapStyleOptionsSchema>

export const GeospatialSelectedPointStyleSchema = Type.Union(
  [Type.Literal('POINT'), Type.Literal('CLUSTER')],
  { ref: 'GeospatialSelectedPointStyle' },
)

export type GeospatialSelectedPointStyle = Static<typeof GeospatialSelectedPointStyleSchema>

export const SimpleClusterMarkerSchema = Type.Object(
  {
    Color: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The color of the simple cluster marker.' }),
      ]),
    ),
  },
  { ref: 'SimpleClusterMarker', description: 'The simple cluster marker of the cluster marker.' },
)

export type SimpleClusterMarker = Static<typeof SimpleClusterMarkerSchema>

export const ClusterMarkerSchema = Type.Object(
  {
    SimpleClusterMarker: Type.Optional(
      Type.Intersect([
        SimpleClusterMarkerSchema,
        Type.Any({ description: 'The simple cluster marker of the cluster marker.' }),
      ]),
    ),
  },
  {
    ref: 'ClusterMarker',
    description: 'The cluster marker that is a part of the cluster marker configuration.',
  },
)

export type ClusterMarker = Static<typeof ClusterMarkerSchema>

export const ClusterMarkerConfigurationSchema = Type.Object(
  {
    ClusterMarker: Type.Optional(
      Type.Intersect([
        ClusterMarkerSchema,
        Type.Any({
          description: 'The cluster marker that is a part of the cluster marker configuration',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterMarkerConfiguration',
    description: 'The cluster marker configuration of the geospatial map selected point style.',
  },
)

export type ClusterMarkerConfiguration = Static<typeof ClusterMarkerConfigurationSchema>

export const GeospatialPointStyleOptionsSchema = Type.Object(
  {
    SelectedPointStyle: Type.Optional(
      Type.Intersect([
        GeospatialSelectedPointStyleSchema,
        Type.Any({
          description: 'The selected point styles (point, cluster) of the geospatial map.',
        }),
      ]),
    ),
    ClusterMarkerConfiguration: Type.Optional(
      Type.Intersect([
        ClusterMarkerConfigurationSchema,
        Type.Any({
          description: 'The cluster marker configuration of the geospatial point style.',
        }),
      ]),
    ),
  },
  { ref: 'GeospatialPointStyleOptions', description: 'The point style of the geospatial map.' },
)

export type GeospatialPointStyleOptions = Static<typeof GeospatialPointStyleOptionsSchema>

export const GeospatialMapConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        GeospatialMapFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
    WindowOptions: Type.Optional(
      Type.Intersect([
        GeospatialWindowOptionsSchema,
        Type.Any({ description: 'The window options of the geospatial map.' }),
      ]),
    ),
    MapStyleOptions: Type.Optional(
      Type.Intersect([
        GeospatialMapStyleOptionsSchema,
        Type.Any({ description: 'The map style options of the geospatial map.' }),
      ]),
    ),
    PointStyleOptions: Type.Optional(
      Type.Intersect([
        GeospatialPointStyleOptionsSchema,
        Type.Any({ description: 'The point style options of the geospatial map.' }),
      ]),
    ),
    VisualPalette: Type.Optional(VisualPaletteSchema),
  },
  {
    ref: 'GeospatialMapConfiguration',
    description: 'The configuration of a <code>GeospatialMapVisual</code>.',
  },
)

export type GeospatialMapConfiguration = Static<typeof GeospatialMapConfigurationSchema>

export const GeospatialMapVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        GeospatialMapConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'GeospatialMapVisual',
    description:
      '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type GeospatialMapVisual = Static<typeof GeospatialMapVisualSchema>

export const FilledMapDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'FilledMapDimensionFieldList',
  maxItems: 1,
})

export type FilledMapDimensionFieldList = Static<typeof FilledMapDimensionFieldListSchema>

export const FilledMapMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'FilledMapMeasureFieldList',
  maxItems: 1,
})

export type FilledMapMeasureFieldList = Static<typeof FilledMapMeasureFieldListSchema>

export const FilledMapAggregatedFieldWellsSchema = Type.Object(
  {
    Geospatial: Type.Optional(
      Type.Intersect([
        FilledMapDimensionFieldListSchema,
        Type.Any({
          description:
            'The aggregated location field well of the filled map. Values are grouped by location fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        FilledMapMeasureFieldListSchema,
        Type.Any({
          description:
            'The aggregated color field well of a filled map. Values are aggregated based on location fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'FilledMapAggregatedFieldWells',
    description: 'The aggregated field well of the filled map.',
  },
)

export type FilledMapAggregatedFieldWells = Static<typeof FilledMapAggregatedFieldWellsSchema>

export const FilledMapFieldWellsSchema = Type.Object(
  {
    FilledMapAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        FilledMapAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field well of the filled map.' }),
      ]),
    ),
  },
  {
    ref: 'FilledMapFieldWells',
    description:
      '<p>The field wells of a <code>FilledMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type FilledMapFieldWells = Static<typeof FilledMapFieldWellsSchema>

export const FilledMapSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the location fields.' }),
      ]),
    ),
  },
  {
    ref: 'FilledMapSortConfiguration',
    description: 'The sort configuration of a <code>FilledMapVisual</code>.',
  },
)

export type FilledMapSortConfiguration = Static<typeof FilledMapSortConfigurationSchema>

export const FilledMapConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        FilledMapFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        FilledMapSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a <code>FilledMapVisual</code>.' }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
    WindowOptions: Type.Optional(
      Type.Intersect([
        GeospatialWindowOptionsSchema,
        Type.Any({ description: 'The window options of the filled map visual.' }),
      ]),
    ),
    MapStyleOptions: Type.Optional(
      Type.Intersect([
        GeospatialMapStyleOptionsSchema,
        Type.Any({ description: 'The map style options of the filled map visual.' }),
      ]),
    ),
  },
  {
    ref: 'FilledMapConfiguration',
    description: 'The configuration for a <code>FilledMapVisual</code>.',
  },
)

export type FilledMapConfiguration = Static<typeof FilledMapConfigurationSchema>

export const ShapeConditionalFormatSchema = Type.Object(
  {
    BackgroundColor: Type.Intersect([
      ConditionalFormattingColorSchema,
      Type.Any({
        description:
          'The conditional formatting for the shape background color of a filled map visual.',
      }),
    ]),
  },
  {
    ref: 'ShapeConditionalFormat',
    description: 'The shape conditional formatting of a filled map visual.',
  },
)

export type ShapeConditionalFormat = Static<typeof ShapeConditionalFormatSchema>

export const FilledMapShapeConditionalFormattingSchema = Type.Object(
  {
    FieldId: Type.Intersect([
      FieldIdSchema,
      Type.Any({ description: 'The field ID of the filled map shape.' }),
    ]),
    Format: Type.Optional(
      Type.Intersect([
        ShapeConditionalFormatSchema,
        Type.Any({
          description:
            "The conditional formatting that determines the background color of a filled map's shape.",
        }),
      ]),
    ),
  },
  {
    ref: 'FilledMapShapeConditionalFormatting',
    description: 'The conditional formatting that determines the shape of the filled map.',
  },
)

export type FilledMapShapeConditionalFormatting = Static<
  typeof FilledMapShapeConditionalFormattingSchema
>

export const FilledMapConditionalFormattingOptionSchema = Type.Object(
  {
    Shape: Type.Intersect([
      FilledMapShapeConditionalFormattingSchema,
      Type.Any({
        description: 'The conditional formatting that determines the shape of the filled map.',
      }),
    ]),
  },
  {
    ref: 'FilledMapConditionalFormattingOption',
    description: 'Conditional formatting options of a <code>FilledMapVisual</code>.',
  },
)

export type FilledMapConditionalFormattingOption = Static<
  typeof FilledMapConditionalFormattingOptionSchema
>

export const FilledMapConditionalFormattingOptionListSchema = Type.Array(
  FilledMapConditionalFormattingOptionSchema,
  { ref: 'FilledMapConditionalFormattingOptionList', maxItems: 200 },
)

export type FilledMapConditionalFormattingOptionList = Static<
  typeof FilledMapConditionalFormattingOptionListSchema
>

export const FilledMapConditionalFormattingSchema = Type.Object(
  {
    ConditionalFormattingOptions: Type.Intersect([
      FilledMapConditionalFormattingOptionListSchema,
      Type.Any({
        description: 'Conditional formatting options of a <code>FilledMapVisual</code>.',
      }),
    ]),
  },
  {
    ref: 'FilledMapConditionalFormatting',
    description: 'The conditional formatting of a <code>FilledMapVisual</code>.',
  },
)

export type FilledMapConditionalFormatting = Static<typeof FilledMapConditionalFormattingSchema>

export const FilledMapVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        FilledMapConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    ConditionalFormatting: Type.Optional(
      Type.Intersect([
        FilledMapConditionalFormattingSchema,
        Type.Any({ description: 'The conditional formatting of a <code>FilledMapVisual</code>.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'FilledMapVisual',
    description:
      '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type FilledMapVisual = Static<typeof FilledMapVisualSchema>

export const FunnelChartDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'FunnelChartDimensionFieldList',
  maxItems: 1,
})

export type FunnelChartDimensionFieldList = Static<typeof FunnelChartDimensionFieldListSchema>

export const FunnelChartMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'FunnelChartMeasureFieldList',
  maxItems: 1,
})

export type FunnelChartMeasureFieldList = Static<typeof FunnelChartMeasureFieldListSchema>

export const FunnelChartAggregatedFieldWellsSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        FunnelChartDimensionFieldListSchema,
        Type.Any({
          description:
            'The category field wells of a funnel chart. Values are grouped by category fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        FunnelChartMeasureFieldListSchema,
        Type.Any({
          description:
            'The value field wells of a funnel chart. Values are aggregated based on categories.',
        }),
      ]),
    ),
  },
  {
    ref: 'FunnelChartAggregatedFieldWells',
    description: 'The field well configuration of a <code>FunnelChartVisual</code>.',
  },
)

export type FunnelChartAggregatedFieldWells = Static<typeof FunnelChartAggregatedFieldWellsSchema>

export const FunnelChartFieldWellsSchema = Type.Object(
  {
    FunnelChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        FunnelChartAggregatedFieldWellsSchema,
        Type.Any({
          description: 'The field well configuration of a <code>FunnelChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FunnelChartFieldWells',
    description:
      '<p>The field well configuration of a <code>FunnelChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type FunnelChartFieldWells = Static<typeof FunnelChartFieldWellsSchema>

export const FunnelChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the category fields.' }),
      ]),
    ),
    CategoryItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({ description: 'The limit on the number of categories displayed.' }),
      ]),
    ),
  },
  {
    ref: 'FunnelChartSortConfiguration',
    description: 'The sort configuration of a <code>FunnelChartVisual</code>.',
  },
)

export type FunnelChartSortConfiguration = Static<typeof FunnelChartSortConfigurationSchema>

export const FunnelChartMeasureDataLabelStyleSchema = Type.Union(
  [
    Type.Literal('VALUE_ONLY'),
    Type.Literal('PERCENTAGE_BY_FIRST_STAGE'),
    Type.Literal('PERCENTAGE_BY_PREVIOUS_STAGE'),
    Type.Literal('VALUE_AND_PERCENTAGE_BY_FIRST_STAGE'),
    Type.Literal('VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE'),
  ],
  { ref: 'FunnelChartMeasureDataLabelStyle' },
)

export type FunnelChartMeasureDataLabelStyle = Static<typeof FunnelChartMeasureDataLabelStyleSchema>

export const FunnelChartDataLabelOptionsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description: 'The visibility option that determines if data labels are displayed.',
        }),
      ]),
    ),
    CategoryLabelVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the category labels within the data labels.' }),
      ]),
    ),
    MeasureLabelVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of the measure labels within the data labels.' }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        DataLabelPositionSchema,
        Type.Any({
          description:
            'Determines the positioning of the data label relative to a section of the funnel.',
        }),
      ]),
    ),
    LabelFontConfiguration: Type.Optional(
      Type.Intersect([
        FontConfigurationSchema,
        Type.Any({
          description:
            '<p>The font configuration for the data labels.</p> <p>Only the <code>FontSize</code> attribute of the font configuration is used for data labels.</p>',
        }),
      ]),
    ),
    LabelColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The color of the data label text.' }),
      ]),
    ),
    MeasureDataLabelStyle: Type.Optional(
      Type.Intersect([
        FunnelChartMeasureDataLabelStyleSchema,
        Type.Any({ description: 'Determines the style of the metric labels.' }),
      ]),
    ),
  },
  {
    ref: 'FunnelChartDataLabelOptions',
    description: 'The options that determine the presentation of the data labels.',
  },
)

export type FunnelChartDataLabelOptions = Static<typeof FunnelChartDataLabelOptionsSchema>

export const FunnelChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        FunnelChartFieldWellsSchema,
        Type.Any({
          description: 'The field well configuration of a <code>FunnelChartVisual</code>.',
        }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        FunnelChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a <code>FunnelChartVisual</code>.' }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options of the categories that are displayed in a <code>FunnelChartVisual</code>.',
        }),
      ]),
    ),
    ValueLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options for the values that are displayed in a <code>FunnelChartVisual</code>.',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip configuration of a <code>FunnelChartVisual</code>.' }),
      ]),
    ),
    DataLabelOptions: Type.Optional(
      Type.Intersect([
        FunnelChartDataLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the data labels.',
        }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({
          description: 'The visual palette configuration of a <code>FunnelChartVisual</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FunnelChartConfiguration',
    description: 'The configuration of a <code>FunnelChartVisual</code>.',
  },
)

export type FunnelChartConfiguration = Static<typeof FunnelChartConfigurationSchema>

export const FunnelChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        FunnelChartConfigurationSchema,
        Type.Any({ description: 'The configuration of a <code>FunnelChartVisual</code>.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'FunnelChartVisual',
    description:
      '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type FunnelChartVisual = Static<typeof FunnelChartVisualSchema>

export const ScatterPlotCategoricallyAggregatedFieldWellsSchema = Type.Object(
  {
    XAxis: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description:
            '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is aggregated by category.</p>',
        }),
      ]),
    ),
    YAxis: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description:
            '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is aggregated by category.</p>',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The category field well of a scatter plot.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The size field well of a scatter plot.' }),
      ]),
    ),
  },
  {
    ref: 'ScatterPlotCategoricallyAggregatedFieldWells',
    description: 'The aggregated field well of a scatter plot.',
  },
)

export type ScatterPlotCategoricallyAggregatedFieldWells = Static<
  typeof ScatterPlotCategoricallyAggregatedFieldWellsSchema
>

export const ScatterPlotUnaggregatedFieldWellsSchema = Type.Object(
  {
    XAxis: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({
          description:
            '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is a dimension field and cannot be aggregated.</p>',
        }),
      ]),
    ),
    YAxis: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({
          description:
            '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is a dimension field and cannot be aggregated.</p>',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The size field well of a scatter plot.' }),
      ]),
    ),
  },
  {
    ref: 'ScatterPlotUnaggregatedFieldWells',
    description: 'The unaggregated field wells of a scatter plot.',
  },
)

export type ScatterPlotUnaggregatedFieldWells = Static<
  typeof ScatterPlotUnaggregatedFieldWellsSchema
>

export const ScatterPlotFieldWellsSchema = Type.Object(
  {
    ScatterPlotCategoricallyAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        ScatterPlotCategoricallyAggregatedFieldWellsSchema,
        Type.Any({
          description:
            'The aggregated field wells of a scatter plot. Scatter plots that have a field in the category (group/color) field will have aggregated field wells. The x and y-axes of these scatter plots are aggregated by category.',
        }),
      ]),
    ),
    ScatterPlotUnaggregatedFieldWells: Type.Optional(
      Type.Intersect([
        ScatterPlotUnaggregatedFieldWellsSchema,
        Type.Any({
          description:
            'The unaggregated field wells of a scatter plot. Scatter plots without a category field well have unaggregated field wells. The x and y-axes of these scatter plots are unaggregated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScatterPlotFieldWells',
    description:
      '<p>The field well configuration of a scatter plot.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type ScatterPlotFieldWells = Static<typeof ScatterPlotFieldWellsSchema>

export const ScatterPlotConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        ScatterPlotFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    XAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's x-axis.",
        }),
      ]),
    ),
    XAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            "The label display options (grid line, range, scale, and axis step) of the scatter plot's x-axis.",
        }),
      ]),
    ),
    YAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's y-axis.",
        }),
      ]),
    ),
    YAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            "The label display options (grid line, range, scale, and axis step) of the scatter plot's y-axis.",
        }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine if visual data labels are displayed.',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The palette (chart color) display setup of the visual.' }),
      ]),
    ),
  },
  { ref: 'ScatterPlotConfiguration', description: 'The configuration of a scatter plot.' },
)

export type ScatterPlotConfiguration = Static<typeof ScatterPlotConfigurationSchema>

export const ScatterPlotVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        ScatterPlotConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScatterPlotVisual',
    description:
      '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type ScatterPlotVisual = Static<typeof ScatterPlotVisualSchema>

export const ComboChartAggregatedFieldWellsSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The aggregated category field wells of a combo chart.' }),
      ]),
    ),
    BarValues: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description: 'The aggregated <code>BarValues</code> field well of a combo chart.',
        }),
      ]),
    ),
    Colors: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The aggregated colors field well of a combo chart.' }),
      ]),
    ),
    LineValues: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({
          description: 'The aggregated <code>LineValues</code> field well of a combo chart.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComboChartAggregatedFieldWells',
    description: 'The aggregated field wells of a combo chart.',
  },
)

export type ComboChartAggregatedFieldWells = Static<typeof ComboChartAggregatedFieldWellsSchema>

export const ComboChartFieldWellsSchema = Type.Object(
  {
    ComboChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        ComboChartAggregatedFieldWellsSchema,
        Type.Any({
          description:
            'The aggregated field wells of a combo chart. Combo charts only have aggregated field wells. Columns in a combo chart are aggregated by category.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComboChartFieldWells',
    description:
      '<p>The field wells of the visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type ComboChartFieldWells = Static<typeof ComboChartFieldWellsSchema>

export const ComboChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({
          description: 'The sort configuration of the category field well in a combo chart.',
        }),
      ]),
    ),
    CategoryItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The item limit configuration for the category field well of a combo chart.',
        }),
      ]),
    ),
    ColorSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({
          description: 'The sort configuration of the color field well in a combo chart.',
        }),
      ]),
    ),
    ColorItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The item limit configuration of the color field well in a combo chart.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComboChartSortConfiguration',
    description: 'The sort configuration of a <code>ComboChartVisual</code>.',
  },
)

export type ComboChartSortConfiguration = Static<typeof ComboChartSortConfigurationSchema>

export const ComboChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        ComboChartFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        ComboChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a <code>ComboChartVisual</code>.' }),
      ]),
    ),
    BarsArrangement: Type.Optional(
      Type.Intersect([
        BarsArrangementSchema,
        Type.Any({
          description:
            '<p>Determines the bar arrangement in a combo chart. The following are valid values in this structure:</p> <ul> <li> <p> <code>CLUSTERED</code>: For clustered bar combo charts.</p> </li> <li> <p> <code>STACKED</code>: For stacked bar combo charts.</p> </li> <li> <p> <code>STACKED_PERCENT</code>: Do not use. If you use this value, the operation returns a validation error.</p> </li> </ul>',
        }),
      ]),
    ),
    CategoryAxis: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The category axis of a combo chart.' }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility, and sort icon visibility) of a combo chart category (group/color) field well.',
        }),
      ]),
    ),
    PrimaryYAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            "The label display options (grid line, range, scale, and axis step) of a combo chart's primary y-axis (bar) field well.",
        }),
      ]),
    ),
    PrimaryYAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            "The label options (label text, label visibility, and sort icon visibility) of a combo chart's primary y-axis (bar) field well.",
        }),
      ]),
    ),
    SecondaryYAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            "The label display options (grid line, range, scale, axis step) of a combo chart's secondary y-axis (line) field well.",
        }),
      ]),
    ),
    SecondaryYAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            "The label options (label text, label visibility, and sort icon visibility) of a combo chart's secondary y-axis(line) field well.",
        }),
      ]),
    ),
    ColorLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            "The label options (label text, label visibility, and sort icon visibility) of a combo chart's color field well.",
        }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    BarDataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description:
            '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a bar in a combo chart.</p>',
        }),
      ]),
    ),
    LineDataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({
          description:
            '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a line in a combo chart.</p>',
        }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
    ReferenceLines: Type.Optional(
      Type.Intersect([
        ReferenceLineListSchema,
        Type.Any({ description: 'The reference line setup of the visual.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The palette (chart color) display setup of the visual.' }),
      ]),
    ),
  },
  {
    ref: 'ComboChartConfiguration',
    description: 'The configuration of a <code>ComboChartVisual</code>.',
  },
)

export type ComboChartConfiguration = Static<typeof ComboChartConfigurationSchema>

export const ComboChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        ComboChartConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComboChartVisual',
    description:
      '<p>A combo chart.</p> <p>The <code>ComboChartVisual</code> includes stacked bar combo charts and clustered bar combo charts</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type ComboChartVisual = Static<typeof ComboChartVisualSchema>

export const BoxPlotDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'BoxPlotDimensionFieldList',
  maxItems: 1,
})

export type BoxPlotDimensionFieldList = Static<typeof BoxPlotDimensionFieldListSchema>

export const BoxPlotMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'BoxPlotMeasureFieldList',
  maxItems: 5,
})

export type BoxPlotMeasureFieldList = Static<typeof BoxPlotMeasureFieldListSchema>

export const BoxPlotAggregatedFieldWellsSchema = Type.Object(
  {
    GroupBy: Type.Optional(
      Type.Intersect([
        BoxPlotDimensionFieldListSchema,
        Type.Any({
          description:
            'The group by field well of a box plot chart. Values are grouped based on group by fields.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        BoxPlotMeasureFieldListSchema,
        Type.Any({
          description:
            'The value field well of a box plot chart. Values are aggregated based on group by fields.',
        }),
      ]),
    ),
  },
  { ref: 'BoxPlotAggregatedFieldWells', description: 'The aggregated field well for a box plot.' },
)

export type BoxPlotAggregatedFieldWells = Static<typeof BoxPlotAggregatedFieldWellsSchema>

export const BoxPlotFieldWellsSchema = Type.Object(
  {
    BoxPlotAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        BoxPlotAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field wells of a box plot.' }),
      ]),
    ),
  },
  {
    ref: 'BoxPlotFieldWells',
    description:
      '<p>The field wells of a <code>BoxPlotVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type BoxPlotFieldWells = Static<typeof BoxPlotFieldWellsSchema>

export const BoxPlotSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of a group by fields.' }),
      ]),
    ),
    PaginationConfiguration: Type.Optional(
      Type.Intersect([
        PaginationConfigurationSchema,
        Type.Any({ description: 'The pagination configuration of a table visual or box plot.' }),
      ]),
    ),
  },
  {
    ref: 'BoxPlotSortConfiguration',
    description: 'The sort configuration of a <code>BoxPlotVisual</code>.',
  },
)

export type BoxPlotSortConfiguration = Static<typeof BoxPlotSortConfigurationSchema>

export const BoxPlotFillStyleSchema = Type.Union(
  [Type.Literal('SOLID'), Type.Literal('TRANSPARENT')],
  { ref: 'BoxPlotFillStyle' },
)

export type BoxPlotFillStyle = Static<typeof BoxPlotFillStyleSchema>

export const BoxPlotStyleOptionsSchema = Type.Object(
  {
    FillStyle: Type.Optional(
      Type.Intersect([
        BoxPlotFillStyleSchema,
        Type.Any({ description: 'The fill styles (solid, transparent) of the box plot.' }),
      ]),
    ),
  },
  { ref: 'BoxPlotStyleOptions', description: 'The style options of the box plot.' },
)

export type BoxPlotStyleOptions = Static<typeof BoxPlotStyleOptionsSchema>

export const BoxPlotOptionsSchema = Type.Object(
  {
    StyleOptions: Type.Optional(
      Type.Intersect([
        BoxPlotStyleOptionsSchema,
        Type.Any({ description: 'The style options of the box plot.' }),
      ]),
    ),
    OutlierVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of the outlier in a box plot.' }),
      ]),
    ),
    AllDataPointsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'Determines the visibility of all data points of the box plot.' }),
      ]),
    ),
  },
  { ref: 'BoxPlotOptions', description: 'The options of a box plot visual.' },
)

export type BoxPlotOptions = Static<typeof BoxPlotOptionsSchema>

export const BoxPlotChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        BoxPlotFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        BoxPlotSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a <code>BoxPlotVisual</code>.' }),
      ]),
    ),
    BoxPlotOptions: Type.Optional(
      Type.Intersect([
        BoxPlotOptionsSchema,
        Type.Any({ description: 'The box plot chart options for a box plot visual' }),
      ]),
    ),
    CategoryAxis: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            'The label display options (grid line, range, scale, axis step) of a box plot category.',
        }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility and sort Icon visibility) of a box plot category.',
        }),
      ]),
    ),
    PrimaryYAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description:
            'The label display options (grid line, range, scale, axis step) of a box plot category.',
        }),
      ]),
    ),
    PrimaryYAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility and sort icon visibility) of a box plot value.',
        }),
      ]),
    ),
    Legend: Type.Optional(LegendOptionsSchema),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip display setup of the visual.' }),
      ]),
    ),
    ReferenceLines: Type.Optional(
      Type.Intersect([
        ReferenceLineListSchema,
        Type.Any({ description: 'The reference line setup of the visual.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The palette (chart color) display setup of the visual.' }),
      ]),
    ),
  },
  {
    ref: 'BoxPlotChartConfiguration',
    description: 'The configuration of a <code>BoxPlotVisual</code>.',
  },
)

export type BoxPlotChartConfiguration = Static<typeof BoxPlotChartConfigurationSchema>

export const BoxPlotVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        BoxPlotChartConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'BoxPlotVisual',
    description:
      '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type BoxPlotVisual = Static<typeof BoxPlotVisualSchema>

export const WaterfallChartAggregatedFieldWellsSchema = Type.Object(
  {
    Categories: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The category field wells of a waterfall visual.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The value field wells of a waterfall visual.' }),
      ]),
    ),
    Breakdowns: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The breakdown field wells of a waterfall visual.' }),
      ]),
    ),
  },
  {
    ref: 'WaterfallChartAggregatedFieldWells',
    description: 'The field well configuration of a waterfall visual.',
  },
)

export type WaterfallChartAggregatedFieldWells = Static<
  typeof WaterfallChartAggregatedFieldWellsSchema
>

export const WaterfallChartFieldWellsSchema = Type.Object(
  {
    WaterfallChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        WaterfallChartAggregatedFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a waterfall visual.' }),
      ]),
    ),
  },
  {
    ref: 'WaterfallChartFieldWells',
    description: 'The field well configuration of a waterfall visual.',
  },
)

export type WaterfallChartFieldWells = Static<typeof WaterfallChartFieldWellsSchema>

export const WaterfallChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the category fields.' }),
      ]),
    ),
    BreakdownItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({ description: 'The limit on the number of bar groups that are displayed.' }),
      ]),
    ),
  },
  {
    ref: 'WaterfallChartSortConfiguration',
    description: 'The sort configuration of a waterfall visual.',
  },
)

export type WaterfallChartSortConfiguration = Static<typeof WaterfallChartSortConfigurationSchema>

export const WaterfallChartOptionsSchema = Type.Object(
  {
    TotalBarLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This option determines the total bar label of a waterfall visual.',
        }),
      ]),
    ),
  },
  {
    ref: 'WaterfallChartOptions',
    description: 'The options that determine the presentation of a waterfall visual.',
  },
)

export type WaterfallChartOptions = Static<typeof WaterfallChartOptionsSchema>

export const WaterfallChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        WaterfallChartFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a waterfall visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        WaterfallChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a waterfall visual.' }),
      ]),
    ),
    WaterfallChartOptions: Type.Optional(
      Type.Intersect([
        WaterfallChartOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of a waterfall visual.',
        }),
      ]),
    ),
    CategoryAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the category axis label.',
        }),
      ]),
    ),
    CategoryAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the category axis.',
        }),
      ]),
    ),
    PrimaryYAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the y-axis label.',
        }),
      ]),
    ),
    PrimaryYAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The options that determine the presentation of the y-axis.' }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend configuration of a waterfall visual.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({ description: 'The data label configuration of a waterfall visual.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The visual palette configuration of a waterfall visual.' }),
      ]),
    ),
  },
  { ref: 'WaterfallChartConfiguration', description: 'The configuration for a waterfall visual.' },
)

export type WaterfallChartConfiguration = Static<typeof WaterfallChartConfigurationSchema>

export const WaterfallVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        WaterfallChartConfigurationSchema,
        Type.Any({ description: 'The configuration for a waterfall visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'WaterfallVisual',
    description:
      '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type WaterfallVisual = Static<typeof WaterfallVisualSchema>

export const HistogramMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'HistogramMeasureFieldList',
  maxItems: 1,
})

export type HistogramMeasureFieldList = Static<typeof HistogramMeasureFieldListSchema>

export const HistogramAggregatedFieldWellsSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        HistogramMeasureFieldListSchema,
        Type.Any({
          description:
            'The value field wells of a histogram. Values are aggregated by <code>COUNT</code> or <code>DISTINCT_COUNT</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'HistogramAggregatedFieldWells',
    description: 'The field well configuration of a histogram.',
  },
)

export type HistogramAggregatedFieldWells = Static<typeof HistogramAggregatedFieldWellsSchema>

export const HistogramFieldWellsSchema = Type.Object(
  {
    HistogramAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        HistogramAggregatedFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a histogram.' }),
      ]),
    ),
  },
  { ref: 'HistogramFieldWells', description: 'The field well configuration of a histogram.' },
)

export type HistogramFieldWells = Static<typeof HistogramFieldWellsSchema>

export const HistogramBinTypeSchema = Type.Union(
  [Type.Literal('BIN_COUNT'), Type.Literal('BIN_WIDTH')],
  { ref: 'HistogramBinType' },
)

export type HistogramBinType = Static<typeof HistogramBinTypeSchema>

export const BinCountValueSchema = Type.Integer({ ref: 'BinCountValue', minimum: 0 })

export type BinCountValue = Static<typeof BinCountValueSchema>

export const BinCountOptionsSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BinCountValueSchema,
        Type.Any({ description: 'The options that determine the bin count value.' }),
      ]),
    ),
  },
  {
    ref: 'BinCountOptions',
    description: 'The options that determine the bin count of a histogram.',
  },
)

export type BinCountOptions = Static<typeof BinCountOptionsSchema>

export const BinWidthValueSchema = Type.Number({ ref: 'BinWidthValue', minimum: 0 })

export type BinWidthValue = Static<typeof BinWidthValueSchema>

export const BinCountLimitSchema = Type.Integer({ ref: 'BinCountLimit', minimum: 0, maximum: 1000 })

export type BinCountLimit = Static<typeof BinCountLimitSchema>

export const BinWidthOptionsSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BinWidthValueSchema,
        Type.Any({ description: 'The options that determine the bin width value.' }),
      ]),
    ),
    BinCountLimit: Type.Optional(
      Type.Intersect([
        BinCountLimitSchema,
        Type.Any({ description: 'The options that determine the bin count limit.' }),
      ]),
    ),
  },
  {
    ref: 'BinWidthOptions',
    description: 'The options that determine the bin width of a histogram.',
  },
)

export type BinWidthOptions = Static<typeof BinWidthOptionsSchema>

export const HistogramBinOptionsSchema = Type.Object(
  {
    SelectedBinType: Type.Optional(
      Type.Intersect([
        HistogramBinTypeSchema,
        Type.Any({ description: 'The options that determine the selected bin type.' }),
      ]),
    ),
    BinCount: Type.Optional(
      Type.Intersect([
        BinCountOptionsSchema,
        Type.Any({ description: 'The options that determine the bin count of a histogram.' }),
      ]),
    ),
    BinWidth: Type.Optional(
      Type.Intersect([
        BinWidthOptionsSchema,
        Type.Any({ description: 'The options that determine the bin width of a histogram.' }),
      ]),
    ),
    StartValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The options that determine the bin start value.' }),
      ]),
    ),
  },
  {
    ref: 'HistogramBinOptions',
    description: 'The options that determine the presentation of histogram bins.',
  },
)

export type HistogramBinOptions = Static<typeof HistogramBinOptionsSchema>

export const HistogramConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        HistogramFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a histogram.' }),
      ]),
    ),
    XAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The options that determine the presentation of the x-axis.' }),
      ]),
    ),
    XAxisLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description: 'The options that determine the presentation of the x-axis label.',
        }),
      ]),
    ),
    YAxisDisplayOptions: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The options that determine the presentation of the y-axis.' }),
      ]),
    ),
    BinOptions: Type.Optional(
      Type.Intersect([
        HistogramBinOptionsSchema,
        Type.Any({ description: 'The options that determine the presentation of histogram bins.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({ description: 'The data label configuration of a histogram.' }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        TooltipOptionsSchema,
        Type.Any({ description: 'The tooltip configuration of a histogram.' }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The visual palette configuration of a histogram.' }),
      ]),
    ),
  },
  {
    ref: 'HistogramConfiguration',
    description: 'The configuration for a <code>HistogramVisual</code>.',
  },
)

export type HistogramConfiguration = Static<typeof HistogramConfigurationSchema>

export const HistogramVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        HistogramConfigurationSchema,
        Type.Any({ description: 'The configuration for a <code>HistogramVisual</code>.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'HistogramVisual',
    description:
      '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type HistogramVisual = Static<typeof HistogramVisualSchema>

export const WordCloudDimensionFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'WordCloudDimensionFieldList',
  maxItems: 10,
})

export type WordCloudDimensionFieldList = Static<typeof WordCloudDimensionFieldListSchema>

export const WordCloudMeasureFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'WordCloudMeasureFieldList',
  maxItems: 1,
})

export type WordCloudMeasureFieldList = Static<typeof WordCloudMeasureFieldListSchema>

export const WordCloudAggregatedFieldWellsSchema = Type.Object(
  {
    GroupBy: Type.Optional(
      Type.Intersect([
        WordCloudDimensionFieldListSchema,
        Type.Any({
          description:
            'The group by field well of a word cloud. Values are grouped by group by fields.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        WordCloudMeasureFieldListSchema,
        Type.Any({
          description:
            'The size field well of a word cloud. Values are aggregated based on group by fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'WordCloudAggregatedFieldWells',
    description: 'The aggregated field wells of a word cloud.',
  },
)

export type WordCloudAggregatedFieldWells = Static<typeof WordCloudAggregatedFieldWellsSchema>

export const WordCloudFieldWellsSchema = Type.Object(
  {
    WordCloudAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        WordCloudAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field wells of a word cloud.' }),
      ]),
    ),
  },
  {
    ref: 'WordCloudFieldWells',
    description:
      '<p>The field wells of a word cloud visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type WordCloudFieldWells = Static<typeof WordCloudFieldWellsSchema>

export const WordCloudSortConfigurationSchema = Type.Object(
  {
    CategoryItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description: 'The limit on the number of groups that are displayed in a word cloud.',
        }),
      ]),
    ),
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of group by fields.' }),
      ]),
    ),
  },
  {
    ref: 'WordCloudSortConfiguration',
    description: 'The sort configuration of a word cloud visual.',
  },
)

export type WordCloudSortConfiguration = Static<typeof WordCloudSortConfigurationSchema>

export const WordCloudWordOrientationSchema = Type.Union(
  [Type.Literal('HORIZONTAL'), Type.Literal('HORIZONTAL_AND_VERTICAL')],
  { ref: 'WordCloudWordOrientation' },
)

export type WordCloudWordOrientation = Static<typeof WordCloudWordOrientationSchema>

export const WordCloudWordScalingSchema = Type.Union(
  [Type.Literal('EMPHASIZE'), Type.Literal('NORMAL')],
  { ref: 'WordCloudWordScaling' },
)

export type WordCloudWordScaling = Static<typeof WordCloudWordScalingSchema>

export const WordCloudCloudLayoutSchema = Type.Union(
  [Type.Literal('FLUID'), Type.Literal('NORMAL')],
  { ref: 'WordCloudCloudLayout' },
)

export type WordCloudCloudLayout = Static<typeof WordCloudCloudLayoutSchema>

export const WordCloudWordCasingSchema = Type.Union(
  [Type.Literal('LOWER_CASE'), Type.Literal('EXISTING_CASE')],
  { ref: 'WordCloudWordCasing' },
)

export type WordCloudWordCasing = Static<typeof WordCloudWordCasingSchema>

export const WordCloudWordPaddingSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SMALL'), Type.Literal('MEDIUM'), Type.Literal('LARGE')],
  { ref: 'WordCloudWordPadding' },
)

export type WordCloudWordPadding = Static<typeof WordCloudWordPaddingSchema>

export const WordCloudMaximumStringLengthSchema = Type.Integer({
  ref: 'WordCloudMaximumStringLength',
  minimum: 1,
  maximum: 100,
})

export type WordCloudMaximumStringLength = Static<typeof WordCloudMaximumStringLengthSchema>

export const WordCloudOptionsSchema = Type.Object(
  {
    WordOrientation: Type.Optional(
      Type.Intersect([
        WordCloudWordOrientationSchema,
        Type.Any({
          description:
            'The word orientation options (horizontal, horizontal_and_vertical) for the words in a word cloud.',
        }),
      ]),
    ),
    WordScaling: Type.Optional(
      Type.Intersect([
        WordCloudWordScalingSchema,
        Type.Any({
          description:
            'The word scaling options (emphasize, normal) for the words in a word cloud.',
        }),
      ]),
    ),
    CloudLayout: Type.Optional(
      Type.Intersect([
        WordCloudCloudLayoutSchema,
        Type.Any({ description: 'The cloud layout options (fluid, normal) of a word cloud.' }),
      ]),
    ),
    WordCasing: Type.Optional(
      Type.Intersect([
        WordCloudWordCasingSchema,
        Type.Any({
          description:
            'The word casing options (lower_case, existing_case) for the words in a word cloud.',
        }),
      ]),
    ),
    WordPadding: Type.Optional(
      Type.Intersect([
        WordCloudWordPaddingSchema,
        Type.Any({
          description:
            'The word padding options (none, small, medium, large) for the words in a word cloud.',
        }),
      ]),
    ),
    MaximumStringLength: Type.Optional(
      Type.Intersect([
        WordCloudMaximumStringLengthSchema,
        Type.Any({ description: 'The length limit of each word from 1-100.' }),
      ]),
    ),
  },
  { ref: 'WordCloudOptions', description: 'The word cloud options for a word cloud visual.' },
)

export type WordCloudOptions = Static<typeof WordCloudOptionsSchema>

export const WordCloudChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        WordCloudFieldWellsSchema,
        Type.Any({ description: 'The field wells of the visual.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        WordCloudSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a word cloud visual.' }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({
          description:
            'The label options (label text, label visibility, and sort icon visibility) for the word cloud category.',
        }),
      ]),
    ),
    WordCloudOptions: Type.Optional(
      Type.Intersect([
        WordCloudOptionsSchema,
        Type.Any({ description: 'The options for a word cloud visual.' }),
      ]),
    ),
  },
  { ref: 'WordCloudChartConfiguration', description: 'The configuration of a word cloud visual.' },
)

export type WordCloudChartConfiguration = Static<typeof WordCloudChartConfigurationSchema>

export const WordCloudVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        WordCloudChartConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  {
    ref: 'WordCloudVisual',
    description:
      '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type WordCloudVisual = Static<typeof WordCloudVisualSchema>

export const TopBottomRankedComputationResultSizeSchema = Type.Integer({
  ref: 'TopBottomRankedComputationResultSize',
  minimum: 1,
  maximum: 20,
})

export type TopBottomRankedComputationResultSize = Static<
  typeof TopBottomRankedComputationResultSizeSchema
>

export const TopBottomComputationTypeSchema = Type.Union(
  [Type.Literal('TOP'), Type.Literal('BOTTOM')],
  { ref: 'TopBottomComputationType' },
)

export type TopBottomComputationType = Static<typeof TopBottomComputationTypeSchema>

export const TopBottomRankedComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Category: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The category field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
    ResultSize: Type.Optional(
      Type.Intersect([
        TopBottomRankedComputationResultSizeSchema,
        Type.Any({ description: 'The result size of a top and bottom ranked computation.' }),
      ]),
    ),
    Type: Type.Intersect([
      TopBottomComputationTypeSchema,
      Type.Any({
        description:
          '<p>The computation type. Choose one of the following options:</p> <ul> <li> <p>TOP: A top ranked computation.</p> </li> <li> <p>BOTTOM: A bottom ranked computation.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'TopBottomRankedComputation',
    description: 'The top ranked and bottom ranked computation configuration.',
  },
)

export type TopBottomRankedComputation = Static<typeof TopBottomRankedComputationSchema>

export const TopBottomMoversComputationMoverSizeSchema = Type.Integer({
  ref: 'TopBottomMoversComputationMoverSize',
  minimum: 1,
  maximum: 20,
})

export type TopBottomMoversComputationMoverSize = Static<
  typeof TopBottomMoversComputationMoverSizeSchema
>

export const TopBottomSortOrderSchema = Type.Union(
  [Type.Literal('PERCENT_DIFFERENCE'), Type.Literal('ABSOLUTE_DIFFERENCE')],
  { ref: 'TopBottomSortOrder' },
)

export type TopBottomSortOrder = Static<typeof TopBottomSortOrderSchema>

export const TopBottomMoversComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    Category: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The category field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
    MoverSize: Type.Optional(
      Type.Intersect([
        TopBottomMoversComputationMoverSizeSchema,
        Type.Any({ description: 'The mover size setup of the top and bottom movers computation.' }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        TopBottomSortOrderSchema,
        Type.Any({ description: 'The sort order setup of the top and bottom movers computation.' }),
      ]),
    ),
    Type: Type.Intersect([
      TopBottomComputationTypeSchema,
      Type.Any({
        description:
          '<p>The computation type. Choose from the following options:</p> <ul> <li> <p>TOP: Top movers computation.</p> </li> <li> <p>BOTTOM: Bottom movers computation.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'TopBottomMoversComputation',
    description: 'The top movers and bottom movers computation setup.',
  },
)

export type TopBottomMoversComputation = Static<typeof TopBottomMoversComputationSchema>

export const TotalAggregationComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Value: Type.Intersect([
      MeasureFieldSchema,
      Type.Any({ description: 'The value field that is used in a computation.' }),
    ]),
  },
  {
    ref: 'TotalAggregationComputation',
    description: 'The total aggregation computation configuration.',
  },
)

export type TotalAggregationComputation = Static<typeof TotalAggregationComputationSchema>

export const MaximumMinimumComputationTypeSchema = Type.Union(
  [Type.Literal('MAXIMUM'), Type.Literal('MINIMUM')],
  { ref: 'MaximumMinimumComputationType' },
)

export type MaximumMinimumComputationType = Static<typeof MaximumMinimumComputationTypeSchema>

export const MaximumMinimumComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
    Type: Type.Intersect([
      MaximumMinimumComputationTypeSchema,
      Type.Any({
        description:
          '<p>The type of computation. Choose one of the following options:</p> <ul> <li> <p>MAXIMUM: A maximum computation.</p> </li> <li> <p>MINIMUM: A minimum computation.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'MaximumMinimumComputation',
    description: 'The maximum and minimum computation configuration.',
  },
)

export type MaximumMinimumComputation = Static<typeof MaximumMinimumComputationSchema>

export const MetricComparisonComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    FromValue: Type.Intersect([
      MeasureFieldSchema,
      Type.Any({ description: 'The field that is used in a metric comparison from value setup.' }),
    ]),
    TargetValue: Type.Intersect([
      MeasureFieldSchema,
      Type.Any({ description: 'The field that is used in a metric comparison to value setup.' }),
    ]),
  },
  {
    ref: 'MetricComparisonComputation',
    description: 'The metric comparison computation configuration.',
  },
)

export type MetricComparisonComputation = Static<typeof MetricComparisonComputationSchema>

export const PeriodOverPeriodComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
  },
  {
    ref: 'PeriodOverPeriodComputation',
    description: 'The period over period computation configuration.',
  },
)

export type PeriodOverPeriodComputation = Static<typeof PeriodOverPeriodComputationSchema>

export const PeriodToDateComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
    PeriodTimeGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description:
            '<p>The time granularity setup of period to date computation. Choose from the following options:</p> <ul> <li> <p>YEAR: Year to date.</p> </li> <li> <p>MONTH: Month to date.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'PeriodToDateComputation', description: 'The period to date computation configuration.' },
)

export type PeriodToDateComputation = Static<typeof PeriodToDateComputationSchema>

export const GrowthRatePeriodSizeSchema = Type.Integer({
  ref: 'GrowthRatePeriodSize',
  minimum: 2,
  maximum: 52,
})

export type GrowthRatePeriodSize = Static<typeof GrowthRatePeriodSizeSchema>

export const GrowthRateComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
    PeriodSize: Type.Optional(
      Type.Intersect([
        GrowthRatePeriodSizeSchema,
        Type.Any({ description: 'The period size setup of a growth rate computation.' }),
      ]),
    ),
  },
  { ref: 'GrowthRateComputation', description: 'The growth rate computation configuration.' },
)

export type GrowthRateComputation = Static<typeof GrowthRateComputationSchema>

export const UniqueValuesComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Category: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The category field that is used in a computation.' }),
    ]),
  },
  { ref: 'UniqueValuesComputation', description: 'The unique values computation configuration.' },
)

export type UniqueValuesComputation = Static<typeof UniqueValuesComputationSchema>

export const ForecastComputationSeasonalitySchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('CUSTOM')],
  { ref: 'ForecastComputationSeasonality' },
)

export type ForecastComputationSeasonality = Static<typeof ForecastComputationSeasonalitySchema>

export const ForecastComputationCustomSeasonalityValueSchema = Type.Integer({
  ref: 'ForecastComputationCustomSeasonalityValue',
  minimum: 1,
  maximum: 180,
})

export type ForecastComputationCustomSeasonalityValue = Static<
  typeof ForecastComputationCustomSeasonalityValueSchema
>

export const ForecastComputationSchema = Type.Object(
  {
    ComputationId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The ID for a computation.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a computation.' })]),
    ),
    Time: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({ description: 'The time field that is used in a computation.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        MeasureFieldSchema,
        Type.Any({ description: 'The value field that is used in a computation.' }),
      ]),
    ),
    PeriodsForward: Type.Optional(
      Type.Intersect([
        PeriodsForwardSchema,
        Type.Any({ description: 'The periods forward setup of a forecast computation.' }),
      ]),
    ),
    PeriodsBackward: Type.Optional(
      Type.Intersect([
        PeriodsBackwardSchema,
        Type.Any({ description: 'The periods backward setup of a forecast computation.' }),
      ]),
    ),
    UpperBoundary: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The upper boundary setup of a forecast computation.' }),
      ]),
    ),
    LowerBoundary: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The lower boundary setup of a forecast computation.' }),
      ]),
    ),
    PredictionInterval: Type.Optional(
      Type.Intersect([
        PredictionIntervalSchema,
        Type.Any({ description: 'The prediction interval setup of a forecast computation.' }),
      ]),
    ),
    Seasonality: Type.Optional(
      Type.Intersect([
        ForecastComputationSeasonalitySchema,
        Type.Any({
          description:
            '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> </p> </li> <li> <p> <code>CUSTOM</code>: Checks the custom seasonality value.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomSeasonalityValue: Type.Optional(
      Type.Intersect([
        ForecastComputationCustomSeasonalityValueSchema,
        Type.Any({ description: 'The custom seasonality value setup of a forecast computation.' }),
      ]),
    ),
  },
  { ref: 'ForecastComputation', description: 'The forecast computation configuration.' },
)

export type ForecastComputation = Static<typeof ForecastComputationSchema>

export const ComputationSchema = Type.Object(
  {
    TopBottomRanked: Type.Optional(
      Type.Intersect([
        TopBottomRankedComputationSchema,
        Type.Any({ description: 'The top ranked and bottom ranked computation configuration.' }),
      ]),
    ),
    TopBottomMovers: Type.Optional(
      Type.Intersect([
        TopBottomMoversComputationSchema,
        Type.Any({ description: 'The top movers and bottom movers computation configuration.' }),
      ]),
    ),
    TotalAggregation: Type.Optional(
      Type.Intersect([
        TotalAggregationComputationSchema,
        Type.Any({ description: 'The total aggregation computation configuration.' }),
      ]),
    ),
    MaximumMinimum: Type.Optional(
      Type.Intersect([
        MaximumMinimumComputationSchema,
        Type.Any({ description: 'The maximum and minimum computation configuration.' }),
      ]),
    ),
    MetricComparison: Type.Optional(
      Type.Intersect([
        MetricComparisonComputationSchema,
        Type.Any({ description: 'The metric comparison computation configuration.' }),
      ]),
    ),
    PeriodOverPeriod: Type.Optional(
      Type.Intersect([
        PeriodOverPeriodComputationSchema,
        Type.Any({ description: 'The period over period computation configuration.' }),
      ]),
    ),
    PeriodToDate: Type.Optional(
      Type.Intersect([
        PeriodToDateComputationSchema,
        Type.Any({
          description: 'The period to <code>DataSetIdentifier</code> computation configuration.',
        }),
      ]),
    ),
    GrowthRate: Type.Optional(
      Type.Intersect([
        GrowthRateComputationSchema,
        Type.Any({ description: 'The growth rate computation configuration.' }),
      ]),
    ),
    UniqueValues: Type.Optional(
      Type.Intersect([
        UniqueValuesComputationSchema,
        Type.Any({ description: 'The unique values computation configuration.' }),
      ]),
    ),
    Forecast: Type.Optional(
      Type.Intersect([
        ForecastComputationSchema,
        Type.Any({ description: 'The forecast computation configuration.' }),
      ]),
    ),
  },
  {
    ref: 'Computation',
    description:
      '<p>The computation union that is used in an insight visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type Computation = Static<typeof ComputationSchema>

export const ComputationListSchema = Type.Array(ComputationSchema, {
  ref: 'ComputationList',
  maxItems: 100,
})

export type ComputationList = Static<typeof ComputationListSchema>

export const NarrativeStringSchema = Type.String({ ref: 'NarrativeString', maxLength: 150000 })

export type NarrativeString = Static<typeof NarrativeStringSchema>

export const CustomNarrativeOptionsSchema = Type.Object(
  {
    Narrative: Type.Intersect([
      NarrativeStringSchema,
      Type.Any({ description: 'The string input of custom narrative.' }),
    ]),
  },
  { ref: 'CustomNarrativeOptions', description: 'The custom narrative options.' },
)

export type CustomNarrativeOptions = Static<typeof CustomNarrativeOptionsSchema>

export const InsightConfigurationSchema = Type.Object(
  {
    Computations: Type.Optional(
      Type.Intersect([
        ComputationListSchema,
        Type.Any({ description: 'The computations configurations of the insight visual' }),
      ]),
    ),
    CustomNarrative: Type.Optional(
      Type.Intersect([
        CustomNarrativeOptionsSchema,
        Type.Any({ description: 'The custom narrative of the insight visual.' }),
      ]),
    ),
  },
  { ref: 'InsightConfiguration', description: 'The configuration of an insight visual.' },
)

export type InsightConfiguration = Static<typeof InsightConfigurationSchema>

export const InsightVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    InsightConfiguration: Type.Optional(
      Type.Intersect([
        InsightConfigurationSchema,
        Type.Any({ description: 'The configuration of an insight visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    DataSetIdentifier: Type.Intersect([
      DataSetIdentifierSchema,
      Type.Any({ description: 'The dataset that is used in the insight visual.' }),
    ]),
  },
  {
    ref: 'InsightVisual',
    description:
      '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type InsightVisual = Static<typeof InsightVisualSchema>

export const SankeyDiagramAggregatedFieldWellsSchema = Type.Object(
  {
    Source: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The source field wells of a sankey diagram.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DimensionFieldListSchema,
        Type.Any({ description: 'The destination field wells of a sankey diagram.' }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        MeasureFieldListSchema,
        Type.Any({ description: 'The weight field wells of a sankey diagram.' }),
      ]),
    ),
  },
  {
    ref: 'SankeyDiagramAggregatedFieldWells',
    description: 'The field well configuration of a sankey diagram.',
  },
)

export type SankeyDiagramAggregatedFieldWells = Static<
  typeof SankeyDiagramAggregatedFieldWellsSchema
>

export const SankeyDiagramFieldWellsSchema = Type.Object(
  {
    SankeyDiagramAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        SankeyDiagramAggregatedFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a sankey diagram.' }),
      ]),
    ),
  },
  {
    ref: 'SankeyDiagramFieldWells',
    description: 'The field well configuration of a sankey diagram.',
  },
)

export type SankeyDiagramFieldWells = Static<typeof SankeyDiagramFieldWellsSchema>

export const SankeyDiagramSortConfigurationSchema = Type.Object(
  {
    WeightSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The sort configuration of the weight fields.' }),
      ]),
    ),
    SourceItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description:
            'The limit on the number of source nodes that are displayed in a sankey diagram.',
        }),
      ]),
    ),
    DestinationItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({
          description:
            'The limit on the number of destination nodes that are displayed in a sankey diagram.',
        }),
      ]),
    ),
  },
  {
    ref: 'SankeyDiagramSortConfiguration',
    description: 'The sort configuration of a sankey diagram.',
  },
)

export type SankeyDiagramSortConfiguration = Static<typeof SankeyDiagramSortConfigurationSchema>

export const SankeyDiagramChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        SankeyDiagramFieldWellsSchema,
        Type.Any({ description: 'The field well configuration of a sankey diagram.' }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        SankeyDiagramSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a sankey diagram.' }),
      ]),
    ),
    DataLabels: Type.Optional(
      Type.Intersect([
        DataLabelOptionsSchema,
        Type.Any({ description: 'The data label configuration of a sankey diagram.' }),
      ]),
    ),
  },
  { ref: 'SankeyDiagramChartConfiguration', description: 'The configuration of a sankey diagram.' },
)

export type SankeyDiagramChartConfiguration = Static<typeof SankeyDiagramChartConfigurationSchema>

export const SankeyDiagramVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        SankeyDiagramChartConfigurationSchema,
        Type.Any({ description: 'The configuration of a sankey diagram.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'SankeyDiagramVisual',
    description:
      '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type SankeyDiagramVisual = Static<typeof SankeyDiagramVisualSchema>

export const CustomContentTypeSchema = Type.Union(
  [Type.Literal('IMAGE'), Type.Literal('OTHER_EMBEDDED_CONTENT')],
  { ref: 'CustomContentType' },
)

export type CustomContentType = Static<typeof CustomContentTypeSchema>

export const CustomContentImageScalingConfigurationSchema = Type.Union(
  [
    Type.Literal('FIT_TO_HEIGHT'),
    Type.Literal('FIT_TO_WIDTH'),
    Type.Literal('DO_NOT_SCALE'),
    Type.Literal('SCALE_TO_VISUAL'),
  ],
  { ref: 'CustomContentImageScalingConfiguration' },
)

export type CustomContentImageScalingConfiguration = Static<
  typeof CustomContentImageScalingConfigurationSchema
>

export const CustomContentConfigurationSchema = Type.Object(
  {
    ContentUrl: Type.Optional(
      Type.Intersect([
        URLOperationTemplateSchema,
        Type.Any({
          description:
            'The input URL that links to the custom content that you want in the custom visual.',
        }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        CustomContentTypeSchema,
        Type.Any({
          description:
            'The content type of the custom content visual. You can use this to have the visual render as an image.',
        }),
      ]),
    ),
    ImageScaling: Type.Optional(
      Type.Intersect([
        CustomContentImageScalingConfigurationSchema,
        Type.Any({
          description:
            "The sizing options for the size of the custom content visual. This structure is required when the <code>ContentType</code> of the visual is <code>'IMAGE'</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'CustomContentConfiguration',
    description: 'The configuration of a <code>CustomContentVisual</code>.',
  },
)

export type CustomContentConfiguration = Static<typeof CustomContentConfigurationSchema>

export const CustomContentVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        CustomContentConfigurationSchema,
        Type.Any({ description: 'The configuration of a <code>CustomContentVisual</code>.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    DataSetIdentifier: Type.Intersect([
      DataSetIdentifierSchema,
      Type.Any({
        description:
          "The dataset that is used to create the custom content visual. You can't create a visual without a dataset.",
      }),
    ]),
  },
  {
    ref: 'CustomContentVisual',
    description:
      '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type CustomContentVisual = Static<typeof CustomContentVisualSchema>

export const EmptyVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    DataSetIdentifier: Type.Intersect([
      DataSetIdentifierSchema,
      Type.Any({
        description:
          'The data set that is used in the empty visual. Every visual requires a dataset to render.',
      }),
    ]),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
  },
  {
    ref: 'EmptyVisual',
    description:
      '<p>An empty visual.</p> <p>Empty visuals are used in layouts but have not been configured to show any data. A new visual created in the Amazon QuickSight console is considered an <code>EmptyVisual</code> until a visual type is selected.</p>',
  },
)

export type EmptyVisual = Static<typeof EmptyVisualSchema>

export const RadarChartCategoryFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'RadarChartCategoryFieldList',
  maxItems: 1,
})

export type RadarChartCategoryFieldList = Static<typeof RadarChartCategoryFieldListSchema>

export const RadarChartColorFieldListSchema = Type.Array(DimensionFieldSchema, {
  ref: 'RadarChartColorFieldList',
  maxItems: 1,
})

export type RadarChartColorFieldList = Static<typeof RadarChartColorFieldListSchema>

export const RadarChartValuesFieldListSchema = Type.Array(MeasureFieldSchema, {
  ref: 'RadarChartValuesFieldList',
  maxItems: 20,
})

export type RadarChartValuesFieldList = Static<typeof RadarChartValuesFieldListSchema>

export const RadarChartAggregatedFieldWellsSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        RadarChartCategoryFieldListSchema,
        Type.Any({ description: 'The aggregated field well categories of a radar chart.' }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        RadarChartColorFieldListSchema,
        Type.Any({
          description:
            'The color that are assigned to the aggregated field wells of a radar chart.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        RadarChartValuesFieldListSchema,
        Type.Any({
          description:
            'The values that are assigned to the aggregated field wells of a radar chart.',
        }),
      ]),
    ),
  },
  {
    ref: 'RadarChartAggregatedFieldWells',
    description: 'The aggregated field well configuration of a <code>RadarChartVisual</code>.',
  },
)

export type RadarChartAggregatedFieldWells = Static<typeof RadarChartAggregatedFieldWellsSchema>

export const RadarChartFieldWellsSchema = Type.Object(
  {
    RadarChartAggregatedFieldWells: Type.Optional(
      Type.Intersect([
        RadarChartAggregatedFieldWellsSchema,
        Type.Any({ description: 'The aggregated field wells of a radar chart visual.' }),
      ]),
    ),
  },
  { ref: 'RadarChartFieldWells', description: 'The field wells of a radar chart visual.' },
)

export type RadarChartFieldWells = Static<typeof RadarChartFieldWellsSchema>

export const RadarChartSortConfigurationSchema = Type.Object(
  {
    CategorySort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The category sort options of a radar chart.' }),
      ]),
    ),
    CategoryItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({ description: 'The category items limit for a radar chart.' }),
      ]),
    ),
    ColorSort: Type.Optional(
      Type.Intersect([
        FieldSortOptionsListSchema,
        Type.Any({ description: 'The color sort configuration of a radar chart.' }),
      ]),
    ),
    ColorItemsLimit: Type.Optional(
      Type.Intersect([
        ItemsLimitConfigurationSchema,
        Type.Any({ description: 'The color items limit of a radar chart.' }),
      ]),
    ),
  },
  {
    ref: 'RadarChartSortConfiguration',
    description: 'The sort configuration of a <code>RadarChartVisual</code>.',
  },
)

export type RadarChartSortConfiguration = Static<typeof RadarChartSortConfigurationSchema>

export const RadarChartShapeSchema = Type.Union([Type.Literal('CIRCLE'), Type.Literal('POLYGON')], {
  ref: 'RadarChartShape',
})

export type RadarChartShape = Static<typeof RadarChartShapeSchema>

export const RadarChartAreaStyleSettingsSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility settings of a radar chart.' }),
      ]),
    ),
  },
  {
    ref: 'RadarChartAreaStyleSettings',
    description: 'The configured style settings of a radar chart.',
  },
)

export type RadarChartAreaStyleSettings = Static<typeof RadarChartAreaStyleSettingsSchema>

export const RadarChartSeriesSettingsSchema = Type.Object(
  {
    AreaStyleSettings: Type.Optional(
      Type.Intersect([
        RadarChartAreaStyleSettingsSchema,
        Type.Any({ description: 'The area style settings of a radar chart.' }),
      ]),
    ),
  },
  { ref: 'RadarChartSeriesSettings', description: 'The series settings of a radar chart.' },
)

export type RadarChartSeriesSettings = Static<typeof RadarChartSeriesSettingsSchema>

export const RadarChartStartAngleSchema = Type.Number({
  ref: 'RadarChartStartAngle',
  minimum: -360,
  maximum: 360,
})

export type RadarChartStartAngle = Static<typeof RadarChartStartAngleSchema>

export const RadarChartConfigurationSchema = Type.Object(
  {
    FieldWells: Type.Optional(
      Type.Intersect([
        RadarChartFieldWellsSchema,
        Type.Any({
          description: 'The field well configuration of a <code>RadarChartVisual</code>.',
        }),
      ]),
    ),
    SortConfiguration: Type.Optional(
      Type.Intersect([
        RadarChartSortConfigurationSchema,
        Type.Any({ description: 'The sort configuration of a <code>RadarChartVisual</code>.' }),
      ]),
    ),
    Shape: Type.Optional(
      Type.Intersect([
        RadarChartShapeSchema,
        Type.Any({ description: 'The shape of the radar chart.' }),
      ]),
    ),
    BaseSeriesSettings: Type.Optional(
      Type.Intersect([
        RadarChartSeriesSettingsSchema,
        Type.Any({ description: 'The base sreies settings of a radar chart.' }),
      ]),
    ),
    StartAngle: Type.Optional(
      Type.Intersect([
        RadarChartStartAngleSchema,
        Type.Any({ description: "The start angle of a radar chart's axis." }),
      ]),
    ),
    VisualPalette: Type.Optional(
      Type.Intersect([
        VisualPaletteSchema,
        Type.Any({ description: 'The palette (chart color) display setup of the visual.' }),
      ]),
    ),
    AlternateBandColorsVisibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            'Determines the visibility of the colors of alternatign bands in a radar chart.',
        }),
      ]),
    ),
    AlternateBandEvenColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description: 'The color of the even-numbered alternate bands of a radar chart.',
        }),
      ]),
    ),
    AlternateBandOddColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description: 'The color of the odd-numbered alternate bands of a radar chart.',
        }),
      ]),
    ),
    CategoryAxis: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The category axis of a radar chart.' }),
      ]),
    ),
    CategoryLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({ description: 'The category label options of a radar chart.' }),
      ]),
    ),
    ColorAxis: Type.Optional(
      Type.Intersect([
        AxisDisplayOptionsSchema,
        Type.Any({ description: 'The color axis of a radar chart.' }),
      ]),
    ),
    ColorLabelOptions: Type.Optional(
      Type.Intersect([
        ChartAxisLabelOptionsSchema,
        Type.Any({ description: 'The color label options of a radar chart.' }),
      ]),
    ),
    Legend: Type.Optional(
      Type.Intersect([
        LegendOptionsSchema,
        Type.Any({ description: 'The legend display setup of the visual.' }),
      ]),
    ),
  },
  {
    ref: 'RadarChartConfiguration',
    description: 'The configuration of a <code>RadarChartVisual</code>.',
  },
)

export type RadarChartConfiguration = Static<typeof RadarChartConfigurationSchema>

export const RadarChartVisualSchema = Type.Object(
  {
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        VisualTitleLabelOptionsSchema,
        Type.Any({ description: 'The title that is displayed on the visual.' }),
      ]),
    ),
    Subtitle: Type.Optional(
      Type.Intersect([
        VisualSubtitleLabelOptionsSchema,
        Type.Any({ description: 'The subtitle that is displayed on the visual.' }),
      ]),
    ),
    ChartConfiguration: Type.Optional(
      Type.Intersect([
        RadarChartConfigurationSchema,
        Type.Any({ description: 'The configuration settings of the visual.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        VisualCustomActionListSchema,
        Type.Any({ description: 'The list of custom actions that are configured for a visual.' }),
      ]),
    ),
    ColumnHierarchies: Type.Optional(
      Type.Intersect([
        ColumnHierarchyListSchema,
        Type.Any({
          description: 'The column hierarchy that is used during drill-downs and drill-ups.',
        }),
      ]),
    ),
  },
  { ref: 'RadarChartVisual', description: 'A radar chart visual.' },
)

export type RadarChartVisual = Static<typeof RadarChartVisualSchema>

export const VisualSchema = Type.Object(
  {
    TableVisual: Type.Optional(
      Type.Intersect([
        TableVisualSchema,
        Type.Any({
          description:
            '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    PivotTableVisual: Type.Optional(
      Type.Intersect([
        PivotTableVisualSchema,
        Type.Any({
          description:
            '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    BarChartVisual: Type.Optional(
      Type.Intersect([
        BarChartVisualSchema,
        Type.Any({
          description:
            '<p>A bar chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    KPIVisual: Type.Optional(
      Type.Intersect([
        KPIVisualSchema,
        Type.Any({
          description:
            '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    PieChartVisual: Type.Optional(
      Type.Intersect([
        PieChartVisualSchema,
        Type.Any({
          description:
            '<p>A pie or donut chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    GaugeChartVisual: Type.Optional(
      Type.Intersect([
        GaugeChartVisualSchema,
        Type.Any({
          description:
            '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    LineChartVisual: Type.Optional(
      Type.Intersect([
        LineChartVisualSchema,
        Type.Any({
          description:
            '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    HeatMapVisual: Type.Optional(
      Type.Intersect([
        HeatMapVisualSchema,
        Type.Any({
          description:
            '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    TreeMapVisual: Type.Optional(
      Type.Intersect([
        TreeMapVisualSchema,
        Type.Any({
          description:
            '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    GeospatialMapVisual: Type.Optional(
      Type.Intersect([
        GeospatialMapVisualSchema,
        Type.Any({
          description:
            '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    FilledMapVisual: Type.Optional(
      Type.Intersect([
        FilledMapVisualSchema,
        Type.Any({
          description:
            '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    FunnelChartVisual: Type.Optional(
      Type.Intersect([
        FunnelChartVisualSchema,
        Type.Any({
          description:
            '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    ScatterPlotVisual: Type.Optional(
      Type.Intersect([
        ScatterPlotVisualSchema,
        Type.Any({
          description:
            '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    ComboChartVisual: Type.Optional(
      Type.Intersect([
        ComboChartVisualSchema,
        Type.Any({
          description:
            '<p>A combo chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    BoxPlotVisual: Type.Optional(
      Type.Intersect([
        BoxPlotVisualSchema,
        Type.Any({
          description:
            '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    WaterfallVisual: Type.Optional(
      Type.Intersect([
        WaterfallVisualSchema,
        Type.Any({
          description:
            '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    HistogramVisual: Type.Optional(
      Type.Intersect([
        HistogramVisualSchema,
        Type.Any({
          description:
            '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    WordCloudVisual: Type.Optional(
      Type.Intersect([
        WordCloudVisualSchema,
        Type.Any({
          description:
            '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    InsightVisual: Type.Optional(
      Type.Intersect([
        InsightVisualSchema,
        Type.Any({
          description:
            '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    SankeyDiagramVisual: Type.Optional(
      Type.Intersect([
        SankeyDiagramVisualSchema,
        Type.Any({
          description:
            '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    CustomContentVisual: Type.Optional(
      Type.Intersect([
        CustomContentVisualSchema,
        Type.Any({
          description:
            '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    EmptyVisual: Type.Optional(
      Type.Intersect([EmptyVisualSchema, Type.Any({ description: 'An empty visual.' })]),
    ),
    RadarChartVisual: Type.Optional(
      Type.Intersect([
        RadarChartVisualSchema,
        Type.Any({
          description:
            '<p>A radar chart visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/radar-chart.html">Using radar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Visual',
    description:
      '<p>A visual displayed on a sheet in an analysis, dashboard, or template.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type Visual = Static<typeof VisualSchema>

export const VisualListSchema = Type.Array(VisualSchema, { ref: 'VisualList', maxItems: 30 })

export type VisualList = Static<typeof VisualListSchema>

export const SheetTextBoxContentSchema = Type.String({
  ref: 'SheetTextBoxContent',
  maxLength: 150000,
})

export type SheetTextBoxContent = Static<typeof SheetTextBoxContentSchema>

export const SheetTextBoxSchema = Type.Object(
  {
    SheetTextBoxId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier for a text box. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have text boxes that share identifiers.',
      }),
    ]),
    Content: Type.Optional(
      Type.Intersect([
        SheetTextBoxContentSchema,
        Type.Any({ description: 'The content that is displayed in the text box.' }),
      ]),
    ),
  },
  { ref: 'SheetTextBox', description: 'A text box.' },
)

export type SheetTextBox = Static<typeof SheetTextBoxSchema>

export const SheetTextBoxListSchema = Type.Array(SheetTextBoxSchema, {
  ref: 'SheetTextBoxList',
  maxItems: 100,
})

export type SheetTextBoxList = Static<typeof SheetTextBoxListSchema>

export const LayoutElementTypeSchema = Type.Union(
  [
    Type.Literal('VISUAL'),
    Type.Literal('FILTER_CONTROL'),
    Type.Literal('PARAMETER_CONTROL'),
    Type.Literal('TEXT_BOX'),
  ],
  { ref: 'LayoutElementType' },
)

export type LayoutElementType = Static<typeof LayoutElementTypeSchema>

export const GridLayoutElementColumnIndexSchema = Type.Integer({
  ref: 'GridLayoutElementColumnIndex',
  minimum: 0,
  maximum: 35,
})

export type GridLayoutElementColumnIndex = Static<typeof GridLayoutElementColumnIndexSchema>

export const GridLayoutElementColumnSpanSchema = Type.Integer({
  ref: 'GridLayoutElementColumnSpan',
  minimum: 1,
  maximum: 36,
})

export type GridLayoutElementColumnSpan = Static<typeof GridLayoutElementColumnSpanSchema>

export const GridLayoutElementRowIndexSchema = Type.Integer({
  ref: 'GridLayoutElementRowIndex',
  minimum: 0,
  maximum: 9009,
})

export type GridLayoutElementRowIndex = Static<typeof GridLayoutElementRowIndexSchema>

export const GridLayoutElementRowSpanSchema = Type.Integer({
  ref: 'GridLayoutElementRowSpan',
  minimum: 1,
  maximum: 21,
})

export type GridLayoutElementRowSpan = Static<typeof GridLayoutElementRowSpanSchema>

export const GridLayoutElementSchema = Type.Object(
  {
    ElementId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'A unique identifier for an element within a grid layout.' }),
    ]),
    ElementType: Type.Intersect([
      LayoutElementTypeSchema,
      Type.Any({ description: 'The type of element.' }),
    ]),
    ColumnIndex: Type.Optional(
      Type.Intersect([
        GridLayoutElementColumnIndexSchema,
        Type.Any({ description: 'The column index for the upper left corner of an element.' }),
      ]),
    ),
    ColumnSpan: Type.Intersect([
      GridLayoutElementColumnSpanSchema,
      Type.Any({
        description: 'The width of a grid element expressed as a number of grid columns.',
      }),
    ]),
    RowIndex: Type.Optional(
      Type.Intersect([
        GridLayoutElementRowIndexSchema,
        Type.Any({ description: 'The row index for the upper left corner of an element.' }),
      ]),
    ),
    RowSpan: Type.Intersect([
      GridLayoutElementRowSpanSchema,
      Type.Any({ description: 'The height of a grid element expressed as a number of grid rows.' }),
    ]),
  },
  { ref: 'GridLayoutElement', description: 'An element within a grid layout.' },
)

export type GridLayoutElement = Static<typeof GridLayoutElementSchema>

export const GridLayoutElementListSchema = Type.Array(GridLayoutElementSchema, {
  ref: 'GridLayoutElementList',
  maxItems: 430,
})

export type GridLayoutElementList = Static<typeof GridLayoutElementListSchema>

export const ResizeOptionSchema = Type.Union([Type.Literal('FIXED'), Type.Literal('RESPONSIVE')], {
  ref: 'ResizeOption',
})

export type ResizeOption = Static<typeof ResizeOptionSchema>

export const GridLayoutScreenCanvasSizeOptionsSchema = Type.Object(
  {
    ResizeOption: Type.Intersect([
      ResizeOptionSchema,
      Type.Any({
        description:
          '<p>This value determines the layout behavior when the viewport is resized.</p> <ul> <li> <p> <code>FIXED</code>: A fixed width will be used when optimizing the layout. In the Amazon QuickSight console, this option is called <code>Classic</code>.</p> </li> <li> <p> <code>RESPONSIVE</code>: The width of the canvas will be responsive and optimized to the view port. In the Amazon QuickSight console, this option is called <code>Tiled</code>.</p> </li> </ul>',
      }),
    ]),
    OptimizedViewPortWidth: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({
          description:
            'The width that the view port will be optimized for when the layout renders.',
        }),
      ]),
    ),
  },
  {
    ref: 'GridLayoutScreenCanvasSizeOptions',
    description: 'The options that determine the sizing of the canvas used in a grid layout.',
  },
)

export type GridLayoutScreenCanvasSizeOptions = Static<
  typeof GridLayoutScreenCanvasSizeOptionsSchema
>

export const GridLayoutCanvasSizeOptionsSchema = Type.Object(
  {
    ScreenCanvasSizeOptions: Type.Optional(
      Type.Intersect([
        GridLayoutScreenCanvasSizeOptionsSchema,
        Type.Any({
          description: 'The options that determine the sizing of the canvas used in a grid layout.',
        }),
      ]),
    ),
  },
  {
    ref: 'GridLayoutCanvasSizeOptions',
    description: 'Configuration options for the canvas of a grid layout.',
  },
)

export type GridLayoutCanvasSizeOptions = Static<typeof GridLayoutCanvasSizeOptionsSchema>

export const GridLayoutConfigurationSchema = Type.Object(
  {
    Elements: Type.Intersect([
      GridLayoutElementListSchema,
      Type.Any({ description: 'The elements that are included in a grid layout.' }),
    ]),
    CanvasSizeOptions: Type.Optional(GridLayoutCanvasSizeOptionsSchema),
  },
  {
    ref: 'GridLayoutConfiguration',
    description:
      '<p>The configuration for a grid layout. Also called a tiled layout.</p> <p>Visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size.</p>',
  },
)

export type GridLayoutConfiguration = Static<typeof GridLayoutConfigurationSchema>

export const UnlimitedPixelLengthSchema = Type.String({
  ref: 'UnlimitedPixelLength',
  description:
    'String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value',
})

export type UnlimitedPixelLength = Static<typeof UnlimitedPixelLengthSchema>

export const SheetElementConfigurationOverridesSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            '<p>Determines whether or not the overrides are visible. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code> </p> </li> <li> <p> <code>HIDDEN</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SheetElementConfigurationOverrides',
    description: 'The override configuration of the rendering rules of a sheet.',
  },
)

export type SheetElementConfigurationOverrides = Static<
  typeof SheetElementConfigurationOverridesSchema
>

export const SheetElementRenderingRuleSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression of the rendering rules of a sheet.' }),
    ]),
    ConfigurationOverrides: Type.Intersect([
      SheetElementConfigurationOverridesSchema,
      Type.Any({ description: 'The override configuration of the rendering rules of a sheet.' }),
    ]),
  },
  {
    ref: 'SheetElementRenderingRule',
    description: 'The rendering rules of a sheet that uses a free-form layout.',
  },
)

export type SheetElementRenderingRule = Static<typeof SheetElementRenderingRuleSchema>

export const SheetElementRenderingRuleListSchema = Type.Array(SheetElementRenderingRuleSchema, {
  ref: 'SheetElementRenderingRuleList',
  maxItems: 10000,
})

export type SheetElementRenderingRuleList = Static<typeof SheetElementRenderingRuleListSchema>

export const FreeFormLayoutElementBorderStyleSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The border visibility of a free-form layout element.' }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        HexColorWithTransparencySchema,
        Type.Any({ description: 'The border color of a free-form layout element.' }),
      ]),
    ),
  },
  {
    ref: 'FreeFormLayoutElementBorderStyle',
    description: 'The background style configuration of a free-form layout element.',
  },
)

export type FreeFormLayoutElementBorderStyle = Static<typeof FreeFormLayoutElementBorderStyleSchema>

export const FreeFormLayoutElementBackgroundStyleSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The background visibility of a free-form layout element.' }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        HexColorWithTransparencySchema,
        Type.Any({ description: 'The background color of a free-form layout element.' }),
      ]),
    ),
  },
  {
    ref: 'FreeFormLayoutElementBackgroundStyle',
    description: 'The background style configuration of a free-form layout element.',
  },
)

export type FreeFormLayoutElementBackgroundStyle = Static<
  typeof FreeFormLayoutElementBackgroundStyleSchema
>

export const LoadingAnimationSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility configuration of <code>LoadingAnimation</code>.' }),
      ]),
    ),
  },
  {
    ref: 'LoadingAnimation',
    description: 'The configuration of loading animation in free-form layout. ',
  },
)

export type LoadingAnimation = Static<typeof LoadingAnimationSchema>

export const FreeFormLayoutElementSchema = Type.Object(
  {
    ElementId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'A unique identifier for an element within a free-form layout.' }),
    ]),
    ElementType: Type.Intersect([
      LayoutElementTypeSchema,
      Type.Any({ description: 'The type of element.' }),
    ]),
    XAxisLocation: Type.Intersect([
      PixelLengthSchema,
      Type.Any({ description: 'The x-axis coordinate of the element.' }),
    ]),
    YAxisLocation: Type.Intersect([
      UnlimitedPixelLengthSchema,
      Type.Any({ description: 'The y-axis coordinate of the element.' }),
    ]),
    Width: Type.Intersect([
      PixelLengthSchema,
      Type.Any({ description: 'The width of an element within a free-form layout.' }),
    ]),
    Height: Type.Intersect([
      PixelLengthSchema,
      Type.Any({ description: 'The height of an element within a free-form layout.' }),
    ]),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({ description: 'The visibility of an element within a free-form layout.' }),
      ]),
    ),
    RenderingRules: Type.Optional(
      Type.Intersect([
        SheetElementRenderingRuleListSchema,
        Type.Any({
          description:
            'The rendering rules that determine when an element should be displayed within a free-form layout.',
        }),
      ]),
    ),
    BorderStyle: Type.Optional(
      Type.Intersect([
        FreeFormLayoutElementBorderStyleSchema,
        Type.Any({ description: 'The border style configuration of a free-form layout element.' }),
      ]),
    ),
    SelectedBorderStyle: Type.Optional(
      Type.Intersect([
        FreeFormLayoutElementBorderStyleSchema,
        Type.Any({
          description:
            'The border style configuration of a free-form layout element. This border style is used when the element is selected.',
        }),
      ]),
    ),
    BackgroundStyle: Type.Optional(
      Type.Intersect([
        FreeFormLayoutElementBackgroundStyleSchema,
        Type.Any({
          description: 'The background style configuration of a free-form layout element.',
        }),
      ]),
    ),
    LoadingAnimation: Type.Optional(
      Type.Intersect([
        LoadingAnimationSchema,
        Type.Any({
          description: 'The loading animation configuration of a free-form layout element.',
        }),
      ]),
    ),
  },
  { ref: 'FreeFormLayoutElement', description: 'An element within a free-form layout.' },
)

export type FreeFormLayoutElement = Static<typeof FreeFormLayoutElementSchema>

export const FreeFromLayoutElementListSchema = Type.Array(FreeFormLayoutElementSchema, {
  ref: 'FreeFromLayoutElementList',
  maxItems: 430,
})

export type FreeFromLayoutElementList = Static<typeof FreeFromLayoutElementListSchema>

export const FreeFormLayoutScreenCanvasSizeOptionsSchema = Type.Object(
  {
    OptimizedViewPortWidth: Type.Intersect([
      PixelLengthSchema,
      Type.Any({
        description: 'The width that the view port will be optimized for when the layout renders.',
      }),
    ]),
  },
  {
    ref: 'FreeFormLayoutScreenCanvasSizeOptions',
    description: 'The options that determine the sizing of the canvas used in a free-form layout.',
  },
)

export type FreeFormLayoutScreenCanvasSizeOptions = Static<
  typeof FreeFormLayoutScreenCanvasSizeOptionsSchema
>

export const FreeFormLayoutCanvasSizeOptionsSchema = Type.Object(
  {
    ScreenCanvasSizeOptions: Type.Optional(
      Type.Intersect([
        FreeFormLayoutScreenCanvasSizeOptionsSchema,
        Type.Any({
          description:
            'The options that determine the sizing of the canvas used in a free-form layout.',
        }),
      ]),
    ),
  },
  {
    ref: 'FreeFormLayoutCanvasSizeOptions',
    description: 'Configuration options for the canvas of a free-form layout.',
  },
)

export type FreeFormLayoutCanvasSizeOptions = Static<typeof FreeFormLayoutCanvasSizeOptionsSchema>

export const FreeFormLayoutConfigurationSchema = Type.Object(
  {
    Elements: Type.Intersect([
      FreeFromLayoutElementListSchema,
      Type.Any({ description: 'The elements that are included in a free-form layout.' }),
    ]),
    CanvasSizeOptions: Type.Optional(FreeFormLayoutCanvasSizeOptionsSchema),
  },
  { ref: 'FreeFormLayoutConfiguration', description: 'The configuration of a free-form layout.' },
)

export type FreeFormLayoutConfiguration = Static<typeof FreeFormLayoutConfigurationSchema>

export const FreeFormSectionLayoutConfigurationSchema = Type.Object(
  {
    Elements: Type.Intersect([
      FreeFromLayoutElementListSchema,
      Type.Any({ description: 'The elements that are included in the free-form layout.' }),
    ]),
  },
  {
    ref: 'FreeFormSectionLayoutConfiguration',
    description: 'The free-form layout configuration of a section.',
  },
)

export type FreeFormSectionLayoutConfiguration = Static<
  typeof FreeFormSectionLayoutConfigurationSchema
>

export const SectionLayoutConfigurationSchema = Type.Object(
  {
    FreeFormLayout: Type.Intersect([
      FreeFormSectionLayoutConfigurationSchema,
      Type.Any({ description: 'The free-form layout configuration of a section.' }),
    ]),
  },
  { ref: 'SectionLayoutConfiguration', description: 'The layout configuration of a section.' },
)

export type SectionLayoutConfiguration = Static<typeof SectionLayoutConfigurationSchema>

export const LengthSchema = Type.String({
  ref: 'Length',
  description: 'String based length that is composed of value and unit',
})

export type Length = Static<typeof LengthSchema>

export const SpacingSchema = Type.Object(
  {
    Top: Type.Optional(
      Type.Intersect([LengthSchema, Type.Any({ description: 'Define the top spacing.' })]),
    ),
    Bottom: Type.Optional(
      Type.Intersect([LengthSchema, Type.Any({ description: 'Define the bottom spacing.' })]),
    ),
    Left: Type.Optional(
      Type.Intersect([LengthSchema, Type.Any({ description: 'Define the left spacing.' })]),
    ),
    Right: Type.Optional(
      Type.Intersect([LengthSchema, Type.Any({ description: 'Define the right spacing.' })]),
    ),
  },
  { ref: 'Spacing', description: 'The configuration of spacing (often a margin or padding).' },
)

export type Spacing = Static<typeof SpacingSchema>

export const SectionStyleSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        PixelLengthSchema,
        Type.Any({
          description:
            '<p>The height of a section.</p> <p>Heights can only be defined for header and footer sections. The default height margin is 0.5 inches. </p>',
        }),
      ]),
    ),
    Padding: Type.Optional(
      Type.Intersect([
        SpacingSchema,
        Type.Any({
          description:
            '<p>The spacing between section content and its top, bottom, left, and right edges.</p> <p>There is no padding by default.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SectionStyle', description: 'The options that style a section.' },
)

export type SectionStyle = Static<typeof SectionStyleSchema>

export const HeaderFooterSectionConfigurationSchema = Type.Object(
  {
    SectionId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The unique identifier of the header or footer section.' }),
    ]),
    Layout: Type.Intersect([
      SectionLayoutConfigurationSchema,
      Type.Any({ description: 'The layout configuration of the header or footer section.' }),
    ]),
    Style: Type.Optional(
      Type.Intersect([
        SectionStyleSchema,
        Type.Any({ description: 'The style options of a header or footer section.' }),
      ]),
    ),
  },
  {
    ref: 'HeaderFooterSectionConfiguration',
    description: 'The configuration of a header or footer section.',
  },
)

export type HeaderFooterSectionConfiguration = Static<typeof HeaderFooterSectionConfigurationSchema>

export const HeaderFooterSectionConfigurationListSchema = Type.Array(
  HeaderFooterSectionConfigurationSchema,
  { ref: 'HeaderFooterSectionConfigurationList', maxItems: 1 },
)

export type HeaderFooterSectionConfigurationList = Static<
  typeof HeaderFooterSectionConfigurationListSchema
>

export const BodySectionContentSchema = Type.Object(
  {
    Layout: Type.Optional(
      Type.Intersect([
        SectionLayoutConfigurationSchema,
        Type.Any({ description: 'The layout configuration of a body section.' }),
      ]),
    ),
  },
  { ref: 'BodySectionContent', description: 'The configuration of content in a body section.' },
)

export type BodySectionContent = Static<typeof BodySectionContentSchema>

export const SectionPageBreakStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'SectionPageBreakStatus' },
)

export type SectionPageBreakStatus = Static<typeof SectionPageBreakStatusSchema>

export const SectionAfterPageBreakSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        SectionPageBreakStatusSchema,
        Type.Any({
          description: 'The option that enables or disables a page break at the end of a section.',
        }),
      ]),
    ),
  },
  {
    ref: 'SectionAfterPageBreak',
    description: 'The configuration of a page break after a section.',
  },
)

export type SectionAfterPageBreak = Static<typeof SectionAfterPageBreakSchema>

export const SectionPageBreakConfigurationSchema = Type.Object(
  {
    After: Type.Optional(
      Type.Intersect([
        SectionAfterPageBreakSchema,
        Type.Any({ description: 'The configuration of a page break after a section.' }),
      ]),
    ),
  },
  {
    ref: 'SectionPageBreakConfiguration',
    description: 'The configuration of a page break for a section.',
  },
)

export type SectionPageBreakConfiguration = Static<typeof SectionPageBreakConfigurationSchema>

export const BodySectionConfigurationSchema = Type.Object(
  {
    SectionId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The unique identifier of a body section.' }),
    ]),
    Content: Type.Intersect([
      BodySectionContentSchema,
      Type.Any({ description: 'The configuration of content in a body section.' }),
    ]),
    Style: Type.Optional(
      Type.Intersect([
        SectionStyleSchema,
        Type.Any({ description: 'The style options of a body section.' }),
      ]),
    ),
    PageBreakConfiguration: Type.Optional(
      Type.Intersect([
        SectionPageBreakConfigurationSchema,
        Type.Any({ description: 'The configuration of a page break for a section.' }),
      ]),
    ),
  },
  { ref: 'BodySectionConfiguration', description: 'The configuration of a body section.' },
)

export type BodySectionConfiguration = Static<typeof BodySectionConfigurationSchema>

export const BodySectionConfigurationListSchema = Type.Array(BodySectionConfigurationSchema, {
  ref: 'BodySectionConfigurationList',
  maxItems: 28,
})

export type BodySectionConfigurationList = Static<typeof BodySectionConfigurationListSchema>

export const PaperSizeSchema = Type.Union(
  [
    Type.Literal('US_LETTER'),
    Type.Literal('US_LEGAL'),
    Type.Literal('US_TABLOID_LEDGER'),
    Type.Literal('A0'),
    Type.Literal('A1'),
    Type.Literal('A2'),
    Type.Literal('A3'),
    Type.Literal('A4'),
    Type.Literal('A5'),
    Type.Literal('JIS_B4'),
    Type.Literal('JIS_B5'),
  ],
  { ref: 'PaperSize' },
)

export type PaperSize = Static<typeof PaperSizeSchema>

export const PaperOrientationSchema = Type.Union(
  [Type.Literal('PORTRAIT'), Type.Literal('LANDSCAPE')],
  { ref: 'PaperOrientation' },
)

export type PaperOrientation = Static<typeof PaperOrientationSchema>

export const SectionBasedLayoutPaperCanvasSizeOptionsSchema = Type.Object(
  {
    PaperSize: Type.Optional(
      Type.Intersect([
        PaperSizeSchema,
        Type.Any({ description: 'The paper size that is used to define canvas dimensions.' }),
      ]),
    ),
    PaperOrientation: Type.Optional(
      Type.Intersect([
        PaperOrientationSchema,
        Type.Any({
          description:
            '<p>The paper orientation that is used to define canvas dimensions. Choose one of the following options:</p> <ul> <li> <p>PORTRAIT</p> </li> <li> <p>LANDSCAPE</p> </li> </ul>',
        }),
      ]),
    ),
    PaperMargin: Type.Optional(
      Type.Intersect([
        SpacingSchema,
        Type.Any({
          description:
            'Defines the spacing between the canvas content and the top, bottom, left, and right edges.',
        }),
      ]),
    ),
  },
  {
    ref: 'SectionBasedLayoutPaperCanvasSizeOptions',
    description: 'The options for a paper canvas of a section-based layout.',
  },
)

export type SectionBasedLayoutPaperCanvasSizeOptions = Static<
  typeof SectionBasedLayoutPaperCanvasSizeOptionsSchema
>

export const SectionBasedLayoutCanvasSizeOptionsSchema = Type.Object(
  {
    PaperCanvasSizeOptions: Type.Optional(
      Type.Intersect([
        SectionBasedLayoutPaperCanvasSizeOptionsSchema,
        Type.Any({ description: 'The options for a paper canvas of a section-based layout.' }),
      ]),
    ),
  },
  {
    ref: 'SectionBasedLayoutCanvasSizeOptions',
    description: 'The options for the canvas of a section-based layout.',
  },
)

export type SectionBasedLayoutCanvasSizeOptions = Static<
  typeof SectionBasedLayoutCanvasSizeOptionsSchema
>

export const SectionBasedLayoutConfigurationSchema = Type.Object(
  {
    HeaderSections: Type.Intersect([
      HeaderFooterSectionConfigurationListSchema,
      Type.Any({ description: 'A list of header section configurations.' }),
    ]),
    BodySections: Type.Intersect([
      BodySectionConfigurationListSchema,
      Type.Any({ description: 'A list of body section configurations.' }),
    ]),
    FooterSections: Type.Intersect([
      HeaderFooterSectionConfigurationListSchema,
      Type.Any({ description: 'A list of footer section configurations.' }),
    ]),
    CanvasSizeOptions: Type.Intersect([
      SectionBasedLayoutCanvasSizeOptionsSchema,
      Type.Any({ description: 'The options for the canvas of a section-based layout.' }),
    ]),
  },
  {
    ref: 'SectionBasedLayoutConfiguration',
    description: 'The configuration for a section-based layout.',
  },
)

export type SectionBasedLayoutConfiguration = Static<typeof SectionBasedLayoutConfigurationSchema>

export const LayoutConfigurationSchema = Type.Object(
  {
    GridLayout: Type.Optional(
      Type.Intersect([
        GridLayoutConfigurationSchema,
        Type.Any({
          description:
            'A type of layout that can be used on a sheet. In a grid layout, visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size. A grid layout can be configured to behave in one of two ways when the viewport is resized: <code>FIXED</code> or <code>RESPONSIVE</code>.',
        }),
      ]),
    ),
    FreeFormLayout: Type.Optional(
      Type.Intersect([
        FreeFormLayoutConfigurationSchema,
        Type.Any({
          description:
            'A free-form is optimized for a fixed width and has more control over the exact placement of layout elements.',
        }),
      ]),
    ),
    SectionBasedLayout: Type.Optional(
      Type.Intersect([
        SectionBasedLayoutConfigurationSchema,
        Type.Any({
          description:
            'A section based layout organizes visuals into multiple sections and has customized header, footer and page break.',
        }),
      ]),
    ),
  },
  {
    ref: 'LayoutConfiguration',
    description:
      '<p>The configuration that determines what the type of layout will be used on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type LayoutConfiguration = Static<typeof LayoutConfigurationSchema>

export const LayoutSchema = Type.Object(
  {
    Configuration: Type.Intersect([
      LayoutConfigurationSchema,
      Type.Any({
        description: 'The configuration that determines what the type of layout for a sheet.',
      }),
    ]),
  },
  {
    ref: 'Layout',
    description:
      '<p>A <code>Layout</code> defines the placement of elements within a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type Layout = Static<typeof LayoutSchema>

export const LayoutListSchema = Type.Array(LayoutSchema, {
  ref: 'LayoutList',
  minItems: 1,
  maxItems: 1,
})

export type LayoutList = Static<typeof LayoutListSchema>

export const SheetControlLayoutConfigurationSchema = Type.Object(
  {
    GridLayout: Type.Optional(
      Type.Intersect([
        GridLayoutConfigurationSchema,
        Type.Any({
          description:
            'The configuration that determines the elements and canvas size options of sheet control.',
        }),
      ]),
    ),
  },
  {
    ref: 'SheetControlLayoutConfiguration',
    description:
      'The configuration that determines the elements and canvas size options of sheet control.',
  },
)

export type SheetControlLayoutConfiguration = Static<typeof SheetControlLayoutConfigurationSchema>

export const SheetControlLayoutSchema = Type.Object(
  {
    Configuration: Type.Intersect([
      SheetControlLayoutConfigurationSchema,
      Type.Any({
        description:
          'The configuration that determines the elements and canvas size options of sheet control.',
      }),
    ]),
  },
  {
    ref: 'SheetControlLayout',
    description: 'A grid layout to define the placement of sheet control.',
  },
)

export type SheetControlLayout = Static<typeof SheetControlLayoutSchema>

export const SheetControlLayoutListSchema = Type.Array(SheetControlLayoutSchema, {
  ref: 'SheetControlLayoutList',
  minItems: 0,
  maxItems: 1,
})

export type SheetControlLayoutList = Static<typeof SheetControlLayoutListSchema>

export const SheetContentTypeSchema = Type.Union(
  [Type.Literal('PAGINATED'), Type.Literal('INTERACTIVE')],
  { ref: 'SheetContentType' },
)

export type SheetContentType = Static<typeof SheetContentTypeSchema>

export const SheetDefinitionSchema = Type.Object(
  {
    SheetId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The unique identifier of a sheet.' }),
    ]),
    Title: Type.Optional(
      Type.Intersect([SheetTitleSchema, Type.Any({ description: 'The title of the sheet.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        SheetDescriptionSchema,
        Type.Any({ description: 'A description of the sheet.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SheetNameSchema,
        Type.Any({
          description:
            "The name of the sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
        }),
      ]),
    ),
    ParameterControls: Type.Optional(
      Type.Intersect([
        ParameterControlListSchema,
        Type.Any({
          description:
            '<p>The list of parameter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-controls.html">Using a Control with a Parameter in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    FilterControls: Type.Optional(
      Type.Intersect([
        FilterControlListSchema,
        Type.Any({
          description:
            '<p>The list of filter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filter-controls.html">Adding filter controls to analysis sheets</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    Visuals: Type.Optional(
      Type.Intersect([
        VisualListSchema,
        Type.Any({
          description:
            'A list of the visuals that are on a sheet. Visual placement is determined by the layout of the sheet.',
        }),
      ]),
    ),
    TextBoxes: Type.Optional(
      Type.Intersect([
        SheetTextBoxListSchema,
        Type.Any({ description: 'The text boxes that are on a sheet.' }),
      ]),
    ),
    Layouts: Type.Optional(
      Type.Intersect([
        LayoutListSchema,
        Type.Any({
          description:
            '<p>Layouts define how the components of a sheet are arranged.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    SheetControlLayouts: Type.Optional(
      Type.Intersect([
        SheetControlLayoutListSchema,
        Type.Any({ description: 'The control layouts of the sheet.' }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        SheetContentTypeSchema,
        Type.Any({
          description:
            '<p>The layout content type of the sheet. Choose one of the following options:</p> <ul> <li> <p> <code>PAGINATED</code>: Creates a sheet for a paginated report.</p> </li> <li> <p> <code>INTERACTIVE</code>: Creates a sheet for an interactive dashboard.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SheetDefinition',
    description:
      'A sheet is an object that contains a set of visuals that are viewed together on one page in a paginated report. Every analysis and dashboard must contain at least one sheet.',
  },
)

export type SheetDefinition = Static<typeof SheetDefinitionSchema>

export const SheetDefinitionListSchema = Type.Array(SheetDefinitionSchema, {
  ref: 'SheetDefinitionList',
  maxItems: 20,
})

export type SheetDefinitionList = Static<typeof SheetDefinitionListSchema>

export const CalculatedFieldSchema = Type.Object(
  {
    DataSetIdentifier: Type.Intersect([
      DataSetIdentifierSchema,
      Type.Any({ description: 'The data set that is used in this calculated field.' }),
    ]),
    Name: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The name of the calculated field.' }),
    ]),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression of the calculated field.' }),
    ]),
  },
  { ref: 'CalculatedField', description: 'The calculated field of an analysis.' },
)

export type CalculatedField = Static<typeof CalculatedFieldSchema>

export const CalculatedFieldsSchema = Type.Array(CalculatedFieldSchema, {
  ref: 'CalculatedFields',
  maxItems: 100,
})

export type CalculatedFields = Static<typeof CalculatedFieldsSchema>

export const ParameterValueTypeSchema = Type.Union(
  [Type.Literal('MULTI_VALUED'), Type.Literal('SINGLE_VALUED')],
  { ref: 'ParameterValueType' },
)

export type ParameterValueType = Static<typeof ParameterValueTypeSchema>

export const DynamicDefaultValueSchema = Type.Object(
  {
    UserNameColumn: Type.Optional(
      Type.Intersect([
        ColumnIdentifierSchema,
        Type.Any({ description: 'The column that contains the username.' }),
      ]),
    ),
    GroupNameColumn: Type.Optional(
      Type.Intersect([
        ColumnIdentifierSchema,
        Type.Any({ description: 'The column that contains the group name.' }),
      ]),
    ),
    DefaultValueColumn: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({
        description: 'The column that contains the default value of each user or group.',
      }),
    ]),
  },
  {
    ref: 'DynamicDefaultValue',
    description: 'Defines different defaults to the users or groups based on mapping.',
  },
)

export type DynamicDefaultValue = Static<typeof DynamicDefaultValueSchema>

export const StringDefaultValuesSchema = Type.Object(
  {
    DynamicValue: Type.Optional(
      Type.Intersect([
        DynamicDefaultValueSchema,
        Type.Any({
          description:
            'The dynamic value of the <code>StringDefaultValues</code>. Different defaults displayed according to users, groups, and values mapping.',
        }),
      ]),
    ),
    StaticValues: Type.Optional(
      Type.Intersect([
        StringDefaultValueListSchema,
        Type.Any({ description: 'The static values of the <code>DecimalDefaultValues</code>.' }),
      ]),
    ),
  },
  {
    ref: 'StringDefaultValues',
    description: 'The default values of the <code>StringParameterDeclaration</code>.',
  },
)

export type StringDefaultValues = Static<typeof StringDefaultValuesSchema>

export const ValueWhenUnsetOptionSchema = Type.Union(
  [Type.Literal('RECOMMENDED_VALUE'), Type.Literal('NULL')],
  { ref: 'ValueWhenUnsetOption' },
)

export type ValueWhenUnsetOption = Static<typeof ValueWhenUnsetOptionSchema>

export const StringValueWhenUnsetConfigurationSchema = Type.Object(
  {
    ValueWhenUnsetOption: Type.Optional(
      Type.Intersect([
        ValueWhenUnsetOptionSchema,
        Type.Any({
          description:
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomValue: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description: "A custom value that's used when the value of a parameter isn't set.",
        }),
      ]),
    ),
  },
  {
    ref: 'StringValueWhenUnsetConfiguration',
    description:
      'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
  },
)

export type StringValueWhenUnsetConfiguration = Static<
  typeof StringValueWhenUnsetConfigurationSchema
>

export const StringParameterDeclarationSchema = Type.Object(
  {
    ParameterValueType: Type.Intersect([
      ParameterValueTypeSchema,
      Type.Any({
        description:
          'The value type determines whether the parameter is a single-value or multi-value parameter.',
      }),
    ]),
    Name: Type.Intersect([
      ParameterNameSchema,
      Type.Any({ description: 'The name of the parameter that is being declared.' }),
    ]),
    DefaultValues: Type.Optional(
      Type.Intersect([
        StringDefaultValuesSchema,
        Type.Any({
          description:
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
        }),
      ]),
    ),
    ValueWhenUnset: Type.Optional(
      Type.Intersect([
        StringValueWhenUnsetConfigurationSchema,
        Type.Any({
          description:
            'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
        }),
      ]),
    ),
  },
  {
    ref: 'StringParameterDeclaration',
    description: 'A parameter declaration for the <code>String</code> data type.',
  },
)

export type StringParameterDeclaration = Static<typeof StringParameterDeclarationSchema>

export const DecimalDefaultValuesSchema = Type.Object(
  {
    DynamicValue: Type.Optional(
      Type.Intersect([
        DynamicDefaultValueSchema,
        Type.Any({
          description:
            'The dynamic value of the <code>DecimalDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
        }),
      ]),
    ),
    StaticValues: Type.Optional(
      Type.Intersect([
        DecimalDefaultValueListSchema,
        Type.Any({ description: 'The static values of the <code>DecimalDefaultValues</code>.' }),
      ]),
    ),
  },
  {
    ref: 'DecimalDefaultValues',
    description: 'The default values of the <code>DecimalParameterDeclaration</code>.',
  },
)

export type DecimalDefaultValues = Static<typeof DecimalDefaultValuesSchema>

export const DecimalValueWhenUnsetConfigurationSchema = Type.Object(
  {
    ValueWhenUnsetOption: Type.Optional(
      Type.Intersect([
        ValueWhenUnsetOptionSchema,
        Type.Any({
          description:
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomValue: Type.Optional(
      Type.Intersect([
        SensitiveDoubleSchema,
        Type.Any({
          description: "A custom value that's used when the value of a parameter isn't set.",
        }),
      ]),
    ),
  },
  {
    ref: 'DecimalValueWhenUnsetConfiguration',
    description:
      'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
  },
)

export type DecimalValueWhenUnsetConfiguration = Static<
  typeof DecimalValueWhenUnsetConfigurationSchema
>

export const DecimalParameterDeclarationSchema = Type.Object(
  {
    ParameterValueType: Type.Intersect([
      ParameterValueTypeSchema,
      Type.Any({
        description:
          'The value type determines whether the parameter is a single-value or multi-value parameter.',
      }),
    ]),
    Name: Type.Intersect([
      ParameterNameSchema,
      Type.Any({ description: 'The name of the parameter that is being declared.' }),
    ]),
    DefaultValues: Type.Optional(
      Type.Intersect([
        DecimalDefaultValuesSchema,
        Type.Any({
          description:
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
        }),
      ]),
    ),
    ValueWhenUnset: Type.Optional(
      Type.Intersect([
        DecimalValueWhenUnsetConfigurationSchema,
        Type.Any({
          description:
            'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
        }),
      ]),
    ),
  },
  {
    ref: 'DecimalParameterDeclaration',
    description: 'A parameter declaration for the <code>Decimal</code> data type.',
  },
)

export type DecimalParameterDeclaration = Static<typeof DecimalParameterDeclarationSchema>

export const IntegerDefaultValuesSchema = Type.Object(
  {
    DynamicValue: Type.Optional(
      Type.Intersect([
        DynamicDefaultValueSchema,
        Type.Any({
          description:
            'The dynamic value of the <code>IntegerDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
        }),
      ]),
    ),
    StaticValues: Type.Optional(
      Type.Intersect([
        IntegerDefaultValueListSchema,
        Type.Any({ description: 'The static values of the <code>IntegerDefaultValues</code>.' }),
      ]),
    ),
  },
  {
    ref: 'IntegerDefaultValues',
    description: 'The default values of the <code>IntegerParameterDeclaration</code>.',
  },
)

export type IntegerDefaultValues = Static<typeof IntegerDefaultValuesSchema>

export const IntegerValueWhenUnsetConfigurationSchema = Type.Object(
  {
    ValueWhenUnsetOption: Type.Optional(
      Type.Intersect([
        ValueWhenUnsetOptionSchema,
        Type.Any({
          description:
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomValue: Type.Optional(
      Type.Intersect([
        SensitiveLongSchema,
        Type.Any({
          description: "A custom value that's used when the value of a parameter isn't set.",
        }),
      ]),
    ),
  },
  {
    ref: 'IntegerValueWhenUnsetConfiguration',
    description:
      '<p>A parameter declaration for the <code>Integer</code> data type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type IntegerValueWhenUnsetConfiguration = Static<
  typeof IntegerValueWhenUnsetConfigurationSchema
>

export const IntegerParameterDeclarationSchema = Type.Object(
  {
    ParameterValueType: Type.Intersect([
      ParameterValueTypeSchema,
      Type.Any({
        description:
          'The value type determines whether the parameter is a single-value or multi-value parameter.',
      }),
    ]),
    Name: Type.Intersect([
      ParameterNameSchema,
      Type.Any({ description: 'The name of the parameter that is being declared.' }),
    ]),
    DefaultValues: Type.Optional(
      Type.Intersect([
        IntegerDefaultValuesSchema,
        Type.Any({
          description:
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
        }),
      ]),
    ),
    ValueWhenUnset: Type.Optional(
      Type.Intersect([
        IntegerValueWhenUnsetConfigurationSchema,
        Type.Any({
          description: 'A parameter declaration for the <code>Integer</code> data type.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntegerParameterDeclaration',
    description: 'A parameter declaration for the <code>Integer</code> data type.',
  },
)

export type IntegerParameterDeclaration = Static<typeof IntegerParameterDeclarationSchema>

export const RollingDateConfigurationSchema = Type.Object(
  {
    DataSetIdentifier: Type.Optional(
      Type.Intersect([
        DataSetIdentifierSchema,
        Type.Any({ description: 'The data set that is used in the rolling date configuration.' }),
      ]),
    ),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression of the rolling date configuration.' }),
    ]),
  },
  {
    ref: 'RollingDateConfiguration',
    description: 'The rolling date configuration of a date time filter.',
  },
)

export type RollingDateConfiguration = Static<typeof RollingDateConfigurationSchema>

export const DateTimeDefaultValuesSchema = Type.Object(
  {
    DynamicValue: Type.Optional(
      Type.Intersect([
        DynamicDefaultValueSchema,
        Type.Any({
          description:
            'The dynamic value of the <code>DataTimeDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
        }),
      ]),
    ),
    StaticValues: Type.Optional(
      Type.Intersect([
        DateTimeDefaultValueListSchema,
        Type.Any({ description: 'The static values of the <code>DataTimeDefaultValues</code>.' }),
      ]),
    ),
    RollingDate: Type.Optional(
      Type.Intersect([
        RollingDateConfigurationSchema,
        Type.Any({
          description:
            'The rolling date of the <code>DataTimeDefaultValues</code>. The date is determined from the dataset based on input expression.',
        }),
      ]),
    ),
  },
  {
    ref: 'DateTimeDefaultValues',
    description: 'The default values of the <code>DateTimeParameterDeclaration</code>.',
  },
)

export type DateTimeDefaultValues = Static<typeof DateTimeDefaultValuesSchema>

export const DateTimeValueWhenUnsetConfigurationSchema = Type.Object(
  {
    ValueWhenUnsetOption: Type.Optional(
      Type.Intersect([
        ValueWhenUnsetOptionSchema,
        Type.Any({
          description:
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomValue: Type.Optional(
      Type.Intersect([
        SensitiveTimestampSchema,
        Type.Any({
          description: "A custom value that's used when the value of a parameter isn't set.",
        }),
      ]),
    ),
  },
  {
    ref: 'DateTimeValueWhenUnsetConfiguration',
    description:
      'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
  },
)

export type DateTimeValueWhenUnsetConfiguration = Static<
  typeof DateTimeValueWhenUnsetConfigurationSchema
>

export const DateTimeParameterDeclarationSchema = Type.Object(
  {
    Name: Type.Intersect([
      ParameterNameSchema,
      Type.Any({ description: 'The name of the parameter that is being declared.' }),
    ]),
    DefaultValues: Type.Optional(
      Type.Intersect([
        DateTimeDefaultValuesSchema,
        Type.Any({
          description:
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
        }),
      ]),
    ),
    TimeGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description:
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        }),
      ]),
    ),
    ValueWhenUnset: Type.Optional(
      Type.Intersect([
        DateTimeValueWhenUnsetConfigurationSchema,
        Type.Any({
          description:
            'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
        }),
      ]),
    ),
  },
  {
    ref: 'DateTimeParameterDeclaration',
    description: 'A parameter declaration for the <code>DateTime</code> data type.',
  },
)

export type DateTimeParameterDeclaration = Static<typeof DateTimeParameterDeclarationSchema>

export const ParameterDeclarationSchema = Type.Object(
  {
    StringParameterDeclaration: Type.Optional(
      Type.Intersect([
        StringParameterDeclarationSchema,
        Type.Any({ description: 'A parameter declaration for the <code>String</code> data type.' }),
      ]),
    ),
    DecimalParameterDeclaration: Type.Optional(
      Type.Intersect([
        DecimalParameterDeclarationSchema,
        Type.Any({
          description: 'A parameter declaration for the <code>Decimal</code> data type.',
        }),
      ]),
    ),
    IntegerParameterDeclaration: Type.Optional(
      Type.Intersect([
        IntegerParameterDeclarationSchema,
        Type.Any({
          description: 'A parameter declaration for the <code>Integer</code> data type.',
        }),
      ]),
    ),
    DateTimeParameterDeclaration: Type.Optional(
      Type.Intersect([
        DateTimeParameterDeclarationSchema,
        Type.Any({
          description: 'A parameter declaration for the <code>DateTime</code> data type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterDeclaration',
    description:
      '<p>The declaration definition of a parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type ParameterDeclaration = Static<typeof ParameterDeclarationSchema>

export const ParameterDeclarationListSchema = Type.Array(ParameterDeclarationSchema, {
  ref: 'ParameterDeclarationList',
  maxItems: 200,
})

export type ParameterDeclarationList = Static<typeof ParameterDeclarationListSchema>

export const CategoryFilterMatchOperatorSchema = Type.Union(
  [
    Type.Literal('EQUALS'),
    Type.Literal('DOES_NOT_EQUAL'),
    Type.Literal('CONTAINS'),
    Type.Literal('DOES_NOT_CONTAIN'),
    Type.Literal('STARTS_WITH'),
    Type.Literal('ENDS_WITH'),
  ],
  { ref: 'CategoryFilterMatchOperator' },
)

export type CategoryFilterMatchOperator = Static<typeof CategoryFilterMatchOperatorSchema>

export const CategoryFilterSelectAllOptionsSchema = Type.Literal('FILTER_ALL_VALUES', {
  ref: 'CategoryFilterSelectAllOptions',
})

export type CategoryFilterSelectAllOptions = Static<typeof CategoryFilterSelectAllOptionsSchema>

export const FilterListConfigurationSchema = Type.Object(
  {
    MatchOperator: Type.Intersect([
      CategoryFilterMatchOperatorSchema,
      Type.Any({
        description: 'The match operator that is used to determine if a filter should be applied.',
      }),
    ]),
    CategoryValues: Type.Optional(
      Type.Intersect([
        CategoryValueListSchema,
        Type.Any({ description: 'The list of category values for the filter.' }),
      ]),
    ),
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        CategoryFilterSelectAllOptionsSchema,
        Type.Any({
          description:
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'FilterListConfiguration', description: 'A list of filter configurations.' },
)

export type FilterListConfiguration = Static<typeof FilterListConfigurationSchema>

export const FilterNullOptionSchema = Type.Union(
  [Type.Literal('ALL_VALUES'), Type.Literal('NULLS_ONLY'), Type.Literal('NON_NULLS_ONLY')],
  { ref: 'FilterNullOption' },
)

export type FilterNullOption = Static<typeof FilterNullOptionSchema>

export const CustomFilterListConfigurationSchema = Type.Object(
  {
    MatchOperator: Type.Intersect([
      CategoryFilterMatchOperatorSchema,
      Type.Any({
        description: 'The match operator that is used to determine if a filter should be applied.',
      }),
    ]),
    CategoryValues: Type.Optional(
      Type.Intersect([
        CategoryValueListSchema,
        Type.Any({ description: 'The list of category values for the filter.' }),
      ]),
    ),
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        CategoryFilterSelectAllOptionsSchema,
        Type.Any({
          description:
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NullOption: Type.Intersect([
      FilterNullOptionSchema,
      Type.Any({
        description:
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'CustomFilterListConfiguration', description: 'A list of custom filter values.' },
)

export type CustomFilterListConfiguration = Static<typeof CustomFilterListConfigurationSchema>

export const CustomFilterConfigurationSchema = Type.Object(
  {
    MatchOperator: Type.Intersect([
      CategoryFilterMatchOperatorSchema,
      Type.Any({
        description: 'The match operator that is used to determine if a filter should be applied.',
      }),
    ]),
    CategoryValue: Type.Optional(
      Type.Intersect([
        CategoryValueSchema,
        Type.Any({
          description:
            '<p>The category value for the filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
        }),
      ]),
    ),
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        CategoryFilterSelectAllOptionsSchema,
        Type.Any({
          description:
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({
          description:
            '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>CategoryValue</code>.</p>',
        }),
      ]),
    ),
    NullOption: Type.Intersect([
      FilterNullOptionSchema,
      Type.Any({
        description:
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CustomFilterConfiguration',
    description:
      'A custom filter that filters based on a single value. This filter can be partially matched.',
  },
)

export type CustomFilterConfiguration = Static<typeof CustomFilterConfigurationSchema>

export const CategoryFilterConfigurationSchema = Type.Object(
  {
    FilterListConfiguration: Type.Optional(
      Type.Intersect([
        FilterListConfigurationSchema,
        Type.Any({
          description:
            'A list of filter configurations. In the Amazon QuickSight console, this filter type is called a filter list.',
        }),
      ]),
    ),
    CustomFilterListConfiguration: Type.Optional(
      Type.Intersect([
        CustomFilterListConfigurationSchema,
        Type.Any({
          description:
            'A list of custom filter values. In the Amazon QuickSight console, this filter type is called a custom filter list.',
        }),
      ]),
    ),
    CustomFilterConfiguration: Type.Optional(
      Type.Intersect([
        CustomFilterConfigurationSchema,
        Type.Any({
          description:
            'A custom filter that filters based on a single value. This filter can be partially matched.',
        }),
      ]),
    ),
  },
  {
    ref: 'CategoryFilterConfiguration',
    description:
      '<p>The configuration for a <code>CategoryFilter</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type CategoryFilterConfiguration = Static<typeof CategoryFilterConfigurationSchema>

export const CategoryFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    Configuration: Type.Intersect([
      CategoryFilterConfigurationSchema,
      Type.Any({ description: 'The configuration for a <code>CategoryFilter</code>.' }),
    ]),
  },
  {
    ref: 'CategoryFilter',
    description:
      '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type CategoryFilter = Static<typeof CategoryFilterSchema>

export const NumericRangeFilterValueSchema = Type.Object(
  {
    StaticValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The static value of the numeric range filter.' }),
      ]),
    ),
    Parameter: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The parameter that is used in the numeric range.' }),
      ]),
    ),
  },
  { ref: 'NumericRangeFilterValue', description: 'The value input pf the numeric range filter.' },
)

export type NumericRangeFilterValue = Static<typeof NumericRangeFilterValueSchema>

export const NumericFilterSelectAllOptionsSchema = Type.Literal('FILTER_ALL_VALUES', {
  ref: 'NumericFilterSelectAllOptions',
})

export type NumericFilterSelectAllOptions = Static<typeof NumericFilterSelectAllOptionsSchema>

export const NumericRangeFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    IncludeMinimum: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the minimum value in the filter value range should be included in the filtered results.',
        }),
      ]),
    ),
    IncludeMaximum: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the maximum value in the filter value range should be included in the filtered results.',
        }),
      ]),
    ),
    RangeMinimum: Type.Optional(
      Type.Intersect([
        NumericRangeFilterValueSchema,
        Type.Any({ description: 'The minimum value for the filter value range.' }),
      ]),
    ),
    RangeMaximum: Type.Optional(
      Type.Intersect([
        NumericRangeFilterValueSchema,
        Type.Any({ description: 'The maximum value for the filter value range.' }),
      ]),
    ),
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        NumericFilterSelectAllOptionsSchema,
        Type.Any({
          description:
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
        }),
      ]),
    ),
    AggregationFunction: Type.Optional(
      Type.Intersect([
        AggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function of the filter.' }),
      ]),
    ),
    NullOption: Type.Intersect([
      FilterNullOptionSchema,
      Type.Any({
        description:
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'NumericRangeFilter',
    description:
      'A <code>NumericRangeFilter</code> filters values that are within the value range.',
  },
)

export type NumericRangeFilter = Static<typeof NumericRangeFilterSchema>

export const NumericEqualityMatchOperatorSchema = Type.Union(
  [Type.Literal('EQUALS'), Type.Literal('DOES_NOT_EQUAL')],
  { ref: 'NumericEqualityMatchOperator' },
)

export type NumericEqualityMatchOperator = Static<typeof NumericEqualityMatchOperatorSchema>

export const NumericEqualityFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The input value.' })]),
    ),
    SelectAllOptions: Type.Optional(
      Type.Intersect([
        NumericFilterSelectAllOptionsSchema,
        Type.Any({
          description:
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
        }),
      ]),
    ),
    MatchOperator: Type.Intersect([
      NumericEqualityMatchOperatorSchema,
      Type.Any({
        description: 'The match operator that is used to determine if a filter should be applied.',
      }),
    ]),
    AggregationFunction: Type.Optional(
      Type.Intersect([
        AggregationFunctionSchema,
        Type.Any({ description: 'The aggregation function of the filter.' }),
      ]),
    ),
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The parameter whose value should be used for the filter value.' }),
      ]),
    ),
    NullOption: Type.Intersect([
      FilterNullOptionSchema,
      Type.Any({
        description:
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'NumericEqualityFilter',
    description:
      'A <code>NumericEqualityFilter</code> filters values that are equal to the specified value.',
  },
)

export type NumericEqualityFilter = Static<typeof NumericEqualityFilterSchema>

export const TimeEqualityFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The value of a <code>TimeEquality</code> filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
        }),
      ]),
    ),
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({
          description:
            '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>Value</code>.</p>',
        }),
      ]),
    ),
    TimeGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description:
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeEqualityFilter',
    description:
      'A <code>TimeEqualityFilter</code> filters values that are equal to a given value.',
  },
)

export type TimeEqualityFilter = Static<typeof TimeEqualityFilterSchema>

export const TimeRangeFilterValueSchema = Type.Object(
  {
    StaticValue: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The static input value.' })]),
    ),
    RollingDate: Type.Optional(
      Type.Intersect([
        RollingDateConfigurationSchema,
        Type.Any({ description: 'The rolling date input value.' }),
      ]),
    ),
    Parameter: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The parameter type input value.' }),
      ]),
    ),
  },
  {
    ref: 'TimeRangeFilterValue',
    description:
      '<p>The value of a time range filter.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type TimeRangeFilterValue = Static<typeof TimeRangeFilterValueSchema>

export const ExcludePeriodConfigurationSchema = Type.Object(
  {
    Amount: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The amount or number of the exclude period.' }),
    ]),
    Granularity: Type.Intersect([
      TimeGranularitySchema,
      Type.Any({
        description: 'The granularity or unit (day, month, year) of the exclude period.',
      }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        WidgetStatusSchema,
        Type.Any({
          description:
            '<p>The status of the exclude period. Choose from the following options:</p> <ul> <li> <p> <code>ENABLED</code> </p> </li> <li> <p> <code>DISABLED</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExcludePeriodConfiguration',
    description:
      'The exclude period of <code>TimeRangeFilter</code> or <code>RelativeDatesFilter</code>.',
  },
)

export type ExcludePeriodConfiguration = Static<typeof ExcludePeriodConfigurationSchema>

export const TimeRangeFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    IncludeMinimum: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the minimum value in the filter value range should be included in the filtered results.',
        }),
      ]),
    ),
    IncludeMaximum: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the maximum value in the filter value range should be included in the filtered results.',
        }),
      ]),
    ),
    RangeMinimumValue: Type.Optional(
      Type.Intersect([
        TimeRangeFilterValueSchema,
        Type.Any({ description: 'The minimum value for the filter value range.' }),
      ]),
    ),
    RangeMaximumValue: Type.Optional(
      Type.Intersect([
        TimeRangeFilterValueSchema,
        Type.Any({ description: 'The maximum value for the filter value range.' }),
      ]),
    ),
    NullOption: Type.Intersect([
      FilterNullOptionSchema,
      Type.Any({
        description:
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
      }),
    ]),
    ExcludePeriodConfiguration: Type.Optional(
      Type.Intersect([
        ExcludePeriodConfigurationSchema,
        Type.Any({ description: 'The exclude period of the time range filter.' }),
      ]),
    ),
    TimeGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description:
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeRangeFilter',
    description:
      'A <code>TimeRangeFilter</code> filters values that are between two specified values.',
  },
)

export type TimeRangeFilter = Static<typeof TimeRangeFilterSchema>

export const AnchorOptionSchema = Type.Literal('NOW', { ref: 'AnchorOption' })

export type AnchorOption = Static<typeof AnchorOptionSchema>

export const AnchorDateConfigurationSchema = Type.Object(
  {
    AnchorOption: Type.Optional(
      Type.Intersect([
        AnchorOptionSchema,
        Type.Any({
          description:
            '<p>The options for the date configuration. Choose one of the options below:</p> <ul> <li> <p> <code>NOW</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({
          description: 'The name of the parameter that is used for the anchor date configuration.',
        }),
      ]),
    ),
  },
  { ref: 'AnchorDateConfiguration', description: 'The date configuration of the filter.' },
)

export type AnchorDateConfiguration = Static<typeof AnchorDateConfigurationSchema>

export const RelativeDateTypeSchema = Type.Union(
  [
    Type.Literal('PREVIOUS'),
    Type.Literal('THIS'),
    Type.Literal('LAST'),
    Type.Literal('NOW'),
    Type.Literal('NEXT'),
  ],
  { ref: 'RelativeDateType' },
)

export type RelativeDateType = Static<typeof RelativeDateTypeSchema>

export const RelativeDatesFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    AnchorDateConfiguration: Type.Intersect([
      AnchorDateConfigurationSchema,
      Type.Any({ description: 'The date configuration of the filter.' }),
    ]),
    MinimumGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description: 'The minimum granularity (period granularity) of the relative dates filter.',
        }),
      ]),
    ),
    TimeGranularity: Type.Intersect([
      TimeGranularitySchema,
      Type.Any({
        description:
          'The level of time precision that is used to aggregate <code>DateTime</code> values.',
      }),
    ]),
    RelativeDateType: Type.Intersect([
      RelativeDateTypeSchema,
      Type.Any({
        description:
          '<p>The range date type of the filter. Choose one of the options below:</p> <ul> <li> <p> <code>PREVIOUS</code> </p> </li> <li> <p> <code>THIS</code> </p> </li> <li> <p> <code>LAST</code> </p> </li> <li> <p> <code>NOW</code> </p> </li> <li> <p> <code>NEXT</code> </p> </li> </ul>',
      }),
    ]),
    RelativeDateValue: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The date value of the filter.' })]),
    ),
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The parameter whose value should be used for the filter value.' }),
      ]),
    ),
    NullOption: Type.Intersect([
      FilterNullOptionSchema,
      Type.Any({
        description:
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
      }),
    ]),
    ExcludePeriodConfiguration: Type.Optional(
      Type.Intersect([
        ExcludePeriodConfigurationSchema,
        Type.Any({ description: 'The configuration for the exclude period of the filter.' }),
      ]),
    ),
  },
  {
    ref: 'RelativeDatesFilter',
    description: 'A <code>RelativeDatesFilter</code> filters relative dates values.',
  },
)

export type RelativeDatesFilter = Static<typeof RelativeDatesFilterSchema>

export const AggregationSortConfigurationSchema = Type.Object(
  {
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that determines the sort order of aggregated values.' }),
    ]),
    SortDirection: Type.Intersect([
      SortDirectionSchema,
      Type.Any({
        description:
          '<p>The sort direction of values.</p> <ul> <li> <p> <code>ASC</code>: Sort in ascending order.</p> </li> <li> <p> <code>DESC</code>: Sort in descending order.</p> </li> </ul>',
      }),
    ]),
    AggregationFunction: Type.Intersect([
      AggregationFunctionSchema,
      Type.Any({ description: 'The function that aggregates the values in <code>Column</code>.' }),
    ]),
  },
  {
    ref: 'AggregationSortConfiguration',
    description: 'The configuration options to sort aggregated values.',
  },
)

export type AggregationSortConfiguration = Static<typeof AggregationSortConfigurationSchema>

export const AggregationSortConfigurationListSchema = Type.Array(
  AggregationSortConfigurationSchema,
  { ref: 'AggregationSortConfigurationList', maxItems: 100 },
)

export type AggregationSortConfigurationList = Static<typeof AggregationSortConfigurationListSchema>

export const TopBottomFilterSchema = Type.Object(
  {
    FilterId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
      }),
    ]),
    Column: Type.Intersect([
      ColumnIdentifierSchema,
      Type.Any({ description: 'The column that the filter is applied to.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of items to include in the top bottom filter results.',
        }),
      ]),
    ),
    AggregationSortConfigurations: Type.Intersect([
      AggregationSortConfigurationListSchema,
      Type.Any({ description: 'The aggregation and sort configuration of the top bottom filter.' }),
    ]),
    TimeGranularity: Type.Optional(
      Type.Intersect([
        TimeGranularitySchema,
        Type.Any({
          description:
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        }),
      ]),
    ),
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The parameter whose value should be used for the filter value.' }),
      ]),
    ),
  },
  {
    ref: 'TopBottomFilter',
    description: 'A <code>TopBottomFilter</code> filters values that are at the top or the bottom.',
  },
)

export type TopBottomFilter = Static<typeof TopBottomFilterSchema>

export const FilterSchema = Type.Object(
  {
    CategoryFilter: Type.Optional(
      Type.Intersect([
        CategoryFilterSchema,
        Type.Any({
          description:
            '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    NumericRangeFilter: Type.Optional(
      Type.Intersect([
        NumericRangeFilterSchema,
        Type.Any({
          description:
            'A <code>NumericRangeFilter</code> filters numeric values that are either inside or outside a given numeric range.',
        }),
      ]),
    ),
    NumericEqualityFilter: Type.Optional(
      Type.Intersect([
        NumericEqualityFilterSchema,
        Type.Any({
          description:
            'A <code>NumericEqualityFilter</code> filters numeric values that equal or do not equal a given numeric value.',
        }),
      ]),
    ),
    TimeEqualityFilter: Type.Optional(
      Type.Intersect([
        TimeEqualityFilterSchema,
        Type.Any({
          description:
            'A <code>TimeEqualityFilter</code> filters date-time values that equal or do not equal a given date/time value.',
        }),
      ]),
    ),
    TimeRangeFilter: Type.Optional(
      Type.Intersect([
        TimeRangeFilterSchema,
        Type.Any({
          description:
            'A <code>TimeRangeFilter</code> filters date-time values that are either inside or outside a given date/time range.',
        }),
      ]),
    ),
    RelativeDatesFilter: Type.Optional(
      Type.Intersect([
        RelativeDatesFilterSchema,
        Type.Any({
          description:
            'A <code>RelativeDatesFilter</code> filters date values that are relative to a given date.',
        }),
      ]),
    ),
    TopBottomFilter: Type.Optional(
      Type.Intersect([
        TopBottomFilterSchema,
        Type.Any({
          description:
            'A <code>TopBottomFilter</code> filters data to the top or bottom values for a given column.',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      '<p>With a <code>Filter</code>, you can remove portions of data from a particular visual or view.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList', maxItems: 20 })

export type FilterList = Static<typeof FilterListSchema>

export const FilterVisualScopeSchema = Type.Union(
  [Type.Literal('ALL_VISUALS'), Type.Literal('SELECTED_VISUALS')],
  { ref: 'FilterVisualScope' },
)

export type FilterVisualScope = Static<typeof FilterVisualScopeSchema>

export const FilteredVisualsListSchema = Type.Array(ShortRestrictiveResourceIdSchema, {
  ref: 'FilteredVisualsList',
  maxItems: 50,
})

export type FilteredVisualsList = Static<typeof FilteredVisualsListSchema>

export const SheetVisualScopingConfigurationSchema = Type.Object(
  {
    SheetId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({ description: 'The selected sheet that the filter is applied to.' }),
    ]),
    Scope: Type.Intersect([
      FilterVisualScopeSchema,
      Type.Any({
        description:
          '<p>The scope of the applied entities. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_VISUALS</code> </p> </li> <li> <p> <code>SELECTED_VISUALS</code> </p> </li> </ul>',
      }),
    ]),
    VisualIds: Type.Optional(
      Type.Intersect([
        FilteredVisualsListSchema,
        Type.Any({ description: 'The selected visuals that the filter is applied to.' }),
      ]),
    ),
  },
  {
    ref: 'SheetVisualScopingConfiguration',
    description: 'The filter that is applied to the options.',
  },
)

export type SheetVisualScopingConfiguration = Static<typeof SheetVisualScopingConfigurationSchema>

export const SheetVisualScopingConfigurationsSchema = Type.Array(
  SheetVisualScopingConfigurationSchema,
  { ref: 'SheetVisualScopingConfigurations', minItems: 1, maxItems: 50 },
)

export type SheetVisualScopingConfigurations = Static<typeof SheetVisualScopingConfigurationsSchema>

export const SelectedSheetsFilterScopeConfigurationSchema = Type.Object(
  {
    SheetVisualScopingConfigurations: Type.Optional(
      Type.Intersect([
        SheetVisualScopingConfigurationsSchema,
        Type.Any({
          description:
            'The sheet ID and visual IDs of the sheet and visuals that the filter is applied to.',
        }),
      ]),
    ),
  },
  {
    ref: 'SelectedSheetsFilterScopeConfiguration',
    description:
      '<p>The configuration for applying a filter to specific sheets or visuals. You can apply this filter to multiple visuals that are on one sheet or to all visuals on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type SelectedSheetsFilterScopeConfiguration = Static<
  typeof SelectedSheetsFilterScopeConfigurationSchema
>

export const FilterScopeConfigurationSchema = Type.Object(
  {
    SelectedSheets: Type.Optional(
      Type.Intersect([
        SelectedSheetsFilterScopeConfigurationSchema,
        Type.Any({ description: 'The configuration for applying a filter to specific sheets.' }),
      ]),
    ),
  },
  {
    ref: 'FilterScopeConfiguration',
    description:
      '<p>The scope configuration for a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  },
)

export type FilterScopeConfiguration = Static<typeof FilterScopeConfigurationSchema>

export const CrossDatasetTypesSchema = Type.Union(
  [Type.Literal('ALL_DATASETS'), Type.Literal('SINGLE_DATASET')],
  { ref: 'CrossDatasetTypes' },
)

export type CrossDatasetTypes = Static<typeof CrossDatasetTypesSchema>

export const FilterGroupSchema = Type.Object(
  {
    FilterGroupId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The value that uniquely identifies a <code>FilterGroup</code> within a dashboard, template, or analysis.',
      }),
    ]),
    Filters: Type.Intersect([
      FilterListSchema,
      Type.Any({
        description: 'The list of filters that are present in a <code>FilterGroup</code>.',
      }),
    ]),
    ScopeConfiguration: Type.Intersect([
      FilterScopeConfigurationSchema,
      Type.Any({
        description:
          '<p>The configuration that specifies what scope to apply to a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
      }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        WidgetStatusSchema,
        Type.Any({ description: 'The status of the <code>FilterGroup</code>.' }),
      ]),
    ),
    CrossDataset: Type.Intersect([
      CrossDatasetTypesSchema,
      Type.Any({
        description:
          '<p>The filter new feature which can apply filter group to all data sets. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_DATASETS</code> </p> </li> <li> <p> <code>SINGLE_DATASET</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'FilterGroup',
    description:
      '<p>A grouping of individual filters. Filter groups are applied to the same group of visuals.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html">Adding filter conditions (group filters) with AND and OR operators</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  },
)

export type FilterGroup = Static<typeof FilterGroupSchema>

export const FilterGroupListSchema = Type.Array(FilterGroupSchema, {
  ref: 'FilterGroupList',
  maxItems: 2000,
})

export type FilterGroupList = Static<typeof FilterGroupListSchema>

export const ColumnRoleSchema = Type.Union([Type.Literal('DIMENSION'), Type.Literal('MEASURE')], {
  ref: 'ColumnRole',
})

export type ColumnRole = Static<typeof ColumnRoleSchema>

export const ColumnConfigurationSchema = Type.Object(
  {
    Column: Type.Intersect([ColumnIdentifierSchema, Type.Any({ description: 'The column.' })]),
    FormatConfiguration: Type.Optional(
      Type.Intersect([
        FormatConfigurationSchema,
        Type.Any({ description: 'The format configuration of a column.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([ColumnRoleSchema, Type.Any({ description: 'The role of the column.' })]),
    ),
  },
  { ref: 'ColumnConfiguration', description: 'The general configuration of a column.' },
)

export type ColumnConfiguration = Static<typeof ColumnConfigurationSchema>

export const ColumnConfigurationListSchema = Type.Array(ColumnConfigurationSchema, {
  ref: 'ColumnConfigurationList',
  maxItems: 200,
})

export type ColumnConfigurationList = Static<typeof ColumnConfigurationListSchema>

export const DefaultGridLayoutConfigurationSchema = Type.Object(
  {
    CanvasSizeOptions: Type.Intersect([
      GridLayoutCanvasSizeOptionsSchema,
      Type.Any({ description: 'Determines the screen canvas size options for a grid layout.' }),
    ]),
  },
  {
    ref: 'DefaultGridLayoutConfiguration',
    description: 'The options that determine the default settings for a grid layout configuration.',
  },
)

export type DefaultGridLayoutConfiguration = Static<typeof DefaultGridLayoutConfigurationSchema>

export const DefaultFreeFormLayoutConfigurationSchema = Type.Object(
  {
    CanvasSizeOptions: Type.Intersect([
      FreeFormLayoutCanvasSizeOptionsSchema,
      Type.Any({
        description: 'Determines the screen canvas size options for a free-form layout.',
      }),
    ]),
  },
  {
    ref: 'DefaultFreeFormLayoutConfiguration',
    description:
      'The options that determine the default settings of a free-form layout configuration.',
  },
)

export type DefaultFreeFormLayoutConfiguration = Static<
  typeof DefaultFreeFormLayoutConfigurationSchema
>

export const DefaultInteractiveLayoutConfigurationSchema = Type.Object(
  {
    Grid: Type.Optional(
      Type.Intersect([
        DefaultGridLayoutConfigurationSchema,
        Type.Any({
          description:
            'The options that determine the default settings for a grid layout configuration.',
        }),
      ]),
    ),
    FreeForm: Type.Optional(
      Type.Intersect([
        DefaultFreeFormLayoutConfigurationSchema,
        Type.Any({
          description:
            'The options that determine the default settings of a free-form layout configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultInteractiveLayoutConfiguration',
    description:
      'The options that determine the default settings for interactive layout configuration.',
  },
)

export type DefaultInteractiveLayoutConfiguration = Static<
  typeof DefaultInteractiveLayoutConfigurationSchema
>

export const DefaultSectionBasedLayoutConfigurationSchema = Type.Object(
  {
    CanvasSizeOptions: Type.Intersect([
      SectionBasedLayoutCanvasSizeOptionsSchema,
      Type.Any({
        description: 'Determines the screen canvas size options for a section-based layout.',
      }),
    ]),
  },
  {
    ref: 'DefaultSectionBasedLayoutConfiguration',
    description:
      'The options that determine the default settings for a section-based layout configuration.',
  },
)

export type DefaultSectionBasedLayoutConfiguration = Static<
  typeof DefaultSectionBasedLayoutConfigurationSchema
>

export const DefaultPaginatedLayoutConfigurationSchema = Type.Object(
  {
    SectionBased: Type.Optional(
      Type.Intersect([
        DefaultSectionBasedLayoutConfigurationSchema,
        Type.Any({
          description:
            'The options that determine the default settings for a section-based layout configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultPaginatedLayoutConfiguration',
    description:
      'The options that determine the default settings for a paginated layout configuration.',
  },
)

export type DefaultPaginatedLayoutConfiguration = Static<
  typeof DefaultPaginatedLayoutConfigurationSchema
>

export const DefaultNewSheetConfigurationSchema = Type.Object(
  {
    InteractiveLayoutConfiguration: Type.Optional(
      Type.Intersect([
        DefaultInteractiveLayoutConfigurationSchema,
        Type.Any({
          description:
            'The options that determine the default settings for interactive layout configuration.',
        }),
      ]),
    ),
    PaginatedLayoutConfiguration: Type.Optional(
      Type.Intersect([
        DefaultPaginatedLayoutConfigurationSchema,
        Type.Any({
          description:
            'The options that determine the default settings for a paginated layout configuration.',
        }),
      ]),
    ),
    SheetContentType: Type.Optional(
      Type.Intersect([
        SheetContentTypeSchema,
        Type.Any({ description: 'The option that determines the sheet content type.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultNewSheetConfiguration',
    description: 'The configuration for default new sheet settings.',
  },
)

export type DefaultNewSheetConfiguration = Static<typeof DefaultNewSheetConfigurationSchema>

export const AnalysisDefaultsSchema = Type.Object(
  {
    DefaultNewSheetConfiguration: Type.Intersect([
      DefaultNewSheetConfigurationSchema,
      Type.Any({ description: 'The configuration for default new sheet settings.' }),
    ]),
  },
  { ref: 'AnalysisDefaults', description: 'The configuration for default analysis settings.' },
)

export type AnalysisDefaults = Static<typeof AnalysisDefaultsSchema>

export const UnsupportedUserEditionExceptionSchema = Type.Any({
  ref: 'UnsupportedUserEditionException',
})

export type UnsupportedUserEditionException = Static<typeof UnsupportedUserEditionExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateDashboardResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dashboard.' })]),
    ),
    VersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the dashboard, including the version number of the first version that is created.',
        }),
      ]),
    ),
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the dashboard.' }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The status of the dashboard creation request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateDashboardResponse' },
)

export type CreateDashboardResponse = Static<typeof CreateDashboardResponseSchema>

export const DashboardSourceTemplateSchema = Type.Object(
  {
    DataSetReferences: Type.Intersect([
      DataSetReferenceListSchema,
      Type.Any({ description: 'Dataset references.' }),
    ]),
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'DashboardSourceTemplate', description: 'Dashboard source template.' },
)

export type DashboardSourceTemplate = Static<typeof DashboardSourceTemplateSchema>

export const DashboardBehaviorSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DashboardBehavior' },
)

export type DashboardBehavior = Static<typeof DashboardBehaviorSchema>

export const AdHocFilteringOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([DashboardBehaviorSchema, Type.Any({ description: 'Availability status.' })]),
    ),
  },
  { ref: 'AdHocFilteringOption', description: 'An ad hoc (one-time) filtering option.' },
)

export type AdHocFilteringOption = Static<typeof AdHocFilteringOptionSchema>

export const ExportToCSVOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([DashboardBehaviorSchema, Type.Any({ description: 'Availability status.' })]),
    ),
  },
  { ref: 'ExportToCSVOption', description: 'Export to .csv option.' },
)

export type ExportToCSVOption = Static<typeof ExportToCSVOptionSchema>

export const DashboardUIStateSchema = Type.Union(
  [Type.Literal('EXPANDED'), Type.Literal('COLLAPSED')],
  { ref: 'DashboardUIState' },
)

export type DashboardUIState = Static<typeof DashboardUIStateSchema>

export const SheetControlsOptionSchema = Type.Object(
  {
    VisibilityState: Type.Optional(
      Type.Intersect([DashboardUIStateSchema, Type.Any({ description: 'Visibility state.' })]),
    ),
  },
  { ref: 'SheetControlsOption', description: 'Sheet controls option.' },
)

export type SheetControlsOption = Static<typeof SheetControlsOptionSchema>

export const ExportHiddenFieldsOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: 'The status of the export hidden fields options of a dashbaord.' }),
      ]),
    ),
  },
  {
    ref: 'ExportHiddenFieldsOption',
    description: 'Determines if hidden fields are included in an exported dashboard.',
  },
)

export type ExportHiddenFieldsOption = Static<typeof ExportHiddenFieldsOptionSchema>

export const DashboardVisualPublishOptionsSchema = Type.Object(
  {
    ExportHiddenFieldsOption: Type.Optional(
      Type.Intersect([
        ExportHiddenFieldsOptionSchema,
        Type.Any({
          description: 'Determines if hidden fields are included in an exported dashboard.',
        }),
      ]),
    ),
  },
  {
    ref: 'DashboardVisualPublishOptions',
    description: 'The visual publish options of a visual in a dashboard',
  },
)

export type DashboardVisualPublishOptions = Static<typeof DashboardVisualPublishOptionsSchema>

export const SheetLayoutElementMaximizationOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({
          description: 'The status of the sheet layout maximization options of a dashbaord.',
        }),
      ]),
    ),
  },
  {
    ref: 'SheetLayoutElementMaximizationOption',
    description: 'The sheet layout maximization options of a dashbaord.',
  },
)

export type SheetLayoutElementMaximizationOption = Static<
  typeof SheetLayoutElementMaximizationOptionSchema
>

export const VisualMenuOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: "The availaiblity status of a visual's menu options." }),
      ]),
    ),
  },
  { ref: 'VisualMenuOption', description: 'The menu options for a visual.' },
)

export type VisualMenuOption = Static<typeof VisualMenuOptionSchema>

export const VisualAxisSortOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: "The availaiblity status of a visual's axis sort options." }),
      ]),
    ),
  },
  { ref: 'VisualAxisSortOption', description: 'The axis sort options for a visual.' },
)

export type VisualAxisSortOption = Static<typeof VisualAxisSortOptionSchema>

export const ExportWithHiddenFieldsOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: 'The status of the export with hidden fields options.' }),
      ]),
    ),
  },
  {
    ref: 'ExportWithHiddenFieldsOption',
    description: 'Determines whether or not hidden fields are visible on exported dashbaords.',
  },
)

export type ExportWithHiddenFieldsOption = Static<typeof ExportWithHiddenFieldsOptionSchema>

export const DataPointDrillUpDownOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: 'The status of the drill down options of data points.' }),
      ]),
    ),
  },
  {
    ref: 'DataPointDrillUpDownOption',
    description: 'The drill down options for data points in a dashbaord.',
  },
)

export type DataPointDrillUpDownOption = Static<typeof DataPointDrillUpDownOptionSchema>

export const DataPointMenuLabelOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: 'The status of the data point menu options.' }),
      ]),
    ),
  },
  { ref: 'DataPointMenuLabelOption', description: 'The data point menu options of a dashboard.' },
)

export type DataPointMenuLabelOption = Static<typeof DataPointMenuLabelOptionSchema>

export const DataPointTooltipOptionSchema = Type.Object(
  {
    AvailabilityStatus: Type.Optional(
      Type.Intersect([
        DashboardBehaviorSchema,
        Type.Any({ description: 'The status of the data point tool tip options.' }),
      ]),
    ),
  },
  { ref: 'DataPointTooltipOption', description: 'The data point tooltip options.' },
)

export type DataPointTooltipOption = Static<typeof DataPointTooltipOptionSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const CreateDataSetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    IngestionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
      ]),
    ),
    IngestionId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateDataSetResponse' },
)

export type CreateDataSetResponse = Static<typeof CreateDataSetResponseSchema>

export const RelationalTableCatalogSchema = Type.String({
  ref: 'RelationalTableCatalog',
  maxLength: 256,
})

export type RelationalTableCatalog = Static<typeof RelationalTableCatalogSchema>

export const RelationalTableSchemaSchema = Type.String({
  ref: 'RelationalTableSchema',
  maxLength: 64,
})

export type RelationalTableSchema = Static<typeof RelationalTableSchemaSchema>

export const RelationalTableNameSchema = Type.String({
  ref: 'RelationalTableName',
  minLength: 1,
  maxLength: 64,
})

export type RelationalTableName = Static<typeof RelationalTableNameSchema>

export const InputColumnDataTypeSchema = Type.Union(
  [
    Type.Literal('STRING'),
    Type.Literal('INTEGER'),
    Type.Literal('DECIMAL'),
    Type.Literal('DATETIME'),
    Type.Literal('BIT'),
    Type.Literal('BOOLEAN'),
    Type.Literal('JSON'),
  ],
  { ref: 'InputColumnDataType' },
)

export type InputColumnDataType = Static<typeof InputColumnDataTypeSchema>

export const InputColumnSchema = Type.Object(
  {
    Name: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The name of this column in the underlying data source.' }),
    ]),
    Type: Type.Intersect([
      InputColumnDataTypeSchema,
      Type.Any({ description: 'The data type of the column.' }),
    ]),
  },
  {
    ref: 'InputColumn',
    description: 'Metadata for a column that is used as the input of a transform operation.',
  },
)

export type InputColumn = Static<typeof InputColumnSchema>

export const InputColumnListSchema = Type.Array(InputColumnSchema, {
  ref: 'InputColumnList',
  minItems: 1,
  maxItems: 2048,
})

export type InputColumnList = Static<typeof InputColumnListSchema>

export const RelationalTableSchema = Type.Object(
  {
    DataSourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the data source.' }),
    ]),
    Catalog: Type.Optional(
      Type.Intersect([
        RelationalTableCatalogSchema,
        Type.Any({ description: 'The catalog associated with a table.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        RelationalTableSchemaSchema,
        Type.Any({
          description: 'The schema name. This name applies to certain relational database engines.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      RelationalTableNameSchema,
      Type.Any({ description: 'The name of the relational table.' }),
    ]),
    InputColumns: Type.Intersect([
      InputColumnListSchema,
      Type.Any({ description: 'The column schema of the table.' }),
    ]),
  },
  { ref: 'RelationalTable', description: 'A physical table type for relational data sources.' },
)

export type RelationalTable = Static<typeof RelationalTableSchema>

export const CustomSqlNameSchema = Type.String({
  ref: 'CustomSqlName',
  minLength: 1,
  maxLength: 64,
})

export type CustomSqlName = Static<typeof CustomSqlNameSchema>

export const SqlQuerySchema = Type.String({ ref: 'SqlQuery', minLength: 1, maxLength: 65536 })

export type SqlQuery = Static<typeof SqlQuerySchema>

export const CustomSqlSchema = Type.Object(
  {
    DataSourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
    ]),
    Name: Type.Intersect([
      CustomSqlNameSchema,
      Type.Any({ description: 'A display name for the SQL query result.' }),
    ]),
    SqlQuery: Type.Intersect([SqlQuerySchema, Type.Any({ description: 'The SQL query.' })]),
    Columns: Type.Optional(
      Type.Intersect([
        InputColumnListSchema,
        Type.Any({ description: 'The column schema from the SQL query result set.' }),
      ]),
    ),
  },
  {
    ref: 'CustomSql',
    description: 'A physical table type built from the results of the custom SQL query.',
  },
)

export type CustomSql = Static<typeof CustomSqlSchema>

export const FileFormatSchema = Type.Union(
  [
    Type.Literal('CSV'),
    Type.Literal('TSV'),
    Type.Literal('CLF'),
    Type.Literal('ELF'),
    Type.Literal('XLSX'),
    Type.Literal('JSON'),
  ],
  { ref: 'FileFormat' },
)

export type FileFormat = Static<typeof FileFormatSchema>

export const PositiveIntegerSchema = Type.Integer({ ref: 'PositiveInteger', minimum: 1 })

export type PositiveInteger = Static<typeof PositiveIntegerSchema>

export const TextQualifierSchema = Type.Union(
  [Type.Literal('DOUBLE_QUOTE'), Type.Literal('SINGLE_QUOTE')],
  { ref: 'TextQualifier' },
)

export type TextQualifier = Static<typeof TextQualifierSchema>

export const DelimiterSchema = Type.String({ ref: 'Delimiter', minLength: 1, maxLength: 1 })

export type Delimiter = Static<typeof DelimiterSchema>

export const UploadSettingsSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([FileFormatSchema, Type.Any({ description: 'File format.' })]),
    ),
    StartFromRow: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'A row number to start reading data from.' }),
      ]),
    ),
    ContainsHeader: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the file has a header row, or the files each have a header row.',
        }),
      ]),
    ),
    TextQualifier: Type.Optional(
      Type.Intersect([TextQualifierSchema, Type.Any({ description: 'Text qualifier.' })]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({ description: 'The delimiter between values in the file.' }),
      ]),
    ),
  },
  {
    ref: 'UploadSettings',
    description: 'Information about the format for a source file or files.',
  },
)

export type UploadSettings = Static<typeof UploadSettingsSchema>

export const S3SourceSchema = Type.Object(
  {
    DataSourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the data source.' }),
    ]),
    UploadSettings: Type.Optional(
      Type.Intersect([
        UploadSettingsSchema,
        Type.Any({ description: 'Information about the format for the S3 source file or files.' }),
      ]),
    ),
    InputColumns: Type.Intersect([
      InputColumnListSchema,
      Type.Any({
        description:
          "<p>A physical table type for an S3 data source.</p> <note> <p>For files that aren't JSON, only <code>STRING</code> data types are supported in input columns.</p> </note>",
      }),
    ]),
  },
  { ref: 'S3Source', description: 'A physical table type for an S3 data source.' },
)

export type S3Source = Static<typeof S3SourceSchema>

export const PhysicalTableSchema = Type.Object(
  {
    RelationalTable: Type.Optional(
      Type.Intersect([
        RelationalTableSchema,
        Type.Any({ description: 'A physical table type for relational data sources.' }),
      ]),
    ),
    CustomSql: Type.Optional(
      Type.Intersect([
        CustomSqlSchema,
        Type.Any({
          description: 'A physical table type built from the results of the custom SQL query.',
        }),
      ]),
    ),
    S3Source: Type.Optional(
      Type.Intersect([
        S3SourceSchema,
        Type.Any({ description: 'A physical table type for as S3 data source.' }),
      ]),
    ),
  },
  {
    ref: 'PhysicalTable',
    description:
      'A view of a data source that contains information about the shape of the data in the underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type PhysicalTable = Static<typeof PhysicalTableSchema>

export const LogicalTableAliasSchema = Type.String({
  ref: 'LogicalTableAlias',
  minLength: 1,
  maxLength: 64,
})

export type LogicalTableAlias = Static<typeof LogicalTableAliasSchema>

export const ProjectedColumnListSchema = Type.Array(StringSchema, {
  ref: 'ProjectedColumnList',
  minItems: 1,
  maxItems: 2000,
})

export type ProjectedColumnList = Static<typeof ProjectedColumnListSchema>

export const ProjectOperationSchema = Type.Object(
  {
    ProjectedColumns: Type.Intersect([
      ProjectedColumnListSchema,
      Type.Any({ description: 'Projected columns.' }),
    ]),
  },
  {
    ref: 'ProjectOperation',
    description:
      'A transform operation that projects columns. Operations that come after a projection can only refer to projected columns.',
  },
)

export type ProjectOperation = Static<typeof ProjectOperationSchema>

export const FilterOperationSchema = Type.Object(
  {
    ConditionExpression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'An expression that must evaluate to a Boolean value. Rows for which the expression evaluates to true are kept in the dataset.',
      }),
    ]),
  },
  {
    ref: 'FilterOperation',
    description: 'A transform operation that filters rows based on a condition.',
  },
)

export type FilterOperation = Static<typeof FilterOperationSchema>

export const ColumnIdSchema = Type.String({ ref: 'ColumnId', minLength: 1, maxLength: 64 })

export type ColumnId = Static<typeof ColumnIdSchema>

export const CalculatedColumnSchema = Type.Object(
  {
    ColumnName: Type.Intersect([ColumnNameSchema, Type.Any({ description: 'Column name.' })]),
    ColumnId: Type.Intersect([
      ColumnIdSchema,
      Type.Any({
        description:
          'A unique ID to identify a calculated column. During a dataset update, if the column ID of a calculated column matches that of an existing calculated column, Amazon QuickSight preserves the existing calculated column.',
      }),
    ]),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'An expression that defines the calculated column.' }),
    ]),
  },
  { ref: 'CalculatedColumn', description: 'A calculated column for a dataset.' },
)

export type CalculatedColumn = Static<typeof CalculatedColumnSchema>

export const CalculatedColumnListSchema = Type.Array(CalculatedColumnSchema, {
  ref: 'CalculatedColumnList',
  minItems: 1,
  maxItems: 128,
})

export type CalculatedColumnList = Static<typeof CalculatedColumnListSchema>

export const CreateColumnsOperationSchema = Type.Object(
  {
    Columns: Type.Intersect([
      CalculatedColumnListSchema,
      Type.Any({ description: 'Calculated columns to create.' }),
    ]),
  },
  {
    ref: 'CreateColumnsOperation',
    description:
      'A transform operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
  },
)

export type CreateColumnsOperation = Static<typeof CreateColumnsOperationSchema>

export const RenameColumnOperationSchema = Type.Object(
  {
    ColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The name of the column to be renamed.' }),
    ]),
    NewColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The new name for the column.' }),
    ]),
  },
  { ref: 'RenameColumnOperation', description: 'A transform operation that renames a column.' },
)

export type RenameColumnOperation = Static<typeof RenameColumnOperationSchema>

export const ColumnDataTypeSchema = Type.Union(
  [
    Type.Literal('STRING'),
    Type.Literal('INTEGER'),
    Type.Literal('DECIMAL'),
    Type.Literal('DATETIME'),
  ],
  { ref: 'ColumnDataType' },
)

export type ColumnDataType = Static<typeof ColumnDataTypeSchema>

export const TypeCastFormatSchema = Type.String({ ref: 'TypeCastFormat', maxLength: 32 })

export type TypeCastFormat = Static<typeof TypeCastFormatSchema>

export const CastColumnTypeOperationSchema = Type.Object(
  {
    ColumnName: Type.Intersect([ColumnNameSchema, Type.Any({ description: 'Column name.' })]),
    NewColumnType: Type.Intersect([
      ColumnDataTypeSchema,
      Type.Any({ description: 'New column data type.' }),
    ]),
    Format: Type.Optional(
      Type.Intersect([
        TypeCastFormatSchema,
        Type.Any({
          description:
            'When casting a column from string to datetime type, you can supply a string in a format supported by Amazon QuickSight to denote the source data format.',
        }),
      ]),
    ),
  },
  {
    ref: 'CastColumnTypeOperation',
    description: 'A transform operation that casts a column to a different type.',
  },
)

export type CastColumnTypeOperation = Static<typeof CastColumnTypeOperationSchema>

export const GeoSpatialDataRoleSchema = Type.Union(
  [
    Type.Literal('COUNTRY'),
    Type.Literal('STATE'),
    Type.Literal('COUNTY'),
    Type.Literal('CITY'),
    Type.Literal('POSTCODE'),
    Type.Literal('LONGITUDE'),
    Type.Literal('LATITUDE'),
  ],
  { ref: 'GeoSpatialDataRole' },
)

export type GeoSpatialDataRole = Static<typeof GeoSpatialDataRoleSchema>

export const ColumnDescriptiveTextSchema = Type.String({
  ref: 'ColumnDescriptiveText',
  minLength: 0,
  maxLength: 500,
})

export type ColumnDescriptiveText = Static<typeof ColumnDescriptiveTextSchema>

export const ColumnDescriptionSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        ColumnDescriptiveTextSchema,
        Type.Any({ description: 'The text of a description for a column.' }),
      ]),
    ),
  },
  { ref: 'ColumnDescription', description: 'Metadata that contains a description for a column.' },
)

export type ColumnDescription = Static<typeof ColumnDescriptionSchema>

export const ColumnTagSchema = Type.Object(
  {
    ColumnGeographicRole: Type.Optional(
      Type.Intersect([
        GeoSpatialDataRoleSchema,
        Type.Any({ description: 'A geospatial role for a column.' }),
      ]),
    ),
    ColumnDescription: Type.Optional(
      Type.Intersect([
        ColumnDescriptionSchema,
        Type.Any({ description: 'A description for a column.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnTag',
    description:
      'A tag for a column in a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a> </code> structure. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type ColumnTag = Static<typeof ColumnTagSchema>

export const ColumnTagListSchema = Type.Array(ColumnTagSchema, {
  ref: 'ColumnTagList',
  minItems: 1,
  maxItems: 16,
})

export type ColumnTagList = Static<typeof ColumnTagListSchema>

export const TagColumnOperationSchema = Type.Object(
  {
    ColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The column that this operation acts on.' }),
    ]),
    Tags: Type.Intersect([
      ColumnTagListSchema,
      Type.Any({
        description:
          '<p>The dataset column tag, currently only used for geospatial type tagging.</p> <note> <p>This is not tags for the Amazon Web Services tagging feature.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'TagColumnOperation',
    description: 'A transform operation that tags a column with additional information.',
  },
)

export type TagColumnOperation = Static<typeof TagColumnOperationSchema>

export const ColumnTagNameSchema = Type.Union(
  [Type.Literal('COLUMN_GEOGRAPHIC_ROLE'), Type.Literal('COLUMN_DESCRIPTION')],
  { ref: 'ColumnTagName' },
)

export type ColumnTagName = Static<typeof ColumnTagNameSchema>

export const ColumnTagNamesSchema = Type.Array(ColumnTagNameSchema, { ref: 'ColumnTagNames' })

export type ColumnTagNames = Static<typeof ColumnTagNamesSchema>

export const UntagColumnOperationSchema = Type.Object(
  {
    ColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The column that this operation acts on.' }),
    ]),
    TagNames: Type.Intersect([
      ColumnTagNamesSchema,
      Type.Any({ description: 'The column tags to remove from this column.' }),
    ]),
  },
  {
    ref: 'UntagColumnOperation',
    description: 'A transform operation that removes tags associated with a column.',
  },
)

export type UntagColumnOperation = Static<typeof UntagColumnOperationSchema>

export const TransformOperationSchema = Type.Object(
  {
    ProjectOperation: Type.Optional(
      Type.Intersect([
        ProjectOperationSchema,
        Type.Any({
          description:
            'An operation that projects columns. Operations that come after a projection can only refer to projected columns.',
        }),
      ]),
    ),
    FilterOperation: Type.Optional(
      Type.Intersect([
        FilterOperationSchema,
        Type.Any({ description: 'An operation that filters rows based on some condition.' }),
      ]),
    ),
    CreateColumnsOperation: Type.Optional(
      Type.Intersect([
        CreateColumnsOperationSchema,
        Type.Any({
          description:
            'An operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
        }),
      ]),
    ),
    RenameColumnOperation: Type.Optional(
      Type.Intersect([
        RenameColumnOperationSchema,
        Type.Any({ description: 'An operation that renames a column.' }),
      ]),
    ),
    CastColumnTypeOperation: Type.Optional(
      Type.Intersect([
        CastColumnTypeOperationSchema,
        Type.Any({ description: 'A transform operation that casts a column to a different type.' }),
      ]),
    ),
    TagColumnOperation: Type.Optional(
      Type.Intersect([
        TagColumnOperationSchema,
        Type.Any({ description: 'An operation that tags a column with additional information.' }),
      ]),
    ),
    UntagColumnOperation: Type.Optional(UntagColumnOperationSchema),
  },
  {
    ref: 'TransformOperation',
    description:
      'A data transformation on a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type TransformOperation = Static<typeof TransformOperationSchema>

export const TransformOperationListSchema = Type.Array(TransformOperationSchema, {
  ref: 'TransformOperationList',
  minItems: 1,
  maxItems: 2048,
})

export type TransformOperationList = Static<typeof TransformOperationListSchema>

export const LogicalTableIdSchema = Type.String({
  ref: 'LogicalTableId',
  pattern: '[0-9a-zA-Z-]*',
  minLength: 1,
  maxLength: 64,
})

export type LogicalTableId = Static<typeof LogicalTableIdSchema>

export const JoinKeyPropertiesSchema = Type.Object(
  {
    UniqueKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates that a row in a table is uniquely identified by the columns in a join key. This is used by Amazon QuickSight to optimize query performance.',
        }),
      ]),
    ),
  },
  {
    ref: 'JoinKeyProperties',
    description: 'Properties associated with the columns participating in a join.',
  },
)

export type JoinKeyProperties = Static<typeof JoinKeyPropertiesSchema>

export const JoinTypeSchema = Type.Union(
  [Type.Literal('INNER'), Type.Literal('OUTER'), Type.Literal('LEFT'), Type.Literal('RIGHT')],
  { ref: 'JoinType' },
)

export type JoinType = Static<typeof JoinTypeSchema>

export const OnClauseSchema = Type.String({ ref: 'OnClause', minLength: 1, maxLength: 512 })

export type OnClause = Static<typeof OnClauseSchema>

export const JoinInstructionSchema = Type.Object(
  {
    LeftOperand: Type.Intersect([
      LogicalTableIdSchema,
      Type.Any({ description: 'The operand on the left side of a join.' }),
    ]),
    RightOperand: Type.Intersect([
      LogicalTableIdSchema,
      Type.Any({ description: 'The operand on the right side of a join.' }),
    ]),
    LeftJoinKeyProperties: Type.Optional(
      Type.Intersect([
        JoinKeyPropertiesSchema,
        Type.Any({ description: 'Join key properties of the left operand.' }),
      ]),
    ),
    RightJoinKeyProperties: Type.Optional(
      Type.Intersect([
        JoinKeyPropertiesSchema,
        Type.Any({ description: 'Join key properties of the right operand.' }),
      ]),
    ),
    Type: Type.Intersect([
      JoinTypeSchema,
      Type.Any({ description: 'The type of join that it is.' }),
    ]),
    OnClause: Type.Intersect([
      OnClauseSchema,
      Type.Any({
        description: 'The join instructions provided in the <code>ON</code> clause of a join.',
      }),
    ]),
  },
  { ref: 'JoinInstruction', description: 'The instructions associated with a join. ' },
)

export type JoinInstruction = Static<typeof JoinInstructionSchema>

export const PhysicalTableIdSchema = Type.String({
  ref: 'PhysicalTableId',
  pattern: '[0-9a-zA-Z-]*',
  minLength: 1,
  maxLength: 64,
})

export type PhysicalTableId = Static<typeof PhysicalTableIdSchema>

export const LogicalTableSourceSchema = Type.Object(
  {
    JoinInstruction: Type.Optional(
      Type.Intersect([
        JoinInstructionSchema,
        Type.Any({ description: 'Specifies the result of a join of two logical tables.' }),
      ]),
    ),
    PhysicalTableId: Type.Optional(
      Type.Intersect([PhysicalTableIdSchema, Type.Any({ description: 'Physical table ID.' })]),
    ),
    DataSetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the parent dataset.' }),
      ]),
    ),
  },
  {
    ref: 'LogicalTableSource',
    description:
      'Information about the source of a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type LogicalTableSource = Static<typeof LogicalTableSourceSchema>

export const LogicalTableSchema = Type.Object(
  {
    Alias: Type.Intersect([
      LogicalTableAliasSchema,
      Type.Any({ description: 'A display name for the logical table.' }),
    ]),
    DataTransforms: Type.Optional(
      Type.Intersect([
        TransformOperationListSchema,
        Type.Any({
          description:
            'Transform operations that act on this logical table. For this structure to be valid, only one of the attributes can be non-null. ',
        }),
      ]),
    ),
    Source: Type.Intersect([
      LogicalTableSourceSchema,
      Type.Any({ description: 'Source of this logical table.' }),
    ]),
  },
  {
    ref: 'LogicalTable',
    description:
      'A <i>logical table</i> is a unit that joins and that data transformations operate on. A logical table has a source, which can be either a physical table or result of a join. When a logical table points to a physical table, the logical table acts as a mutable copy of that physical table through transform operations.',
  },
)

export type LogicalTable = Static<typeof LogicalTableSchema>

export const ColumnGroupNameSchema = Type.String({
  ref: 'ColumnGroupName',
  minLength: 1,
  maxLength: 64,
})

export type ColumnGroupName = Static<typeof ColumnGroupNameSchema>

export const GeoSpatialCountryCodeSchema = Type.Literal('US', { ref: 'GeoSpatialCountryCode' })

export type GeoSpatialCountryCode = Static<typeof GeoSpatialCountryCodeSchema>

export const ColumnListSchema = Type.Array(ColumnNameSchema, {
  ref: 'ColumnList',
  minItems: 1,
  maxItems: 16,
})

export type ColumnList = Static<typeof ColumnListSchema>

export const GeoSpatialColumnGroupSchema = Type.Object(
  {
    Name: Type.Intersect([
      ColumnGroupNameSchema,
      Type.Any({ description: 'A display name for the hierarchy.' }),
    ]),
    CountryCode: Type.Optional(
      Type.Intersect([GeoSpatialCountryCodeSchema, Type.Any({ description: 'Country code.' })]),
    ),
    Columns: Type.Intersect([
      ColumnListSchema,
      Type.Any({ description: 'Columns in this hierarchy.' }),
    ]),
  },
  {
    ref: 'GeoSpatialColumnGroup',
    description: 'Geospatial column group that denotes a hierarchy.',
  },
)

export type GeoSpatialColumnGroup = Static<typeof GeoSpatialColumnGroupSchema>

export const ColumnGroupSchema = Type.Object(
  {
    GeoSpatialColumnGroup: Type.Optional(
      Type.Intersect([
        GeoSpatialColumnGroupSchema,
        Type.Any({ description: 'Geospatial column group that denotes a hierarchy.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnGroup',
    description:
      'Groupings of columns that work together in certain Amazon QuickSight features. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type ColumnGroup = Static<typeof ColumnGroupSchema>

export const FieldFolderDescriptionSchema = Type.String({
  ref: 'FieldFolderDescription',
  maxLength: 500,
})

export type FieldFolderDescription = Static<typeof FieldFolderDescriptionSchema>

export const FolderColumnListSchema = Type.Array(StringSchema, {
  ref: 'FolderColumnList',
  maxItems: 5000,
})

export type FolderColumnList = Static<typeof FolderColumnListSchema>

export const FieldFolderSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        FieldFolderDescriptionSchema,
        Type.Any({ description: 'The description for a field folder.' }),
      ]),
    ),
    columns: Type.Optional(
      Type.Intersect([
        FolderColumnListSchema,
        Type.Any({
          description: 'A folder has a list of columns. A column can only be in one folder.',
        }),
      ]),
    ),
  },
  {
    ref: 'FieldFolder',
    description: 'A FieldFolder element is a folder that contains fields and nested subfolders.',
  },
)

export type FieldFolder = Static<typeof FieldFolderSchema>

export const RowLevelPermissionPolicySchema = Type.Union(
  [Type.Literal('GRANT_ACCESS'), Type.Literal('DENY_ACCESS')],
  { ref: 'RowLevelPermissionPolicy' },
)

export type RowLevelPermissionPolicy = Static<typeof RowLevelPermissionPolicySchema>

export const RowLevelPermissionFormatVersionSchema = Type.Union(
  [Type.Literal('VERSION_1'), Type.Literal('VERSION_2')],
  { ref: 'RowLevelPermissionFormatVersion' },
)

export type RowLevelPermissionFormatVersion = Static<typeof RowLevelPermissionFormatVersionSchema>

export const StatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'Status',
})

export type Status = Static<typeof StatusSchema>

export const SessionTagKeySchema = Type.String({
  ref: 'SessionTagKey',
  minLength: 1,
  maxLength: 128,
})

export type SessionTagKey = Static<typeof SessionTagKeySchema>

export const RowLevelPermissionTagDelimiterSchema = Type.String({
  ref: 'RowLevelPermissionTagDelimiter',
  maxLength: 10,
})

export type RowLevelPermissionTagDelimiter = Static<typeof RowLevelPermissionTagDelimiterSchema>

export const SessionTagValueSchema = Type.String({
  ref: 'SessionTagValue',
  minLength: 1,
  maxLength: 256,
})

export type SessionTagValue = Static<typeof SessionTagValueSchema>

export const RowLevelPermissionTagRuleSchema = Type.Object(
  {
    TagKey: Type.Intersect([
      SessionTagKeySchema,
      Type.Any({ description: 'The unique key for a tag.' }),
    ]),
    ColumnName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The column name that a tag key is assigned to.' }),
    ]),
    TagMultiValueDelimiter: Type.Optional(
      Type.Intersect([
        RowLevelPermissionTagDelimiterSchema,
        Type.Any({
          description:
            'A string that you want to use to delimit the values when you pass the values at run time. For example, you can delimit the values with a comma.',
        }),
      ]),
    ),
    MatchAllValue: Type.Optional(
      Type.Intersect([
        SessionTagValueSchema,
        Type.Any({
          description:
            'A string that you want to use to filter by all the values in a column in the dataset and don’t want to list the values one by one. For example, you can use an asterisk as your match all value.',
        }),
      ]),
    ),
  },
  { ref: 'RowLevelPermissionTagRule', description: 'A set of rules associated with a tag.' },
)

export type RowLevelPermissionTagRule = Static<typeof RowLevelPermissionTagRuleSchema>

export const RowLevelPermissionTagRuleListSchema = Type.Array(RowLevelPermissionTagRuleSchema, {
  ref: 'RowLevelPermissionTagRuleList',
  minItems: 1,
  maxItems: 50,
})

export type RowLevelPermissionTagRuleList = Static<typeof RowLevelPermissionTagRuleListSchema>

export const RowLevelPermissionTagRuleConfigurationSchema = Type.Array(SessionTagKeySchema, {
  ref: 'RowLevelPermissionTagRuleConfiguration',
  minItems: 1,
  maxItems: 50,
})

export type RowLevelPermissionTagRuleConfiguration = Static<
  typeof RowLevelPermissionTagRuleConfigurationSchema
>

export const RowLevelPermissionTagRuleConfigurationListSchema = Type.Array(
  RowLevelPermissionTagRuleConfigurationSchema,
  { ref: 'RowLevelPermissionTagRuleConfigurationList', minItems: 1, maxItems: 50 },
)

export type RowLevelPermissionTagRuleConfigurationList = Static<
  typeof RowLevelPermissionTagRuleConfigurationListSchema
>

export const PrincipalListSchema = Type.Array(StringSchema, {
  ref: 'PrincipalList',
  minItems: 1,
  maxItems: 100,
})

export type PrincipalList = Static<typeof PrincipalListSchema>

export const ColumnNameListSchema = Type.Array(StringSchema, { ref: 'ColumnNameList', minItems: 1 })

export type ColumnNameList = Static<typeof ColumnNameListSchema>

export const ColumnLevelPermissionRuleSchema = Type.Object(
  {
    Principals: Type.Optional(
      Type.Intersect([
        PrincipalListSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) for Amazon QuickSight users or groups.',
        }),
      ]),
    ),
    ColumnNames: Type.Optional(
      Type.Intersect([
        ColumnNameListSchema,
        Type.Any({ description: 'An array of column names.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnLevelPermissionRule',
    description:
      'A rule defined to grant access on one or more restricted columns. Each dataset can have multiple rules. To create a restricted column, you add it to one or more rules. Each rule must contain at least one column and at least one user or group. To be able to see a restricted column, a user or group needs to be added to a rule for that column.',
  },
)

export type ColumnLevelPermissionRule = Static<typeof ColumnLevelPermissionRuleSchema>

export const CreateDataSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The status of creating the data source.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceResponse' },
)

export type CreateDataSourceResponse = Static<typeof CreateDataSourceResponseSchema>

export const DomainSchema = Type.String({ ref: 'Domain', minLength: 1, maxLength: 64 })

export type Domain = Static<typeof DomainSchema>

export const AmazonElasticsearchParametersSchema = Type.Object(
  { Domain: Type.Intersect([DomainSchema, Type.Any({ description: 'The OpenSearch domain.' })]) },
  { ref: 'AmazonElasticsearchParameters', description: 'The parameters for OpenSearch.' },
)

export type AmazonElasticsearchParameters = Static<typeof AmazonElasticsearchParametersSchema>

export const WorkGroupSchema = Type.String({ ref: 'WorkGroup', minLength: 1, maxLength: 128 })

export type WorkGroup = Static<typeof WorkGroupSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const AthenaParametersSchema = Type.Object(
  {
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupSchema,
        Type.Any({ description: 'The workgroup that Amazon Athena uses.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.',
        }),
      ]),
    ),
  },
  { ref: 'AthenaParameters', description: 'Parameters for Amazon Athena.' },
)

export type AthenaParameters = Static<typeof AthenaParametersSchema>

export const HostSchema = Type.String({ ref: 'Host', minLength: 1, maxLength: 256 })

export type Host = Static<typeof HostSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const DatabaseSchema = Type.String({ ref: 'Database', minLength: 1, maxLength: 128 })

export type Database = Static<typeof DatabaseSchema>

export const AuroraParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'AuroraParameters', description: 'Parameters for Amazon Aurora.' },
)

export type AuroraParameters = Static<typeof AuroraParametersSchema>

export const AuroraPostgreSqlParametersSchema = Type.Object(
  {
    Host: Type.Intersect([
      HostSchema,
      Type.Any({ description: 'The Amazon Aurora PostgreSQL-Compatible host to connect to.' }),
    ]),
    Port: Type.Intersect([
      PortSchema,
      Type.Any({ description: 'The port that Amazon Aurora PostgreSQL is listening on.' }),
    ]),
    Database: Type.Intersect([
      DatabaseSchema,
      Type.Any({ description: 'The Amazon Aurora PostgreSQL database to connect to.' }),
    ]),
  },
  {
    ref: 'AuroraPostgreSqlParameters',
    description: 'Parameters for Amazon Aurora PostgreSQL-Compatible Edition.',
  },
)

export type AuroraPostgreSqlParameters = Static<typeof AuroraPostgreSqlParametersSchema>

export const DataSetNameSchema = Type.String({ ref: 'DataSetName', minLength: 1, maxLength: 128 })

export type DataSetName = Static<typeof DataSetNameSchema>

export const AwsIotAnalyticsParametersSchema = Type.Object(
  { DataSetName: Type.Intersect([DataSetNameSchema, Type.Any({ description: 'Dataset name.' })]) },
  { ref: 'AwsIotAnalyticsParameters', description: 'The parameters for IoT Analytics.' },
)

export type AwsIotAnalyticsParameters = Static<typeof AwsIotAnalyticsParametersSchema>

export const SiteBaseUrlSchema = Type.String({ ref: 'SiteBaseUrl', minLength: 1, maxLength: 1024 })

export type SiteBaseUrl = Static<typeof SiteBaseUrlSchema>

export const JiraParametersSchema = Type.Object(
  {
    SiteBaseUrl: Type.Intersect([
      SiteBaseUrlSchema,
      Type.Any({ description: 'The base URL of the Jira site.' }),
    ]),
  },
  { ref: 'JiraParameters', description: 'The parameters for Jira.' },
)

export type JiraParameters = Static<typeof JiraParametersSchema>

export const MariaDbParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'MariaDbParameters', description: 'The parameters for MariaDB.' },
)

export type MariaDbParameters = Static<typeof MariaDbParametersSchema>

export const MySqlParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'MySqlParameters', description: 'The parameters for MySQL.' },
)

export type MySqlParameters = Static<typeof MySqlParametersSchema>

export const OracleParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'An Oracle host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'OracleParameters', description: 'The parameters for Oracle.' },
)

export type OracleParameters = Static<typeof OracleParametersSchema>

export const PostgreSqlParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'PostgreSqlParameters', description: 'The parameters for PostgreSQL.' },
)

export type PostgreSqlParameters = Static<typeof PostgreSqlParametersSchema>

export const CatalogSchema = Type.String({ ref: 'Catalog', maxLength: 128 })

export type Catalog = Static<typeof CatalogSchema>

export const PrestoParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Catalog: Type.Intersect([CatalogSchema, Type.Any({ description: 'Catalog.' })]),
  },
  { ref: 'PrestoParameters', description: 'The parameters for Presto.' },
)

export type PrestoParameters = Static<typeof PrestoParametersSchema>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId', minLength: 1, maxLength: 64 })

export type InstanceId = Static<typeof InstanceIdSchema>

export const RdsParametersSchema = Type.Object(
  {
    InstanceId: Type.Intersect([InstanceIdSchema, Type.Any({ description: 'Instance ID.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'RdsParameters', description: 'The parameters for Amazon RDS.' },
)

export type RdsParameters = Static<typeof RdsParametersSchema>

export const OptionalPortSchema = Type.Integer({ ref: 'OptionalPort', minimum: 0, maximum: 65535 })

export type OptionalPort = Static<typeof OptionalPortSchema>

export const ClusterIdSchema = Type.String({ ref: 'ClusterId', minLength: 1, maxLength: 64 })

export type ClusterId = Static<typeof ClusterIdSchema>

export const RedshiftParametersSchema = Type.Object(
  {
    Host: Type.Optional(
      Type.Intersect([
        HostSchema,
        Type.Any({
          description: 'Host. This field can be blank if <code>ClusterId</code> is provided.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        OptionalPortSchema,
        Type.Any({
          description: 'Port. This field can be blank if the <code>ClusterId</code> is provided.',
        }),
      ]),
    ),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({
          description:
            'Cluster ID. This field can be blank if the <code>Host</code> and <code>Port</code> are provided.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftParameters',
    description:
      'The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.',
  },
)

export type RedshiftParameters = Static<typeof RedshiftParametersSchema>

export const S3BucketSchema = Type.String({ ref: 'S3Bucket', minLength: 1, maxLength: 1024 })

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', minLength: 1, maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const ManifestFileLocationSchema = Type.Object(
  {
    Bucket: Type.Intersect([S3BucketSchema, Type.Any({ description: 'Amazon S3 bucket.' })]),
    Key: Type.Intersect([
      S3KeySchema,
      Type.Any({ description: 'Amazon S3 key that identifies an object.' }),
    ]),
  },
  { ref: 'ManifestFileLocation', description: 'Amazon S3 manifest file location.' },
)

export type ManifestFileLocation = Static<typeof ManifestFileLocationSchema>

export const S3ParametersSchema = Type.Object(
  {
    ManifestFileLocation: Type.Intersect([
      ManifestFileLocationSchema,
      Type.Any({
        description:
          'Location of the Amazon S3 manifest file. This is NULL if the manifest file was uploaded into Amazon QuickSight.',
      }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'Use the <code>RoleArn</code> structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.',
        }),
      ]),
    ),
  },
  { ref: 'S3Parameters', description: 'The parameters for S3.' },
)

export type S3Parameters = Static<typeof S3ParametersSchema>

export const ServiceNowParametersSchema = Type.Object(
  {
    SiteBaseUrl: Type.Intersect([
      SiteBaseUrlSchema,
      Type.Any({ description: 'URL of the base site.' }),
    ]),
  },
  { ref: 'ServiceNowParameters', description: 'The parameters for ServiceNow.' },
)

export type ServiceNowParameters = Static<typeof ServiceNowParametersSchema>

export const WarehouseSchema = Type.String({ ref: 'Warehouse', maxLength: 128 })

export type Warehouse = Static<typeof WarehouseSchema>

export const SnowflakeParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
    Warehouse: Type.Intersect([WarehouseSchema, Type.Any({ description: 'Warehouse.' })]),
  },
  { ref: 'SnowflakeParameters', description: 'The parameters for Snowflake.' },
)

export type SnowflakeParameters = Static<typeof SnowflakeParametersSchema>

export const SparkParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
  },
  { ref: 'SparkParameters', description: 'The parameters for Spark.' },
)

export type SparkParameters = Static<typeof SparkParametersSchema>

export const SqlServerParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'SqlServerParameters', description: 'The parameters for SQL Server.' },
)

export type SqlServerParameters = Static<typeof SqlServerParametersSchema>

export const TeradataParametersSchema = Type.Object(
  {
    Host: Type.Intersect([HostSchema, Type.Any({ description: 'Host.' })]),
    Port: Type.Intersect([PortSchema, Type.Any({ description: 'Port.' })]),
    Database: Type.Intersect([DatabaseSchema, Type.Any({ description: 'Database.' })]),
  },
  { ref: 'TeradataParameters', description: 'The parameters for Teradata.' },
)

export type TeradataParameters = Static<typeof TeradataParametersSchema>

export const QuerySchema = Type.String({ ref: 'Query', minLength: 1, maxLength: 256 })

export type Query = Static<typeof QuerySchema>

export const TwitterParametersSchema = Type.Object(
  {
    Query: Type.Intersect([QuerySchema, Type.Any({ description: 'Twitter query string.' })]),
    MaxRows: Type.Intersect([
      PositiveIntegerSchema,
      Type.Any({ description: 'Maximum number of rows to query Twitter.' }),
    ]),
  },
  { ref: 'TwitterParameters', description: 'The parameters for Twitter.' },
)

export type TwitterParameters = Static<typeof TwitterParametersSchema>

export const AmazonOpenSearchParametersSchema = Type.Object(
  { Domain: Type.Intersect([DomainSchema, Type.Any({ description: 'The OpenSearch domain.' })]) },
  { ref: 'AmazonOpenSearchParameters', description: 'The parameters for OpenSearch.' },
)

export type AmazonOpenSearchParameters = Static<typeof AmazonOpenSearchParametersSchema>

export const ExasolParametersSchema = Type.Object(
  {
    Host: Type.Intersect([
      HostSchema,
      Type.Any({ description: 'The hostname or IP address of the Exasol data source.' }),
    ]),
    Port: Type.Intersect([
      PortSchema,
      Type.Any({ description: 'The port for the Exasol data source.' }),
    ]),
  },
  {
    ref: 'ExasolParameters',
    description: 'The required parameters for connecting to an Exasol data source.',
  },
)

export type ExasolParameters = Static<typeof ExasolParametersSchema>

export const SqlEndpointPathSchema = Type.String({
  ref: 'SqlEndpointPath',
  minLength: 1,
  maxLength: 4096,
})

export type SqlEndpointPath = Static<typeof SqlEndpointPathSchema>

export const DatabricksParametersSchema = Type.Object(
  {
    Host: Type.Intersect([
      HostSchema,
      Type.Any({ description: 'The host name of the Databricks data source.' }),
    ]),
    Port: Type.Intersect([
      PortSchema,
      Type.Any({ description: 'The port for the Databricks data source.' }),
    ]),
    SqlEndpointPath: Type.Intersect([
      SqlEndpointPathSchema,
      Type.Any({ description: 'The HTTP path of the Databricks data source.' }),
    ]),
  },
  {
    ref: 'DatabricksParameters',
    description: 'The required parameters that are needed to connect to a Databricks data source.',
  },
)

export type DatabricksParameters = Static<typeof DatabricksParametersSchema>

export const UsernameSchema = Type.String({ ref: 'Username', minLength: 1, maxLength: 64 })

export type Username = Static<typeof UsernameSchema>

export const PasswordSchema = Type.String({ ref: 'Password', minLength: 1, maxLength: 1024 })

export type Password = Static<typeof PasswordSchema>

export const DataSourceParametersSchema = Type.Object(
  {
    AmazonElasticsearchParameters: Type.Optional(
      Type.Intersect([
        AmazonElasticsearchParametersSchema,
        Type.Any({ description: 'The parameters for OpenSearch.' }),
      ]),
    ),
    AthenaParameters: Type.Optional(
      Type.Intersect([
        AthenaParametersSchema,
        Type.Any({ description: 'The parameters for Amazon Athena.' }),
      ]),
    ),
    AuroraParameters: Type.Optional(
      Type.Intersect([
        AuroraParametersSchema,
        Type.Any({ description: 'The parameters for Amazon Aurora MySQL.' }),
      ]),
    ),
    AuroraPostgreSqlParameters: Type.Optional(
      Type.Intersect([
        AuroraPostgreSqlParametersSchema,
        Type.Any({ description: 'The parameters for Amazon Aurora.' }),
      ]),
    ),
    AwsIotAnalyticsParameters: Type.Optional(
      Type.Intersect([
        AwsIotAnalyticsParametersSchema,
        Type.Any({ description: 'The parameters for IoT Analytics.' }),
      ]),
    ),
    JiraParameters: Type.Optional(
      Type.Intersect([JiraParametersSchema, Type.Any({ description: 'The parameters for Jira.' })]),
    ),
    MariaDbParameters: Type.Optional(
      Type.Intersect([
        MariaDbParametersSchema,
        Type.Any({ description: 'The parameters for MariaDB.' }),
      ]),
    ),
    MySqlParameters: Type.Optional(
      Type.Intersect([
        MySqlParametersSchema,
        Type.Any({ description: 'The parameters for MySQL.' }),
      ]),
    ),
    OracleParameters: Type.Optional(
      Type.Intersect([
        OracleParametersSchema,
        Type.Any({ description: 'The parameters for Oracle.' }),
      ]),
    ),
    PostgreSqlParameters: Type.Optional(
      Type.Intersect([
        PostgreSqlParametersSchema,
        Type.Any({ description: 'The parameters for PostgreSQL.' }),
      ]),
    ),
    PrestoParameters: Type.Optional(
      Type.Intersect([
        PrestoParametersSchema,
        Type.Any({ description: 'The parameters for Presto.' }),
      ]),
    ),
    RdsParameters: Type.Optional(
      Type.Intersect([
        RdsParametersSchema,
        Type.Any({ description: 'The parameters for Amazon RDS.' }),
      ]),
    ),
    RedshiftParameters: Type.Optional(
      Type.Intersect([
        RedshiftParametersSchema,
        Type.Any({ description: 'The parameters for Amazon Redshift.' }),
      ]),
    ),
    S3Parameters: Type.Optional(
      Type.Intersect([S3ParametersSchema, Type.Any({ description: 'The parameters for S3.' })]),
    ),
    ServiceNowParameters: Type.Optional(
      Type.Intersect([
        ServiceNowParametersSchema,
        Type.Any({ description: 'The parameters for ServiceNow.' }),
      ]),
    ),
    SnowflakeParameters: Type.Optional(
      Type.Intersect([
        SnowflakeParametersSchema,
        Type.Any({ description: 'The parameters for Snowflake.' }),
      ]),
    ),
    SparkParameters: Type.Optional(
      Type.Intersect([
        SparkParametersSchema,
        Type.Any({ description: 'The parameters for Spark.' }),
      ]),
    ),
    SqlServerParameters: Type.Optional(
      Type.Intersect([
        SqlServerParametersSchema,
        Type.Any({ description: 'The parameters for SQL Server.' }),
      ]),
    ),
    TeradataParameters: Type.Optional(
      Type.Intersect([
        TeradataParametersSchema,
        Type.Any({ description: 'The parameters for Teradata.' }),
      ]),
    ),
    TwitterParameters: Type.Optional(
      Type.Intersect([
        TwitterParametersSchema,
        Type.Any({ description: 'The parameters for Twitter.' }),
      ]),
    ),
    AmazonOpenSearchParameters: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchParametersSchema,
        Type.Any({ description: 'The parameters for OpenSearch.' }),
      ]),
    ),
    ExasolParameters: Type.Optional(
      Type.Intersect([
        ExasolParametersSchema,
        Type.Any({ description: 'The parameters for Exasol.' }),
      ]),
    ),
    DatabricksParameters: Type.Optional(
      Type.Intersect([
        DatabricksParametersSchema,
        Type.Any({
          description:
            'The required parameters that are needed to connect to a Databricks data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceParameters',
    description:
      'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type DataSourceParameters = Static<typeof DataSourceParametersSchema>

export const DataSourceParametersListSchema = Type.Array(DataSourceParametersSchema, {
  ref: 'DataSourceParametersList',
  minItems: 1,
  maxItems: 50,
})

export type DataSourceParametersList = Static<typeof DataSourceParametersListSchema>

export const CredentialPairSchema = Type.Object(
  {
    Username: Type.Intersect([UsernameSchema, Type.Any({ description: 'User name.' })]),
    Password: Type.Intersect([PasswordSchema, Type.Any({ description: 'Password.' })]),
    AlternateDataSourceParameters: Type.Optional(
      Type.Intersect([
        DataSourceParametersListSchema,
        Type.Any({
          description:
            "A set of alternate data source parameters that you want to share for these credentials. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the new data source with the existing credentials. If the <code>AlternateDataSourceParameters</code> list is null, the <code>DataSourceParameters</code> originally used with these <code>Credentials</code> is automatically allowed.",
        }),
      ]),
    ),
  },
  {
    ref: 'CredentialPair',
    description: 'The combination of user name and password that are used as credentials.',
  },
)

export type CredentialPair = Static<typeof CredentialPairSchema>

export const CopySourceArnSchema = Type.String({
  ref: 'CopySourceArn',
  pattern: '^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource/.+',
})

export type CopySourceArn = Static<typeof CopySourceArnSchema>

export const SecretArnSchema = Type.String({
  ref: 'SecretArn',
  pattern: '^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+',
  minLength: 1,
  maxLength: 2048,
})

export type SecretArn = Static<typeof SecretArnSchema>

export const RestrictiveResourceIdSchema = Type.String({
  ref: 'RestrictiveResourceId',
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 2048,
})

export type RestrictiveResourceId = Static<typeof RestrictiveResourceIdSchema>

export const CreateFolderResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the newly created folder.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The folder ID for the newly created folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The request ID for the newly created folder.' }),
      ]),
    ),
  },
  { ref: 'CreateFolderResponse' },
)

export type CreateFolderResponse = Static<typeof CreateFolderResponseSchema>

export const MemberTypeSchema = Type.Union(
  [Type.Literal('DASHBOARD'), Type.Literal('ANALYSIS'), Type.Literal('DATASET')],
  { ref: 'MemberType' },
)

export type MemberType = Static<typeof MemberTypeSchema>

export const FolderMemberSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of an asset in the folder.' }),
      ]),
    ),
    MemberType: Type.Optional(
      Type.Intersect([
        MemberTypeSchema,
        Type.Any({ description: 'The type of asset that it is.' }),
      ]),
    ),
  },
  {
    ref: 'FolderMember',
    description:
      'An asset in a Amazon QuickSight folder, such as a dashboard, analysis, or dataset.',
  },
)

export type FolderMember = Static<typeof FolderMemberSchema>

export const CreateFolderMembershipResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    FolderMember: Type.Optional(
      Type.Intersect([
        FolderMemberSchema,
        Type.Any({ description: 'Information about the member in the folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateFolderMembershipResponse' },
)

export type CreateFolderMembershipResponse = Static<typeof CreateFolderMembershipResponseSchema>

export const GroupNameSchema = Type.String({
  ref: 'GroupName',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
})

export type GroupName = Static<typeof GroupNameSchema>

export const GroupDescriptionSchema = Type.String({
  ref: 'GroupDescription',
  minLength: 1,
  maxLength: 512,
})

export type GroupDescription = Static<typeof GroupDescriptionSchema>

export const GroupSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the group.' }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([GroupNameSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([GroupDescriptionSchema, Type.Any({ description: 'The group description.' })]),
    ),
    PrincipalId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID of the group.' })]),
    ),
  },
  {
    ref: 'Group',
    description:
      'A <i>group</i> in Amazon QuickSight consists of a set of users. You can use groups to make it easier to manage access and security. ',
  },
)

export type Group = Static<typeof GroupSchema>

export const CreateGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([GroupSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateGroupResponse', description: 'The response object for this operation.' },
)

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const GroupMemberNameSchema = Type.String({
  ref: 'GroupMemberName',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export type GroupMemberName = Static<typeof GroupMemberNameSchema>

export const GroupMemberSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the group member (user).' }),
      ]),
    ),
    MemberName: Type.Optional(
      Type.Intersect([
        GroupMemberNameSchema,
        Type.Any({ description: 'The name of the group member (user).' }),
      ]),
    ),
  },
  {
    ref: 'GroupMember',
    description:
      "A member of an Amazon QuickSight group. Currently, group members must be users. Groups can't be members of another group. .",
  },
)

export type GroupMember = Static<typeof GroupMemberSchema>

export const CreateGroupMembershipResponseSchema = Type.Object(
  {
    GroupMember: Type.Optional(
      Type.Intersect([GroupMemberSchema, Type.Any({ description: 'The group member.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateGroupMembershipResponse' },
)

export type CreateGroupMembershipResponse = Static<typeof CreateGroupMembershipResponseSchema>

export const IAMPolicyAssignmentNameSchema = Type.String({
  ref: 'IAMPolicyAssignmentName',
  pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
  minLength: 1,
})

export type IAMPolicyAssignmentName = Static<typeof IAMPolicyAssignmentNameSchema>

export const AssignmentStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DRAFT'), Type.Literal('DISABLED')],
  { ref: 'AssignmentStatus' },
)

export type AssignmentStatus = Static<typeof AssignmentStatusSchema>

export const IdentityNameSchema = Type.String({
  ref: 'IdentityName',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
})

export type IdentityName = Static<typeof IdentityNameSchema>

export const IdentityNameListSchema = Type.Array(IdentityNameSchema, { ref: 'IdentityNameList' })

export type IdentityNameList = Static<typeof IdentityNameListSchema>

export const IdentityMapSchema = Type.Record(Type.String(), IdentityNameListSchema, {
  ref: 'IdentityMap',
})

export type IdentityMap = Static<typeof IdentityMapSchema>

export const CreateIAMPolicyAssignmentResponseSchema = Type.Object(
  {
    AssignmentName: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentNameSchema,
        Type.Any({
          description:
            'The name of the assignment. This name must be unique within the Amazon Web Services account.',
        }),
      ]),
    ),
    AssignmentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the assignment.' })]),
    ),
    AssignmentStatus: Type.Optional(
      Type.Intersect([
        AssignmentStatusSchema,
        Type.Any({
          description:
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        }),
      ]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the IAM policy that is applied to the Amazon QuickSight users and groups specified in this assignment.',
        }),
      ]),
    ),
    Identities: Type.Optional(
      Type.Intersect([
        IdentityMapSchema,
        Type.Any({
          description:
            'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateIAMPolicyAssignmentResponse' },
)

export type CreateIAMPolicyAssignmentResponse = Static<
  typeof CreateIAMPolicyAssignmentResponseSchema
>

export const ConcurrentUpdatingExceptionSchema = Type.Any({ ref: 'ConcurrentUpdatingException' })

export type ConcurrentUpdatingException = Static<typeof ConcurrentUpdatingExceptionSchema>

export const IngestionStatusSchema = Type.Union(
  [
    Type.Literal('INITIALIZED'),
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'IngestionStatus' },
)

export type IngestionStatus = Static<typeof IngestionStatusSchema>

export const CreateIngestionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the data ingestion.' }),
      ]),
    ),
    IngestionId: Type.Optional(
      Type.Intersect([IngestionIdSchema, Type.Any({ description: 'An ID for the ingestion.' })]),
    ),
    IngestionStatus: Type.Optional(
      Type.Intersect([IngestionStatusSchema, Type.Any({ description: 'The ingestion status.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateIngestionResponse' },
)

export type CreateIngestionResponse = Static<typeof CreateIngestionResponseSchema>

export const NamespaceStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('RETRYABLE_FAILURE'),
    Type.Literal('NON_RETRYABLE_FAILURE'),
  ],
  { ref: 'NamespaceStatus' },
)

export type NamespaceStatus = Static<typeof NamespaceStatusSchema>

export const IdentityStoreSchema = Type.Literal('QUICKSIGHT', { ref: 'IdentityStore' })

export type IdentityStore = Static<typeof IdentityStoreSchema>

export const CreateNamespaceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the Amazon QuickSight namespace you created. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({ description: 'The name of the new namespace that you created.' }),
      ]),
    ),
    CapacityRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region; that you want to use for the free SPICE capacity for the new namespace. This is set to the region that you run CreateNamespace in. ',
        }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        NamespaceStatusSchema,
        Type.Any({
          description:
            'The status of the creation of the namespace. This is an asynchronous process. A status of <code>CREATED</code> means that your namespace is ready to use. If an error occurs, it indicates if the process is <code>retryable</code> or <code>non-retryable</code>. In the case of a non-retryable error, refer to the error message for follow-up tasks.',
        }),
      ]),
    ),
    IdentityStore: Type.Optional(
      Type.Intersect([
        IdentityStoreSchema,
        Type.Any({
          description:
            'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateNamespaceResponse' },
)

export type CreateNamespaceResponse = Static<typeof CreateNamespaceResponseSchema>

export const CreateRefreshScheduleResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    ScheduleId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the refresh schedule.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
      ]),
    ),
  },
  { ref: 'CreateRefreshScheduleResponse' },
)

export type CreateRefreshScheduleResponse = Static<typeof CreateRefreshScheduleResponseSchema>

export const RefreshIntervalSchema = Type.Union(
  [
    Type.Literal('MINUTE15'),
    Type.Literal('MINUTE30'),
    Type.Literal('HOURLY'),
    Type.Literal('DAILY'),
    Type.Literal('WEEKLY'),
    Type.Literal('MONTHLY'),
  ],
  { ref: 'RefreshInterval' },
)

export type RefreshInterval = Static<typeof RefreshIntervalSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('SUNDAY'),
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const DayOfMonthSchema = Type.String({
  ref: 'DayOfMonth',
  pattern: '^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$',
  minLength: 1,
  maxLength: 17,
})

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const ScheduleRefreshOnEntitySchema = Type.Object(
  {
    DayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({ description: 'The day of the week that you want to schedule a refresh on.' }),
      ]),
    ),
    DayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({ description: 'The day of the month that you want to schedule refresh on.' }),
      ]),
    ),
  },
  {
    ref: 'ScheduleRefreshOnEntity',
    description: 'The refresh on entity for weekly or monthly schedules.',
  },
)

export type ScheduleRefreshOnEntity = Static<typeof ScheduleRefreshOnEntitySchema>

export const RefreshFrequencySchema = Type.Object(
  {
    Interval: Type.Intersect([
      RefreshIntervalSchema,
      Type.Any({
        description:
          '<p>The interval between scheduled refreshes. Valid values are as follows:</p> <ul> <li> <p> <code>MINUTE15</code>: The dataset refreshes every 15 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>MINUTE30</code>:The dataset refreshes every 30 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>HOURLY</code>: The dataset refreshes every hour. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>DAILY</code>: The dataset refreshes every day.</p> </li> <li> <p> <code>WEEKLY</code>: The dataset refreshes every week.</p> </li> <li> <p> <code>MONTHLY</code>: The dataset refreshes every month.</p> </li> </ul>',
      }),
    ]),
    RefreshOnDay: Type.Optional(
      Type.Intersect([
        ScheduleRefreshOnEntitySchema,
        Type.Any({
          description:
            'The day of the week that you want to schedule the refresh on. This value is required for weekly and monthly refresh intervals.',
        }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timezone that you want the refresh schedule to use. The timezone ID must match a corresponding ID found on <code>java.util.time.getAvailableIDs()</code>.',
        }),
      ]),
    ),
    TimeOfTheDay: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time of day that you want the datset to refresh. This value is expressed in HH:MM format. This field is not required for schedules that refresh hourly.',
        }),
      ]),
    ),
  },
  {
    ref: 'RefreshFrequency',
    description: 'Specifies the interval between each scheduled refresh of a dataset.',
  },
)

export type RefreshFrequency = Static<typeof RefreshFrequencySchema>

export const IngestionTypeSchema = Type.Union(
  [Type.Literal('INCREMENTAL_REFRESH'), Type.Literal('FULL_REFRESH')],
  {
    ref: 'IngestionType',
    description:
      'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
  },
)

export type IngestionType = Static<typeof IngestionTypeSchema>

export const CreateTemplateResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the template.' })]),
    ),
    VersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the template, including the version information of the first version.',
        }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the template.' }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The template creation status.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateTemplateResponse' },
)

export type CreateTemplateResponse = Static<typeof CreateTemplateResponseSchema>

export const TemplateSourceAnalysisSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    DataSetReferences: Type.Intersect([
      DataSetReferenceListSchema,
      Type.Any({
        description:
          'A structure containing information about the dataset references used as placeholders in the template.',
      }),
    ]),
  },
  { ref: 'TemplateSourceAnalysis', description: 'The source analysis of the template.' },
)

export type TemplateSourceAnalysis = Static<typeof TemplateSourceAnalysisSchema>

export const TemplateSourceTemplateSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'TemplateSourceTemplate', description: 'The source template of the template.' },
)

export type TemplateSourceTemplate = Static<typeof TemplateSourceTemplateSchema>

export const ColumnSchemaSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the column schema.' })]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The data type of the column schema.' }),
      ]),
    ),
    GeographicRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The geographic role of the column schema.' }),
      ]),
    ),
  },
  { ref: 'ColumnSchema', description: 'The column schema.' },
)

export type ColumnSchema = Static<typeof ColumnSchemaSchema>

export const ColumnSchemaListSchema = Type.Array(ColumnSchemaSchema, {
  ref: 'ColumnSchemaList',
  maxItems: 500,
})

export type ColumnSchemaList = Static<typeof ColumnSchemaListSchema>

export const DataSetSchemaSchema = Type.Object(
  {
    ColumnSchemaList: Type.Optional(
      Type.Intersect([
        ColumnSchemaListSchema,
        Type.Any({ description: 'A structure containing the list of column schemas.' }),
      ]),
    ),
  },
  { ref: 'DataSetSchema', description: 'Dataset schema.' },
)

export type DataSetSchema = Static<typeof DataSetSchemaSchema>

export const ColumnGroupColumnSchemaSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name of the column group's column schema." }),
      ]),
    ),
  },
  {
    ref: 'ColumnGroupColumnSchema',
    description: 'A structure describing the name, data type, and geographic role of the columns.',
  },
)

export type ColumnGroupColumnSchema = Static<typeof ColumnGroupColumnSchemaSchema>

export const ColumnGroupColumnSchemaListSchema = Type.Array(ColumnGroupColumnSchemaSchema, {
  ref: 'ColumnGroupColumnSchemaList',
  maxItems: 500,
})

export type ColumnGroupColumnSchemaList = Static<typeof ColumnGroupColumnSchemaListSchema>

export const ColumnGroupSchemaSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the column group schema.' }),
      ]),
    ),
    ColumnGroupColumnSchemaList: Type.Optional(
      Type.Intersect([
        ColumnGroupColumnSchemaListSchema,
        Type.Any({
          description: 'A structure containing the list of schemas for column group columns.',
        }),
      ]),
    ),
  },
  { ref: 'ColumnGroupSchema', description: 'The column group schema.' },
)

export type ColumnGroupSchema = Static<typeof ColumnGroupSchemaSchema>

export const ColumnGroupSchemaListSchema = Type.Array(ColumnGroupSchemaSchema, {
  ref: 'ColumnGroupSchemaList',
  maxItems: 500,
})

export type ColumnGroupSchemaList = Static<typeof ColumnGroupSchemaListSchema>

export const DataSetConfigurationSchema = Type.Object(
  {
    Placeholder: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Placeholder.' })]),
    ),
    DataSetSchema: Type.Optional(
      Type.Intersect([DataSetSchemaSchema, Type.Any({ description: 'Dataset schema.' })]),
    ),
    ColumnGroupSchemaList: Type.Optional(
      Type.Intersect([
        ColumnGroupSchemaListSchema,
        Type.Any({ description: 'A structure containing the list of column group schemas.' }),
      ]),
    ),
  },
  { ref: 'DataSetConfiguration', description: 'Dataset configuration.' },
)

export type DataSetConfiguration = Static<typeof DataSetConfigurationSchema>

export const DataSetConfigurationListSchema = Type.Array(DataSetConfigurationSchema, {
  ref: 'DataSetConfigurationList',
  maxItems: 30,
})

export type DataSetConfigurationList = Static<typeof DataSetConfigurationListSchema>

export const AliasNameSchema = Type.String({
  ref: 'AliasName',
  pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
  minLength: 1,
  maxLength: 2048,
})

export type AliasName = Static<typeof AliasNameSchema>

export const VersionNumberSchema = Type.Integer({ ref: 'VersionNumber', minimum: 1 })

export type VersionNumber = Static<typeof VersionNumberSchema>

export const TemplateAliasSchema = Type.Object(
  {
    AliasName: Type.Optional(
      Type.Intersect([
        AliasNameSchema,
        Type.Any({ description: 'The display name of the template alias.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template alias.' }),
      ]),
    ),
    TemplateVersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version number of the template alias.' }),
      ]),
    ),
  },
  { ref: 'TemplateAlias', description: 'The template alias.' },
)

export type TemplateAlias = Static<typeof TemplateAliasSchema>

export const CreateTemplateAliasResponseSchema = Type.Object(
  {
    TemplateAlias: Type.Optional(
      Type.Intersect([
        TemplateAliasSchema,
        Type.Any({ description: 'Information about the template alias.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateTemplateAliasResponse' },
)

export type CreateTemplateAliasResponse = Static<typeof CreateTemplateAliasResponseSchema>

export const CreateThemeResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the theme.' }),
      ]),
    ),
    VersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the new theme.' }),
      ]),
    ),
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the theme.' }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The theme creation status.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateThemeResponse' },
)

export type CreateThemeResponse = Static<typeof CreateThemeResponseSchema>

export const ColorListSchema = Type.Array(HexColorSchema, { ref: 'ColorList', maxItems: 100 })

export type ColorList = Static<typeof ColorListSchema>

export const DataColorPaletteSchema = Type.Object(
  {
    Colors: Type.Optional(
      Type.Intersect([
        ColorListSchema,
        Type.Any({ description: 'The hexadecimal codes for the colors.' }),
      ]),
    ),
    MinMaxGradient: Type.Optional(
      Type.Intersect([
        ColorListSchema,
        Type.Any({
          description: 'The minimum and maximum hexadecimal codes that describe a color gradient. ',
        }),
      ]),
    ),
    EmptyFillColor: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The hexadecimal code of a color that applies to charts where a lack of data is highlighted.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataColorPalette',
    description:
      'The theme colors that are used for data colors in charts. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. ',
  },
)

export type DataColorPalette = Static<typeof DataColorPaletteSchema>

export const UIColorPaletteSchema = Type.Object(
  {
    PrimaryForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The color of text and other foreground elements that appear over the primary background regions, such as grid lines, borders, table banding, icons, and so on.',
        }),
      ]),
    ),
    PrimaryBackground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description: 'The background color that applies to visuals and other high emphasis UI.',
        }),
      ]),
    ),
    SecondaryForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any sheet title, sheet control text, or UI that appears over the secondary background.',
        }),
      ]),
    ),
    SecondaryBackground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The background color that applies to the sheet background and sheet controls.',
        }),
      ]),
    ),
    Accent: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'This color is that applies to selected states and buttons.' }),
      ]),
    ),
    AccentForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any text or other elements that appear over the accent color.',
        }),
      ]),
    ),
    Danger: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'The color that applies to error messages.' }),
      ]),
    ),
    DangerForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any text or other elements that appear over the error color.',
        }),
      ]),
    ),
    Warning: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({ description: 'This color that applies to warning and informational messages.' }),
      ]),
    ),
    WarningForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any text or other elements that appear over the warning color.',
        }),
      ]),
    ),
    Success: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The color that applies to success messages, for example the check mark for a successful download.',
        }),
      ]),
    ),
    SuccessForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any text or other elements that appear over the success color.',
        }),
      ]),
    ),
    Dimension: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The color that applies to the names of fields that are identified as dimensions.',
        }),
      ]),
    ),
    DimensionForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any text or other elements that appear over the dimension color.',
        }),
      ]),
    ),
    Measure: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The color that applies to the names of fields that are identified as measures.',
        }),
      ]),
    ),
    MeasureForeground: Type.Optional(
      Type.Intersect([
        HexColorSchema,
        Type.Any({
          description:
            'The foreground color that applies to any text or other elements that appear over the measure color.',
        }),
      ]),
    ),
  },
  {
    ref: 'UIColorPalette',
    description:
      'The theme colors that apply to UI and to charts, excluding data colors. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> ',
  },
)

export type UIColorPalette = Static<typeof UIColorPaletteSchema>

export const BorderStyleSchema = Type.Object(
  {
    Show: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'The option to enable display of borders for visuals.' }),
      ]),
    ),
  },
  { ref: 'BorderStyle', description: 'The display options for tile borders for visuals.' },
)

export type BorderStyle = Static<typeof BorderStyleSchema>

export const TileStyleSchema = Type.Object(
  {
    Border: Type.Optional(
      Type.Intersect([BorderStyleSchema, Type.Any({ description: 'The border around a tile.' })]),
    ),
  },
  { ref: 'TileStyle', description: 'Display options related to tiles on a sheet.' },
)

export type TileStyle = Static<typeof TileStyleSchema>

export const GutterStyleSchema = Type.Object(
  {
    Show: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This Boolean value controls whether to display a gutter space between sheet tiles. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GutterStyle',
    description: 'The display options for gutter spacing between tiles on a sheet.',
  },
)

export type GutterStyle = Static<typeof GutterStyleSchema>

export const MarginStyleSchema = Type.Object(
  {
    Show: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'This Boolean value controls whether to display sheet margins.' }),
      ]),
    ),
  },
  {
    ref: 'MarginStyle',
    description: 'The display options for margins around the outside edge of sheets.',
  },
)

export type MarginStyle = Static<typeof MarginStyleSchema>

export const TileLayoutStyleSchema = Type.Object(
  {
    Gutter: Type.Optional(
      Type.Intersect([
        GutterStyleSchema,
        Type.Any({ description: 'The gutter settings that apply between tiles. ' }),
      ]),
    ),
    Margin: Type.Optional(
      Type.Intersect([
        MarginStyleSchema,
        Type.Any({
          description: 'The margin settings that apply around the outside edge of sheets.',
        }),
      ]),
    ),
  },
  {
    ref: 'TileLayoutStyle',
    description: 'The display options for the layout of tiles on a sheet.',
  },
)

export type TileLayoutStyle = Static<typeof TileLayoutStyleSchema>

export const SheetStyleSchema = Type.Object(
  {
    Tile: Type.Optional(
      Type.Intersect([
        TileStyleSchema,
        Type.Any({ description: 'The display options for tiles.' }),
      ]),
    ),
    TileLayout: Type.Optional(
      Type.Intersect([
        TileLayoutStyleSchema,
        Type.Any({ description: 'The layout options for tiles.' }),
      ]),
    ),
  },
  { ref: 'SheetStyle', description: 'The theme display options for sheets. ' },
)

export type SheetStyle = Static<typeof SheetStyleSchema>

export const FontSchema = Type.Object(
  {
    FontFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Determines the font family settings.' }),
      ]),
    ),
  },
  { ref: 'Font', description: 'Determines the font settings.' },
)

export type Font = Static<typeof FontSchema>

export const FontListSchema = Type.Array(FontSchema, { ref: 'FontList', maxItems: 5 })

export type FontList = Static<typeof FontListSchema>

export const TypographySchema = Type.Object(
  {
    FontFamilies: Type.Optional(
      Type.Intersect([
        FontListSchema,
        Type.Any({ description: 'Determines the list of font families.' }),
      ]),
    ),
  },
  { ref: 'Typography', description: 'Determines the typography options.' },
)

export type Typography = Static<typeof TypographySchema>

export const ThemeAliasSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the theme alias.' }),
      ]),
    ),
    AliasName: Type.Optional(
      Type.Intersect([
        AliasNameSchema,
        Type.Any({ description: 'The display name of the theme alias.' }),
      ]),
    ),
    ThemeVersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version number of the theme alias.' }),
      ]),
    ),
  },
  { ref: 'ThemeAlias', description: 'An alias for a theme.' },
)

export type ThemeAlias = Static<typeof ThemeAliasSchema>

export const CreateThemeAliasResponseSchema = Type.Object(
  {
    ThemeAlias: Type.Optional(
      Type.Intersect([
        ThemeAliasSchema,
        Type.Any({ description: 'Information about the theme alias.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'CreateThemeAliasResponse' },
)

export type CreateThemeAliasResponse = Static<typeof CreateThemeAliasResponseSchema>

export const DeleteAccountCustomizationResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteAccountCustomizationResponse' },
)

export type DeleteAccountCustomizationResponse = Static<
  typeof DeleteAccountCustomizationResponseSchema
>

export const DeleteAccountSubscriptionResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteAccountSubscriptionResponse' },
)

export type DeleteAccountSubscriptionResponse = Static<
  typeof DeleteAccountSubscriptionResponseSchema
>

export const DeleteAnalysisResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deleted analysis.' }),
      ]),
    ),
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the deleted analysis.' }),
      ]),
    ),
    DeletionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the analysis is scheduled to be deleted.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteAnalysisResponse' },
)

export type DeleteAnalysisResponse = Static<typeof DeleteAnalysisResponseSchema>

export const DeleteDashboardResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Secure Socket Layer (SSL) properties that apply for the resource.',
        }),
      ]),
    ),
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the dashboard.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteDashboardResponse' },
)

export type DeleteDashboardResponse = Static<typeof DeleteDashboardResponseSchema>

export const DeleteDataSetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteDataSetResponse' },
)

export type DeleteDataSetResponse = Static<typeof DeleteDataSetResponseSchema>

export const DeleteDataSetRefreshPropertiesResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteDataSetRefreshPropertiesResponse' },
)

export type DeleteDataSetRefreshPropertiesResponse = Static<
  typeof DeleteDataSetRefreshPropertiesResponseSchema
>

export const DeleteDataSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the data source that you deleted.',
        }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteDataSourceResponse' },
)

export type DeleteDataSourceResponse = Static<typeof DeleteDataSourceResponseSchema>

export const DeleteFolderResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the deleted folder.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteFolderResponse' },
)

export type DeleteFolderResponse = Static<typeof DeleteFolderResponseSchema>

export const DeleteFolderMembershipResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteFolderMembershipResponse' },
)

export type DeleteFolderMembershipResponse = Static<typeof DeleteFolderMembershipResponseSchema>

export const DeleteGroupResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteGroupResponse' },
)

export type DeleteGroupResponse = Static<typeof DeleteGroupResponseSchema>

export const DeleteGroupMembershipResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteGroupMembershipResponse' },
)

export type DeleteGroupMembershipResponse = Static<typeof DeleteGroupMembershipResponseSchema>

export const DeleteIAMPolicyAssignmentResponseSchema = Type.Object(
  {
    AssignmentName: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentNameSchema,
        Type.Any({ description: 'The name of the assignment. ' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteIAMPolicyAssignmentResponse' },
)

export type DeleteIAMPolicyAssignmentResponse = Static<
  typeof DeleteIAMPolicyAssignmentResponseSchema
>

export const DeleteNamespaceResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteNamespaceResponse' },
)

export type DeleteNamespaceResponse = Static<typeof DeleteNamespaceResponseSchema>

export const DeleteRefreshScheduleResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    ScheduleId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the refresh schedule.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
      ]),
    ),
  },
  { ref: 'DeleteRefreshScheduleResponse' },
)

export type DeleteRefreshScheduleResponse = Static<typeof DeleteRefreshScheduleResponseSchema>

export const DeleteTemplateResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'An ID for the template.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteTemplateResponse' },
)

export type DeleteTemplateResponse = Static<typeof DeleteTemplateResponseSchema>

export const DeleteTemplateAliasResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'An ID for the template associated with the deletion.' }),
      ]),
    ),
    AliasName: Type.Optional(
      Type.Intersect([
        AliasNameSchema,
        Type.Any({ description: 'The name for the template alias.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the template you want to delete.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteTemplateAliasResponse' },
)

export type DeleteTemplateAliasResponse = Static<typeof DeleteTemplateAliasResponseSchema>

export const DeleteThemeResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'An ID for the theme.' }),
      ]),
    ),
  },
  { ref: 'DeleteThemeResponse' },
)

export type DeleteThemeResponse = Static<typeof DeleteThemeResponseSchema>

export const DeleteThemeAliasResponseSchema = Type.Object(
  {
    AliasName: Type.Optional(
      Type.Intersect([AliasNameSchema, Type.Any({ description: 'The name for the theme alias.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the theme resource using the deleted alias.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'An ID for the theme associated with the deletion.' }),
      ]),
    ),
  },
  { ref: 'DeleteThemeAliasResponse' },
)

export type DeleteThemeAliasResponse = Static<typeof DeleteThemeAliasResponseSchema>

export const DeleteUserResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteUserResponse' },
)

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const DeleteUserByPrincipalIdResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteUserByPrincipalIdResponse' },
)

export type DeleteUserByPrincipalIdResponse = Static<typeof DeleteUserByPrincipalIdResponseSchema>

export const DescribeAccountCustomizationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the customization that's associated with this Amazon Web Services account.",
        }),
      ]),
    ),
    AwsAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description: "The ID for the Amazon Web Services account that you're describing.",
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({ description: "The Amazon QuickSight namespace that you're describing. " }),
      ]),
    ),
    AccountCustomization: Type.Optional(
      Type.Intersect([
        AccountCustomizationSchema,
        Type.Any({
          description:
            'The Amazon QuickSight customizations that exist in the current Amazon Web Services Region. ',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountCustomizationResponse' },
)

export type DescribeAccountCustomizationResponse = Static<
  typeof DescribeAccountCustomizationResponseSchema
>

export const EditionSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('ENTERPRISE'), Type.Literal('ENTERPRISE_AND_Q')],
  { ref: 'Edition' },
)

export type Edition = Static<typeof EditionSchema>

export const AccountSettingsSchema = Type.Object(
  {
    AccountName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The "account name" you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It is unique in all of Amazon Web Services and it appears only when users sign in.',
        }),
      ]),
    ),
    Edition: Type.Optional(
      Type.Intersect([
        EditionSchema,
        Type.Any({
          description:
            "The edition of Amazon QuickSight that you're currently subscribed to: Enterprise edition or Standard edition.",
        }),
      ]),
    ),
    DefaultNamespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The default Amazon QuickSight namespace for your Amazon Web Services account. ',
        }),
      ]),
    ),
    NotificationEmail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The main notification email for your Amazon QuickSight subscription.',
        }),
      ]),
    ),
    PublicSharingEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account. For more information about turning on public sharing, see <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdatePublicSharingSettings.html">UpdatePublicSharingSettings</a>.',
        }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubsctiption</code> request. A <code>False</code> value will allow the ccount to be deleted. ",
        }),
      ]),
    ),
  },
  {
    ref: 'AccountSettings',
    description: 'The Amazon QuickSight settings associated with your Amazon Web Services account.',
  },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const DescribeAccountSettingsResponseSchema = Type.Object(
  {
    AccountSettings: Type.Optional(
      Type.Intersect([
        AccountSettingsSchema,
        Type.Any({
          description:
            '<p>The Amazon QuickSight settings for this Amazon Web Services account. This information includes the edition of Amazon Amazon QuickSight that you subscribed to (Standard or Enterprise) and the notification email for the Amazon QuickSight subscription. </p> <p>In the QuickSight console, the Amazon QuickSight subscription is sometimes referred to as a QuickSight "account" even though it\'s technically not an account by itself. Instead, it\'s a subscription to the Amazon QuickSight service for your Amazon Web Services account. The edition that you subscribe to applies to Amazon QuickSight in every Amazon Web Services Region where you use it.</p>',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountSettingsResponse' },
)

export type DescribeAccountSettingsResponse = Static<typeof DescribeAccountSettingsResponseSchema>

export const AccountInfoSchema = Type.Object(
  {
    AccountName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The account name that you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It's unique over all of Amazon Web Services, and it appears only when users sign in.",
        }),
      ]),
    ),
    Edition: Type.Optional(
      Type.Intersect([
        EditionSchema,
        Type.Any({ description: 'The edition of your Amazon QuickSight account.' }),
      ]),
    ),
    NotificationEmail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The email address that will be used for Amazon QuickSight to send notifications regarding your Amazon Web Services account or Amazon QuickSight subscription.',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The way that your Amazon QuickSight account is authenticated.' }),
      ]),
    ),
    AccountSubscriptionStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of your account subscription.' }),
      ]),
    ),
  },
  {
    ref: 'AccountInfo',
    description:
      "<p>A structure that contains the following account information elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
  },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const DescribeAccountSubscriptionResponseSchema = Type.Object(
  {
    AccountInfo: Type.Optional(
      Type.Intersect([
        AccountInfoSchema,
        Type.Any({
          description:
            "<p>A structure that contains the following elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountSubscriptionResponse' },
)

export type DescribeAccountSubscriptionResponse = Static<
  typeof DescribeAccountSubscriptionResponseSchema
>

export const AnalysisNameSchema = Type.String({
  ref: 'AnalysisName',
  minLength: 1,
  maxLength: 2048,
})

export type AnalysisName = Static<typeof AnalysisNameSchema>

export const AnalysisErrorTypeSchema = Type.Union(
  [
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('SOURCE_NOT_FOUND'),
    Type.Literal('DATA_SET_NOT_FOUND'),
    Type.Literal('INTERNAL_FAILURE'),
    Type.Literal('PARAMETER_VALUE_INCOMPATIBLE'),
    Type.Literal('PARAMETER_TYPE_INVALID'),
    Type.Literal('PARAMETER_NOT_FOUND'),
    Type.Literal('COLUMN_TYPE_MISMATCH'),
    Type.Literal('COLUMN_GEOGRAPHIC_ROLE_MISMATCH'),
    Type.Literal('COLUMN_REPLACEMENT_MISSING'),
  ],
  { ref: 'AnalysisErrorType' },
)

export type AnalysisErrorType = Static<typeof AnalysisErrorTypeSchema>

export const EntitySchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The hierarchical path of the entity within the analysis, template, or dashboard definition tree.',
        }),
      ]),
    ),
  },
  {
    ref: 'Entity',
    description: 'An object, structure, or sub-structure of an analysis, template, or dashboard.',
  },
)

export type Entity = Static<typeof EntitySchema>

export const EntityListSchema = Type.Array(EntitySchema, { ref: 'EntityList', maxItems: 200 })

export type EntityList = Static<typeof EntityListSchema>

export const AnalysisErrorSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        AnalysisErrorTypeSchema,
        Type.Any({ description: 'The type of the analysis error.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The message associated with the analysis error.' }),
      ]),
    ),
    ViolatedEntities: Type.Optional(
      Type.Intersect([
        EntityListSchema,
        Type.Any({ description: 'Lists the violated entities that caused the analysis error' }),
      ]),
    ),
  },
  { ref: 'AnalysisError', description: 'Analysis error.' },
)

export type AnalysisError = Static<typeof AnalysisErrorSchema>

export const AnalysisErrorListSchema = Type.Array(AnalysisErrorSchema, {
  ref: 'AnalysisErrorList',
  minItems: 1,
})

export type AnalysisErrorList = Static<typeof AnalysisErrorListSchema>

export const DataSetArnsListSchema = Type.Array(ArnSchema, {
  ref: 'DataSetArnsList',
  maxItems: 100,
})

export type DataSetArnsList = Static<typeof DataSetArnsListSchema>

export const SheetSchema = Type.Object(
  {
    SheetId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The unique identifier associated with a sheet.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SheetNameSchema,
        Type.Any({
          description:
            "The name of a sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
        }),
      ]),
    ),
  },
  {
    ref: 'Sheet',
    description:
      'A <i>sheet</i>, which is an object that contains a set of visuals that are viewed together on one page in Amazon QuickSight. Every analysis and dashboard contains at least one sheet. Each sheet contains at least one visualization widget, for example a chart, pivot table, or narrative insight. Sheets can be associated with other components, such as controls, filters, and so on.',
  },
)

export type Sheet = Static<typeof SheetSchema>

export const SheetListSchema = Type.Array(SheetSchema, { ref: 'SheetList', maxItems: 20 })

export type SheetList = Static<typeof SheetListSchema>

export const AnalysisSchema = Type.Object(
  {
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the analysis.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the analysis.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AnalysisNameSchema,
        Type.Any({ description: 'The descriptive name of the analysis.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'Status associated with the analysis.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        AnalysisErrorListSchema,
        Type.Any({ description: 'Errors associated with the analysis.' }),
      ]),
    ),
    DataSetArns: Type.Optional(
      Type.Intersect([
        DataSetArnsListSchema,
        Type.Any({ description: 'The ARNs of the datasets of the analysis.' }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the theme of the analysis.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the analysis was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the analysis was last updated.' }),
      ]),
    ),
    Sheets: Type.Optional(
      Type.Intersect([
        SheetListSchema,
        Type.Any({
          description:
            'A list of the associated sheets with the unique identifier and name of each sheet.',
        }),
      ]),
    ),
  },
  { ref: 'Analysis', description: 'Metadata structure for an analysis in Amazon QuickSight' },
)

export type Analysis = Static<typeof AnalysisSchema>

export const DescribeAnalysisResponseSchema = Type.Object(
  {
    Analysis: Type.Optional(
      Type.Intersect([
        AnalysisSchema,
        Type.Any({
          description:
            "A metadata structure that contains summary information for the analysis that you're describing.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeAnalysisResponse' },
)

export type DescribeAnalysisResponse = Static<typeof DescribeAnalysisResponseSchema>

export const AnalysisDefinitionSchema = Type.Object(
  {
    DataSetIdentifierDeclarations: Type.Intersect([
      DataSetIdentifierDeclarationListSchema,
      Type.Any({
        description:
          'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
      }),
    ]),
    Sheets: Type.Optional(
      Type.Intersect([
        SheetDefinitionListSchema,
        Type.Any({
          description:
            'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
        }),
      ]),
    ),
    CalculatedFields: Type.Optional(
      Type.Intersect([
        CalculatedFieldsSchema,
        Type.Any({ description: 'An array of calculated field definitions for the analysis.' }),
      ]),
    ),
    ParameterDeclarations: Type.Optional(
      Type.Intersect([
        ParameterDeclarationListSchema,
        Type.Any({
          description:
            '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    FilterGroups: Type.Optional(
      Type.Intersect([
        FilterGroupListSchema,
        Type.Any({
          description:
            '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    ColumnConfigurations: Type.Optional(
      Type.Intersect([
        ColumnConfigurationListSchema,
        Type.Any({
          description:
            ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
        }),
      ]),
    ),
    AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
  },
  { ref: 'AnalysisDefinition', description: 'The definition of an analysis.' },
)

export type AnalysisDefinition = Static<typeof AnalysisDefinitionSchema>

export const DescribeAnalysisDefinitionResponseSchema = Type.Object(
  {
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the analysis described.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AnalysisNameSchema,
        Type.Any({ description: 'The descriptive name of the analysis.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        AnalysisErrorListSchema,
        Type.Any({ description: 'Errors associated with the analysis.' }),
      ]),
    ),
    ResourceStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            '<p>Status associated with the analysis.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the theme of the analysis.' }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        AnalysisDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeAnalysisDefinitionResponse' },
)

export type DescribeAnalysisDefinitionResponse = Static<
  typeof DescribeAnalysisDefinitionResponseSchema
>

export const ResourcePermissionListSchema = Type.Array(ResourcePermissionSchema, {
  ref: 'ResourcePermissionList',
  minItems: 1,
  maxItems: 64,
})

export type ResourcePermissionList = Static<typeof ResourcePermissionListSchema>

export const DescribeAnalysisPermissionsResponseSchema = Type.Object(
  {
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: "The ID of the analysis whose permissions you're describing." }),
      ]),
    ),
    AnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the analysis whose permissions you're describing.",
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description:
            'A structure that describes the principals and the resource-level permissions on an analysis.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeAnalysisPermissionsResponse' },
)

export type DescribeAnalysisPermissionsResponse = Static<
  typeof DescribeAnalysisPermissionsResponseSchema
>

export const DashboardNameSchema = Type.String({
  ref: 'DashboardName',
  minLength: 1,
  maxLength: 2048,
})

export type DashboardName = Static<typeof DashboardNameSchema>

export const DashboardErrorTypeSchema = Type.Union(
  [
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('SOURCE_NOT_FOUND'),
    Type.Literal('DATA_SET_NOT_FOUND'),
    Type.Literal('INTERNAL_FAILURE'),
    Type.Literal('PARAMETER_VALUE_INCOMPATIBLE'),
    Type.Literal('PARAMETER_TYPE_INVALID'),
    Type.Literal('PARAMETER_NOT_FOUND'),
    Type.Literal('COLUMN_TYPE_MISMATCH'),
    Type.Literal('COLUMN_GEOGRAPHIC_ROLE_MISMATCH'),
    Type.Literal('COLUMN_REPLACEMENT_MISSING'),
  ],
  { ref: 'DashboardErrorType' },
)

export type DashboardErrorType = Static<typeof DashboardErrorTypeSchema>

export const DashboardErrorSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([DashboardErrorTypeSchema, Type.Any({ description: 'Type.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'Message.' })]),
    ),
    ViolatedEntities: Type.Optional(
      Type.Intersect([
        EntityListSchema,
        Type.Any({ description: 'Lists the violated entities that caused the dashboard error.' }),
      ]),
    ),
  },
  { ref: 'DashboardError', description: 'Dashboard error.' },
)

export type DashboardError = Static<typeof DashboardErrorSchema>

export const DashboardErrorListSchema = Type.Array(DashboardErrorSchema, {
  ref: 'DashboardErrorList',
  minItems: 1,
})

export type DashboardErrorList = Static<typeof DashboardErrorListSchema>

export const VersionDescriptionSchema = Type.String({
  ref: 'VersionDescription',
  minLength: 1,
  maxLength: 512,
})

export type VersionDescription = Static<typeof VersionDescriptionSchema>

export const DashboardVersionSchema = Type.Object(
  {
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this dashboard version was created.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        DashboardErrorListSchema,
        Type.Any({ description: 'Errors associated with this dashboard version.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'Version number for this version of the dashboard.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    SourceEntityArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'Source entity ARN.' })]),
    ),
    DataSetArns: Type.Optional(
      Type.Intersect([
        DataSetArnsListSchema,
        Type.Any({
          description:
            'The Amazon Resource Numbers (ARNs) for the datasets that are associated with this version of the dashboard.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([VersionDescriptionSchema, Type.Any({ description: 'Description.' })]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the theme associated with a version of the dashboard.',
        }),
      ]),
    ),
    Sheets: Type.Optional(
      Type.Intersect([
        SheetListSchema,
        Type.Any({
          description:
            'A list of the associated sheets with the unique identifier and name of each sheet.',
        }),
      ]),
    ),
  },
  { ref: 'DashboardVersion', description: 'Dashboard version.' },
)

export type DashboardVersion = Static<typeof DashboardVersionSchema>

export const DashboardSchema = Type.Object(
  {
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'Dashboard ID.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DashboardNameSchema,
        Type.Any({ description: 'A display name for the dashboard.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([DashboardVersionSchema, Type.Any({ description: 'Version.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this dashboard was created.' }),
      ]),
    ),
    LastPublishedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this dashboard was published.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this dashboard was updated.' }),
      ]),
    ),
  },
  { ref: 'Dashboard', description: 'Dashboard.' },
)

export type Dashboard = Static<typeof DashboardSchema>

export const DescribeDashboardResponseSchema = Type.Object(
  {
    Dashboard: Type.Optional(
      Type.Intersect([
        DashboardSchema,
        Type.Any({ description: 'Information about the dashboard.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of this request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeDashboardResponse' },
)

export type DescribeDashboardResponse = Static<typeof DescribeDashboardResponseSchema>

export const DashboardVersionDefinitionSchema = Type.Object(
  {
    DataSetIdentifierDeclarations: Type.Intersect([
      DataSetIdentifierDeclarationListSchema,
      Type.Any({
        description:
          "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
      }),
    ]),
    Sheets: Type.Optional(
      Type.Intersect([
        SheetDefinitionListSchema,
        Type.Any({ description: 'An array of sheet definitions for a dashboard.' }),
      ]),
    ),
    CalculatedFields: Type.Optional(
      Type.Intersect([
        CalculatedFieldsSchema,
        Type.Any({ description: 'An array of calculated field definitions for the dashboard.' }),
      ]),
    ),
    ParameterDeclarations: Type.Optional(
      Type.Intersect([
        ParameterDeclarationListSchema,
        Type.Any({
          description:
            '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    FilterGroups: Type.Optional(
      Type.Intersect([
        FilterGroupListSchema,
        Type.Any({
          description:
            '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    ColumnConfigurations: Type.Optional(
      Type.Intersect([
        ColumnConfigurationListSchema,
        Type.Any({
          description:
            'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
        }),
      ]),
    ),
    AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
  },
  { ref: 'DashboardVersionDefinition', description: 'The contents of a dashboard.' },
)

export type DashboardVersionDefinition = Static<typeof DashboardVersionDefinitionSchema>

export const DashboardPublishOptionsSchema = Type.Object(
  {
    AdHocFilteringOption: Type.Optional(
      Type.Intersect([
        AdHocFilteringOptionSchema,
        Type.Any({ description: 'Ad hoc (one-time) filtering option.' }),
      ]),
    ),
    ExportToCSVOption: Type.Optional(
      Type.Intersect([
        ExportToCSVOptionSchema,
        Type.Any({ description: 'Export to .csv option.' }),
      ]),
    ),
    SheetControlsOption: Type.Optional(
      Type.Intersect([
        SheetControlsOptionSchema,
        Type.Any({ description: 'Sheet controls option.' }),
      ]),
    ),
    VisualPublishOptions: Type.Optional(
      Type.Intersect([
        DashboardVisualPublishOptionsSchema,
        Type.Any({
          description:
            'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
          deprecated: true,
        }),
      ]),
    ),
    SheetLayoutElementMaximizationOption: Type.Optional(
      Type.Intersect([
        SheetLayoutElementMaximizationOptionSchema,
        Type.Any({ description: 'The sheet layout maximization options of a dashbaord.' }),
      ]),
    ),
    VisualMenuOption: Type.Optional(
      Type.Intersect([
        VisualMenuOptionSchema,
        Type.Any({ description: 'The menu options of a visual in a dashboard.' }),
      ]),
    ),
    VisualAxisSortOption: Type.Optional(
      Type.Intersect([
        VisualAxisSortOptionSchema,
        Type.Any({ description: 'The axis sort options of a dashboard.' }),
      ]),
    ),
    ExportWithHiddenFieldsOption: Type.Optional(
      Type.Intersect([
        ExportWithHiddenFieldsOptionSchema,
        Type.Any({ description: 'Determines if hidden fields are exported with a dashboard.' }),
      ]),
    ),
    DataPointDrillUpDownOption: Type.Optional(
      Type.Intersect([
        DataPointDrillUpDownOptionSchema,
        Type.Any({ description: 'The drill-down options of data points in a dashboard.' }),
      ]),
    ),
    DataPointMenuLabelOption: Type.Optional(
      Type.Intersect([
        DataPointMenuLabelOptionSchema,
        Type.Any({ description: 'The data point menu label options of a dashboard.' }),
      ]),
    ),
    DataPointTooltipOption: Type.Optional(
      Type.Intersect([
        DataPointTooltipOptionSchema,
        Type.Any({ description: 'The data point tool tip options of a dashboard.' }),
      ]),
    ),
  },
  { ref: 'DashboardPublishOptions', description: 'Dashboard publish options.' },
)

export type DashboardPublishOptions = Static<typeof DashboardPublishOptionsSchema>

export const DescribeDashboardDefinitionResponseSchema = Type.Object(
  {
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the dashboard described.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        DashboardErrorListSchema,
        Type.Any({ description: 'Errors associated with this dashboard version.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DashboardNameSchema,
        Type.Any({ description: 'The display name of the dashboard.' }),
      ]),
    ),
    ResourceStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            '<p>Status associated with the dashboard version.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the theme of the dashboard.' }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        DashboardVersionDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    DashboardPublishOptions: Type.Optional(
      Type.Intersect([
        DashboardPublishOptionsSchema,
        Type.Any({
          description:
            "<p>Options for publishing the dashboard:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeDashboardDefinitionResponse' },
)

export type DescribeDashboardDefinitionResponse = Static<
  typeof DescribeDashboardDefinitionResponseSchema
>

export const LinkSharingConfigurationSchema = Type.Object(
  {
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A structure that contains the permissions of a shareable link.' }),
      ]),
    ),
  },
  {
    ref: 'LinkSharingConfiguration',
    description:
      'A structure that contains the configuration of a shareable link to the dashboard.',
  },
)

export type LinkSharingConfiguration = Static<typeof LinkSharingConfigurationSchema>

export const DescribeDashboardPermissionsResponseSchema = Type.Object(
  {
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the dashboard.' }),
      ]),
    ),
    DashboardArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A structure that contains the permissions for the dashboard.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    LinkSharingConfiguration: Type.Optional(
      Type.Intersect([
        LinkSharingConfigurationSchema,
        Type.Any({
          description:
            'A structure that contains the configuration of a shareable link that grants access to the dashboard. Your users can use the link to view and interact with the dashboard, if the dashboard has been shared with them. For more information about sharing dashboards, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sharing-a-dashboard.html">Sharing Dashboards</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDashboardPermissionsResponse' },
)

export type DescribeDashboardPermissionsResponse = Static<
  typeof DescribeDashboardPermissionsResponseSchema
>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName', minLength: 1, maxLength: 128 })

export type ResourceName = Static<typeof ResourceNameSchema>

export const PhysicalTableMapSchema = Type.Record(Type.String(), PhysicalTableSchema, {
  ref: 'PhysicalTableMap',
  minProperties: 0,
  maxProperties: 32,
})

export type PhysicalTableMap = Static<typeof PhysicalTableMapSchema>

export const LogicalTableMapSchema = Type.Record(Type.String(), LogicalTableSchema, {
  ref: 'LogicalTableMap',
  minProperties: 1,
  maxProperties: 64,
})

export type LogicalTableMap = Static<typeof LogicalTableMapSchema>

export const OutputColumnSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'A display name for the dataset.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ColumnDescriptiveTextSchema,
        Type.Any({ description: 'A description for a column.' }),
      ]),
    ),
    Type: Type.Optional(Type.Intersect([ColumnDataTypeSchema, Type.Any({ description: 'Type.' })])),
  },
  { ref: 'OutputColumn', description: 'Output column.' },
)

export type OutputColumn = Static<typeof OutputColumnSchema>

export const OutputColumnListSchema = Type.Array(OutputColumnSchema, { ref: 'OutputColumnList' })

export type OutputColumnList = Static<typeof OutputColumnListSchema>

export const DataSetImportModeSchema = Type.Union(
  [Type.Literal('SPICE'), Type.Literal('DIRECT_QUERY')],
  { ref: 'DataSetImportMode' },
)

export type DataSetImportMode = Static<typeof DataSetImportModeSchema>

export const ColumnGroupListSchema = Type.Array(ColumnGroupSchema, {
  ref: 'ColumnGroupList',
  minItems: 1,
  maxItems: 8,
})

export type ColumnGroupList = Static<typeof ColumnGroupListSchema>

export const FieldFolderMapSchema = Type.Record(Type.String(), FieldFolderSchema, {
  ref: 'FieldFolderMap',
})

export type FieldFolderMap = Static<typeof FieldFolderMapSchema>

export const RowLevelPermissionDataSetSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The namespace associated with the dataset that contains permissions for RLS.',
        }),
      ]),
    ),
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
      }),
    ]),
    PermissionPolicy: Type.Intersect([
      RowLevelPermissionPolicySchema,
      Type.Any({
        description:
          'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
      }),
    ]),
    FormatVersion: Type.Optional(
      Type.Intersect([
        RowLevelPermissionFormatVersionSchema,
        Type.Any({
          description:
            '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RowLevelPermissionDataSet',
    description:
      '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
  },
)

export type RowLevelPermissionDataSet = Static<typeof RowLevelPermissionDataSetSchema>

export const RowLevelPermissionTagConfigurationSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
        }),
      ]),
    ),
    TagRules: Type.Intersect([
      RowLevelPermissionTagRuleListSchema,
      Type.Any({
        description:
          'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
      }),
    ]),
    TagRuleConfigurations: Type.Optional(
      Type.Intersect([
        RowLevelPermissionTagRuleConfigurationListSchema,
        Type.Any({
          description:
            'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
        }),
      ]),
    ),
  },
  {
    ref: 'RowLevelPermissionTagConfiguration',
    description: 'The configuration of tags on a dataset to set row-level security. ',
  },
)

export type RowLevelPermissionTagConfiguration = Static<
  typeof RowLevelPermissionTagConfigurationSchema
>

export const ColumnLevelPermissionRuleListSchema = Type.Array(ColumnLevelPermissionRuleSchema, {
  ref: 'ColumnLevelPermissionRuleList',
  minItems: 1,
})

export type ColumnLevelPermissionRuleList = Static<typeof ColumnLevelPermissionRuleListSchema>

export const DataSetUsageConfigurationSchema = Type.Object(
  {
    DisableUseAsDirectQuerySource: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
        }),
      ]),
    ),
    DisableUseAsImportedSource: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
        }),
      ]),
    ),
  },
  {
    ref: 'DataSetUsageConfiguration',
    description:
      'The usage configuration to apply to child datasets that reference this dataset as a source.',
  },
)

export type DataSetUsageConfiguration = Static<typeof DataSetUsageConfigurationSchema>

export const DataSetSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the dataset.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'A display name for the dataset.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this dataset was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this dataset was updated.' }),
      ]),
    ),
    PhysicalTableMap: Type.Optional(
      Type.Intersect([
        PhysicalTableMapSchema,
        Type.Any({
          description:
            'Declares the physical tables that are available in the underlying data sources.',
        }),
      ]),
    ),
    LogicalTableMap: Type.Optional(
      Type.Intersect([
        LogicalTableMapSchema,
        Type.Any({
          description:
            'Configures the combination and transformation of the data from the physical tables.',
        }),
      ]),
    ),
    OutputColumns: Type.Optional(
      Type.Intersect([
        OutputColumnListSchema,
        Type.Any({
          description:
            'The list of columns after all transforms. These columns are available in templates, analyses, and dashboards.',
        }),
      ]),
    ),
    ImportMode: Type.Optional(
      Type.Intersect([
        DataSetImportModeSchema,
        Type.Any({
          description: 'A value that indicates whether you want to import the data into SPICE.',
        }),
      ]),
    ),
    ConsumedSpiceCapacityInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The amount of SPICE capacity used by this dataset. This is 0 if the dataset isn't imported into SPICE.",
        }),
      ]),
    ),
    ColumnGroups: Type.Optional(
      Type.Intersect([
        ColumnGroupListSchema,
        Type.Any({
          description:
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        }),
      ]),
    ),
    FieldFolders: Type.Optional(
      Type.Intersect([
        FieldFolderMapSchema,
        Type.Any({
          description: 'The folder that contains fields and nested subfolders for your dataset.',
        }),
      ]),
    ),
    RowLevelPermissionDataSet: Type.Optional(
      Type.Intersect([
        RowLevelPermissionDataSetSchema,
        Type.Any({ description: 'The row-level security configuration for the dataset.' }),
      ]),
    ),
    RowLevelPermissionTagConfiguration: Type.Optional(
      Type.Intersect([
        RowLevelPermissionTagConfigurationSchema,
        Type.Any({ description: 'The element you can use to define tags for row-level security.' }),
      ]),
    ),
    ColumnLevelPermissionRules: Type.Optional(
      Type.Intersect([
        ColumnLevelPermissionRuleListSchema,
        Type.Any({
          description:
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        }),
      ]),
    ),
    DataSetUsageConfiguration: Type.Optional(
      Type.Intersect([
        DataSetUsageConfigurationSchema,
        Type.Any({
          description:
            'The usage configuration to apply to child datasets that reference this dataset as a source.',
        }),
      ]),
    ),
  },
  { ref: 'DataSet', description: 'Dataset.' },
)

export type DataSet = Static<typeof DataSetSchema>

export const DescribeDataSetResponseSchema = Type.Object(
  {
    DataSet: Type.Optional(
      Type.Intersect([DataSetSchema, Type.Any({ description: 'Information on the dataset.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeDataSetResponse' },
)

export type DescribeDataSetResponse = Static<typeof DescribeDataSetResponseSchema>

export const DescribeDataSetPermissionsResponseSchema = Type.Object(
  {
    DataSetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions on the dataset.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeDataSetPermissionsResponse' },
)

export type DescribeDataSetPermissionsResponse = Static<
  typeof DescribeDataSetPermissionsResponseSchema
>

export const PositiveLongSchema = Type.Integer({ ref: 'PositiveLong', minimum: 1 })

export type PositiveLong = Static<typeof PositiveLongSchema>

export const LookbackWindowSizeUnitSchema = Type.Union(
  [Type.Literal('HOUR'), Type.Literal('DAY'), Type.Literal('WEEK')],
  { ref: 'LookbackWindowSizeUnit' },
)

export type LookbackWindowSizeUnit = Static<typeof LookbackWindowSizeUnitSchema>

export const LookbackWindowSchema = Type.Object(
  {
    ColumnName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the lookback window column.' }),
    ]),
    Size: Type.Intersect([
      PositiveLongSchema,
      Type.Any({ description: 'The lookback window column size.' }),
    ]),
    SizeUnit: Type.Intersect([
      LookbackWindowSizeUnitSchema,
      Type.Any({
        description:
          'The size unit that is used for the lookback window column. Valid values for this structure are <code>HOUR</code>, <code>DAY</code>, and <code>WEEK</code>.',
      }),
    ]),
  },
  {
    ref: 'LookbackWindow',
    description: 'The lookback window setup of an incremental refresh configuration.',
  },
)

export type LookbackWindow = Static<typeof LookbackWindowSchema>

export const IncrementalRefreshSchema = Type.Object(
  {
    LookbackWindow: Type.Intersect([
      LookbackWindowSchema,
      Type.Any({
        description: 'The lookback window setup for an incremental refresh configuration.',
      }),
    ]),
  },
  {
    ref: 'IncrementalRefresh',
    description: 'The incremental refresh configuration for a dataset.',
  },
)

export type IncrementalRefresh = Static<typeof IncrementalRefreshSchema>

export const RefreshConfigurationSchema = Type.Object(
  {
    IncrementalRefresh: Type.Intersect([
      IncrementalRefreshSchema,
      Type.Any({ description: 'The incremental refresh for the dataset.' }),
    ]),
  },
  { ref: 'RefreshConfiguration', description: 'The refresh configuration of a dataset.' },
)

export type RefreshConfiguration = Static<typeof RefreshConfigurationSchema>

export const DataSetRefreshPropertiesSchema = Type.Object(
  {
    RefreshConfiguration: Type.Intersect([
      RefreshConfigurationSchema,
      Type.Any({ description: 'The refresh configuration for a dataset.' }),
    ]),
  },
  { ref: 'DataSetRefreshProperties', description: 'The refresh properties of a dataset.' },
)

export type DataSetRefreshProperties = Static<typeof DataSetRefreshPropertiesSchema>

export const DescribeDataSetRefreshPropertiesResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    DataSetRefreshProperties: Type.Optional(
      Type.Intersect([
        DataSetRefreshPropertiesSchema,
        Type.Any({ description: 'The dataset refresh properties.' }),
      ]),
    ),
  },
  { ref: 'DescribeDataSetRefreshPropertiesResponse' },
)

export type DescribeDataSetRefreshPropertiesResponse = Static<
  typeof DescribeDataSetRefreshPropertiesResponseSchema
>

export const DataSourceTypeSchema = Type.Union(
  [
    Type.Literal('ADOBE_ANALYTICS'),
    Type.Literal('AMAZON_ELASTICSEARCH'),
    Type.Literal('ATHENA'),
    Type.Literal('AURORA'),
    Type.Literal('AURORA_POSTGRESQL'),
    Type.Literal('AWS_IOT_ANALYTICS'),
    Type.Literal('GITHUB'),
    Type.Literal('JIRA'),
    Type.Literal('MARIADB'),
    Type.Literal('MYSQL'),
    Type.Literal('ORACLE'),
    Type.Literal('POSTGRESQL'),
    Type.Literal('PRESTO'),
    Type.Literal('REDSHIFT'),
    Type.Literal('S3'),
    Type.Literal('SALESFORCE'),
    Type.Literal('SERVICENOW'),
    Type.Literal('SNOWFLAKE'),
    Type.Literal('SPARK'),
    Type.Literal('SQLSERVER'),
    Type.Literal('TERADATA'),
    Type.Literal('TWITTER'),
    Type.Literal('TIMESTREAM'),
    Type.Literal('AMAZON_OPENSEARCH'),
    Type.Literal('EXASOL'),
    Type.Literal('DATABRICKS'),
  ],
  { ref: 'DataSourceType' },
)

export type DataSourceType = Static<typeof DataSourceTypeSchema>

export const VpcConnectionPropertiesSchema = Type.Object(
  {
    VpcConnectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the VPC connection.' }),
    ]),
  },
  { ref: 'VpcConnectionProperties', description: 'VPC connection properties.' },
)

export type VpcConnectionProperties = Static<typeof VpcConnectionPropertiesSchema>

export const SslPropertiesSchema = Type.Object(
  {
    DisableSsl: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean option to control whether SSL should be disabled.' }),
      ]),
    ),
  },
  {
    ref: 'SslProperties',
    description:
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
  },
)

export type SslProperties = Static<typeof SslPropertiesSchema>

export const DataSourceErrorInfoTypeSchema = Type.Union(
  [
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('COPY_SOURCE_NOT_FOUND'),
    Type.Literal('TIMEOUT'),
    Type.Literal('ENGINE_VERSION_NOT_SUPPORTED'),
    Type.Literal('UNKNOWN_HOST'),
    Type.Literal('GENERIC_SQL_FAILURE'),
    Type.Literal('CONFLICT'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'DataSourceErrorInfoType' },
)

export type DataSourceErrorInfoType = Static<typeof DataSourceErrorInfoTypeSchema>

export const DataSourceErrorInfoSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([DataSourceErrorInfoTypeSchema, Type.Any({ description: 'Error type.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message.' })]),
    ),
  },
  {
    ref: 'DataSourceErrorInfo',
    description: 'Error information for the data source creation or update.',
  },
)

export type DataSourceErrorInfo = Static<typeof DataSourceErrorInfoSchema>

export const DataSourceSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'A display name for the data source.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({
          description:
            'The type of the data source. This type indicates which database engine the data source connects to.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this data source was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this data source was updated.' }),
      ]),
    ),
    DataSourceParameters: Type.Optional(
      Type.Intersect([
        DataSourceParametersSchema,
        Type.Any({
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        }),
      ]),
    ),
    AlternateDataSourceParameters: Type.Optional(
      Type.Intersect([
        DataSourceParametersListSchema,
        Type.Any({
          description:
            "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the <code>AlternateDataSourceParameters</code> list is null, the <code>Credentials</code> originally used with this <code>DataSourceParameters</code> are automatically allowed.",
        }),
      ]),
    ),
    VpcConnectionProperties: Type.Optional(
      Type.Intersect([
        VpcConnectionPropertiesSchema,
        Type.Any({
          description:
            'The VPC connection information. You need to use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        }),
      ]),
    ),
    SslProperties: Type.Optional(
      Type.Intersect([
        SslPropertiesSchema,
        Type.Any({
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        }),
      ]),
    ),
    ErrorInfo: Type.Optional(
      Type.Intersect([
        DataSourceErrorInfoSchema,
        Type.Any({
          description: 'Error information from the last update or the creation of the data source.',
        }),
      ]),
    ),
    SecretArn: Type.Optional(
      Type.Intersect([
        SecretArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
        }),
      ]),
    ),
  },
  { ref: 'DataSource', description: 'The structure of a data source.' },
)

export type DataSource = Static<typeof DataSourceSchema>

export const DescribeDataSourceResponseSchema = Type.Object(
  {
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The information on the data source.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeDataSourceResponse' },
)

export type DescribeDataSourceResponse = Static<typeof DescribeDataSourceResponseSchema>

export const DescribeDataSourcePermissionsResponseSchema = Type.Object(
  {
    DataSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions on the data source.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeDataSourcePermissionsResponse' },
)

export type DescribeDataSourcePermissionsResponse = Static<
  typeof DescribeDataSourcePermissionsResponseSchema
>

export const FolderNameSchema = Type.String({ ref: 'FolderName', minLength: 1, maxLength: 200 })

export type FolderName = Static<typeof FolderNameSchema>

export const FolderTypeSchema = Type.Literal('SHARED', { ref: 'FolderType' })

export type FolderType = Static<typeof FolderTypeSchema>

export const PathSchema = Type.Array(ArnSchema, { ref: 'Path', minItems: 1, maxItems: 10 })

export type Path = Static<typeof PathSchema>

export const FolderSchema = Type.Object(
  {
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the folder.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        FolderNameSchema,
        Type.Any({ description: 'A display name for the folder.' }),
      ]),
    ),
    FolderType: Type.Optional(
      Type.Intersect([FolderTypeSchema, Type.Any({ description: 'The type of folder it is.' })]),
    ),
    FolderPath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'An array of ancestor ARN strings for the folder.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the folder was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the folder was last updated.' }),
      ]),
    ),
  },
  { ref: 'Folder', description: 'A folder in Amazon QuickSight.' },
)

export type Folder = Static<typeof FolderSchema>

export const DescribeFolderResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Folder: Type.Optional(
      Type.Intersect([FolderSchema, Type.Any({ description: 'Information about the folder.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeFolderResponse' },
)

export type DescribeFolderResponse = Static<typeof DescribeFolderResponseSchema>

export const DescribeFolderPermissionsResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the folder.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'Information about the permissions on the folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeFolderPermissionsResponse' },
)

export type DescribeFolderPermissionsResponse = Static<
  typeof DescribeFolderPermissionsResponseSchema
>

export const DescribeFolderResolvedPermissionsResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'Information about the permissions for the folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeFolderResolvedPermissionsResponse' },
)

export type DescribeFolderResolvedPermissionsResponse = Static<
  typeof DescribeFolderResolvedPermissionsResponseSchema
>

export const DescribeGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([GroupSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeGroupResponse' },
)

export type DescribeGroupResponse = Static<typeof DescribeGroupResponseSchema>

export const DescribeGroupMembershipResponseSchema = Type.Object(
  {
    GroupMember: Type.Optional(GroupMemberSchema),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeGroupMembershipResponse' },
)

export type DescribeGroupMembershipResponse = Static<typeof DescribeGroupMembershipResponseSchema>

export const IAMPolicyAssignmentSchema = Type.Object(
  {
    AwsAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    AssignmentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Assignment ID.' })]),
    ),
    AssignmentName: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentNameSchema,
        Type.Any({ description: 'Assignment name.' }),
      ]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the IAM policy.' }),
      ]),
    ),
    Identities: Type.Optional(
      Type.Intersect([IdentityMapSchema, Type.Any({ description: 'Identities.' })]),
    ),
    AssignmentStatus: Type.Optional(
      Type.Intersect([AssignmentStatusSchema, Type.Any({ description: 'Assignment status.' })]),
    ),
  },
  {
    ref: 'IAMPolicyAssignment',
    description: 'An Identity and Access Management (IAM) policy assignment.',
  },
)

export type IAMPolicyAssignment = Static<typeof IAMPolicyAssignmentSchema>

export const DescribeIAMPolicyAssignmentResponseSchema = Type.Object(
  {
    IAMPolicyAssignment: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentSchema,
        Type.Any({ description: 'Information describing the IAM policy assignment.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeIAMPolicyAssignmentResponse' },
)

export type DescribeIAMPolicyAssignmentResponse = Static<
  typeof DescribeIAMPolicyAssignmentResponseSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const IngestionErrorTypeSchema = Type.Union(
  [
    Type.Literal('FAILURE_TO_ASSUME_ROLE'),
    Type.Literal('INGESTION_SUPERSEDED'),
    Type.Literal('INGESTION_CANCELED'),
    Type.Literal('DATA_SET_DELETED'),
    Type.Literal('DATA_SET_NOT_SPICE'),
    Type.Literal('S3_UPLOADED_FILE_DELETED'),
    Type.Literal('S3_MANIFEST_ERROR'),
    Type.Literal('DATA_TOLERANCE_EXCEPTION'),
    Type.Literal('SPICE_TABLE_NOT_FOUND'),
    Type.Literal('DATA_SET_SIZE_LIMIT_EXCEEDED'),
    Type.Literal('ROW_SIZE_LIMIT_EXCEEDED'),
    Type.Literal('ACCOUNT_CAPACITY_LIMIT_EXCEEDED'),
    Type.Literal('CUSTOMER_ERROR'),
    Type.Literal('DATA_SOURCE_NOT_FOUND'),
    Type.Literal('IAM_ROLE_NOT_AVAILABLE'),
    Type.Literal('CONNECTION_FAILURE'),
    Type.Literal('SQL_TABLE_NOT_FOUND'),
    Type.Literal('PERMISSION_DENIED'),
    Type.Literal('SSL_CERTIFICATE_VALIDATION_FAILURE'),
    Type.Literal('OAUTH_TOKEN_FAILURE'),
    Type.Literal('SOURCE_API_LIMIT_EXCEEDED_FAILURE'),
    Type.Literal('PASSWORD_AUTHENTICATION_FAILURE'),
    Type.Literal('SQL_SCHEMA_MISMATCH_ERROR'),
    Type.Literal('INVALID_DATE_FORMAT'),
    Type.Literal('INVALID_DATAPREP_SYNTAX'),
    Type.Literal('SOURCE_RESOURCE_LIMIT_EXCEEDED'),
    Type.Literal('SQL_INVALID_PARAMETER_VALUE'),
    Type.Literal('QUERY_TIMEOUT'),
    Type.Literal('SQL_NUMERIC_OVERFLOW'),
    Type.Literal('UNRESOLVABLE_HOST'),
    Type.Literal('UNROUTABLE_HOST'),
    Type.Literal('SQL_EXCEPTION'),
    Type.Literal('S3_FILE_INACCESSIBLE'),
    Type.Literal('IOT_FILE_NOT_FOUND'),
    Type.Literal('IOT_DATA_SET_FILE_EMPTY'),
    Type.Literal('INVALID_DATA_SOURCE_CONFIG'),
    Type.Literal('DATA_SOURCE_AUTH_FAILED'),
    Type.Literal('DATA_SOURCE_CONNECTION_FAILED'),
    Type.Literal('FAILURE_TO_PROCESS_JSON_FILE'),
    Type.Literal('INTERNAL_SERVICE_ERROR'),
    Type.Literal('REFRESH_SUPPRESSED_BY_EDIT'),
    Type.Literal('PERMISSION_NOT_FOUND'),
    Type.Literal('ELASTICSEARCH_CURSOR_NOT_ENABLED'),
    Type.Literal('CURSOR_NOT_ENABLED'),
    Type.Literal('DUPLICATE_COLUMN_NAMES_FOUND'),
  ],
  { ref: 'IngestionErrorType' },
)

export type IngestionErrorType = Static<typeof IngestionErrorTypeSchema>

export const ErrorInfoSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([IngestionErrorTypeSchema, Type.Any({ description: 'Error type.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message.' })]),
    ),
  },
  { ref: 'ErrorInfo', description: 'Error information for the SPICE ingestion of a dataset.' },
)

export type ErrorInfo = Static<typeof ErrorInfoSchema>

export const RowInfoSchema = Type.Object(
  {
    RowsIngested: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of rows that were ingested.' }),
      ]),
    ),
    RowsDropped: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of rows that were not ingested.' }),
      ]),
    ),
    TotalRowsInDataset: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of rows in the dataset.' }),
      ]),
    ),
  },
  { ref: 'RowInfo', description: 'Information about rows for a data set SPICE ingestion.' },
)

export type RowInfo = Static<typeof RowInfoSchema>

export const QueueInfoSchema = Type.Object(
  {
    WaitingOnIngestion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the queued ingestion.' }),
    ]),
    QueuedIngestion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the ongoing ingestion. The queued ingestion is waiting for the ongoing ingestion to complete.',
      }),
    ]),
  },
  { ref: 'QueueInfo', description: 'Information about a queued dataset SPICE ingestion.' },
)

export type QueueInfo = Static<typeof QueueInfoSchema>

export const IngestionRequestSourceSchema = Type.Union(
  [Type.Literal('MANUAL'), Type.Literal('SCHEDULED')],
  { ref: 'IngestionRequestSource' },
)

export type IngestionRequestSource = Static<typeof IngestionRequestSourceSchema>

export const IngestionRequestTypeSchema = Type.Union(
  [
    Type.Literal('INITIAL_INGESTION'),
    Type.Literal('EDIT'),
    Type.Literal('INCREMENTAL_REFRESH'),
    Type.Literal('FULL_REFRESH'),
  ],
  {
    ref: 'IngestionRequestType',
    description:
      'This defines the type of ingestion request. This is returned as part of create ingestion response.',
  },
)

export type IngestionRequestType = Static<typeof IngestionRequestTypeSchema>

export const IngestionSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    IngestionId: Type.Optional(
      Type.Intersect([IngestionIdSchema, Type.Any({ description: 'Ingestion ID.' })]),
    ),
    IngestionStatus: Type.Intersect([
      IngestionStatusSchema,
      Type.Any({ description: 'Ingestion status.' }),
    ]),
    ErrorInfo: Type.Optional(
      Type.Intersect([
        ErrorInfoSchema,
        Type.Any({ description: 'Error information for this ingestion.' }),
      ]),
    ),
    RowInfo: Type.Optional(RowInfoSchema),
    QueueInfo: Type.Optional(QueueInfoSchema),
    CreatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that this ingestion started.' }),
    ]),
    IngestionTimeInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The time that this ingestion took, measured in seconds.' }),
      ]),
    ),
    IngestionSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size of the data ingested, in bytes.' }),
      ]),
    ),
    RequestSource: Type.Optional(
      Type.Intersect([
        IngestionRequestSourceSchema,
        Type.Any({ description: 'Event source for this ingestion.' }),
      ]),
    ),
    RequestType: Type.Optional(
      Type.Intersect([
        IngestionRequestTypeSchema,
        Type.Any({ description: 'Type of this ingestion.' }),
      ]),
    ),
  },
  { ref: 'Ingestion', description: 'Information about the SPICE ingestion for a dataset.' },
)

export type Ingestion = Static<typeof IngestionSchema>

export const DescribeIngestionResponseSchema = Type.Object(
  {
    Ingestion: Type.Optional(
      Type.Intersect([
        IngestionSchema,
        Type.Any({ description: 'Information about the ingestion.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeIngestionResponse' },
)

export type DescribeIngestionResponse = Static<typeof DescribeIngestionResponseSchema>

export const IpRestrictionRuleDescriptionSchema = Type.String({
  ref: 'IpRestrictionRuleDescription',
  minLength: 0,
  maxLength: 150,
})

export type IpRestrictionRuleDescription = Static<typeof IpRestrictionRuleDescriptionSchema>

export const IpRestrictionRuleMapSchema = Type.Record(
  Type.String(),
  IpRestrictionRuleDescriptionSchema,
  { ref: 'IpRestrictionRuleMap' },
)

export type IpRestrictionRuleMap = Static<typeof IpRestrictionRuleMapSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const DescribeIpRestrictionResponseSchema = Type.Object(
  {
    AwsAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that contains the IP rules.',
        }),
      ]),
    ),
    IpRestrictionRuleMap: Type.Optional(
      Type.Intersect([
        IpRestrictionRuleMapSchema,
        Type.Any({
          description: 'A map that describes the IP rules with CIDR range and description.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'A value that specifies whether IP rules are turned on.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request. ' }),
      ]),
    ),
  },
  { ref: 'DescribeIpRestrictionResponse' },
)

export type DescribeIpRestrictionResponse = Static<typeof DescribeIpRestrictionResponseSchema>

export const NamespaceErrorTypeSchema = Type.Union(
  [Type.Literal('PERMISSION_DENIED'), Type.Literal('INTERNAL_SERVICE_ERROR')],
  { ref: 'NamespaceErrorType' },
)

export type NamespaceErrorType = Static<typeof NamespaceErrorTypeSchema>

export const NamespaceErrorSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([NamespaceErrorTypeSchema, Type.Any({ description: 'The error type.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message for the error.' })]),
    ),
  },
  { ref: 'NamespaceError', description: 'Errors that occur during namespace creation.' },
)

export type NamespaceError = Static<typeof NamespaceErrorSchema>

export const NamespaceInfoV2Schema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NamespaceSchema, Type.Any({ description: 'The name of the error.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The namespace ARN.' })]),
    ),
    CapacityRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The namespace Amazon Web Services Region.' }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        NamespaceStatusSchema,
        Type.Any({
          description: 'The creation status of a namespace that is not yet completely created.',
        }),
      ]),
    ),
    IdentityStore: Type.Optional(
      Type.Intersect([
        IdentityStoreSchema,
        Type.Any({ description: 'The identity store used for the namespace.' }),
      ]),
    ),
    NamespaceError: Type.Optional(
      Type.Intersect([
        NamespaceErrorSchema,
        Type.Any({ description: 'An error that occurred when the namespace was created.' }),
      ]),
    ),
  },
  { ref: 'NamespaceInfoV2', description: 'The error type.' },
)

export type NamespaceInfoV2 = Static<typeof NamespaceInfoV2Schema>

export const DescribeNamespaceResponseSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceInfoV2Schema,
        Type.Any({
          description:
            "The information about the namespace that you're describing. The response includes the namespace ARN, name, Amazon Web Services Region, creation status, and identity store. <code>DescribeNamespace</code> also works for namespaces that are in the process of being created. For incomplete namespaces, this API operation lists the namespace error types and messages associated with the creation process.",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeNamespaceResponse' },
)

export type DescribeNamespaceResponse = Static<typeof DescribeNamespaceResponseSchema>

export const RefreshScheduleSchema = Type.Object(
  {
    ScheduleId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'An identifier for the refresh schedule.' }),
    ]),
    ScheduleFrequency: Type.Intersect([
      RefreshFrequencySchema,
      Type.Any({ description: 'The frequency for the refresh schedule.' }),
    ]),
    StartAfterDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
        }),
      ]),
    ),
    RefreshType: Type.Intersect([
      IngestionTypeSchema,
      Type.Any({
        description:
          '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      }),
    ]),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
      ]),
    ),
  },
  { ref: 'RefreshSchedule', description: 'The refresh schedule of a dataset.' },
)

export type RefreshSchedule = Static<typeof RefreshScheduleSchema>

export const DescribeRefreshScheduleResponseSchema = Type.Object(
  {
    RefreshSchedule: Type.Optional(
      Type.Intersect([RefreshScheduleSchema, Type.Any({ description: 'The refresh schedule.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
      ]),
    ),
  },
  { ref: 'DescribeRefreshScheduleResponse' },
)

export type DescribeRefreshScheduleResponse = Static<typeof DescribeRefreshScheduleResponseSchema>

export const TemplateNameSchema = Type.String({
  ref: 'TemplateName',
  minLength: 1,
  maxLength: 2048,
})

export type TemplateName = Static<typeof TemplateNameSchema>

export const TemplateErrorTypeSchema = Type.Union(
  [
    Type.Literal('SOURCE_NOT_FOUND'),
    Type.Literal('DATA_SET_NOT_FOUND'),
    Type.Literal('INTERNAL_FAILURE'),
    Type.Literal('ACCESS_DENIED'),
  ],
  { ref: 'TemplateErrorType' },
)

export type TemplateErrorType = Static<typeof TemplateErrorTypeSchema>

export const TemplateErrorSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([TemplateErrorTypeSchema, Type.Any({ description: 'Type of error.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Description of the error type.' }),
      ]),
    ),
    ViolatedEntities: Type.Optional(
      Type.Intersect([
        EntityListSchema,
        Type.Any({
          description: 'An error path that shows which entities caused the template error.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateError',
    description: 'List of errors that occurred when the template version creation failed.',
  },
)

export type TemplateError = Static<typeof TemplateErrorSchema>

export const TemplateErrorListSchema = Type.Array(TemplateErrorSchema, {
  ref: 'TemplateErrorList',
  minItems: 1,
})

export type TemplateErrorList = Static<typeof TemplateErrorListSchema>

export const TemplateVersionSchema = Type.Object(
  {
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this template version was created.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        TemplateErrorListSchema,
        Type.Any({ description: 'Errors associated with this template version.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version number of the template version.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            '<p>The status that is associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DataSetConfigurations: Type.Optional(
      Type.Intersect([
        DataSetConfigurationListSchema,
        Type.Any({
          description:
            'Schema of the dataset identified by the placeholder. Any dashboard created from this template should be bound to new datasets matching the same schema described through this API operation.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({ description: 'The description of the template.' }),
      ]),
    ),
    SourceEntityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an analysis or template that was used to create this template.',
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the theme associated with this version of the template.',
        }),
      ]),
    ),
    Sheets: Type.Optional(
      Type.Intersect([
        SheetListSchema,
        Type.Any({
          description:
            'A list of the associated sheets with the unique identifier and name of each sheet.',
        }),
      ]),
    ),
  },
  { ref: 'TemplateVersion', description: 'A version of a template.' },
)

export type TemplateVersion = Static<typeof TemplateVersionSchema>

export const TemplateSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The display name of the template.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        TemplateVersionSchema,
        Type.Any({ description: 'A structure describing the versions of the template.' }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({
          description:
            'The ID for the template. This is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Time when this was last updated.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'Time when this was created.' })]),
    ),
  },
  {
    ref: 'Template',
    description:
      '<p>A template object. A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create a dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with an analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p> <p>You can share templates across Amazon Web Services accounts by allowing users in other Amazon Web Services accounts to create a template or a dashboard from an existing template.</p>',
  },
)

export type Template = Static<typeof TemplateSchema>

export const DescribeTemplateResponseSchema = Type.Object(
  {
    Template: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The template structure for the object you want to describe.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeTemplateResponse' },
)

export type DescribeTemplateResponse = Static<typeof DescribeTemplateResponseSchema>

export const DescribeTemplateAliasResponseSchema = Type.Object(
  {
    TemplateAlias: Type.Optional(
      Type.Intersect([
        TemplateAliasSchema,
        Type.Any({ description: 'Information about the template alias.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeTemplateAliasResponse' },
)

export type DescribeTemplateAliasResponse = Static<typeof DescribeTemplateAliasResponseSchema>

export const TemplateVersionDefinitionSchema = Type.Object(
  {
    DataSetConfigurations: Type.Intersect([
      DataSetConfigurationListSchema,
      Type.Any({
        description:
          'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
      }),
    ]),
    Sheets: Type.Optional(
      Type.Intersect([
        SheetDefinitionListSchema,
        Type.Any({ description: 'An array of sheet definitions for a template.' }),
      ]),
    ),
    CalculatedFields: Type.Optional(
      Type.Intersect([
        CalculatedFieldsSchema,
        Type.Any({ description: 'An array of calculated field definitions for the template.' }),
      ]),
    ),
    ParameterDeclarations: Type.Optional(
      Type.Intersect([
        ParameterDeclarationListSchema,
        Type.Any({
          description:
            '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
        }),
      ]),
    ),
    FilterGroups: Type.Optional(
      Type.Intersect([
        FilterGroupListSchema,
        Type.Any({
          description:
            '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
        }),
      ]),
    ),
    ColumnConfigurations: Type.Optional(
      Type.Intersect([
        ColumnConfigurationListSchema,
        Type.Any({
          description:
            " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
        }),
      ]),
    ),
    AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
  },
  { ref: 'TemplateVersionDefinition', description: 'The detailed definition of a template.' },
)

export type TemplateVersionDefinition = Static<typeof TemplateVersionDefinitionSchema>

export const DescribeTemplateDefinitionResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The descriptive name of the template.' }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the template described.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        TemplateErrorListSchema,
        Type.Any({ description: 'Errors associated with the template version.' }),
      ]),
    ),
    ResourceStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            '<p>Status associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the theme of the template.' }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        TemplateVersionDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of the template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeTemplateDefinitionResponse' },
)

export type DescribeTemplateDefinitionResponse = Static<
  typeof DescribeTemplateDefinitionResponseSchema
>

export const DescribeTemplatePermissionsResponseSchema = Type.Object(
  {
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the template.' }),
      ]),
    ),
    TemplateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions to be set on the template. ' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeTemplatePermissionsResponse' },
)

export type DescribeTemplatePermissionsResponse = Static<
  typeof DescribeTemplatePermissionsResponseSchema
>

export const ThemeNameSchema = Type.String({ ref: 'ThemeName', minLength: 1, maxLength: 2048 })

export type ThemeName = Static<typeof ThemeNameSchema>

export const ThemeConfigurationSchema = Type.Object(
  {
    DataColorPalette: Type.Optional(
      Type.Intersect([
        DataColorPaletteSchema,
        Type.Any({ description: 'Color properties that apply to chart data colors.' }),
      ]),
    ),
    UIColorPalette: Type.Optional(
      Type.Intersect([
        UIColorPaletteSchema,
        Type.Any({
          description:
            'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
        }),
      ]),
    ),
    Sheet: Type.Optional(
      Type.Intersect([
        SheetStyleSchema,
        Type.Any({ description: 'Display options related to sheets.' }),
      ]),
    ),
    Typography: Type.Optional(TypographySchema),
  },
  {
    ref: 'ThemeConfiguration',
    description:
      'The theme configuration. This configuration contains all of the display properties for a theme.',
  },
)

export type ThemeConfiguration = Static<typeof ThemeConfigurationSchema>

export const ThemeErrorTypeSchema = Type.Literal('INTERNAL_FAILURE', { ref: 'ThemeErrorType' })

export type ThemeErrorType = Static<typeof ThemeErrorTypeSchema>

export const ThemeErrorSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ThemeErrorTypeSchema, Type.Any({ description: 'The type of error.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  { ref: 'ThemeError', description: 'Theme error.' },
)

export type ThemeError = Static<typeof ThemeErrorSchema>

export const ThemeErrorListSchema = Type.Array(ThemeErrorSchema, {
  ref: 'ThemeErrorList',
  minItems: 1,
})

export type ThemeErrorList = Static<typeof ThemeErrorListSchema>

export const ThemeVersionSchema = Type.Object(
  {
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version number of the theme.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({ description: 'The description of the theme.' }),
      ]),
    ),
    BaseThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({
          description:
            'The Amazon QuickSight-defined ID of the theme that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this theme version was created.' }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ThemeConfigurationSchema,
        Type.Any({
          description: 'The theme configuration, which contains all the theme display properties.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ThemeErrorListSchema,
        Type.Any({ description: 'Errors associated with the theme.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The status of the theme version.' }),
      ]),
    ),
  },
  { ref: 'ThemeVersion', description: 'A version of a theme.' },
)

export type ThemeVersion = Static<typeof ThemeVersionSchema>

export const ThemeTypeSchema = Type.Union(
  [Type.Literal('QUICKSIGHT'), Type.Literal('CUSTOM'), Type.Literal('ALL')],
  { ref: 'ThemeType' },
)

export type ThemeType = Static<typeof ThemeTypeSchema>

export const ThemeSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the theme.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ThemeNameSchema,
        Type.Any({ description: 'The name that the user gives to the theme.' }),
      ]),
    ),
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The identifier that the user gives to the theme.' }),
      ]),
    ),
    Version: Type.Optional(ThemeVersionSchema),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the theme was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the theme was last updated.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ThemeTypeSchema,
        Type.Any({
          description:
            'The type of theme, based on how it was created. Valid values include: <code>QUICKSIGHT</code> and <code>CUSTOM</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Theme', description: 'Summary information about a theme.' },
)

export type Theme = Static<typeof ThemeSchema>

export const DescribeThemeResponseSchema = Type.Object(
  {
    Theme: Type.Optional(
      Type.Intersect([
        ThemeSchema,
        Type.Any({ description: 'The information about the theme that you are describing.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeThemeResponse' },
)

export type DescribeThemeResponse = Static<typeof DescribeThemeResponseSchema>

export const DescribeThemeAliasResponseSchema = Type.Object(
  {
    ThemeAlias: Type.Optional(
      Type.Intersect([
        ThemeAliasSchema,
        Type.Any({ description: 'Information about the theme alias.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeThemeAliasResponse' },
)

export type DescribeThemeAliasResponse = Static<typeof DescribeThemeAliasResponseSchema>

export const DescribeThemePermissionsResponseSchema = Type.Object(
  {
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the theme.' }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the theme.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions set on the theme. ' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeThemePermissionsResponse' },
)

export type DescribeThemePermissionsResponse = Static<typeof DescribeThemePermissionsResponseSchema>

export const UserNameSchema = Type.String({
  ref: 'UserName',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
})

export type UserName = Static<typeof UserNameSchema>

export const UserRoleSchema = Type.Union(
  [
    Type.Literal('ADMIN'),
    Type.Literal('AUTHOR'),
    Type.Literal('READER'),
    Type.Literal('RESTRICTED_AUTHOR'),
    Type.Literal('RESTRICTED_READER'),
  ],
  { ref: 'UserRole' },
)

export type UserRole = Static<typeof UserRoleSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('IAM'), Type.Literal('QUICKSIGHT')], {
  ref: 'IdentityType',
})

export type IdentityType = Static<typeof IdentityTypeSchema>

export const RoleNameSchema = Type.String({
  ref: 'RoleName',
  pattern: '^[a-zA-Z0-9+=,.@_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type RoleName = Static<typeof RoleNameSchema>

export const UserSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the user.' }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            "The user's user name. This value is required if you are registering a user that will be managed in Amazon QuickSight. In the output, the value for <code>UserName</code> is <code>N/A</code> when the value for <code>IdentityType</code> is <code>IAM</code> and the corresponding IAM user is deleted.",
        }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's email address." })]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        UserRoleSchema,
        Type.Any({
          description:
            "<p>The Amazon QuickSight role for the user. The user role can be one of the following:.</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
        }),
      ]),
    ),
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({ description: 'The type of identity authentication used by the user.' }),
      ]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "The active status of user. When you create an Amazon QuickSight user that's not an IAM user or an Active Directory user, that user is inactive until they sign in and provide a password.",
        }),
      ]),
    ),
    PrincipalId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID of the user.' })]),
    ),
    CustomPermissionsName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({ description: 'The custom permissions profile associated with this user.' }),
      ]),
    ),
    ExternalLoginFederationProviderType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of supported external login provider that provides identity to let the user federate into Amazon QuickSight with an associated IAM role. The type can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider.</p> </li> </ul>',
        }),
      ]),
    ),
    ExternalLoginFederationProviderUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the external login provider.' }),
      ]),
    ),
    ExternalLoginId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identity ID for the user in the external login provider.' }),
      ]),
    ),
  },
  { ref: 'User', description: 'A registered user of Amazon QuickSight. ' },
)

export type User = Static<typeof UserSchema>

export const DescribeUserResponseSchema = Type.Object(
  {
    User: Type.Optional(Type.Intersect([UserSchema, Type.Any({ description: 'The user name.' })])),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeUserResponse' },
)

export type DescribeUserResponse = Static<typeof DescribeUserResponseSchema>

export const EmbeddingUrlSchema = Type.String({ ref: 'EmbeddingUrl' })

export type EmbeddingUrl = Static<typeof EmbeddingUrlSchema>

export const GenerateEmbedUrlForAnonymousUserResponseSchema = Type.Object(
  {
    EmbedUrl: Type.Intersect([
      EmbeddingUrlSchema,
      Type.Any({ description: 'The embed URL for the dashboard.' }),
    ]),
    Status: Type.Intersect([
      StatusCodeSchema,
      Type.Any({ description: 'The HTTP status of the request.' }),
    ]),
    RequestId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
    ]),
    AnonymousUserArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) to use for the anonymous Amazon QuickSight user.',
      }),
    ]),
  },
  { ref: 'GenerateEmbedUrlForAnonymousUserResponse' },
)

export type GenerateEmbedUrlForAnonymousUserResponse = Static<
  typeof GenerateEmbedUrlForAnonymousUserResponseSchema
>

export const SessionTagSchema = Type.Object(
  {
    Key: Type.Intersect([SessionTagKeySchema, Type.Any({ description: 'The key for the tag.' })]),
    Value: Type.Intersect([
      SessionTagValueSchema,
      Type.Any({ description: 'The value that you want to assign the tag.' }),
    ]),
  },
  {
    ref: 'SessionTag',
    description: 'The key-value pair used for the row-level security tags feature.',
  },
)

export type SessionTag = Static<typeof SessionTagSchema>

export const AnonymousUserDashboardEmbeddingConfigurationSchema = Type.Object(
  {
    InitialDashboardId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard.</p> <p>The Amazon Resource Name (ARN) of this dashboard must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'AnonymousUserDashboardEmbeddingConfiguration',
    description: 'Information about the dashboard that you want to embed.',
  },
)

export type AnonymousUserDashboardEmbeddingConfiguration = Static<
  typeof AnonymousUserDashboardEmbeddingConfigurationSchema
>

export const DashboardVisualIdSchema = Type.Object(
  {
    DashboardId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          "The ID of the dashboard that has the visual that you want to embed. The <code>DashboardId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.",
      }),
    ]),
    SheetId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          "The ID of the sheet that the has visual that you want to embed. The <code>SheetId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
      }),
    ]),
    VisualId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          "The ID of the visual that you want to embed. The <code>VisualID</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
      }),
    ]),
  },
  {
    ref: 'DashboardVisualId',
    description:
      "<p>A structure that contains the following elements:</p> <ul> <li> <p>The <code>DashboardId</code> of the dashboard that has the visual that you want to embed.</p> </li> <li> <p>The <code>SheetId</code> of the sheet that has the visual that you want to embed.</p> </li> <li> <p>The <code>VisualId</code> of the visual that you want to embed.</p> </li> </ul> <p>The <code>DashboardId</code>, <code>SheetId</code>, and <code>VisualId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.</p>",
  },
)

export type DashboardVisualId = Static<typeof DashboardVisualIdSchema>

export const AnonymousUserDashboardVisualEmbeddingConfigurationSchema = Type.Object(
  {
    InitialDashboardVisualId: Type.Intersect([
      DashboardVisualIdSchema,
      Type.Any({
        description:
          '<p>The visual ID for the visual that you want the user to see. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'AnonymousUserDashboardVisualEmbeddingConfiguration',
    description:
      'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  },
)

export type AnonymousUserDashboardVisualEmbeddingConfiguration = Static<
  typeof AnonymousUserDashboardVisualEmbeddingConfigurationSchema
>

export const AnonymousUserQSearchBarEmbeddingConfigurationSchema = Type.Object(
  {
    InitialTopicId: Type.Intersect([
      RestrictiveResourceIdSchema,
      Type.Any({
        description:
          '<p>The QuickSight Q topic ID of the topic that you want the anonymous user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders the Q search bar with this topic pre-selected.</p> <p>The Amazon Resource Name (ARN) of this Q topic must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'AnonymousUserQSearchBarEmbeddingConfiguration',
    description: 'The settings that you want to use with the Q search bar.',
  },
)

export type AnonymousUserQSearchBarEmbeddingConfiguration = Static<
  typeof AnonymousUserQSearchBarEmbeddingConfigurationSchema
>

export const SessionLifetimeInMinutesInvalidExceptionSchema = Type.Any({
  ref: 'SessionLifetimeInMinutesInvalidException',
})

export type SessionLifetimeInMinutesInvalidException = Static<
  typeof SessionLifetimeInMinutesInvalidExceptionSchema
>

export const UnsupportedPricingPlanExceptionSchema = Type.Any({
  ref: 'UnsupportedPricingPlanException',
})

export type UnsupportedPricingPlanException = Static<typeof UnsupportedPricingPlanExceptionSchema>

export const GenerateEmbedUrlForRegisteredUserResponseSchema = Type.Object(
  {
    EmbedUrl: Type.Intersect([
      EmbeddingUrlSchema,
      Type.Any({
        description:
          'The embed URL for the Amazon QuickSight dashboard, visual, Q search bar, or console.',
      }),
    ]),
    Status: Type.Intersect([
      StatusCodeSchema,
      Type.Any({ description: 'The HTTP status of the request.' }),
    ]),
    RequestId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
    ]),
  },
  { ref: 'GenerateEmbedUrlForRegisteredUserResponse' },
)

export type GenerateEmbedUrlForRegisteredUserResponse = Static<
  typeof GenerateEmbedUrlForRegisteredUserResponseSchema
>

export const StatePersistenceConfigurationsSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Determines if a Amazon QuickSight dashboard's state persistence settings are turned on or off.",
      }),
    ]),
  },
  {
    ref: 'StatePersistenceConfigurations',
    description: 'The state perssitence configuration of an embedded dashboard.',
  },
)

export type StatePersistenceConfigurations = Static<typeof StatePersistenceConfigurationsSchema>

export const RegisteredUserDashboardFeatureConfigurationsSchema = Type.Object(
  {
    StatePersistence: Type.Optional(
      Type.Intersect([
        StatePersistenceConfigurationsSchema,
        Type.Any({ description: 'The state persistence settings of an embedded dashboard.' }),
      ]),
    ),
  },
  {
    ref: 'RegisteredUserDashboardFeatureConfigurations',
    description: 'The feature configuration for an embedded dashboard.',
  },
)

export type RegisteredUserDashboardFeatureConfigurations = Static<
  typeof RegisteredUserDashboardFeatureConfigurationsSchema
>

export const RegisteredUserDashboardEmbeddingConfigurationSchema = Type.Object(
  {
    InitialDashboardId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard if the user has permissions to view it.</p> <p>If the user does not have permission to view this dashboard, they see a permissions error message.</p>',
      }),
    ]),
    FeatureConfigurations: Type.Optional(
      Type.Intersect([
        RegisteredUserDashboardFeatureConfigurationsSchema,
        Type.Any({
          description: 'The feature configurations of an embbedded Amazon QuickSight dashboard.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisteredUserDashboardEmbeddingConfiguration',
    description: 'Information about the dashboard you want to embed.',
  },
)

export type RegisteredUserDashboardEmbeddingConfiguration = Static<
  typeof RegisteredUserDashboardEmbeddingConfigurationSchema
>

export const EntryPathSchema = Type.String({ ref: 'EntryPath', minLength: 1, maxLength: 1000 })

export type EntryPath = Static<typeof EntryPathSchema>

export const RegisteredUserConsoleFeatureConfigurationsSchema = Type.Object(
  {
    StatePersistence: Type.Optional(
      Type.Intersect([
        StatePersistenceConfigurationsSchema,
        Type.Any({
          description:
            'The state persistence configurations of an embedded Amazon QuickSight console.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisteredUserConsoleFeatureConfigurations',
    description: 'The feature configurations of an embedded Amazon QuickSight console.',
  },
)

export type RegisteredUserConsoleFeatureConfigurations = Static<
  typeof RegisteredUserConsoleFeatureConfigurationsSchema
>

export const RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = Type.Object(
  {
    InitialPath: Type.Optional(
      Type.Intersect([
        EntryPathSchema,
        Type.Any({
          description:
            '<p>The initial URL path for the Amazon QuickSight console. <code>InitialPath</code> is required.</p> <p>The entry point URL is constrained to the following paths:</p> <ul> <li> <p> <code>/start</code> </p> </li> <li> <p> <code>/start/analyses</code> </p> </li> <li> <p> <code>/start/dashboards</code> </p> </li> <li> <p> <code>/start/favorites</code> </p> </li> <li> <p> <code>/dashboards/DashboardId</code>. <i>DashboardId</i> is the actual ID key from the Amazon QuickSight console URL of the dashboard.</p> </li> <li> <p> <code>/analyses/AnalysisId</code>. <i>AnalysisId</i> is the actual ID key from the Amazon QuickSight console URL of the analysis.</p> </li> </ul>',
        }),
      ]),
    ),
    FeatureConfigurations: Type.Optional(
      Type.Intersect([
        RegisteredUserConsoleFeatureConfigurationsSchema,
        Type.Any({
          description: 'The embedding configuration of an embedded Amazon QuickSight console.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisteredUserQuickSightConsoleEmbeddingConfiguration',
    description: 'Information about the Amazon QuickSight console that you want to embed.',
  },
)

export type RegisteredUserQuickSightConsoleEmbeddingConfiguration = Static<
  typeof RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema
>

export const RegisteredUserQSearchBarEmbeddingConfigurationSchema = Type.Object(
  {
    InitialTopicId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({
          description:
            "<p>The ID of the Q topic that you want to make the starting topic in the Q search bar. You can find a topic ID by navigating to the Topics pane in the Amazon QuickSight application and opening a topic. The ID is in the URL for the topic that you open.</p> <p>If you don't specify an initial topic, a list of all shared topics is shown in the Q bar for your readers. When you select an initial topic, you can specify whether or not readers are allowed to select other topics from the available ones in the list.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'RegisteredUserQSearchBarEmbeddingConfiguration',
    description: 'Information about the Q search bar embedding experience.',
  },
)

export type RegisteredUserQSearchBarEmbeddingConfiguration = Static<
  typeof RegisteredUserQSearchBarEmbeddingConfigurationSchema
>

export const RegisteredUserDashboardVisualEmbeddingConfigurationSchema = Type.Object(
  {
    InitialDashboardVisualId: Type.Intersect([
      DashboardVisualIdSchema,
      Type.Any({
        description:
          '<p>The visual ID for the visual that you want the user to embed. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'RegisteredUserDashboardVisualEmbeddingConfiguration',
    description:
      'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  },
)

export type RegisteredUserDashboardVisualEmbeddingConfiguration = Static<
  typeof RegisteredUserDashboardVisualEmbeddingConfigurationSchema
>

export const QuickSightUserNotFoundExceptionSchema = Type.Any({
  ref: 'QuickSightUserNotFoundException',
})

export type QuickSightUserNotFoundException = Static<typeof QuickSightUserNotFoundExceptionSchema>

export const GetDashboardEmbedUrlResponseSchema = Type.Object(
  {
    EmbedUrl: Type.Optional(
      Type.Intersect([
        EmbeddingUrlSchema,
        Type.Any({
          description:
            'A single-use URL that you can put into your server-side webpage to embed your dashboard. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  {
    ref: 'GetDashboardEmbedUrlResponse',
    description: 'Output returned from the <code>GetDashboardEmbedUrl</code> operation.',
  },
)

export type GetDashboardEmbedUrlResponse = Static<typeof GetDashboardEmbedUrlResponseSchema>

export const DomainNotWhitelistedExceptionSchema = Type.Any({
  ref: 'DomainNotWhitelistedException',
})

export type DomainNotWhitelistedException = Static<typeof DomainNotWhitelistedExceptionSchema>

export const IdentityTypeNotSupportedExceptionSchema = Type.Any({
  ref: 'IdentityTypeNotSupportedException',
})

export type IdentityTypeNotSupportedException = Static<
  typeof IdentityTypeNotSupportedExceptionSchema
>

export const GetSessionEmbedUrlResponseSchema = Type.Object(
  {
    EmbedUrl: Type.Optional(
      Type.Intersect([
        EmbeddingUrlSchema,
        Type.Any({
          description:
            'A single-use URL that you can put into your server-side web page to embed your Amazon QuickSight session. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'GetSessionEmbedUrlResponse' },
)

export type GetSessionEmbedUrlResponse = Static<typeof GetSessionEmbedUrlResponseSchema>

export const AnalysisSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the analysis.' }),
      ]),
    ),
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the analysis. This ID displays in the URL.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AnalysisNameSchema,
        Type.Any({
          description:
            'The name of the analysis. This name is displayed in the Amazon QuickSight console. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The last known status for the analysis.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the analysis was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the analysis was last updated.' }),
      ]),
    ),
  },
  { ref: 'AnalysisSummary', description: 'The summary metadata that describes an analysis.' },
)

export type AnalysisSummary = Static<typeof AnalysisSummarySchema>

export const AnalysisSummaryListSchema = Type.Array(AnalysisSummarySchema, {
  ref: 'AnalysisSummaryList',
  maxItems: 100,
})

export type AnalysisSummaryList = Static<typeof AnalysisSummaryListSchema>

export const ListAnalysesResponseSchema = Type.Object(
  {
    AnalysisSummaryList: Type.Optional(
      Type.Intersect([
        AnalysisSummaryListSchema,
        Type.Any({ description: 'Metadata describing each of the analyses that are listed.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListAnalysesResponse' },
)

export type ListAnalysesResponse = Static<typeof ListAnalysesResponseSchema>

export const DashboardVersionSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this dashboard version was created.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([VersionNumberSchema, Type.Any({ description: 'Version number.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    SourceEntityArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'Source entity ARN.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([VersionDescriptionSchema, Type.Any({ description: 'Description.' })]),
    ),
  },
  { ref: 'DashboardVersionSummary', description: 'Dashboard version summary.' },
)

export type DashboardVersionSummary = Static<typeof DashboardVersionSummarySchema>

export const DashboardVersionSummaryListSchema = Type.Array(DashboardVersionSummarySchema, {
  ref: 'DashboardVersionSummaryList',
  maxItems: 100,
})

export type DashboardVersionSummaryList = Static<typeof DashboardVersionSummaryListSchema>

export const ListDashboardVersionsResponseSchema = Type.Object(
  {
    DashboardVersionSummaryList: Type.Optional(
      Type.Intersect([
        DashboardVersionSummaryListSchema,
        Type.Any({
          description: 'A structure that contains information about each version of the dashboard.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListDashboardVersionsResponse' },
)

export type ListDashboardVersionsResponse = Static<typeof ListDashboardVersionsResponseSchema>

export const DashboardSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'Dashboard ID.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DashboardNameSchema,
        Type.Any({ description: 'A display name for the dashboard.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this dashboard was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this dashboard was updated.' }),
      ]),
    ),
    PublishedVersionNumber: Type.Optional(
      Type.Intersect([VersionNumberSchema, Type.Any({ description: 'Published version number.' })]),
    ),
    LastPublishedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this dashboard was published.' }),
      ]),
    ),
  },
  { ref: 'DashboardSummary', description: 'Dashboard summary.' },
)

export type DashboardSummary = Static<typeof DashboardSummarySchema>

export const DashboardSummaryListSchema = Type.Array(DashboardSummarySchema, {
  ref: 'DashboardSummaryList',
  maxItems: 100,
})

export type DashboardSummaryList = Static<typeof DashboardSummaryListSchema>

export const ListDashboardsResponseSchema = Type.Object(
  {
    DashboardSummaryList: Type.Optional(
      Type.Intersect([
        DashboardSummaryListSchema,
        Type.Any({
          description:
            'A structure that contains all of the dashboards in your Amazon Web Services account. This structure provides basic information about the dashboards.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListDashboardsResponse' },
)

export type ListDashboardsResponse = Static<typeof ListDashboardsResponseSchema>

export const DataSetSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the dataset.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'A display name for the dataset.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this dataset was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this dataset was updated.' }),
      ]),
    ),
    ImportMode: Type.Optional(
      Type.Intersect([
        DataSetImportModeSchema,
        Type.Any({
          description: 'A value that indicates whether you want to import the data into SPICE.',
        }),
      ]),
    ),
    RowLevelPermissionDataSet: Type.Optional(
      Type.Intersect([
        RowLevelPermissionDataSetSchema,
        Type.Any({ description: 'The row-level security configuration for the dataset.' }),
      ]),
    ),
    RowLevelPermissionTagConfigurationApplied: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not the row level permission tags are applied.' }),
      ]),
    ),
    ColumnLevelPermissionRulesApplied: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates if the dataset has column level permission configured.',
        }),
      ]),
    ),
  },
  { ref: 'DataSetSummary', description: 'Dataset summary.' },
)

export type DataSetSummary = Static<typeof DataSetSummarySchema>

export const DataSetSummaryListSchema = Type.Array(DataSetSummarySchema, {
  ref: 'DataSetSummaryList',
})

export type DataSetSummaryList = Static<typeof DataSetSummaryListSchema>

export const ListDataSetsResponseSchema = Type.Object(
  {
    DataSetSummaries: Type.Optional(
      Type.Intersect([
        DataSetSummaryListSchema,
        Type.Any({ description: 'The list of dataset summaries.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListDataSetsResponse' },
)

export type ListDataSetsResponse = Static<typeof ListDataSetsResponseSchema>

export const DataSourceListSchema = Type.Array(DataSourceSchema, { ref: 'DataSourceList' })

export type DataSourceList = Static<typeof DataSourceListSchema>

export const ListDataSourcesResponseSchema = Type.Object(
  {
    DataSources: Type.Optional(
      Type.Intersect([DataSourceListSchema, Type.Any({ description: 'A list of data sources.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListDataSourcesResponse' },
)

export type ListDataSourcesResponse = Static<typeof ListDataSourcesResponseSchema>

export const MemberIdArnPairSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the member.' }),
      ]),
    ),
    MemberArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the member.' }),
      ]),
    ),
  },
  {
    ref: 'MemberIdArnPair',
    description: 'An object that consists of a member Amazon Resource Name (ARN) and a member ID.',
  },
)

export type MemberIdArnPair = Static<typeof MemberIdArnPairSchema>

export const FolderMemberListSchema = Type.Array(MemberIdArnPairSchema, {
  ref: 'FolderMemberList',
  maxItems: 100,
})

export type FolderMemberList = Static<typeof FolderMemberListSchema>

export const ListFolderMembersResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    FolderMemberList: Type.Optional(
      Type.Intersect([
        FolderMemberListSchema,
        Type.Any({
          description:
            'A structure that contains all of the folder members (dashboards, analyses, and datasets) in the folder.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListFolderMembersResponse' },
)

export type ListFolderMembersResponse = Static<typeof ListFolderMembersResponseSchema>

export const FolderSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        FolderNameSchema,
        Type.Any({ description: 'The display name of the folder.' }),
      ]),
    ),
    FolderType: Type.Optional(
      Type.Intersect([FolderTypeSchema, Type.Any({ description: 'The type of folder.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the folder was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the folder was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'FolderSummary',
    description: 'A summary of information about an existing Amazon QuickSight folder. ',
  },
)

export type FolderSummary = Static<typeof FolderSummarySchema>

export const FolderSummaryListSchema = Type.Array(FolderSummarySchema, {
  ref: 'FolderSummaryList',
  maxItems: 100,
})

export type FolderSummaryList = Static<typeof FolderSummaryListSchema>

export const ListFoldersResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    FolderSummaryList: Type.Optional(
      Type.Intersect([
        FolderSummaryListSchema,
        Type.Any({
          description:
            'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListFoldersResponse' },
)

export type ListFoldersResponse = Static<typeof ListFoldersResponseSchema>

export const GroupMemberListSchema = Type.Array(GroupMemberSchema, { ref: 'GroupMemberList' })

export type GroupMemberList = Static<typeof GroupMemberListSchema>

export const ListGroupMembershipsResponseSchema = Type.Object(
  {
    GroupMemberList: Type.Optional(
      Type.Intersect([
        GroupMemberListSchema,
        Type.Any({ description: 'The list of the members of the group.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListGroupMembershipsResponse' },
)

export type ListGroupMembershipsResponse = Static<typeof ListGroupMembershipsResponseSchema>

export const GroupListSchema = Type.Array(GroupSchema, { ref: 'GroupList' })

export type GroupList = Static<typeof GroupListSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    GroupList: Type.Optional(
      Type.Intersect([GroupListSchema, Type.Any({ description: 'The list of the groups.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListGroupsResponse' },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const IAMPolicyAssignmentSummarySchema = Type.Object(
  {
    AssignmentName: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentNameSchema,
        Type.Any({ description: 'Assignment name.' }),
      ]),
    ),
    AssignmentStatus: Type.Optional(
      Type.Intersect([AssignmentStatusSchema, Type.Any({ description: 'Assignment status.' })]),
    ),
  },
  { ref: 'IAMPolicyAssignmentSummary', description: 'IAM policy assignment summary.' },
)

export type IAMPolicyAssignmentSummary = Static<typeof IAMPolicyAssignmentSummarySchema>

export const IAMPolicyAssignmentSummaryListSchema = Type.Array(IAMPolicyAssignmentSummarySchema, {
  ref: 'IAMPolicyAssignmentSummaryList',
})

export type IAMPolicyAssignmentSummaryList = Static<typeof IAMPolicyAssignmentSummaryListSchema>

export const ListIAMPolicyAssignmentsResponseSchema = Type.Object(
  {
    IAMPolicyAssignments: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentSummaryListSchema,
        Type.Any({ description: 'Information describing the IAM policy assignments.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListIAMPolicyAssignmentsResponse' },
)

export type ListIAMPolicyAssignmentsResponse = Static<typeof ListIAMPolicyAssignmentsResponseSchema>

export const ActiveIAMPolicyAssignmentSchema = Type.Object(
  {
    AssignmentName: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentNameSchema,
        Type.Any({ description: 'A name for the IAM policy assignment.' }),
      ]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
  },
  {
    ref: 'ActiveIAMPolicyAssignment',
    description: 'The active Identity and Access Management (IAM) policy assignment.',
  },
)

export type ActiveIAMPolicyAssignment = Static<typeof ActiveIAMPolicyAssignmentSchema>

export const ActiveIAMPolicyAssignmentListSchema = Type.Array(ActiveIAMPolicyAssignmentSchema, {
  ref: 'ActiveIAMPolicyAssignmentList',
})

export type ActiveIAMPolicyAssignmentList = Static<typeof ActiveIAMPolicyAssignmentListSchema>

export const ListIAMPolicyAssignmentsForUserResponseSchema = Type.Object(
  {
    ActiveAssignments: Type.Optional(
      Type.Intersect([
        ActiveIAMPolicyAssignmentListSchema,
        Type.Any({ description: 'The active assignments for this user.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListIAMPolicyAssignmentsForUserResponse' },
)

export type ListIAMPolicyAssignmentsForUserResponse = Static<
  typeof ListIAMPolicyAssignmentsForUserResponseSchema
>

export const IngestionsSchema = Type.Array(IngestionSchema, { ref: 'Ingestions' })

export type Ingestions = Static<typeof IngestionsSchema>

export const ListIngestionsResponseSchema = Type.Object(
  {
    Ingestions: Type.Optional(
      Type.Intersect([IngestionsSchema, Type.Any({ description: 'A list of the ingestions.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListIngestionsResponse' },
)

export type ListIngestionsResponse = Static<typeof ListIngestionsResponseSchema>

export const NamespacesSchema = Type.Array(NamespaceInfoV2Schema, { ref: 'Namespaces' })

export type Namespaces = Static<typeof NamespacesSchema>

export const ListNamespacesResponseSchema = Type.Object(
  {
    Namespaces: Type.Optional(
      Type.Intersect([
        NamespacesSchema,
        Type.Any({
          description:
            'The information about the namespaces in this Amazon Web Services account. The response includes the namespace ARN, name, Amazon Web Services Region, notification email address, creation status, and identity store.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique pagination token that can be used in a subsequent request. Receiving <code>NextToken</code> in your response inticates that there is more data that can be returned. To receive the data, make another <code>ListNamespaces</code> API call with the returned token to retrieve the next page of data. Each token is valid for 24 hours. If you try to make a <code>ListNamespaces</code> API call with an expired token, you will receive a <code>HTTP 400 InvalidNextTokenException</code> error.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListNamespacesResponse' },
)

export type ListNamespacesResponse = Static<typeof ListNamespacesResponseSchema>

export const RefreshSchedulesSchema = Type.Array(
  Type.Intersect([
    RefreshScheduleSchema,
    Type.Any({ description: 'A list of <code>RefreshSchedule</code> objects.' }),
  ]),
  { ref: 'RefreshSchedules' },
)

export type RefreshSchedules = Static<typeof RefreshSchedulesSchema>

export const ListRefreshSchedulesResponseSchema = Type.Object(
  {
    RefreshSchedules: Type.Optional(
      Type.Intersect([
        RefreshSchedulesSchema,
        Type.Any({ description: 'The list of refresh schedules for the dataset.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListRefreshSchedulesResponse' },
)

export type ListRefreshSchedulesResponse = Static<typeof ListRefreshSchedulesResponseSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TemplateAliasListSchema = Type.Array(TemplateAliasSchema, {
  ref: 'TemplateAliasList',
  maxItems: 100,
})

export type TemplateAliasList = Static<typeof TemplateAliasListSchema>

export const ListTemplateAliasesResponseSchema = Type.Object(
  {
    TemplateAliasList: Type.Optional(
      Type.Intersect([
        TemplateAliasListSchema,
        Type.Any({ description: "A structure containing the list of the template's aliases." }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTemplateAliasesResponse' },
)

export type ListTemplateAliasesResponse = Static<typeof ListTemplateAliasesResponseSchema>

export const TemplateVersionSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template version.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version number of the template version.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this template version was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The status of the template version.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({ description: 'The description of the template version.' }),
      ]),
    ),
  },
  { ref: 'TemplateVersionSummary', description: 'The template version.' },
)

export type TemplateVersionSummary = Static<typeof TemplateVersionSummarySchema>

export const TemplateVersionSummaryListSchema = Type.Array(TemplateVersionSummarySchema, {
  ref: 'TemplateVersionSummaryList',
  maxItems: 100,
})

export type TemplateVersionSummaryList = Static<typeof TemplateVersionSummaryListSchema>

export const ListTemplateVersionsResponseSchema = Type.Object(
  {
    TemplateVersionSummaryList: Type.Optional(
      Type.Intersect([
        TemplateVersionSummaryListSchema,
        Type.Any({
          description:
            'A structure containing a list of all the versions of the specified template.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListTemplateVersionsResponse' },
)

export type ListTemplateVersionsResponse = Static<typeof ListTemplateVersionsResponseSchema>

export const TemplateSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'A summary of a template.' })]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({
          description:
            'The ID of the template. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'A display name for the template.' }),
      ]),
    ),
    LatestVersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description: 'A structure containing a list of version numbers for the template summary.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this template was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this template was updated.' }),
      ]),
    ),
  },
  { ref: 'TemplateSummary', description: 'The template summary.' },
)

export type TemplateSummary = Static<typeof TemplateSummarySchema>

export const TemplateSummaryListSchema = Type.Array(TemplateSummarySchema, {
  ref: 'TemplateSummaryList',
  maxItems: 100,
})

export type TemplateSummaryList = Static<typeof TemplateSummaryListSchema>

export const ListTemplatesResponseSchema = Type.Object(
  {
    TemplateSummaryList: Type.Optional(
      Type.Intersect([
        TemplateSummaryListSchema,
        Type.Any({
          description: 'A structure containing information about the templates in the list.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListTemplatesResponse' },
)

export type ListTemplatesResponse = Static<typeof ListTemplatesResponseSchema>

export const ThemeAliasListSchema = Type.Array(ThemeAliasSchema, {
  ref: 'ThemeAliasList',
  maxItems: 100,
})

export type ThemeAliasList = Static<typeof ThemeAliasListSchema>

export const ListThemeAliasesResponseSchema = Type.Object(
  {
    ThemeAliasList: Type.Optional(
      Type.Intersect([
        ThemeAliasListSchema,
        Type.Any({ description: "A structure containing the list of the theme's aliases." }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThemeAliasesResponse' },
)

export type ListThemeAliasesResponse = Static<typeof ListThemeAliasesResponseSchema>

export const ThemeVersionSummarySchema = Type.Object(
  {
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version number of the theme version.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the theme version.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({ description: 'The description of the theme version.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this theme version was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The status of the theme version.' }),
      ]),
    ),
  },
  { ref: 'ThemeVersionSummary', description: 'The theme version.' },
)

export type ThemeVersionSummary = Static<typeof ThemeVersionSummarySchema>

export const ThemeVersionSummaryListSchema = Type.Array(ThemeVersionSummarySchema, {
  ref: 'ThemeVersionSummaryList',
  maxItems: 100,
})

export type ThemeVersionSummaryList = Static<typeof ThemeVersionSummaryListSchema>

export const ListThemeVersionsResponseSchema = Type.Object(
  {
    ThemeVersionSummaryList: Type.Optional(
      Type.Intersect([
        ThemeVersionSummaryListSchema,
        Type.Any({
          description: 'A structure containing a list of all the versions of the specified theme.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListThemeVersionsResponse' },
)

export type ListThemeVersionsResponse = Static<typeof ListThemeVersionsResponseSchema>

export const ThemeSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ThemeNameSchema,
        Type.Any({ description: 'the display name for the theme.' }),
      ]),
    ),
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({
          description:
            'The ID of the theme. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    LatestVersionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The latest version number for the theme. ' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this theme was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last date and time that this theme was updated.' }),
      ]),
    ),
  },
  { ref: 'ThemeSummary', description: 'The theme summary.' },
)

export type ThemeSummary = Static<typeof ThemeSummarySchema>

export const ThemeSummaryListSchema = Type.Array(ThemeSummarySchema, {
  ref: 'ThemeSummaryList',
  maxItems: 100,
})

export type ThemeSummaryList = Static<typeof ThemeSummaryListSchema>

export const ListThemesResponseSchema = Type.Object(
  {
    ThemeSummaryList: Type.Optional(
      Type.Intersect([
        ThemeSummaryListSchema,
        Type.Any({ description: 'Information about the themes in the list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'ListThemesResponse' },
)

export type ListThemesResponse = Static<typeof ListThemesResponseSchema>

export const ListUserGroupsResponseSchema = Type.Object(
  {
    GroupList: Type.Optional(
      Type.Intersect([
        GroupListSchema,
        Type.Any({ description: 'The list of groups the user is a member of.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListUserGroupsResponse' },
)

export type ListUserGroupsResponse = Static<typeof ListUserGroupsResponseSchema>

export const UserListSchema = Type.Array(UserSchema, { ref: 'UserList' })

export type UserList = Static<typeof UserListSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    UserList: Type.Optional(
      Type.Intersect([UserListSchema, Type.Any({ description: 'The list of users.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const PutDataSetRefreshPropertiesResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'PutDataSetRefreshPropertiesResponse' },
)

export type PutDataSetRefreshPropertiesResponse = Static<
  typeof PutDataSetRefreshPropertiesResponseSchema
>

export const RegisterUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: "The user's user name." })]),
    ),
    UserInvitationUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL the user visits to complete registration and provide a password. This is returned only for users with an identity type of <code>QUICKSIGHT</code>.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'RegisterUserResponse' },
)

export type RegisterUserResponse = Static<typeof RegisterUserResponseSchema>

export const RestoreAnalysisResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: "The Amazon Resource Name (ARN) of the analysis that you're restoring.",
        }),
      ]),
    ),
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: "The ID of the analysis that you're restoring. " }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'RestoreAnalysisResponse' },
)

export type RestoreAnalysisResponse = Static<typeof RestoreAnalysisResponseSchema>

export const SearchAnalysesResponseSchema = Type.Object(
  {
    AnalysisSummaryList: Type.Optional(
      Type.Intersect([
        AnalysisSummaryListSchema,
        Type.Any({ description: 'Metadata describing the analyses that you searched for.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'SearchAnalysesResponse' },
)

export type SearchAnalysesResponse = Static<typeof SearchAnalysesResponseSchema>

export const FilterOperatorSchema = Type.Union(
  [Type.Literal('StringEquals'), Type.Literal('StringLike')],
  { ref: 'FilterOperator' },
)

export type FilterOperator = Static<typeof FilterOperatorSchema>

export const AnalysisFilterAttributeSchema = Type.Union(
  [
    Type.Literal('QUICKSIGHT_USER'),
    Type.Literal('QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_SOLE_OWNER'),
    Type.Literal('ANALYSIS_NAME'),
  ],
  { ref: 'AnalysisFilterAttribute' },
)

export type AnalysisFilterAttribute = Static<typeof AnalysisFilterAttributeSchema>

export const AnalysisSearchFilterSchema = Type.Object(
  {
    Operator: Type.Optional(
      Type.Intersect([
        FilterOperatorSchema,
        Type.Any({
          description:
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"ANALYSIS_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>ANALYSIS_NAME</code>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AnalysisFilterAttributeSchema,
        Type.Any({
          description:
            '<p>The name of the value that you want to use as a filter, for example <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the analysis\' owners or viewers are returned. Implicit permissions from folders or groups are considered. </p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as the only owner of the analysis are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners or viewers of the analyses are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>ANALYSIS_NAME</code>: Any analyses whose names have a substring match to this value will be returned.</p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example <code>"Value"</code>. An example is <code>"arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnalysisSearchFilter',
    description: 'A filter that you apply when searching for one or more analyses.',
  },
)

export type AnalysisSearchFilter = Static<typeof AnalysisSearchFilterSchema>

export const SearchDashboardsResponseSchema = Type.Object(
  {
    DashboardSummaryList: Type.Optional(
      Type.Intersect([
        DashboardSummaryListSchema,
        Type.Any({
          description:
            'The list of dashboards owned by the user specified in <code>Filters</code> in your request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'SearchDashboardsResponse' },
)

export type SearchDashboardsResponse = Static<typeof SearchDashboardsResponseSchema>

export const DashboardFilterAttributeSchema = Type.Union(
  [
    Type.Literal('QUICKSIGHT_USER'),
    Type.Literal('QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_SOLE_OWNER'),
    Type.Literal('DASHBOARD_NAME'),
  ],
  { ref: 'DashboardFilterAttribute' },
)

export type DashboardFilterAttribute = Static<typeof DashboardFilterAttributeSchema>

export const DashboardSearchFilterSchema = Type.Object(
  {
    Operator: Type.Intersect([
      FilterOperatorSchema,
      Type.Any({
        description:
          '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"DASHBOARD_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DASHBOARD_NAME</code>.</p>',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        DashboardFilterAttributeSchema,
        Type.Any({
          description:
            '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the dashboards\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as the only owner of the dashboard are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners or viewers of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DASHBOARD_NAME</code>: Any dashboards whose names have a substring match to this value will be returned.</p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DashboardSearchFilter',
    description: 'A filter that you apply when searching for dashboards. ',
  },
)

export type DashboardSearchFilter = Static<typeof DashboardSearchFilterSchema>

export const SearchDataSetsResponseSchema = Type.Object(
  {
    DataSetSummaries: Type.Optional(
      Type.Intersect([
        DataSetSummaryListSchema,
        Type.Any({
          description:
            'A <code>DataSetSummaries</code> object that returns a summary of a dataset.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'SearchDataSetsResponse' },
)

export type SearchDataSetsResponse = Static<typeof SearchDataSetsResponseSchema>

export const DataSetFilterAttributeSchema = Type.Union(
  [
    Type.Literal('QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_SOLE_OWNER'),
    Type.Literal('DATASET_NAME'),
  ],
  { ref: 'DataSetFilterAttribute' },
)

export type DataSetFilterAttribute = Static<typeof DataSetFilterAttributeSchema>

export const DataSetSearchFilterSchema = Type.Object(
  {
    Operator: Type.Intersect([
      FilterOperatorSchema,
      Type.Any({
        description:
          '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose datasets you want to search in the <code>"Value"</code> field. For example, <code>"Name":"QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east- 1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the datasets you are searching for. For example, <code>"Name":"DATASET_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASET_NAME</code>.</p>',
      }),
    ]),
    Name: Type.Intersect([
      DataSetFilterAttributeSchema,
      Type.Any({
        description:
          '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the dataset owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners of the dataset are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as the only owner of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners if the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners or viewers of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASET_NAME</code>: Any datasets whose names have a substring match to this value will be returned.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value of the named item, in this case <code>QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
      }),
    ]),
  },
  {
    ref: 'DataSetSearchFilter',
    description: 'A filter that you apply when searching for datasets.',
  },
)

export type DataSetSearchFilter = Static<typeof DataSetSearchFilterSchema>

export const DataSourceSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The arn of the datasource.' })]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The unique ID of the data source.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the data source.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({ description: 'The type of the data source.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the data source was created. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time the data source was last updated. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceSummary',
    description: 'A <code>DataSourceSummary</code> object that returns a summary of a data source.',
  },
)

export type DataSourceSummary = Static<typeof DataSourceSummarySchema>

export const DataSourceSummaryListSchema = Type.Array(DataSourceSummarySchema, {
  ref: 'DataSourceSummaryList',
})

export type DataSourceSummaryList = Static<typeof DataSourceSummaryListSchema>

export const SearchDataSourcesResponseSchema = Type.Object(
  {
    DataSourceSummaries: Type.Optional(
      Type.Intersect([
        DataSourceSummaryListSchema,
        Type.Any({
          description:
            'A <code>DataSourceSummaries</code> object that returns a summary of a data source.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'SearchDataSourcesResponse' },
)

export type SearchDataSourcesResponse = Static<typeof SearchDataSourcesResponseSchema>

export const DataSourceFilterAttributeSchema = Type.Union(
  [
    Type.Literal('DIRECT_QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_SOLE_OWNER'),
    Type.Literal('DATASOURCE_NAME'),
  ],
  { ref: 'DataSourceFilterAttribute' },
)

export type DataSourceFilterAttribute = Static<typeof DataSourceFilterAttributeSchema>

export const DataSourceSearchFilterSchema = Type.Object(
  {
    Operator: Type.Intersect([
      FilterOperatorSchema,
      Type.Any({
        description:
          '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose data sources you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the data sources you are searching for. For example, <code>"Name":"DATASOURCE_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASOURCE_NAME</code>.</p>',
      }),
    ]),
    Name: Type.Intersect([
      DataSourceFilterAttributeSchema,
      Type.Any({
        description:
          '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "DIRECT_QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners or viewers of the data sources are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners if the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as the only owner of the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASOURCE_NAME</code>: Any data sources whose names have a substring match to the provided value are returned.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value of the named item, for example <code>DIRECT_QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
      }),
    ]),
  },
  {
    ref: 'DataSourceSearchFilter',
    description: 'A filter that you apply when searching for data sources.',
  },
)

export type DataSourceSearchFilter = Static<typeof DataSourceSearchFilterSchema>

export const SearchFoldersResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    FolderSummaryList: Type.Optional(
      Type.Intersect([
        FolderSummaryListSchema,
        Type.Any({
          description:
            'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'SearchFoldersResponse' },
)

export type SearchFoldersResponse = Static<typeof SearchFoldersResponseSchema>

export const FolderFilterAttributeSchema = Type.Union(
  [
    Type.Literal('PARENT_FOLDER_ARN'),
    Type.Literal('DIRECT_QUICKSIGHT_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_SOLE_OWNER'),
    Type.Literal('DIRECT_QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('QUICKSIGHT_OWNER'),
    Type.Literal('QUICKSIGHT_VIEWER_OR_OWNER'),
    Type.Literal('FOLDER_NAME'),
  ],
  { ref: 'FolderFilterAttribute' },
)

export type FolderFilterAttribute = Static<typeof FolderFilterAttributeSchema>

export const FolderSearchFilterSchema = Type.Object(
  {
    Operator: Type.Optional(
      Type.Intersect([
        FilterOperatorSchema,
        Type.Any({
          description:
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"FOLDER_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>FOLDER_NAME</code>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        FolderFilterAttributeSchema,
        Type.Any({
          description:
            '<p>The name of a value that you want to use in the filter. For example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the folder\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as the only owner of the folder are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners or viewers of the folders are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>FOLDER_NAME</code>: Any folders whose names have a substring match to this value will be returned.</p> </li> <li> <p> <code>PARENT_FOLDER_ARN</code>: Provide an ARN of a folder, and any folders that are directly under that parent folder are returned. If you choose to use this option and leave the value blank, all root-level folders in the account are returned. </p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the named item (in this example, <code>PARENT_FOLDER_ARN</code>), that you want to use as a filter. For example, <code>"Value": "arn:aws:quicksight:us-east-1:1:folder/folderId"</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FolderSearchFilter',
    description: 'A filter to use to search an Amazon QuickSight folder.',
  },
)

export type FolderSearchFilter = Static<typeof FolderSearchFilterSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const SearchGroupsResponseSchema = Type.Object(
  {
    GroupList: Type.Optional(
      Type.Intersect([
        GroupListSchema,
        Type.Any({
          description:
            'A list of groups in a specified namespace that match the filters you set in your <code>SearchGroups</code> request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'SearchGroupsResponse' },
)

export type SearchGroupsResponse = Static<typeof SearchGroupsResponseSchema>

export const GroupFilterOperatorSchema = Type.Literal('StartsWith', { ref: 'GroupFilterOperator' })

export type GroupFilterOperator = Static<typeof GroupFilterOperatorSchema>

export const GroupFilterAttributeSchema = Type.Literal('GROUP_NAME', {
  ref: 'GroupFilterAttribute',
})

export type GroupFilterAttribute = Static<typeof GroupFilterAttributeSchema>

export const GroupSearchFilterSchema = Type.Object(
  {
    Operator: Type.Intersect([
      GroupFilterOperatorSchema,
      Type.Any({
        description:
          'The comparison operator that you want to use as a filter, for example <code>"Operator": "StartsWith"</code>. Currently, the only supported operator is <code>StartsWith</code>.',
      }),
    ]),
    Name: Type.Intersect([
      GroupFilterAttributeSchema,
      Type.Any({
        description:
          'The name of the value that you want to use as a filter, for example <code>"Name": "GROUP_NAME"</code>. Currently, the only supported name is <code>GROUP_NAME</code>.',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value of the named item, in this case <code>GROUP_NAME</code>, that you want to use as a filter.',
      }),
    ]),
  },
  {
    ref: 'GroupSearchFilter',
    description: 'A <code>GroupSearchFilter</code> object that you want to apply to your search.',
  },
)

export type GroupSearchFilter = Static<typeof GroupSearchFilterSchema>

export const TagResourceResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'TagResourceResponse' },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UntagResourceResponse' },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateAccountCustomizationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the updated customization for this Amazon Web Services account.',
        }),
      ]),
    ),
    AwsAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'The ID for the Amazon Web Services account that you want to update Amazon QuickSight customizations for.',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description: "The namespace associated with the customization that you're updating.",
        }),
      ]),
    ),
    AccountCustomization: Type.Optional(
      Type.Intersect([
        AccountCustomizationSchema,
        Type.Any({
          description:
            "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateAccountCustomizationResponse' },
)

export type UpdateAccountCustomizationResponse = Static<
  typeof UpdateAccountCustomizationResponseSchema
>

export const UpdateAccountSettingsResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateAccountSettingsResponse' },
)

export type UpdateAccountSettingsResponse = Static<typeof UpdateAccountSettingsResponseSchema>

export const UpdateAnalysisResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: "The ARN of the analysis that you're updating." }),
      ]),
    ),
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the analysis.' }),
      ]),
    ),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description: 'The update status of the last update that was made to the analysis.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateAnalysisResponse' },
)

export type UpdateAnalysisResponse = Static<typeof UpdateAnalysisResponseSchema>

export const UpdateAnalysisPermissionsResponseSchema = Type.Object(
  {
    AnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the analysis that you updated.',
        }),
      ]),
    ),
    AnalysisId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the analysis that you updated permissions for.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description:
            'A structure that describes the principals and the resource-level permissions on an analysis.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateAnalysisPermissionsResponse' },
)

export type UpdateAnalysisPermissionsResponse = Static<
  typeof UpdateAnalysisPermissionsResponseSchema
>

export const UpdateDashboardResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    VersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the dashboard, including the version number.' }),
      ]),
    ),
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the dashboard.' }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The creation status of the request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateDashboardResponse' },
)

export type UpdateDashboardResponse = Static<typeof UpdateDashboardResponseSchema>

export const UpdateDashboardPermissionsResponseSchema = Type.Object(
  {
    DashboardArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      ]),
    ),
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the dashboard.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'Information about the permissions on the dashboard.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    LinkSharingConfiguration: Type.Optional(
      Type.Intersect([
        LinkSharingConfigurationSchema,
        Type.Any({
          description:
            'Updates the permissions of a shared link to an Amazon QuickSight dashboard.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDashboardPermissionsResponse' },
)

export type UpdateDashboardPermissionsResponse = Static<
  typeof UpdateDashboardPermissionsResponseSchema
>

export const UpdateDashboardPublishedVersionResponseSchema = Type.Object(
  {
    DashboardId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the dashboard.' }),
      ]),
    ),
    DashboardArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateDashboardPublishedVersionResponse' },
)

export type UpdateDashboardPublishedVersionResponse = Static<
  typeof UpdateDashboardPublishedVersionResponseSchema
>

export const UpdateDataSetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    IngestionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
      ]),
    ),
    IngestionId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataSetResponse' },
)

export type UpdateDataSetResponse = Static<typeof UpdateDataSetResponseSchema>

export const UpdateDataSetPermissionsResponseSchema = Type.Object(
  {
    DataSetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataSetPermissionsResponse' },
)

export type UpdateDataSetPermissionsResponse = Static<typeof UpdateDataSetPermissionsResponseSchema>

export const UpdateDataSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: "The update status of the data source's last update." }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourceResponse' },
)

export type UpdateDataSourceResponse = Static<typeof UpdateDataSourceResponseSchema>

export const UpdateDataSourcePermissionsResponseSchema = Type.Object(
  {
    DataSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourcePermissionsResponse' },
)

export type UpdateDataSourcePermissionsResponse = Static<
  typeof UpdateDataSourcePermissionsResponseSchema
>

export const UpdateFolderResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateFolderResponse' },
)

export type UpdateFolderResponse = Static<typeof UpdateFolderResponseSchema>

export const UpdateFolderPermissionsResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
      ]),
    ),
    FolderId: Type.Optional(
      Type.Intersect([
        RestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID of the folder.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'Information about the permissions for the folder.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateFolderPermissionsResponse' },
)

export type UpdateFolderPermissionsResponse = Static<typeof UpdateFolderPermissionsResponseSchema>

export const UpdateGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([GroupSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateGroupResponse' },
)

export type UpdateGroupResponse = Static<typeof UpdateGroupResponseSchema>

export const UpdateIAMPolicyAssignmentResponseSchema = Type.Object(
  {
    AssignmentName: Type.Optional(
      Type.Intersect([
        IAMPolicyAssignmentNameSchema,
        Type.Any({ description: 'The name of the assignment or rule.' }),
      ]),
    ),
    AssignmentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the assignment.' })]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the IAM policy applied to the Amazon QuickSight users and groups specified in this assignment.',
        }),
      ]),
    ),
    Identities: Type.Optional(
      Type.Intersect([
        IdentityMapSchema,
        Type.Any({
          description:
            'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
        }),
      ]),
    ),
    AssignmentStatus: Type.Optional(
      Type.Intersect([
        AssignmentStatusSchema,
        Type.Any({
          description:
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateIAMPolicyAssignmentResponse' },
)

export type UpdateIAMPolicyAssignmentResponse = Static<
  typeof UpdateIAMPolicyAssignmentResponseSchema
>

export const UpdateIpRestrictionResponseSchema = Type.Object(
  {
    AwsAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that contains the IP rules.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request. ' }),
      ]),
    ),
  },
  { ref: 'UpdateIpRestrictionResponse' },
)

export type UpdateIpRestrictionResponse = Static<typeof UpdateIpRestrictionResponseSchema>

export const UpdatePublicSharingSettingsResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdatePublicSharingSettingsResponse' },
)

export type UpdatePublicSharingSettingsResponse = Static<
  typeof UpdatePublicSharingSettingsResponseSchema
>

export const UpdateRefreshScheduleResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    ScheduleId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the refresh schedule.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
      ]),
    ),
  },
  { ref: 'UpdateRefreshScheduleResponse' },
)

export type UpdateRefreshScheduleResponse = Static<typeof UpdateRefreshScheduleResponseSchema>

export const UpdateTemplateResponseSchema = Type.Object(
  {
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the template.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the template.' }),
      ]),
    ),
    VersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the template, including the version information of the first version.',
        }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The creation status of the template.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateTemplateResponse' },
)

export type UpdateTemplateResponse = Static<typeof UpdateTemplateResponseSchema>

export const UpdateTemplateAliasResponseSchema = Type.Object(
  {
    TemplateAlias: Type.Optional(
      Type.Intersect([TemplateAliasSchema, Type.Any({ description: 'The template alias.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateTemplateAliasResponse' },
)

export type UpdateTemplateAliasResponse = Static<typeof UpdateTemplateAliasResponseSchema>

export const UpdateTemplatePermissionsResponseSchema = Type.Object(
  {
    TemplateId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the template.' }),
      ]),
    ),
    TemplateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions to be set on the template.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateTemplatePermissionsResponse' },
)

export type UpdateTemplatePermissionsResponse = Static<
  typeof UpdateTemplatePermissionsResponseSchema
>

export const UpdateThemeResponseSchema = Type.Object(
  {
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the theme.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the theme.' }),
      ]),
    ),
    VersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for the new version of the theme.',
        }),
      ]),
    ),
    CreationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The creation status of the theme.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateThemeResponse' },
)

export type UpdateThemeResponse = Static<typeof UpdateThemeResponseSchema>

export const UpdateThemeAliasResponseSchema = Type.Object(
  {
    ThemeAlias: Type.Optional(
      Type.Intersect([
        ThemeAliasSchema,
        Type.Any({ description: 'Information about the theme alias.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateThemeAliasResponse' },
)

export type UpdateThemeAliasResponse = Static<typeof UpdateThemeAliasResponseSchema>

export const UpdateThemePermissionsResponseSchema = Type.Object(
  {
    ThemeId: Type.Optional(
      Type.Intersect([
        ShortRestrictiveResourceIdSchema,
        Type.Any({ description: 'The ID for the theme.' }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the theme.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'The resulting list of resource permissions for the theme.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateThemePermissionsResponse' },
)

export type UpdateThemePermissionsResponse = Static<typeof UpdateThemePermissionsResponseSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The Amazon QuickSight user.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services request ID for this operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateUserResponse' },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const AdditionalDashboardIdListSchema = Type.Array(ShortRestrictiveResourceIdSchema, {
  ref: 'AdditionalDashboardIdList',
  minItems: 1,
  maxItems: 20,
})

export type AdditionalDashboardIdList = Static<typeof AdditionalDashboardIdListSchema>

export const AnalysisSearchFilterListSchema = Type.Array(AnalysisSearchFilterSchema, {
  ref: 'AnalysisSearchFilterList',
  minItems: 1,
  maxItems: 1,
})

export type AnalysisSearchFilterList = Static<typeof AnalysisSearchFilterListSchema>

export const AnalysisSourceEntitySchema = Type.Object(
  {
    SourceTemplate: Type.Optional(
      Type.Intersect([
        AnalysisSourceTemplateSchema,
        Type.Any({ description: 'The source template for the source entity of the analysis.' }),
      ]),
    ),
  },
  { ref: 'AnalysisSourceEntity', description: 'The source entity of an analysis.' },
)

export type AnalysisSourceEntity = Static<typeof AnalysisSourceEntitySchema>

export const AnonymousUserEmbeddingExperienceConfigurationSchema = Type.Object(
  {
    Dashboard: Type.Optional(
      Type.Intersect([
        AnonymousUserDashboardEmbeddingConfigurationSchema,
        Type.Any({
          description:
            'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
        }),
      ]),
    ),
    DashboardVisual: Type.Optional(
      Type.Intersect([
        AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
        Type.Any({
          description: 'The type of embedding experience. In this case, Amazon QuickSight visuals.',
        }),
      ]),
    ),
    QSearchBar: Type.Optional(
      Type.Intersect([
        AnonymousUserQSearchBarEmbeddingConfigurationSchema,
        Type.Any({
          description: 'The Q search bar that you want to use for anonymous user embedding.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnonymousUserEmbeddingExperienceConfiguration',
    description:
      'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
  },
)

export type AnonymousUserEmbeddingExperienceConfiguration = Static<
  typeof AnonymousUserEmbeddingExperienceConfigurationSchema
>

export const ArnListSchema = Type.Array(ArnSchema, { ref: 'ArnList' })

export type ArnList = Static<typeof ArnListSchema>

export const AuthenticationMethodOptionSchema = Type.Union(
  [Type.Literal('IAM_AND_QUICKSIGHT'), Type.Literal('IAM_ONLY'), Type.Literal('ACTIVE_DIRECTORY')],
  { ref: 'AuthenticationMethodOption' },
)

export type AuthenticationMethodOption = Static<typeof AuthenticationMethodOptionSchema>

export const AwsAndAccountIdSchema = Type.String({
  ref: 'AwsAndAccountId',
  pattern: '^(aws|[0-9]{12})$',
})

export type AwsAndAccountId = Static<typeof AwsAndAccountIdSchema>

export const CIDRSchema = Type.String({
  ref: 'CIDR',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[1-9]))$',
})

export type CIDR = Static<typeof CIDRSchema>

export const CancelIngestionRequestSchema = Type.Object({}, { ref: 'CancelIngestionRequest' })

export type CancelIngestionRequest = Static<typeof CancelIngestionRequestSchema>

export const CreateAccountCustomizationRequestSchema = Type.Object(
  {
    AccountCustomization: Type.Intersect([
      AccountCustomizationSchema,
      Type.Any({
        description:
          '<p>The Amazon QuickSight customizations you\'re adding in the current Amazon Web Services Region. You can add these to an Amazon Web Services account and a QuickSight namespace. </p> <p>For example, you can add a default theme by setting <code>AccountCustomization</code> to the midnight theme: <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight::aws:theme/MIDNIGHT" }</code>. Or, you can add a custom theme by specifying <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight:us-west-2:111122223333:theme/bdb844d0-0fe9-4d9d-b520-0fe602d93639" }</code>. </p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of the tags that you want to attach to this resource.' }),
      ]),
    ),
  },
  { ref: 'CreateAccountCustomizationRequest' },
)

export type CreateAccountCustomizationRequest = Static<
  typeof CreateAccountCustomizationRequestSchema
>

export const GroupsListSchema = Type.Array(StringSchema, { ref: 'GroupsList' })

export type GroupsList = Static<typeof GroupsListSchema>

export const CreateAccountSubscriptionRequestSchema = Type.Object(
  {
    Edition: Type.Intersect([
      EditionSchema,
      Type.Any({
        description:
          '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
      }),
    ]),
    AuthenticationMethod: Type.Intersect([
      AuthenticationMethodOptionSchema,
      Type.Any({
        description:
          '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
      }),
    ]),
    AccountName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
      }),
    ]),
    NotificationEmail: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
      }),
    ]),
    ActiveDirectoryName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
        }),
      ]),
    ),
    Realm: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
        }),
      ]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
        }),
      ]),
    ),
    AdminGroup: Type.Optional(
      Type.Intersect([
        GroupsListSchema,
        Type.Any({
          description:
            'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
        }),
      ]),
    ),
    AuthorGroup: Type.Optional(
      Type.Intersect([
        GroupsListSchema,
        Type.Any({
          description:
            'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
        }),
      ]),
    ),
    ReaderGroup: Type.Optional(
      Type.Intersect([
        GroupsListSchema,
        Type.Any({
          description:
            'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
        }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
      ]),
    ),
    ContactNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccountSubscriptionRequest' },
)

export type CreateAccountSubscriptionRequest = Static<typeof CreateAccountSubscriptionRequestSchema>

export const ParametersSchema = Type.Object(
  {
    StringParameters: Type.Optional(
      Type.Intersect([
        StringParameterListSchema,
        Type.Any({ description: 'The parameters that have a data type of string.' }),
      ]),
    ),
    IntegerParameters: Type.Optional(
      Type.Intersect([
        IntegerParameterListSchema,
        Type.Any({ description: 'The parameters that have a data type of integer.' }),
      ]),
    ),
    DecimalParameters: Type.Optional(
      Type.Intersect([
        DecimalParameterListSchema,
        Type.Any({ description: 'The parameters that have a data type of decimal.' }),
      ]),
    ),
    DateTimeParameters: Type.Optional(
      Type.Intersect([
        DateTimeParameterListSchema,
        Type.Any({ description: 'The parameters that have a data type of date-time.' }),
      ]),
    ),
  },
  {
    ref: 'Parameters',
    description: "A list of Amazon QuickSight parameters and the list's override values.",
  },
)

export type Parameters = Static<typeof ParametersSchema>

export const CreateAnalysisRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      AnalysisNameSchema,
      Type.Any({
        description:
          "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description:
            '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
        }),
      ]),
    ),
    SourceEntity: Type.Optional(
      Type.Intersect([
        AnalysisSourceEntitySchema,
        Type.Any({
          description:
            "<p>A source entity to use for the analysis that you're creating. This metadata structure contains details that describe a source template and one or more datasets.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
        }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        AnalysisDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAnalysisRequest' },
)

export type CreateAnalysisRequest = Static<typeof CreateAnalysisRequestSchema>

export const DashboardSourceEntitySchema = Type.Object(
  {
    SourceTemplate: Type.Optional(
      Type.Intersect([
        DashboardSourceTemplateSchema,
        Type.Any({ description: 'Source template.' }),
      ]),
    ),
  },
  { ref: 'DashboardSourceEntity', description: 'Dashboard source entity.' },
)

export type DashboardSourceEntity = Static<typeof DashboardSourceEntitySchema>

export const CreateDashboardRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DashboardNameSchema,
      Type.Any({ description: 'The display name of the dashboard.' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'The parameters for the creation of the dashboard, which you want to use to override the default settings. A dashboard can have any type of parameters, and some parameters might accept multiple values. ',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description:
            '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
        }),
      ]),
    ),
    SourceEntity: Type.Optional(
      Type.Intersect([
        DashboardSourceEntitySchema,
        Type.Any({
          description:
            '<p>The entity that you are using as a source when you create the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only create a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to create a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code>ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
        }),
      ]),
    ),
    VersionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description: 'A description for the first version of the dashboard being created.',
        }),
      ]),
    ),
    DashboardPublishOptions: Type.Optional(
      Type.Intersect([
        DashboardPublishOptionsSchema,
        Type.Any({
          description:
            "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        DashboardVersionDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDashboardRequest' },
)

export type CreateDashboardRequest = Static<typeof CreateDashboardRequestSchema>

export const CreateDataSetRequestSchema = Type.Object(
  {
    DataSetId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
      }),
    ]),
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The display name for the dataset.' }),
    ]),
    PhysicalTableMap: Type.Intersect([
      PhysicalTableMapSchema,
      Type.Any({
        description:
          'Declares the physical tables that are available in the underlying data sources.',
      }),
    ]),
    LogicalTableMap: Type.Optional(
      Type.Intersect([
        LogicalTableMapSchema,
        Type.Any({
          description:
            'Configures the combination and transformation of the data from the physical tables.',
        }),
      ]),
    ),
    ImportMode: Type.Intersect([
      DataSetImportModeSchema,
      Type.Any({ description: 'Indicates whether you want to import the data into SPICE.' }),
    ]),
    ColumnGroups: Type.Optional(
      Type.Intersect([
        ColumnGroupListSchema,
        Type.Any({
          description:
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        }),
      ]),
    ),
    FieldFolders: Type.Optional(
      Type.Intersect([
        FieldFolderMapSchema,
        Type.Any({
          description: 'The folder that contains fields and nested subfolders for your dataset.',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions on the dataset.' }),
      ]),
    ),
    RowLevelPermissionDataSet: Type.Optional(
      Type.Intersect([
        RowLevelPermissionDataSetSchema,
        Type.Any({
          description: 'The row-level security configuration for the data that you want to create.',
        }),
      ]),
    ),
    RowLevelPermissionTagConfiguration: Type.Optional(
      Type.Intersect([
        RowLevelPermissionTagConfigurationSchema,
        Type.Any({
          description:
            'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
        }),
      ]),
    ),
    ColumnLevelPermissionRules: Type.Optional(
      Type.Intersect([
        ColumnLevelPermissionRuleListSchema,
        Type.Any({
          description:
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
        }),
      ]),
    ),
    DataSetUsageConfiguration: Type.Optional(DataSetUsageConfigurationSchema),
  },
  { ref: 'CreateDataSetRequest' },
)

export type CreateDataSetRequest = Static<typeof CreateDataSetRequestSchema>

export const DataSourceCredentialsSchema = Type.Object(
  {
    CredentialPair: Type.Optional(
      Type.Intersect([
        CredentialPairSchema,
        Type.Any({
          description:
            'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
        }),
      ]),
    ),
    CopySourceArn: Type.Optional(
      Type.Intersect([
        CopySourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
        }),
      ]),
    ),
    SecretArn: Type.Optional(
      Type.Intersect([
        SecretArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceCredentials',
    description:
      'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  },
)

export type DataSourceCredentials = Static<typeof DataSourceCredentialsSchema>

export const CreateDataSourceRequestSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
      }),
    ]),
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'A display name for the data source.' }),
    ]),
    Type: Type.Intersect([
      DataSourceTypeSchema,
      Type.Any({
        description:
          '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
      }),
    ]),
    DataSourceParameters: Type.Optional(
      Type.Intersect([
        DataSourceParametersSchema,
        Type.Any({
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying source.',
        }),
      ]),
    ),
    Credentials: Type.Optional(
      Type.Intersect([
        DataSourceCredentialsSchema,
        Type.Any({
          description:
            'The credentials Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions on the data source.' }),
      ]),
    ),
    VpcConnectionProperties: Type.Optional(
      Type.Intersect([
        VpcConnectionPropertiesSchema,
        Type.Any({
          description:
            'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        }),
      ]),
    ),
    SslProperties: Type.Optional(
      Type.Intersect([
        SslPropertiesSchema,
        Type.Any({
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceRequest' },
)

export type CreateDataSourceRequest = Static<typeof CreateDataSourceRequestSchema>

export const CreateFolderMembershipRequestSchema = Type.Object(
  {},
  { ref: 'CreateFolderMembershipRequest' },
)

export type CreateFolderMembershipRequest = Static<typeof CreateFolderMembershipRequestSchema>

export const CreateFolderRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([FolderNameSchema, Type.Any({ description: 'The name of the folder.' })]),
    ),
    FolderType: Type.Optional(
      Type.Intersect([
        FolderTypeSchema,
        Type.Any({
          description:
            'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
        }),
      ]),
    ),
    ParentFolderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description:
            '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'Tags for the folder.' })]),
    ),
  },
  { ref: 'CreateFolderRequest' },
)

export type CreateFolderRequest = Static<typeof CreateFolderRequestSchema>

export const CreateGroupMembershipRequestSchema = Type.Object(
  {},
  { ref: 'CreateGroupMembershipRequest' },
)

export type CreateGroupMembershipRequest = Static<typeof CreateGroupMembershipRequestSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameSchema,
      Type.Any({ description: 'A name for the group that you want to create.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        GroupDescriptionSchema,
        Type.Any({ description: 'A description for the group that you want to create.' }),
      ]),
    ),
  },
  { ref: 'CreateGroupRequest', description: 'The request object for this operation. ' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const CreateIAMPolicyAssignmentRequestSchema = Type.Object(
  {
    AssignmentName: Type.Intersect([
      IAMPolicyAssignmentNameSchema,
      Type.Any({
        description:
          'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
      }),
    ]),
    AssignmentStatus: Type.Intersect([
      AssignmentStatusSchema,
      Type.Any({
        description:
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
      }),
    ]),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        }),
      ]),
    ),
    Identities: Type.Optional(
      Type.Intersect([
        IdentityMapSchema,
        Type.Any({
          description:
            'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIAMPolicyAssignmentRequest' },
)

export type CreateIAMPolicyAssignmentRequest = Static<typeof CreateIAMPolicyAssignmentRequestSchema>

export const CreateIngestionRequestSchema = Type.Object(
  {
    IngestionType: Type.Optional(
      Type.Intersect([
        IngestionTypeSchema,
        Type.Any({ description: 'The type of ingestion that you want to create.' }),
      ]),
    ),
  },
  { ref: 'CreateIngestionRequest' },
)

export type CreateIngestionRequest = Static<typeof CreateIngestionRequestSchema>

export const CreateNamespaceRequestSchema = Type.Object(
  {
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({ description: 'The name that you want to use to describe the new namespace.' }),
    ]),
    IdentityStore: Type.Intersect([
      IdentityStoreSchema,
      Type.Any({
        description:
          'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "The tags that you want to associate with the namespace that you're creating.",
        }),
      ]),
    ),
  },
  { ref: 'CreateNamespaceRequest' },
)

export type CreateNamespaceRequest = Static<typeof CreateNamespaceRequestSchema>

export const CreateRefreshScheduleRequestSchema = Type.Object(
  {
    Schedule: Type.Intersect([
      RefreshScheduleSchema,
      Type.Any({ description: 'The refresh schedule.' }),
    ]),
  },
  { ref: 'CreateRefreshScheduleRequest' },
)

export type CreateRefreshScheduleRequest = Static<typeof CreateRefreshScheduleRequestSchema>

export const CreateTemplateAliasRequestSchema = Type.Object(
  {
    TemplateVersionNumber: Type.Intersect([
      VersionNumberSchema,
      Type.Any({ description: 'The version number of the template.' }),
    ]),
  },
  { ref: 'CreateTemplateAliasRequest' },
)

export type CreateTemplateAliasRequest = Static<typeof CreateTemplateAliasRequestSchema>

export const TemplateSourceEntitySchema = Type.Object(
  {
    SourceAnalysis: Type.Optional(
      Type.Intersect([
        TemplateSourceAnalysisSchema,
        Type.Any({ description: 'The source analysis, if it is based on an analysis.' }),
      ]),
    ),
    SourceTemplate: Type.Optional(
      Type.Intersect([
        TemplateSourceTemplateSchema,
        Type.Any({ description: 'The source template, if it is based on an template.' }),
      ]),
    ),
  },
  { ref: 'TemplateSourceEntity', description: 'The source entity of the template.' },
)

export type TemplateSourceEntity = Static<typeof TemplateSourceEntitySchema>

export const CreateTemplateRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'A display name for the template.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions to be set on the template. ' }),
      ]),
    ),
    SourceEntity: Type.Optional(
      Type.Intersect([
        TemplateSourceEntitySchema,
        Type.Any({
          description:
            "<p>The entity that you are using as a source when you create the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        }),
      ]),
    ),
    VersionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description:
            'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
        }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        TemplateVersionDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateTemplateRequest' },
)

export type CreateTemplateRequest = Static<typeof CreateTemplateRequestSchema>

export const CreateThemeAliasRequestSchema = Type.Object(
  {
    ThemeVersionNumber: Type.Intersect([
      VersionNumberSchema,
      Type.Any({ description: 'The version number of the theme.' }),
    ]),
  },
  { ref: 'CreateThemeAliasRequest' },
)

export type CreateThemeAliasRequest = Static<typeof CreateThemeAliasRequestSchema>

export const CreateThemeRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ThemeNameSchema,
      Type.Any({ description: 'A display name for the theme.' }),
    ]),
    BaseThemeId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
      }),
    ]),
    VersionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description:
            "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
        }),
      ]),
    ),
    Configuration: Type.Intersect([
      ThemeConfigurationSchema,
      Type.Any({
        description: 'The theme configuration, which contains the theme display properties.',
      }),
    ]),
    Permissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description: 'A valid grouping of resource permissions to apply to the new theme. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateThemeRequest' },
)

export type CreateThemeRequest = Static<typeof CreateThemeRequestSchema>

export const DashboardSearchFilterListSchema = Type.Array(DashboardSearchFilterSchema, {
  ref: 'DashboardSearchFilterList',
  minItems: 1,
  maxItems: 1,
})

export type DashboardSearchFilterList = Static<typeof DashboardSearchFilterListSchema>

export const DataSetSearchFilterListSchema = Type.Array(DataSetSearchFilterSchema, {
  ref: 'DataSetSearchFilterList',
  minItems: 1,
  maxItems: 1,
})

export type DataSetSearchFilterList = Static<typeof DataSetSearchFilterListSchema>

export const DataSourceSearchFilterListSchema = Type.Array(DataSourceSearchFilterSchema, {
  ref: 'DataSourceSearchFilterList',
  minItems: 1,
  maxItems: 1,
})

export type DataSourceSearchFilterList = Static<typeof DataSourceSearchFilterListSchema>

export const DeleteAccountCustomizationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccountCustomizationRequest' },
)

export type DeleteAccountCustomizationRequest = Static<
  typeof DeleteAccountCustomizationRequestSchema
>

export const DeleteAccountSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccountSubscriptionRequest' },
)

export type DeleteAccountSubscriptionRequest = Static<typeof DeleteAccountSubscriptionRequestSchema>

export const RecoveryWindowInDaysSchema = Type.Integer({
  ref: 'RecoveryWindowInDays',
  minimum: 7,
  maximum: 30,
})

export type RecoveryWindowInDays = Static<typeof RecoveryWindowInDaysSchema>

export const DeleteAnalysisRequestSchema = Type.Object({}, { ref: 'DeleteAnalysisRequest' })

export type DeleteAnalysisRequest = Static<typeof DeleteAnalysisRequestSchema>

export const DeleteDashboardRequestSchema = Type.Object({}, { ref: 'DeleteDashboardRequest' })

export type DeleteDashboardRequest = Static<typeof DeleteDashboardRequestSchema>

export const DeleteDataSetRefreshPropertiesRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDataSetRefreshPropertiesRequest' },
)

export type DeleteDataSetRefreshPropertiesRequest = Static<
  typeof DeleteDataSetRefreshPropertiesRequestSchema
>

export const DeleteDataSetRequestSchema = Type.Object({}, { ref: 'DeleteDataSetRequest' })

export type DeleteDataSetRequest = Static<typeof DeleteDataSetRequestSchema>

export const DeleteDataSourceRequestSchema = Type.Object({}, { ref: 'DeleteDataSourceRequest' })

export type DeleteDataSourceRequest = Static<typeof DeleteDataSourceRequestSchema>

export const DeleteFolderMembershipRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFolderMembershipRequest' },
)

export type DeleteFolderMembershipRequest = Static<typeof DeleteFolderMembershipRequestSchema>

export const DeleteFolderRequestSchema = Type.Object({}, { ref: 'DeleteFolderRequest' })

export type DeleteFolderRequest = Static<typeof DeleteFolderRequestSchema>

export const DeleteGroupMembershipRequestSchema = Type.Object(
  {},
  { ref: 'DeleteGroupMembershipRequest' },
)

export type DeleteGroupMembershipRequest = Static<typeof DeleteGroupMembershipRequestSchema>

export const DeleteGroupRequestSchema = Type.Object({}, { ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteIAMPolicyAssignmentRequestSchema = Type.Object(
  {},
  { ref: 'DeleteIAMPolicyAssignmentRequest' },
)

export type DeleteIAMPolicyAssignmentRequest = Static<typeof DeleteIAMPolicyAssignmentRequestSchema>

export const DeleteNamespaceRequestSchema = Type.Object({}, { ref: 'DeleteNamespaceRequest' })

export type DeleteNamespaceRequest = Static<typeof DeleteNamespaceRequestSchema>

export const DeleteRefreshScheduleRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRefreshScheduleRequest' },
)

export type DeleteRefreshScheduleRequest = Static<typeof DeleteRefreshScheduleRequestSchema>

export const DeleteTemplateAliasRequestSchema = Type.Object(
  {},
  { ref: 'DeleteTemplateAliasRequest' },
)

export type DeleteTemplateAliasRequest = Static<typeof DeleteTemplateAliasRequestSchema>

export const DeleteTemplateRequestSchema = Type.Object({}, { ref: 'DeleteTemplateRequest' })

export type DeleteTemplateRequest = Static<typeof DeleteTemplateRequestSchema>

export const DeleteThemeAliasRequestSchema = Type.Object({}, { ref: 'DeleteThemeAliasRequest' })

export type DeleteThemeAliasRequest = Static<typeof DeleteThemeAliasRequestSchema>

export const DeleteThemeRequestSchema = Type.Object({}, { ref: 'DeleteThemeRequest' })

export type DeleteThemeRequest = Static<typeof DeleteThemeRequestSchema>

export const DeleteUserByPrincipalIdRequestSchema = Type.Object(
  {},
  { ref: 'DeleteUserByPrincipalIdRequest', description: '<p/>' },
)

export type DeleteUserByPrincipalIdRequest = Static<typeof DeleteUserByPrincipalIdRequestSchema>

export const DeleteUserRequestSchema = Type.Object({}, { ref: 'DeleteUserRequest' })

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const Boolean2Schema = Type.Boolean({ ref: 'boolean' })

export type Boolean2 = Static<typeof Boolean2Schema>

export const DescribeAccountCustomizationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccountCustomizationRequest' },
)

export type DescribeAccountCustomizationRequest = Static<
  typeof DescribeAccountCustomizationRequestSchema
>

export const DescribeAccountSettingsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccountSettingsRequest' },
)

export type DescribeAccountSettingsRequest = Static<typeof DescribeAccountSettingsRequestSchema>

export const DescribeAccountSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccountSubscriptionRequest' },
)

export type DescribeAccountSubscriptionRequest = Static<
  typeof DescribeAccountSubscriptionRequestSchema
>

export const DescribeAnalysisDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAnalysisDefinitionRequest' },
)

export type DescribeAnalysisDefinitionRequest = Static<
  typeof DescribeAnalysisDefinitionRequestSchema
>

export const DescribeAnalysisPermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAnalysisPermissionsRequest' },
)

export type DescribeAnalysisPermissionsRequest = Static<
  typeof DescribeAnalysisPermissionsRequestSchema
>

export const DescribeAnalysisRequestSchema = Type.Object({}, { ref: 'DescribeAnalysisRequest' })

export type DescribeAnalysisRequest = Static<typeof DescribeAnalysisRequestSchema>

export const DescribeDashboardDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDashboardDefinitionRequest' },
)

export type DescribeDashboardDefinitionRequest = Static<
  typeof DescribeDashboardDefinitionRequestSchema
>

export const DescribeDashboardPermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDashboardPermissionsRequest' },
)

export type DescribeDashboardPermissionsRequest = Static<
  typeof DescribeDashboardPermissionsRequestSchema
>

export const DescribeDashboardRequestSchema = Type.Object({}, { ref: 'DescribeDashboardRequest' })

export type DescribeDashboardRequest = Static<typeof DescribeDashboardRequestSchema>

export const DescribeDataSetPermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDataSetPermissionsRequest' },
)

export type DescribeDataSetPermissionsRequest = Static<
  typeof DescribeDataSetPermissionsRequestSchema
>

export const DescribeDataSetRefreshPropertiesRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDataSetRefreshPropertiesRequest' },
)

export type DescribeDataSetRefreshPropertiesRequest = Static<
  typeof DescribeDataSetRefreshPropertiesRequestSchema
>

export const DescribeDataSetRequestSchema = Type.Object({}, { ref: 'DescribeDataSetRequest' })

export type DescribeDataSetRequest = Static<typeof DescribeDataSetRequestSchema>

export const DescribeDataSourcePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDataSourcePermissionsRequest' },
)

export type DescribeDataSourcePermissionsRequest = Static<
  typeof DescribeDataSourcePermissionsRequestSchema
>

export const DescribeDataSourceRequestSchema = Type.Object({}, { ref: 'DescribeDataSourceRequest' })

export type DescribeDataSourceRequest = Static<typeof DescribeDataSourceRequestSchema>

export const DescribeFolderPermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFolderPermissionsRequest' },
)

export type DescribeFolderPermissionsRequest = Static<typeof DescribeFolderPermissionsRequestSchema>

export const DescribeFolderRequestSchema = Type.Object({}, { ref: 'DescribeFolderRequest' })

export type DescribeFolderRequest = Static<typeof DescribeFolderRequestSchema>

export const DescribeFolderResolvedPermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFolderResolvedPermissionsRequest' },
)

export type DescribeFolderResolvedPermissionsRequest = Static<
  typeof DescribeFolderResolvedPermissionsRequestSchema
>

export const DescribeGroupMembershipRequestSchema = Type.Object(
  {},
  { ref: 'DescribeGroupMembershipRequest' },
)

export type DescribeGroupMembershipRequest = Static<typeof DescribeGroupMembershipRequestSchema>

export const DescribeGroupRequestSchema = Type.Object({}, { ref: 'DescribeGroupRequest' })

export type DescribeGroupRequest = Static<typeof DescribeGroupRequestSchema>

export const DescribeIAMPolicyAssignmentRequestSchema = Type.Object(
  {},
  { ref: 'DescribeIAMPolicyAssignmentRequest' },
)

export type DescribeIAMPolicyAssignmentRequest = Static<
  typeof DescribeIAMPolicyAssignmentRequestSchema
>

export const DescribeIngestionRequestSchema = Type.Object({}, { ref: 'DescribeIngestionRequest' })

export type DescribeIngestionRequest = Static<typeof DescribeIngestionRequestSchema>

export const DescribeIpRestrictionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeIpRestrictionRequest' },
)

export type DescribeIpRestrictionRequest = Static<typeof DescribeIpRestrictionRequestSchema>

export const DescribeNamespaceRequestSchema = Type.Object({}, { ref: 'DescribeNamespaceRequest' })

export type DescribeNamespaceRequest = Static<typeof DescribeNamespaceRequestSchema>

export const DescribeRefreshScheduleRequestSchema = Type.Object(
  {},
  { ref: 'DescribeRefreshScheduleRequest' },
)

export type DescribeRefreshScheduleRequest = Static<typeof DescribeRefreshScheduleRequestSchema>

export const DescribeTemplateAliasRequestSchema = Type.Object(
  {},
  { ref: 'DescribeTemplateAliasRequest' },
)

export type DescribeTemplateAliasRequest = Static<typeof DescribeTemplateAliasRequestSchema>

export const DescribeTemplateDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeTemplateDefinitionRequest' },
)

export type DescribeTemplateDefinitionRequest = Static<
  typeof DescribeTemplateDefinitionRequestSchema
>

export const DescribeTemplatePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeTemplatePermissionsRequest' },
)

export type DescribeTemplatePermissionsRequest = Static<
  typeof DescribeTemplatePermissionsRequestSchema
>

export const DescribeTemplateRequestSchema = Type.Object({}, { ref: 'DescribeTemplateRequest' })

export type DescribeTemplateRequest = Static<typeof DescribeTemplateRequestSchema>

export const DescribeThemeAliasRequestSchema = Type.Object({}, { ref: 'DescribeThemeAliasRequest' })

export type DescribeThemeAliasRequest = Static<typeof DescribeThemeAliasRequestSchema>

export const DescribeThemePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeThemePermissionsRequest' },
)

export type DescribeThemePermissionsRequest = Static<typeof DescribeThemePermissionsRequestSchema>

export const DescribeThemeRequestSchema = Type.Object({}, { ref: 'DescribeThemeRequest' })

export type DescribeThemeRequest = Static<typeof DescribeThemeRequestSchema>

export const DescribeUserRequestSchema = Type.Object({}, { ref: 'DescribeUserRequest' })

export type DescribeUserRequest = Static<typeof DescribeUserRequestSchema>

export const EmbeddingIdentityTypeSchema = Type.Union(
  [Type.Literal('IAM'), Type.Literal('QUICKSIGHT'), Type.Literal('ANONYMOUS')],
  { ref: 'EmbeddingIdentityType' },
)

export type EmbeddingIdentityType = Static<typeof EmbeddingIdentityTypeSchema>

export const EntryPointSchema = Type.String({ ref: 'EntryPoint', minLength: 1, maxLength: 1000 })

export type EntryPoint = Static<typeof EntryPointSchema>

export const FieldFolderPathSchema = Type.String({
  ref: 'FieldFolderPath',
  minLength: 1,
  maxLength: 1000,
})

export type FieldFolderPath = Static<typeof FieldFolderPathSchema>

export const FolderSearchFilterListSchema = Type.Array(FolderSearchFilterSchema, {
  ref: 'FolderSearchFilterList',
  maxItems: 100,
})

export type FolderSearchFilterList = Static<typeof FolderSearchFilterListSchema>

export const SessionLifetimeInMinutesSchema = Type.Integer({
  ref: 'SessionLifetimeInMinutes',
  minimum: 15,
  maximum: 600,
})

export type SessionLifetimeInMinutes = Static<typeof SessionLifetimeInMinutesSchema>

export const SessionTagListSchema = Type.Array(SessionTagSchema, {
  ref: 'SessionTagList',
  minItems: 1,
  maxItems: 50,
})

export type SessionTagList = Static<typeof SessionTagListSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const GenerateEmbedUrlForAnonymousUserRequestSchema = Type.Object(
  {
    SessionLifetimeInMinutes: Type.Optional(
      Type.Intersect([
        SessionLifetimeInMinutesSchema,
        Type.Any({
          description:
            'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        }),
      ]),
    ),
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({
        description:
          'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
      }),
    ]),
    SessionTags: Type.Optional(
      Type.Intersect([
        SessionTagListSchema,
        Type.Any({
          description:
            '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    AuthorizedResourceArns: Type.Intersect([
      ArnListSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
      }),
    ]),
    ExperienceConfiguration: Type.Intersect([
      AnonymousUserEmbeddingExperienceConfigurationSchema,
      Type.Any({ description: 'The configuration of the experience that you are embedding.' }),
    ]),
    AllowedDomains: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GenerateEmbedUrlForAnonymousUserRequest' },
)

export type GenerateEmbedUrlForAnonymousUserRequest = Static<
  typeof GenerateEmbedUrlForAnonymousUserRequestSchema
>

export const RegisteredUserEmbeddingExperienceConfigurationSchema = Type.Object(
  {
    Dashboard: Type.Optional(
      Type.Intersect([
        RegisteredUserDashboardEmbeddingConfigurationSchema,
        Type.Any({
          description: 'The configuration details for providing a dashboard embedding experience.',
        }),
      ]),
    ),
    QuickSightConsole: Type.Optional(
      Type.Intersect([
        RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
        }),
      ]),
    ),
    QSearchBar: Type.Optional(
      Type.Intersect([
        RegisteredUserQSearchBarEmbeddingConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
      ]),
    ),
    DashboardVisual: Type.Optional(
      Type.Intersect([
        RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
        Type.Any({
          description: 'The type of embedding experience. In this case, Amazon QuickSight visuals.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisteredUserEmbeddingExperienceConfiguration',
    description:
      '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
  },
)

export type RegisteredUserEmbeddingExperienceConfiguration = Static<
  typeof RegisteredUserEmbeddingExperienceConfigurationSchema
>

export const GenerateEmbedUrlForRegisteredUserRequestSchema = Type.Object(
  {
    SessionLifetimeInMinutes: Type.Optional(
      Type.Intersect([
        SessionLifetimeInMinutesSchema,
        Type.Any({
          description:
            'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        }),
      ]),
    ),
    UserArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name for the registered user.' }),
    ]),
    ExperienceConfiguration: Type.Intersect([
      RegisteredUserEmbeddingExperienceConfigurationSchema,
      Type.Any({
        description:
          'The experience you are embedding. For registered users, you can embed Amazon QuickSight dashboards, Amazon QuickSight visuals, the Amazon QuickSight Q search bar, or the entire Amazon QuickSight console.',
      }),
    ]),
    AllowedDomains: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GenerateEmbedUrlForRegisteredUserRequest' },
)

export type GenerateEmbedUrlForRegisteredUserRequest = Static<
  typeof GenerateEmbedUrlForRegisteredUserRequestSchema
>

export const GetDashboardEmbedUrlRequestSchema = Type.Object(
  {},
  { ref: 'GetDashboardEmbedUrlRequest' },
)

export type GetDashboardEmbedUrlRequest = Static<typeof GetDashboardEmbedUrlRequestSchema>

export const GetSessionEmbedUrlRequestSchema = Type.Object({}, { ref: 'GetSessionEmbedUrlRequest' })

export type GetSessionEmbedUrlRequest = Static<typeof GetSessionEmbedUrlRequestSchema>

export const GroupSearchFilterListSchema = Type.Array(GroupSearchFilterSchema, {
  ref: 'GroupSearchFilterList',
  minItems: 1,
  maxItems: 1,
})

export type GroupSearchFilterList = Static<typeof GroupSearchFilterListSchema>

export const IngestionMaxResultsSchema = Type.Integer({
  ref: 'IngestionMaxResults',
  minimum: 1,
  maximum: 100,
})

export type IngestionMaxResults = Static<typeof IngestionMaxResultsSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAnalysesRequestSchema = Type.Object({}, { ref: 'ListAnalysesRequest' })

export type ListAnalysesRequest = Static<typeof ListAnalysesRequestSchema>

export const ListDashboardVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListDashboardVersionsRequest' },
)

export type ListDashboardVersionsRequest = Static<typeof ListDashboardVersionsRequestSchema>

export const ListDashboardsRequestSchema = Type.Object({}, { ref: 'ListDashboardsRequest' })

export type ListDashboardsRequest = Static<typeof ListDashboardsRequestSchema>

export const ListDataSetsRequestSchema = Type.Object({}, { ref: 'ListDataSetsRequest' })

export type ListDataSetsRequest = Static<typeof ListDataSetsRequestSchema>

export const ListDataSourcesRequestSchema = Type.Object({}, { ref: 'ListDataSourcesRequest' })

export type ListDataSourcesRequest = Static<typeof ListDataSourcesRequestSchema>

export const ListFolderMembersRequestSchema = Type.Object({}, { ref: 'ListFolderMembersRequest' })

export type ListFolderMembersRequest = Static<typeof ListFolderMembersRequestSchema>

export const ListFoldersRequestSchema = Type.Object({}, { ref: 'ListFoldersRequest' })

export type ListFoldersRequest = Static<typeof ListFoldersRequestSchema>

export const ListGroupMembershipsRequestSchema = Type.Object(
  {},
  { ref: 'ListGroupMembershipsRequest' },
)

export type ListGroupMembershipsRequest = Static<typeof ListGroupMembershipsRequestSchema>

export const ListGroupsRequestSchema = Type.Object({}, { ref: 'ListGroupsRequest' })

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const ListIAMPolicyAssignmentsForUserRequestSchema = Type.Object(
  {},
  { ref: 'ListIAMPolicyAssignmentsForUserRequest' },
)

export type ListIAMPolicyAssignmentsForUserRequest = Static<
  typeof ListIAMPolicyAssignmentsForUserRequestSchema
>

export const ListIAMPolicyAssignmentsRequestSchema = Type.Object(
  {
    AssignmentStatus: Type.Optional(
      Type.Intersect([
        AssignmentStatusSchema,
        Type.Any({ description: 'The status of the assignments.' }),
      ]),
    ),
  },
  { ref: 'ListIAMPolicyAssignmentsRequest' },
)

export type ListIAMPolicyAssignmentsRequest = Static<typeof ListIAMPolicyAssignmentsRequestSchema>

export const ListIngestionsRequestSchema = Type.Object({}, { ref: 'ListIngestionsRequest' })

export type ListIngestionsRequest = Static<typeof ListIngestionsRequestSchema>

export const ListNamespacesRequestSchema = Type.Object({}, { ref: 'ListNamespacesRequest' })

export type ListNamespacesRequest = Static<typeof ListNamespacesRequestSchema>

export const ListRefreshSchedulesRequestSchema = Type.Object(
  {},
  { ref: 'ListRefreshSchedulesRequest' },
)

export type ListRefreshSchedulesRequest = Static<typeof ListRefreshSchedulesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTemplateAliasesRequestSchema = Type.Object(
  {},
  { ref: 'ListTemplateAliasesRequest' },
)

export type ListTemplateAliasesRequest = Static<typeof ListTemplateAliasesRequestSchema>

export const ListTemplateVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListTemplateVersionsRequest' },
)

export type ListTemplateVersionsRequest = Static<typeof ListTemplateVersionsRequestSchema>

export const ListTemplatesRequestSchema = Type.Object({}, { ref: 'ListTemplatesRequest' })

export type ListTemplatesRequest = Static<typeof ListTemplatesRequestSchema>

export const ListThemeAliasesRequestSchema = Type.Object({}, { ref: 'ListThemeAliasesRequest' })

export type ListThemeAliasesRequest = Static<typeof ListThemeAliasesRequestSchema>

export const ListThemeVersionsRequestSchema = Type.Object({}, { ref: 'ListThemeVersionsRequest' })

export type ListThemeVersionsRequest = Static<typeof ListThemeVersionsRequestSchema>

export const ListThemesRequestSchema = Type.Object({}, { ref: 'ListThemesRequest' })

export type ListThemesRequest = Static<typeof ListThemesRequestSchema>

export const ListUserGroupsRequestSchema = Type.Object({}, { ref: 'ListUserGroupsRequest' })

export type ListUserGroupsRequest = Static<typeof ListUserGroupsRequestSchema>

export const ListUsersRequestSchema = Type.Object({}, { ref: 'ListUsersRequest' })

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const PutDataSetRefreshPropertiesRequestSchema = Type.Object(
  {
    DataSetRefreshProperties: Type.Intersect([
      DataSetRefreshPropertiesSchema,
      Type.Any({ description: 'The dataset refresh properties.' }),
    ]),
  },
  { ref: 'PutDataSetRefreshPropertiesRequest' },
)

export type PutDataSetRefreshPropertiesRequest = Static<
  typeof PutDataSetRefreshPropertiesRequestSchema
>

export const RoleSessionNameSchema = Type.String({
  ref: 'RoleSessionName',
  pattern: '[\\w+=.@-]*',
  minLength: 2,
  maxLength: 64,
})

export type RoleSessionName = Static<typeof RoleSessionNameSchema>

export const RegisterUserRequestSchema = Type.Object(
  {
    IdentityType: Type.Intersect([
      IdentityTypeSchema,
      Type.Any({
        description:
          '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
      }),
    ]),
    Email: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The email address of the user that you want to register.' }),
    ]),
    UserRole: Type.Intersect([
      UserRoleSchema,
      Type.Any({
        description:
          "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
      }),
    ]),
    IamArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
        }),
      ]),
    ),
    SessionName: Type.Optional(
      Type.Intersect([
        RoleSessionNameSchema,
        Type.Any({
          description:
            'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            'The Amazon QuickSight user name that you want to create for the user you are registering.',
        }),
      ]),
    ),
    CustomPermissionsName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
        }),
      ]),
    ),
    ExternalLoginFederationProviderType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomFederationProviderUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        }),
      ]),
    ),
    ExternalLoginId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identity ID for a user in the external login provider.' }),
      ]),
    ),
  },
  { ref: 'RegisterUserRequest' },
)

export type RegisterUserRequest = Static<typeof RegisterUserRequestSchema>

export const RestoreAnalysisRequestSchema = Type.Object({}, { ref: 'RestoreAnalysisRequest' })

export type RestoreAnalysisRequest = Static<typeof RestoreAnalysisRequestSchema>

export const SearchAnalysesRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      AnalysisSearchFilterListSchema,
      Type.Any({
        description: 'The structure for the search filters that you want to apply to your search. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'SearchAnalysesRequest' },
)

export type SearchAnalysesRequest = Static<typeof SearchAnalysesRequestSchema>

export const SearchDashboardsRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      DashboardSearchFilterListSchema,
      Type.Any({
        description:
          'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be returned per request.' }),
      ]),
    ),
  },
  { ref: 'SearchDashboardsRequest' },
)

export type SearchDashboardsRequest = Static<typeof SearchDashboardsRequestSchema>

export const SearchDataSetsRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      DataSetSearchFilterListSchema,
      Type.Any({ description: 'The filters to apply to the search.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be returned per request.' }),
      ]),
    ),
  },
  { ref: 'SearchDataSetsRequest' },
)

export type SearchDataSetsRequest = Static<typeof SearchDataSetsRequestSchema>

export const SearchDataSourcesRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      DataSourceSearchFilterListSchema,
      Type.Any({ description: 'The filters to apply to the search.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token that can be used in a subsequent request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be returned per request.' }),
      ]),
    ),
  },
  { ref: 'SearchDataSourcesRequest' },
)

export type SearchDataSourcesRequest = Static<typeof SearchDataSourcesRequestSchema>

export const SearchFoldersRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      FolderSearchFilterListSchema,
      Type.Any({
        description:
          'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be returned per request.' }),
      ]),
    ),
  },
  { ref: 'SearchFoldersRequest' },
)

export type SearchFoldersRequest = Static<typeof SearchFoldersRequestSchema>

export const SearchGroupsRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      GroupSearchFilterListSchema,
      Type.Any({
        description: 'The structure for the search filters that you want to apply to your search.',
      }),
    ]),
  },
  { ref: 'SearchGroupsRequest' },
)

export type SearchGroupsRequest = Static<typeof SearchGroupsRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccountCustomizationRequestSchema = Type.Object(
  {
    AccountCustomization: Type.Intersect([
      AccountCustomizationSchema,
      Type.Any({
        description:
          "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
      }),
    ]),
  },
  { ref: 'UpdateAccountCustomizationRequest' },
)

export type UpdateAccountCustomizationRequest = Static<
  typeof UpdateAccountCustomizationRequestSchema
>

export const UpdateAccountSettingsRequestSchema = Type.Object(
  {
    DefaultNamespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({
        description:
          'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
      }),
    ]),
    NotificationEmail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
        }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountSettingsRequest' },
)

export type UpdateAccountSettingsRequest = Static<typeof UpdateAccountSettingsRequestSchema>

export const UpdateResourcePermissionListSchema = Type.Array(ResourcePermissionSchema, {
  ref: 'UpdateResourcePermissionList',
  maxItems: 100,
})

export type UpdateResourcePermissionList = Static<typeof UpdateResourcePermissionListSchema>

export const UpdateAnalysisPermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({
          description:
            'A structure that describes the permissions to add and the principal to add them to.',
        }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({
          description:
            'A structure that describes the permissions to remove and the principal to remove them from.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAnalysisPermissionsRequest' },
)

export type UpdateAnalysisPermissionsRequest = Static<typeof UpdateAnalysisPermissionsRequestSchema>

export const UpdateAnalysisRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      AnalysisNameSchema,
      Type.Any({
        description:
          "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
        }),
      ]),
    ),
    SourceEntity: Type.Optional(
      Type.Intersect([
        AnalysisSourceEntitySchema,
        Type.Any({
          description:
            "A source entity to use for the analysis that you're updating. This metadata structure contains details that describe a source template and one or more datasets.",
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        AnalysisDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAnalysisRequest' },
)

export type UpdateAnalysisRequest = Static<typeof UpdateAnalysisRequestSchema>

export const UpdateLinkPermissionListSchema = Type.Array(ResourcePermissionSchema, {
  ref: 'UpdateLinkPermissionList',
  maxItems: 2,
})

export type UpdateLinkPermissionList = Static<typeof UpdateLinkPermissionListSchema>

export const UpdateDashboardPermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({ description: 'The permissions that you want to grant on this resource.' }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({ description: 'The permissions that you want to revoke from this resource.' }),
      ]),
    ),
    GrantLinkPermissions: Type.Optional(
      Type.Intersect([
        UpdateLinkPermissionListSchema,
        Type.Any({ description: 'Grants link permissions to all users in a defined namespace.' }),
      ]),
    ),
    RevokeLinkPermissions: Type.Optional(
      Type.Intersect([
        UpdateLinkPermissionListSchema,
        Type.Any({
          description: 'Revokes link permissions from all users in a defined namespace.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDashboardPermissionsRequest' },
)

export type UpdateDashboardPermissionsRequest = Static<
  typeof UpdateDashboardPermissionsRequestSchema
>

export const UpdateDashboardPublishedVersionRequestSchema = Type.Object(
  {},
  { ref: 'UpdateDashboardPublishedVersionRequest' },
)

export type UpdateDashboardPublishedVersionRequest = Static<
  typeof UpdateDashboardPublishedVersionRequestSchema
>

export const UpdateDashboardRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DashboardNameSchema,
      Type.Any({ description: 'The display name of the dashboard.' }),
    ]),
    SourceEntity: Type.Optional(
      Type.Intersect([
        DashboardSourceEntitySchema,
        Type.Any({
          description:
            '<p>The entity that you are using as a source when you update the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only update a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to update a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'A structure that contains the parameters of the dashboard. These are parameter overrides for a dashboard. A dashboard can have any type of parameters, and some parameters might accept multiple values.',
        }),
      ]),
    ),
    VersionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description: 'A description for the first version of the dashboard being created.',
        }),
      ]),
    ),
    DashboardPublishOptions: Type.Optional(
      Type.Intersect([
        DashboardPublishOptionsSchema,
        Type.Any({
          description:
            "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        }),
      ]),
    ),
    ThemeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        DashboardVersionDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDashboardRequest' },
)

export type UpdateDashboardRequest = Static<typeof UpdateDashboardRequestSchema>

export const UpdateDataSetPermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description: 'The resource permissions that you want to grant to the dataset.',
        }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description: 'The resource permissions that you want to revoke from the dataset.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataSetPermissionsRequest' },
)

export type UpdateDataSetPermissionsRequest = Static<typeof UpdateDataSetPermissionsRequestSchema>

export const UpdateDataSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The display name for the dataset.' }),
    ]),
    PhysicalTableMap: Type.Intersect([
      PhysicalTableMapSchema,
      Type.Any({
        description:
          'Declares the physical tables that are available in the underlying data sources.',
      }),
    ]),
    LogicalTableMap: Type.Optional(
      Type.Intersect([
        LogicalTableMapSchema,
        Type.Any({
          description:
            'Configures the combination and transformation of the data from the physical tables.',
        }),
      ]),
    ),
    ImportMode: Type.Intersect([
      DataSetImportModeSchema,
      Type.Any({ description: 'Indicates whether you want to import the data into SPICE.' }),
    ]),
    ColumnGroups: Type.Optional(
      Type.Intersect([
        ColumnGroupListSchema,
        Type.Any({
          description:
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        }),
      ]),
    ),
    FieldFolders: Type.Optional(
      Type.Intersect([
        FieldFolderMapSchema,
        Type.Any({
          description: 'The folder that contains fields and nested subfolders for your dataset.',
        }),
      ]),
    ),
    RowLevelPermissionDataSet: Type.Optional(
      Type.Intersect([
        RowLevelPermissionDataSetSchema,
        Type.Any({
          description: 'The row-level security configuration for the data you want to create.',
        }),
      ]),
    ),
    RowLevelPermissionTagConfiguration: Type.Optional(
      Type.Intersect([
        RowLevelPermissionTagConfigurationSchema,
        Type.Any({
          description:
            'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
        }),
      ]),
    ),
    ColumnLevelPermissionRules: Type.Optional(
      Type.Intersect([
        ColumnLevelPermissionRuleListSchema,
        Type.Any({
          description:
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        }),
      ]),
    ),
    DataSetUsageConfiguration: Type.Optional(DataSetUsageConfigurationSchema),
  },
  { ref: 'UpdateDataSetRequest' },
)

export type UpdateDataSetRequest = Static<typeof UpdateDataSetRequestSchema>

export const UpdateDataSourcePermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description: 'A list of resource permissions that you want to grant on the data source.',
        }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({
          description: 'A list of resource permissions that you want to revoke on the data source.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourcePermissionsRequest' },
)

export type UpdateDataSourcePermissionsRequest = Static<
  typeof UpdateDataSourcePermissionsRequestSchema
>

export const UpdateDataSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'A display name for the data source.' }),
    ]),
    DataSourceParameters: Type.Optional(
      Type.Intersect([
        DataSourceParametersSchema,
        Type.Any({
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying source.',
        }),
      ]),
    ),
    Credentials: Type.Optional(
      Type.Intersect([
        DataSourceCredentialsSchema,
        Type.Any({
          description:
            'The credentials that Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
        }),
      ]),
    ),
    VpcConnectionProperties: Type.Optional(
      Type.Intersect([
        VpcConnectionPropertiesSchema,
        Type.Any({
          description:
            'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        }),
      ]),
    ),
    SslProperties: Type.Optional(
      Type.Intersect([
        SslPropertiesSchema,
        Type.Any({
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourceRequest' },
)

export type UpdateDataSourceRequest = Static<typeof UpdateDataSourceRequestSchema>

export const UpdateFolderPermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'The permissions that you want to grant on a resource.' }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionListSchema,
        Type.Any({ description: 'The permissions that you want to revoke from a resource.' }),
      ]),
    ),
  },
  { ref: 'UpdateFolderPermissionsRequest' },
)

export type UpdateFolderPermissionsRequest = Static<typeof UpdateFolderPermissionsRequestSchema>

export const UpdateFolderRequestSchema = Type.Object(
  {
    Name: Type.Intersect([FolderNameSchema, Type.Any({ description: 'The name of the folder.' })]),
  },
  { ref: 'UpdateFolderRequest' },
)

export type UpdateFolderRequest = Static<typeof UpdateFolderRequestSchema>

export const UpdateGroupRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        GroupDescriptionSchema,
        Type.Any({ description: 'The description for the group that you want to update.' }),
      ]),
    ),
  },
  { ref: 'UpdateGroupRequest' },
)

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateIAMPolicyAssignmentRequestSchema = Type.Object(
  {
    AssignmentStatus: Type.Optional(
      Type.Intersect([
        AssignmentStatusSchema,
        Type.Any({
          description:
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        }),
      ]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        }),
      ]),
    ),
    Identities: Type.Optional(
      Type.Intersect([
        IdentityMapSchema,
        Type.Any({
          description:
            'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIAMPolicyAssignmentRequest' },
)

export type UpdateIAMPolicyAssignmentRequest = Static<typeof UpdateIAMPolicyAssignmentRequestSchema>

export const UpdateIpRestrictionRequestSchema = Type.Object(
  {
    IpRestrictionRuleMap: Type.Optional(
      Type.Intersect([
        IpRestrictionRuleMapSchema,
        Type.Any({
          description:
            'A map that describes the updated IP rules with CIDR ranges and descriptions.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'A value that specifies whether IP rules are turned on.' }),
      ]),
    ),
  },
  { ref: 'UpdateIpRestrictionRequest' },
)

export type UpdateIpRestrictionRequest = Static<typeof UpdateIpRestrictionRequestSchema>

export const UpdatePublicSharingSettingsRequestSchema = Type.Object(
  {
    PublicSharingEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePublicSharingSettingsRequest' },
)

export type UpdatePublicSharingSettingsRequest = Static<
  typeof UpdatePublicSharingSettingsRequestSchema
>

export const UpdateRefreshScheduleRequestSchema = Type.Object(
  {
    Schedule: Type.Intersect([
      RefreshScheduleSchema,
      Type.Any({ description: 'The refresh schedule.' }),
    ]),
  },
  { ref: 'UpdateRefreshScheduleRequest' },
)

export type UpdateRefreshScheduleRequest = Static<typeof UpdateRefreshScheduleRequestSchema>

export const UpdateTemplateAliasRequestSchema = Type.Object(
  {
    TemplateVersionNumber: Type.Intersect([
      VersionNumberSchema,
      Type.Any({ description: 'The version number of the template.' }),
    ]),
  },
  { ref: 'UpdateTemplateAliasRequest' },
)

export type UpdateTemplateAliasRequest = Static<typeof UpdateTemplateAliasRequestSchema>

export const UpdateTemplatePermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions to be granted on the template. ' }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({
          description: 'A list of resource permissions to be revoked from the template. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTemplatePermissionsRequest' },
)

export type UpdateTemplatePermissionsRequest = Static<typeof UpdateTemplatePermissionsRequestSchema>

export const UpdateTemplateRequestSchema = Type.Object(
  {
    SourceEntity: Type.Optional(
      Type.Intersect([
        TemplateSourceEntitySchema,
        Type.Any({
          description:
            "<p>The entity that you are using as a source when you update the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region;. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>",
        }),
      ]),
    ),
    VersionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description:
            'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([TemplateNameSchema, Type.Any({ description: 'The name for the template.' })]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        TemplateVersionDefinitionSchema,
        Type.Any({
          description:
            '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTemplateRequest' },
)

export type UpdateTemplateRequest = Static<typeof UpdateTemplateRequestSchema>

export const UpdateThemeAliasRequestSchema = Type.Object(
  {
    ThemeVersionNumber: Type.Intersect([
      VersionNumberSchema,
      Type.Any({ description: 'The version number of the theme that the alias should reference.' }),
    ]),
  },
  { ref: 'UpdateThemeAliasRequest' },
)

export type UpdateThemeAliasRequest = Static<typeof UpdateThemeAliasRequestSchema>

export const UpdateThemePermissionsRequestSchema = Type.Object(
  {
    GrantPermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions to be granted for the theme.' }),
      ]),
    ),
    RevokePermissions: Type.Optional(
      Type.Intersect([
        UpdateResourcePermissionListSchema,
        Type.Any({ description: 'A list of resource permissions to be revoked from the theme.' }),
      ]),
    ),
  },
  { ref: 'UpdateThemePermissionsRequest' },
)

export type UpdateThemePermissionsRequest = Static<typeof UpdateThemePermissionsRequestSchema>

export const UpdateThemeRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ThemeNameSchema, Type.Any({ description: 'The name for the theme.' })]),
    ),
    BaseThemeId: Type.Intersect([
      ShortRestrictiveResourceIdSchema,
      Type.Any({
        description:
          'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
      }),
    ]),
    VersionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description:
            "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ThemeConfigurationSchema,
        Type.Any({
          description: 'The theme configuration, which contains the theme display properties.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateThemeRequest' },
)

export type UpdateThemeRequest = Static<typeof UpdateThemeRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    Email: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The email address of the user that you want to update.' }),
    ]),
    Role: Type.Intersect([
      UserRoleSchema,
      Type.Any({
        description:
          '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
      }),
    ]),
    CustomPermissionsName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
        }),
      ]),
    ),
    UnapplyCustomPermissions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
        }),
      ]),
    ),
    ExternalLoginFederationProviderType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomFederationProviderUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        }),
      ]),
    ),
    ExternalLoginId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identity ID for a user in the external login provider.' }),
      ]),
    ),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
